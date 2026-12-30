# Design

## Context

See proposal.md for motivation. Contract: library handoff §3.3, §5, §6 and app handoff §8.

Current state after 5.2.0:

- `generateWalletAtPath` throws for `P2TR`; `createExtraWalletChildKey` requires `curve === BlockchainCurve[blockchain]` (5.2.0 design D3); `curveFromMpcCurve` throws for `SECP256K1_SCHNORR`.
- `Curve` has three values; `_FILL_JOB` and `_LAST_PRESIG` are `Record<Curve, …>`; `FillPoolFn` takes `{ blockchain, client_dh_publics }`.
- `bitcoinjs-lib` 5.2.3 has no `p2tr`, and its `bech32` 1.x has no bech32m. `tiny-secp256k1` 1.1.7 (pinned) has `pointAddScalar`, `pointFromScalar` and `pointCompress`.
- `src/native/index.ts` sends `dh_init`, `fill_rpool`, `get_rpool_size` and `compute_presig` to the `.node` binary unless `getUsingWasm()`, and the rest to WASM. The binaries have no Schnorr and are not rebuilt.

## Goals / Non-Goals

**Goals:**

- P2TR extra wallets work end to end: derive, split, store, presign.
- No change to any ECDSA or EdDSA output or routing.

**Non-Goals:**

- The tweak, the additive split, nonce math and signature completion in TypeScript: `mpc-wallet-wasm` does them (handoff §5.1). The library only derives the address (which needs the same tweak) and passes strings through.
- BIP-341 sighashes: the app signs the hash the prepared element carries.
- Taproot elements in `preSignPayload`: extra wallets cannot use Rails API keys.
- Script-path spends, script trees.

## Decisions

### D1. Address with `tiny-secp256k1` plus `bech32@^2`

Per handoff §3.3: `t = tagged_hash("TapTweak", x(P)) mod n`; `Q = lift_x(x(P)) + t·G`, with `lift_x` setting the compressed prefix to `02` and `Q` from `pointAddScalar(liftedP, t, true)`; address `bech32m(hrp, [1, ...x(Q)])`, hrp `bc` or `bcrt` (`TestNet` and `LocalNet`, as for other BTC types). SHA-256 from `crypto-js`, already used in `generateWallet`. Add `bech32@^2` (pure JS, exposes `bech32m`); it coexists with the `bech32` 1.x inside bitcoinjs-lib.

Alternatives: hand-roll bech32m (rejected: checksum code with no upside over an audited package); upgrade `bitcoinjs-lib` to 6.x (rejected: major upgrade with an ECC-library injection API, touches every BTC path).

`Wallet.publicKey` stays the 33-byte internal key `P` and `privateKey` the untweaked key: the server registers `P` (app handoff §5.2) and the MPC library tweaks inside the split.

### D2. `Secp256k1Schnorr` is a fourth `Curve`; the scheme follows the curve

`FillPoolFn` gains an optional `signature_scheme`, set by `fillRPool` from the resolved curve: `SCHNORR` for `Secp256k1Schnorr`, `ECDSA` otherwise. Callers do not choose it. Optional, so existing `fillPoolFn` implementations keep working (the server defaults to `ECDSA`). `_FILL_JOB` and `_LAST_PRESIG` gain a `Secp256k1Schnorr` key, so a Schnorr fill never waits on an ECDSA fill. The server refuses Schnorr fills for any chain but BTC and keeps its pool by scheme (handoff Q4), so Schnorr calls pass `blockchain: BTC`. Schnorr publics are 66 bytes (`K1_c ‖ K2_c`) and the WASM library produces them; `fillRPool` passes strings through unchanged.

### D3. Child-key curve check becomes a table

`fit(blockchain, bitcoinAddressType) → Curve`: Solana → `Curve25519`; BTC `P2TR` → `Secp256k1Schnorr`; BTC `P2SH_P2WPKH` / `P2WPKH` and EVM → `Secp256k1`. It replaces `curve === BlockchainCurve[blockchain]` in `createExtraWalletChildKey` and runs before any split (a wrong curve is treated as a possible attack on the account). `BlockchainCurve` is unchanged, so main-wallet and existing presign paths keep their curves.

### D3a. Schnorr routes to WASM in `src/native/index.ts`

The four pool and presign wrappers use WASM when `curve` is `"Secp256k1Schnorr"`, native otherwise. All four, so a fill and the presign that consumes it hit the same pool (handoff §5.2). The WASM `fill_rpool` already takes `(secrets, publics, curve, pk)` as the wrapper passes them; the native order differs and is not used for Schnorr.

Alternative: native Schnorr support. Rejected: needs five rebuilt binaries for no gain (no Paillier work in the presign).

### D4. `preSignWithChildKey` is unchanged

It already takes any label, curve and blockchain, so a Taproot child key presigns with `curve: 'Secp256k1Schnorr'`, `blockchain: BTC` and the sighash as `messageHash`. A test pins it; no code change expected.

## Risks / Trade-offs

- [`mpc-wallet-wasm` 2.1.0 API differs from handoff §5] → task 1.1 reads the real API first; D2 and D3a adapt there.
- [2.1.0 built on 2.0.12] → loses the per-key Paillier fix and breaks at stage 2. Mitigation: require `^2.1.0` and confirm 2.1.0 was built on 2.0.13 or later.
- [Who publishes 2.1.0 is open on the backend side] → 5.3.0 cannot ship before it; no workaround in this repository.
- [A wrongly split Taproot key] → server treats it as a possible attack. Mitigation: D3's check before any split, a test per mismatch.
- [Tweak mistake] → addresses would not match other wallets. Mitigation: the BIP-86 vector, with a regtest check.
- [First Schnorr use loads WASM on native platforms] → accepted; only Taproot users pay it.

## Migration Plan

- Released as 5.3.0 after `mpc-wallet-wasm` 2.1.0 is published. Consumers need no change to keep working; apps opt in by showing P2TR when `TAPROOT_WALLETS` is on and passing the row's `curve`.
- Rollback: pin 5.2.x. Blobs with a Taproot label stay readable (extra JSON keys); that wallet cannot sign until the upgrade.
