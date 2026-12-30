# Design

## Context

See proposal.md for motivation. The contract with the backend is `09_HANDOFF_NASH_PROTOCOL.md`.

Current state that shapes the approach:

- `generateWallet` (`src/generateWallet/generateWallet.ts`) builds paths from a coin type and an index, and switches EVM chains to their own coin type when `index > 0`. `generateWalletForCoinType` turns a derived key into a `Wallet` per coin type; its BTC branch always produces a nested SegWit address.
- `createAPIKey` (`src/mpc/createAPIKey.ts`) caches the first Paillier key whose proof passes, per process, and uses it for every later key (fixed in `fe72d5e`).
- `generateAPIKeys` passes `...params` to every `createAPIKey` call and returns `paillier_pk` from the BTC child key.
- `computePresig`, `fillRPool`, `fillRPoolIfNeeded` and `getDhPoolSize` take the curve from `BlockchainCurve[blockchain]`. Pools and the presign queue are keyed by curve (`_FILL_JOB`, `_LAST_PRESIG`).
- `preSignBTC`, `preSignETH`, `preSignNEO` and `signPayload` read fixed `BIP44` labels.
- `presignTransactionDigestsForIterateTransaction` handles BTC, ETH, POLYGON and NEO and throws for anything else.

## Goals / Non-Goals

**Goals:**

- Ship everything the apps need for EVM, SegWit and Solana extra wallets, and Solana signing with Rails API keys, without changing any existing output.

**Non-Goals:**

- Taproot: P2TR addresses, the `Secp256k1Schnorr` curve, `signature_scheme` on `FillPoolFn`, and Schnorr routing to WASM. These ship together once `mpc-wallet-wasm` 2.1.0 exists.
- Rewriting the existing `preSignBTC` / `preSignETH` / `preSignNEO` helpers or the order-signing paths in `signPayload`; they keep their fixed labels.
- Solana in add-movement digests (`presignTransactionDigestsForAddMovement`); only iterate-transaction payloads are needed.

## Decisions

### D1. Defer P2TR addresses to the Taproot change

`generateWalletAtPath` accepts `bitcoinAddressType: 'P2TR'` in its type (the server sends it) but throws "Taproot is not supported yet". `curveFromMpcCurve('SECP256K1_SCHNORR')` throws the same.

Alternative: derive P2TR addresses now with the §3.4 vectors. Rejected: a Taproot wallet is unusable without its Schnorr child key, so the address alone has no caller before 2.1.0, and it needs a bech32m encoder (`bech32@2`, a new dependency).

### D2. `generateWalletAtPath` reuses the existing key-to-wallet code

- Validate the path with one regular expression, `^m/(\d+)'/(\d+)'/(\d+)'/0/(\d+)$`, then `bip32.fromSeed(masterSeed).derivePath(path)`.
- EVM chains and Solana: call `generateWalletForCoinType` with the blockchain's coin type (`coinTypeFromString(blockchain.toLowerCase())`; the lookup table uses lowercase names). The coin type only selects the branch; the path is never rebuilt, so the "own coin type when `index > 0`" rule of `generateWallet` cannot apply.
- `NEO` and `NEO3` throw: there are no extra NEO wallets, and their branch needs a blockchain-specific address version that this function has no reason to carry.
- BTC: a new switch on the address type, using `payments.p2sh({ redeem: payments.p2wpkh(…) })` and `payments.p2wpkh(…)` from bitcoinjs-lib 5.2.3 with the existing `bitcoinNetworkFromString`.
- `Wallet.index` is the last path element.

Alternative: extend `generateWallet` with a path parameter. Rejected: its index and coin-type rules are exactly what extra wallets must not inherit.

### D3. Curve fit check is `curve === BlockchainCurve[blockchain]`

With P2TR refused (D1), every remaining combination in the server's table (EVM and BTC SegWit on `Secp256k1`, Solana on `Curve25519`) equals the blockchain's existing curve. `createExtraWalletChildKey` throws when they differ. The Taproot change replaces this with the P2TR ⇔ `Secp256k1Schnorr` rule.

### D4. Stored Paillier key bypasses the process cache

