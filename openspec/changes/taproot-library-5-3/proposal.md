## Why

5.2.0 ships extra wallets but refuses Taproot: `generateWalletAtPath` throws for `P2TR`, `curveFromMpcCurve` throws for `SECP256K1_SCHNORR`, and there is no Schnorr nonce pool. The backend handoffs (library §3.3, §5, §6; app §8) need all three for `P2TR` extra wallets. Blocked on `mpc-wallet-wasm` 2.1.0, which provides the Schnorr key split, pool and presign (the tweak and the Schnorr math live there, not here).

## What Changes

- Add the `Secp256k1Schnorr` curve and a `signature_scheme` on `FillPoolFn`.
- Route every Schnorr MPC call (`dh_init`, `fill_rpool`, `get_rpool_size`, `compute_presig`) to WASM; the native binding has no Schnorr.
- Derive BIP-86 `P2TR` addresses (`bc1p…`) in `generateWalletAtPath`; wallet keys stay untweaked (`publicKey` is the internal key `P`).
- Replace the "curve equals the blockchain's curve" check in `createExtraWalletChildKey` with a wallet-to-curve table where `P2TR` requires `Secp256k1Schnorr`.
- Release as 5.3.0, after `mpc-wallet-wasm` 2.1.0 (built on 2.0.13 or later) is published.

## Out of scope

- Taproot elements in `preSignPayload` / iterate payloads. Extra wallets cannot sign with Rails API keys (app handoff §1); apps presign the sighash of a prepared element with `preSignWithChildKey`, which already takes any label and curve.
- Computing BIP-341 sighashes, the key tweak, nonce math or signature completion in TypeScript.
- Script-path spends and script trees.

## Capabilities

- Modified: `wallet-derivation`, `mpc-child-keys`
- Added requirements: `mpc-presigning`

## Impact

`src/generateWallet`, `src/types/MPC.ts`, `src/mpc/*`, `src/native/index.ts`, README, `package.json` (`mpc-wallet-wasm@^2.1.0`, `bech32@^2`). Existing ECDSA and EdDSA behavior is unchanged.
