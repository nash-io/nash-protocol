# Proposal

## Why

Nash adds up to four extra wallets per family (EVM, Bitcoin, Solana) next to each account's main wallet. The web, iOS and Android apps derive them, split their keys with MPC and presign with them through this library, so the library must ship first. Rails API keys also need a Solana child key and Solana presigning, which the server already accepts. The contract is `09_HANDOFF_NASH_PROTOCOL.md` (backend handoff, items L1, L2, L4, L5, L6, L7). This change is release 5.2.0. Taproot signing (L3, `Secp256k1Schnorr`) waits for `mpc-wallet-wasm` 2.1.0 and an independent cryptographic review, and is a later change.

## What Changes

- Derive a wallet at a server-provided BIP-32 path for EVM, Solana and Bitcoin. Bitcoin supports nested SegWit (`3…`) and native SegWit (`bc1q…`) addresses. A Taproot (`P2TR`) request is refused until Taproot signing exists.
- Export the mapping from the server's `MpcCurve` values to the library's curves. `SECP256K1_SCHNORR` is refused until Taproot signing exists.
- Create the MPC child key of an extra wallet under the Paillier key already stored in the account's key blob, without fetching a new proof.
- Merge child keys into an existing key blob without dropping any label that is not being replaced.
- `createAPIKey` and `generateAPIKeys` accept an existing Paillier key. When given, they skip the proof and leave the process-wide Paillier cache untouched.
- `generateAPIKeys` also creates the Solana child key when a Solana wallet index is given.
- Presign with any child key by its label and curve, not only the hard-coded main-wallet labels. `computePresig` and the pool functions take an optional curve; the default stays the curve of the blockchain.
- `preSignPayload` presigns Solana transaction elements (EdDSA over the element's payload) for iterate-transaction payloads.
- Already landed for this release: Windows and ARM Linux use WASM instead of native binaries that lack per-key Paillier randomness, and `mpc-wallet-wasm` is required at `^2.0.13` (commit `552b21f`).

No breaking changes. Every existing export keeps its signature and output; new parameters are optional.

## Capabilities

### New Capabilities

- `wallet-derivation`: deriving wallets (address, public key, private key) for a blockchain at a given BIP-32 path and Bitcoin address type.
- `mpc-child-keys`: creating MPC child keys, storing them in the account's key blob by label, merging blobs, and the Paillier key used to create them.
- `mpc-presigning`: computing MPC presignatures for a child key on a given curve, including the payload presigning used by the Rails API and the SDK.

### Modified Capabilities

None. The project has no specs yet.

## Impact

- Code: `src/generateWallet`, `src/mpc` (`createAPIKey`, `generateAPIKeys`, `computePresig`, `fillRPool`, new child-key helpers), `src/types/MPC.ts`, `src/payload/payload.ts`, `src/signPayload/signPayload.ts`, `src/index.ts` exports, `README.md`.
- Public API: new exports `generateWalletAtPath`, `BitcoinAddressType`, `curveFromMpcCurve`, `MpcCurve`, `createExtraWalletChildKey`, `mergeChildKeys`, `preSignWithChildKey`. New optional fields: `paillierPk` on `createAPIKey` and `generateAPIKeys`, `curve` on `FillRPoolParams` and `ComputePresigParams`, and Solana fields on `SignedTransactionElement`. `APIKey.child_keys` accepts any label.
- Dependencies: none added.
- Consumers: web, iOS and Android apps (extra wallets), `@neon-exchange/api-client-typescript` (Solana transfers through Rails API keys), and the dashboard worker `rails_api_key_worker.ts`, which can drop its own Solana child key code once it uses 5.2.0.