`createAPIKey` gains `paillierPk?: PallierPK`. When given, it calls `init_api_childkey_creator_with_verified_paillier(secret, JSON.stringify(paillierPk))` directly and returns, never reading or writing `verifiedPaillierPK`. Agreed with the backend (Q3, follow-up C). The key is trusted because its proof passed when the blob was created, and the blob is encrypted with the user's secret.

`generateAPIKeys` gains the same optional field. It already spreads `params` into each `createAPIKey`, so the field reaches every call without new plumbing. The result's `paillier_pk` is `params.paillierPk` when given.

`createExtraWalletChildKey` requires `paillierPk`: an extra wallet always goes into an existing blob (the main wallets created it), so it never fetches a proof.

### D5. Child key fields follow `generateAPIKeys`

`ChildKey.address` and `ChildKey.public_key` come from the derived `Wallet`. `client_secret_share` and `server_secret_share_encrypted` come from `createAPIKey`. This is the shape `generateAPIKeys` already writes, so every existing reader handles extra child keys.

### D6. `mergeChildKeys` is a shallow merge

`{ ...current, child_keys: { ...current.child_keys, ...defined(update) } }`. Entries of `update` whose value is `undefined` are skipped, so a `Partial` built with optional fields cannot delete a label. It has no Paillier check (D4 keeps one key per blob).

### D7. Solana API key only with a Solana index

`generateAPIKeys` creates the Solana wallet and child key only when `walletIndices.solana` is defined. `walletIndices` is an open record and existing callers may omit `solana`. Deriving at an assumed index would silently produce a wallet the account may not have.

### D8. Curve plumbing with a default

`FillRPoolParams` and `ComputePresigParams` get `curve?: Curve`. One resolution point in each entry function, `params.curve ?? BlockchainCurve[params.blockchain]`, then the resolved curve is passed down, so `_FILL_JOB`, `_LAST_PRESIG`, `dh_init`, `fill_rpool`, `get_rpool_size` and `compute_presig` all see the same curve. `FillPoolFn` is unchanged: the server keys pools by `(public, scheme)` with no blockchain column (Q4), so a fill tagged with any blockchain on the same curve is valid.

### D9. `preSignWithChildKey` is `preSignBTC` with the label and curve as parameters

It looks up `apiKey.child_keys[label]`, throws `Error("No child key for label <label>")` when missing, builds the `SignKey` from the child key and `apiKey.paillier_pk`, and calls `computePresig` with the given blockchain and curve. The existing helpers stay as they are.

### D10. Solana iterate elements go through `preSignWithChildKey`

The new `Blockchain.SOLANA` case calls `preSignWithChildKey({ label: BIP44.SOLANA, curve: 'Curve25519', blockchain: SOLANA, messageHash: item.payload })` and pushes the extra fields from the spec. `SignedTransactionElement` gains optional `payload`, `publicKey` and `serverSecretShareEncrypted`, so the other cases keep their shape. Element shape reference: `Stack.MpcClientHelper.presign_eddsa/3` in the backend.

## Risks / Trade-offs

- [Apps keep calling `generateAPIKeys` without `paillierPk` when they regenerate main keys after a rotation] → the regenerated child keys land under a different Paillier key than the extra ones, and presigning one of the two sets fails at completion. Mitigation: the README section and the JSDoc on `generateAPIKeys` state that regenerating into an existing blob must pass `apiKey.paillier_pk`. The backend's stage-2 runbook lists the same client requirement.
- [A blob holds a Paillier key that never had a valid proof] → only possible if the blob was created by a client that skipped verification. Before `fe72d5e` that could happen when verification failed. The server still refuses to complete with a wrong key, so the effect is a failed signature, not a leak.
- [`curve` passed with an unrelated blockchain] → `fillPoolFn` is called with that blockchain. Valid per Q4 for every ECDSA and EdDSA pool; the Taproot change will restrict Schnorr fills to `BTC`.

## Migration Plan

- Released as 5.2.0 with `yarn version` (standard-version), together with the routing commit `552b21f`.
- Consumers need no changes to keep working. To use extra wallets, apps call the new exports. The dashboard worker removes its own Solana child key code after upgrading.
- Rollback: consumers pin 5.1.x. Blobs written by 5.2.0 stay readable by 5.1.x: extra labels are extra JSON keys, which the older code ignores.
