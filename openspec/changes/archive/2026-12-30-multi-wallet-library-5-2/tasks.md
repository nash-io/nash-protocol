# Tasks

Run tests with `npx jest --no-watchman <spec file>`. The type check is `./node_modules/.bin/tsc -p tsconfig.json --noEmit` and lint is `npx tslint --project .`. Specs that touch `src/mpc-lib` mock it, as `src/mpc/computePresig.spec.ts` does.

## 1. Wallet derivation at a path

- [x] 1.1 Add `BitcoinAddressType` (`'P2SH_P2WPKH' | 'P2WPKH' | 'P2TR'`) and `generateWalletAtPath(masterSeed, path, blockchain, net?, bitcoinAddressType?)` to `src/generateWallet/generateWallet.ts` per design D1 and D2: path regex, `bip32` `derivePath`, `generateWalletForCoinType` for EVM and Solana, new P2SH-P2WPKH / P2WPKH branch for BTC, errors for P2TR, a missing BTC address type, NEO/NEO3 and malformed paths. Verify with `tsc --noEmit`.
- [x] 1.2 Add tests to `src/generateWallet/generateWallet.spec.ts` for every `wallet-derivation` scenario: the BIP-84 and BIP-49 vectors from the `abandon … about` mnemonic, the ETH-index-0 and BTC-index-1 equalities with `generateWallet`, Polygon at `m/44'/60'/2'/0/0` equal to ETH, a Solana extra wallet, and each error case. Verify the spec file passes and the existing tests in it pass without edits.

## 2. Curve mapping and key blob types

- [x] 2.1 Add `MpcCurve` (`'SECP256K1' | 'SECP256R1' | 'CURVE25519' | 'SECP256K1_SCHNORR'`) and `curveFromMpcCurve` to `src/types/MPC.ts`, throwing "Taproot is not supported yet" for `SECP256K1_SCHNORR`. Widen `APIKey.child_keys` with `[label: string]: ChildKey | undefined`, keeping the typed `BIP44` entries. Verify `tsc --noEmit` passes with no edits to existing call sites.
- [x] 2.2 Test `curveFromMpcCurve` for all four values in a new `src/types/MPC.spec.ts`, and verify it passes.

## 3. Child keys and the stored Paillier key

- [x] 3.1 Add `paillierPk?: PallierPK` to `CreateApiKeyParams` and to `createAPIKey`. When given, use `init_api_childkey_creator_with_verified_paillier` and never read or write the process cache (design D4). Extend `src/mpc/createAPIKey.spec.ts`: a stored key skips `generateProofFn`, and a later call without a key still uses the first verified key. Verify the spec passes.
- [x] 3.2 Add `paillierPk?: PallierPK` to `GenerateApiKeysParams`. `generateAPIKeys` returns it as `paillier_pk` when given, and creates the Solana wallet and `Curve25519` child key under `BIP44.SOLANA` only when `walletIndices.solana` is defined (design D7). Add a JSDoc line saying that regenerating into an existing blob must pass `apiKey.paillier_pk`. Test both Solana cases and the stored-key case in a new `src/mpc/generateAPIKeys.spec.ts` with `src/mpc-lib` mocked, and verify it passes.
- [x] 3.3 Add `createExtraWalletChildKey` in `src/mpc/childKeys.ts` (design D3 and D5): derive with `generateWalletAtPath`, check `curve === BlockchainCurve[blockchain]`, split with `createAPIKey({ secret, curve, paillierPk })`, return `{ label, childKey, wallet }`. Test the native SegWit case, the label-differs-from-path case, the curve mismatch, and that no proof is requested, in `src/mpc/childKeys.spec.ts`. Verify it passes.
- [x] 3.4 Add `mergeChildKeys` to `src/mpc/childKeys.ts` (design D6). Test that regenerated main keys keep an extra label and that `undefined` update entries delete nothing. Verify the spec passes.

## 4. Presigning

- [x] 4.1 Add `curve?: Curve` to `FillRPoolParams` and `ComputePresigParams`, resolve it once in `computePresig`, `fillRPool`, `fillRPoolIfNeeded` and `getDhPoolSize`, and pass the resolved curve to every `mpc-lib` call and to the `_FILL_JOB` / `_LAST_PRESIG` keys (design D8). Add a case to `src/mpc/computePresig.spec.ts` where `curve: 'Curve25519'` with blockchain `BTC` reaches `dh_init` and `compute_presig` as `"Curve25519"`. Verify the existing cases in that file pass without edits.
- [x] 4.2 Add `preSignWithChildKey` in `src/mpc/childKeys.ts` (design D9). Test an extra-label presign (the `SignKey` passed to `compute_presig` holds that child key's fields and the blob's `paillier_pk`) and the missing-label error with no pool value used. Verify the spec passes.
- [x] 4.3 Add optional `payload`, `publicKey` and `serverSecretShareEncrypted` to `SignedTransactionElement`, and a `Blockchain.SOLANA` case in `presignTransactionDigestsForIterateTransaction` that uses `preSignWithChildKey` on `payload` and pads an odd-length encrypted share (design D10). Test a Solana element, the odd-length share, a missing Solana child key, and an unchanged BTC element, in a new `src/signPayload/presignIterate.spec.ts`. Verify it passes.

## 5. Exports and documentation

- [x] 5.1 Export `curveFromMpcCurve`, `MpcCurve`, `createExtraWalletChildKey`, `mergeChildKeys` and `preSignWithChildKey` from `src/index.ts` (`generateWalletAtPath` and `BitcoinAddressType` already flow through `export * from './generateWallet'`). Verify `tsc --noEmit` and `yarn build:main` succeed and `build/main/index.d.ts` lists the new names.
- [x] 5.2 Add an "Extra wallets" section to `README.md`: derive with `generateWalletAtPath` from the server's `walletDerivationPaths` row, create the child key with `createExtraWalletChildKey` under `apiKey.paillier_pk`, write it with `mergeChildKeys`, presign with `preSignWithChildKey`, and regenerate main keys with `generateAPIKeys({ …, paillierPk: apiKey.paillier_pk })` followed by a merge. Verify every function named there is exported (task 5.1).

## 6. Integration check

- [x] 6.1 Run `yarn test:tests-only` (lint, type check, all unit tests) and verify it passes. `src/mpc/mpc.spec.integration.ts` needs a live server and is not part of this check.

## Workflow follow-up

- Release as 5.2.0 with `yarn version` (standard-version) after review, together with commit `552b21f`.
- Tell the backend 5.2.0 is out: the dashboard worker (`rails_api_key_worker.ts`) can drop its own Solana child key, and the stage-2 gate "every SDK client on ≥ 5.2.0" can start counting.
- Archive this change after release.
