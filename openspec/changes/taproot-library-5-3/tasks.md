# Tasks

## 1. Dependency gate

- [ ] 1.1 Bump `mpc-wallet-wasm` to `^2.1.0` once published (built on 2.0.13 or later) and record in `design.md` the exact exports and arguments for the Schnorr split, `dh_init` / `fill_rpool` / `get_rpool_size` and `compute_presig`. Verify: `yarn install` resolves, `tsc --noEmit` passes, and the existing unit tests pass.

## 2. Curve and nonce pool

- [ ] 2.1 Add `'Secp256k1Schnorr'` to `Curve` in `src/types/MPC.ts`, map `SECP256K1_SCHNORR` in `curveFromMpcCurve` instead of throwing, and add the key to `_FILL_JOB` and `_LAST_PRESIG`. Verify: `tsc --noEmit` passes and `src/types/MPC.spec.ts` asserts the mapping.
- [ ] 2.2 Add `SignatureScheme` (`'ECDSA' | 'SCHNORR'`) and an optional `signature_scheme` on `FillPoolFn`'s argument; `fillRPool` sets `SCHNORR` for the Schnorr curve and `ECDSA` otherwise. Verify: a `computePresig.spec.ts` case where curve `Secp256k1Schnorr` with blockchain `BTC` reaches `fillPoolFn` with `SCHNORR` and the `mpc-lib` calls with `"Secp256k1Schnorr"`, and the existing cases pass without edits.
- [ ] 2.3 In `src/native/index.ts`, route `dh_init`, `fill_rpool`, `get_rpool_size` and `compute_presig` to WASM when the curve is `"Secp256k1Schnorr"` (design D3a). Verify: a unit test with the native module mocked, where a Schnorr call reaches WASM and an ECDSA call still reaches native.
- [ ] 2.4 Add the backend's `09_SCHNORR_VECTORS.json` (8 vectors) and a test through `src/native`: per vector, `fill_rpool` with `inputs.k*_c` as secrets and `server_dh_public` as publics, then `compute_presig` with the child key `{ public_key: p, client_secret_share: inputs.c }`; expect exactly `presig` and `r = k1`. Verify: the test passes against the real WASM module.

## 3. P2TR addresses

- [ ] 3.1 Add `bech32@^2` as a dependency (design D1). Verify: `yarn install` resolves and `tsc --noEmit` passes with an import of `bech32m` in `generateWallet.ts`.
- [ ] 3.2 Replace the `P2TR` error in `generateWalletAtPath` with a BIP-86 key-path address per design D1 (`bc1p…`, regtest `bcrt1p…` for `TestNet` and `LocalNet`). `publicKey` stays the 33-byte internal key and `privateKey` the untweaked key. Verify in `generateWallet.spec.ts`: the BIP-86 vector (address, internal x `cc8a4bc6…c115`, output x `a60869f0…684c`) and a regtest address; the existing `P2TR` error assertion is replaced.

## 4. Taproot child key

- [ ] 4.1 In `createExtraWalletChildKey`, replace the equals-the-blockchain-curve check with the design D3 table; split the untweaked private key on the given curve. Verify in `childKeys.spec.ts`: the P2TR happy path (the child key's `public_key` is the internal key, `createAPIKey` called with curve `Secp256k1Schnorr`), and `P2TR` with `Secp256k1`, `P2WPKH` with `Secp256k1Schnorr`, and Solana with `Secp256k1` each failing before any split.
- [ ] 4.2 Pin that `preSignWithChildKey` presigns with curve `Secp256k1Schnorr` and blockchain `BTC`, using the sighash as `messageHash` (design D4). Verify: a `childKeys.spec.ts` case with label `m/86'/0'/1'/0/0` where `computePresig` receives that curve and the child key's fields.

## 5. Docs and release

- [ ] 5.1 Update the README "Extra wallets" section (remove the Taproot caveat, add the P2TR flow and the Schnorr `signature_scheme` mapping for `fillPoolFn`) and sync the `wallet-derivation`, `mpc-child-keys` and `mpc-presigning` main specs. Verify: `openspec validate --specs` passes.
- [ ] 5.2 Run `yarn test:tests-only`-equivalent checks (`tsc --noEmit`, `tslint --project .`, `jest`) and the live-server `src/mpc/mpc.spec.integration.ts` for a P2TR create and presign. Verify: all pass.
