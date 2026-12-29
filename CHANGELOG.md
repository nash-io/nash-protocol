# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [5.1.1](https://github.com/nash-io/nash-protocol/compare/v5.1.0...v5.1.1) (2026-12-29)


### Bug Fixes

* **mpc:** sign transactions with more than 100 inputs: `fillRPool` requests its values in batches of at most 100, the limit of `dh_init`
* **mpc:** `computePresig` refills an empty pool before signing, so a transaction can have more inputs than the pool holds
* **mpc:** a failed pool fill no longer fails every later signature

## [5.1.0](https://github.com/nash-io/nash-protocol/compare/v5.0.28...v5.1.0) (2026-12-18)


### Features

* **signPayload:** `prepareTransactionFullPayload` signs the whole prepareTransaction payload as sent (`stableCanonicalString`), alongside the unchanged `prepareTransactionPayload` signature


### Security

* **deps:** `bitcoinjs-lib` 5.0.5 → 5.2.3 (critical advisory) and `bn.js` 5.1.1 → 5.2.5; the lockfile is regenerated, so transitive dependencies (`pbkdf2`, `bn.js` 4.x, `lodash`, …) take their latest patched versions
* **deps (dev):** jest 29, ts-jest 29, TypeScript 4.9 (class fields and catch variables kept as in 3.x), nyc 17, standard-version 9.5, typedoc 0.23
* `yarn audit`: 410 advisories (17 critical, 210 high) → 19 (15 moderate, 4 low), none high or critical. Left: `elliptic` (low, no patched release) and moderates in jest, nyc and typedoc internals

### [5.0.28](https://github.com/nash-io/nash-protocol/compare/v5.0.27...v5.0.28) (2026-12-04)


### Bug Fixes

* **native:** rebuild the mpc-wallet node binaries with per-key Paillier randomness

### [5.0.27](https://github.com/nash-io/nash-protocol/compare/v4.13.8...v5.0.27) (2026-09-04)


### Bug Fixes

* **deps:** remediate critical vulnerabilities ([795c428](https://github.com/nash-io/nash-protocol/commit/795c4283b8464209612f228657933e5215a7eaad))
* **deps:** remediate high vulnerabilities ([fc73567](https://github.com/nash-io/nash-protocol/commit/fc735671af834c0f654a50115eb62540987162d1))
* Copying of native modules to ./build/module ([8d78546](https://github.com/nash-io/nash-protocol/commit/8d78546e5de14f550acab4d60c4c2eb92816e15f))
* Update forceWasm implementation to dont import mpc-wallet-wasm in the re-export file ([4c11fd5](https://github.com/nash-io/nash-protocol/commit/4c11fd5ca7fbedee9b414943b1284818c9d8b87b))

### [4.14.1](https://github.com/nash-io/nash-protocol/compare/v4.13.7...v4.14.1) (2024-12-16)

### [5.0.25](https://github.com/nash-io/nash-protocol/compare/v5.0.24...v5.0.25) (2026-09-03)


### Security

* Update direct dependencies `crypto-js`, `lodash`, `node-fetch`, and `tiny-secp256k1` to secure versions.
* Refresh vulnerable transitive versions of `base-x`, `cipher-base`, `elliptic`, `handlebars`, `pbkdf2`, `secp256k1`, and `sha.js`.

### [5.0.24](https://github.com/nash-io/nash-protocol/compare/v5.0.22...v5.0.24) (2025-09-17)


### Bug Fixes

* Copying of native modules to ./build/module ([8d78546](https://github.com/nash-io/nash-protocol/commit/8d78546e5de14f550acab4d60c4c2eb92816e15f))
* Update forceWasm implementation to dont import mpc-wallet-wasm in the re-export file ([4c11fd5](https://github.com/nash-io/nash-protocol/commit/4c11fd5ca7fbedee9b414943b1284818c9d8b87b))

### [5.0.23](https://github.com/nash-io/nash-protocol/compare/v4.13.8...v5.0.23) (2025-07-23)

### [4.14.1](https://github.com/nash-io/nash-protocol/compare/v4.13.7...v4.14.1) (2024-12-16)

### [5.0.22](https://github.com/nash-io/nash-protocol/compare/v4.13.8...v5.0.22) (2025-04-15)

### [4.14.1](https://github.com/nash-io/nash-protocol/compare/v4.13.7...v4.14.1) (2024-12-16)

### [5.0.21](https://github.com/nash-io/nash-protocol/compare/v5.0.20...v5.0.21) (2025-04-09)

### [5.0.20](https://github.com/nash-io/nash-protocol/compare/v5.0.18...v5.0.20) (2025-04-07)

### [5.0.19](https://github.com/nash-io/nash-protocol/compare/v5.0.18...v5.0.19) (2025-04-07)

### [5.0.18](https://github.com/nash-io/nash-protocol/compare/v5.0.17...v5.0.18) (2025-04-07)

### [5.0.17](https://github.com/nash-io/nash-protocol/compare/v5.0.16...v5.0.17) (2025-04-07)

### [5.0.16](https://github.com/nash-io/nash-protocol/compare/v5.0.15...v5.0.16) (2025-04-07)

### [5.0.15](https://github.com/nash-io/nash-protocol/compare/v5.0.14...v5.0.15) (2025-04-07)

### [5.0.14](https://github.com/nash-io/nash-protocol/compare/v5.0.13...v5.0.14) (2025-04-07)

### [5.0.13](https://github.com/nash-io/nash-protocol/compare/v5.0.12...v5.0.13) (2025-04-07)

### [5.0.12](https://github.com/nash-io/nash-protocol/compare/v5.0.11...v5.0.12) (2025-04-07)

### [5.0.11](https://github.com/nash-io/nash-protocol/compare/v5.0.10...v5.0.11) (2025-04-01)

### [5.0.10](https://github.com/nash-io/nash-protocol/compare/v5.0.9...v5.0.10) (2025-04-01)

### [5.0.9](https://github.com/nash-io/nash-protocol/compare/v5.0.8...v5.0.9) (2025-04-01)

### [5.0.8](https://github.com/nash-io/nash-protocol/compare/v5.0.7...v5.0.8) (2025-04-01)

### [5.0.7](https://github.com/nash-io/nash-protocol/compare/v5.0.6...v5.0.7) (2025-03-31)

### [5.0.6](https://github.com/nash-io/nash-protocol/compare/v5.0.5...v5.0.6) (2025-03-31)

### [5.0.5](https://github.com/nash-io/nash-protocol/compare/v5.0.4...v5.0.5) (2025-03-07)

### [5.0.4](https://github.com/nash-io/nash-protocol/compare/v5.0.3...v5.0.4) (2025-03-07)

### [5.0.3](https://github.com/nash-io/nash-protocol/compare/v5.0.2...v5.0.3) (2025-03-06)

### [5.0.2](https://github.com/nash-io/nash-protocol/compare/v5.0.1...v5.0.2) (2025-03-06)

### [5.0.1](https://github.com/nash-io/nash-protocol/compare/v4.13.8...v5.0.1) (2025-02-28)

### [4.13.9](https://github.com/nash-io/nash-protocol/compare/v4.13.7...v4.13.9) (2025-02-19)

### [4.13.7](https://github.com/nash-io/nash-protocol/compare/v4.13.5...v4.13.7) (2024-09-23)

### [4.13.5](https://github.com/nash-io/nash-protocol/compare/v4.13.3...v4.13.5) (2024-08-02)

### [4.13.3](https://github.com/nash-io/nash-protocol/compare/v4.13.1...v4.13.3) (2024-08-02)

### [4.13.1](https://github.com/nash-io/nash-protocol/compare/v4.12.1...v4.13.1) (2024-07-31)

### [4.12.1](https://github.com/nash-io/nash-protocol/compare/v4.11.21...v4.12.1) (2024-07-08)

### [4.11.21](https://github.com/nash-io/nash-protocol/compare/v4.11.19...v4.11.21) (2024-05-22)

### [4.11.19](https://github.com/nash-io/nash-protocol/compare/v4.11.17...v4.11.19) (2024-02-23)

### [4.11.17](https://github.com/nash-io/nash-protocol/compare/v4.11.15...v4.11.17) (2024-02-23)

### [4.11.15](https://github.com/nash-io/nash-protocol/compare/v4.11.13...v4.11.15) (2024-02-22)

### [4.11.13](https://github.com/nash-io/nash-protocol/compare/v4.11.11...v4.11.13) (2024-01-24)

### [4.11.11](https://github.com/nash-io/nash-protocol/compare/v4.11.9...v4.11.11) (2023-11-29)

### [4.11.9](https://github.com/nash-io/nash-protocol/compare/v4.11.5...v4.11.9) (2023-11-20)

### [4.11.7](https://github.com/nash-io/nash-protocol/compare/v4.11.5...v4.11.7) (2023-10-23)

### [4.11.5](https://github.com/nash-io/nash-protocol/compare/v4.11.3...v4.11.5) (2023-09-19)

### [4.11.3](https://github.com/nash-io/nash-protocol/compare/v4.11.1...v4.11.3) (2023-09-19)

### [4.11.1](https://github.com/nash-io/nash-protocol/compare/v4.10.5...v4.11.1) (2023-09-18)

### [4.10.5](https://github.com/nash-io/nash-protocol/compare/v4.10.3...v4.10.5) (2023-05-22)

### [4.10.3](https://github.com/nash-io/nash-protocol/compare/v4.10.1...v4.10.3) (2023-05-22)

### [4.10.1](https://github.com/nash-io/nash-protocol/compare/v4.9.9...v4.10.1) (2023-05-19)

### [4.9.9](https://github.com/nash-io/nash-protocol/compare/v4.9.7...v4.9.9) (2023-02-21)

### [4.9.7](https://github.com/nash-io/nash-protocol/compare/v4.9.5...v4.9.7) (2022-12-14)

### [4.9.5](https://github.com/nash-io/nash-protocol/compare/v4.9.3...v4.9.5) (2022-12-05)

### [4.9.3](https://github.com/nash-io/nash-protocol/compare/v4.9.0...v4.9.3) (2022-12-05)

## [4.9.0](https://github.com/nash-io/nash-protocol/compare/v4.8.1...v4.9.0) (2022-07-28)


### Features

* use blockchain parameter in relevant generateWallet occurrences ([8282e2f](https://github.com/nash-io/nash-protocol/commit/8282e2feeb8ec6e0c06d61eef48d48617977e8ff))
* **neo3:** add types ([dedb856](https://github.com/nash-io/nash-protocol/commit/dedb856cd9b550cdd8bde7e1d4b1c5b6b62ea215))


### Bug Fixes

* **generateWallet:** remove NEO3 case ([120e962](https://github.com/nash-io/nash-protocol/commit/120e9623fadb8ba7d549560abf4c7c1c04eb7039))

### [4.8.1](https://github.com/nash-io/nash-protocol/compare/v4.7.2...v4.8.1) (2022-07-15)

### [4.7.2](https://github.com/nash-io/nash-protocol/compare/v4.7.0...v4.7.2) (2022-02-08)

## [4.7.0](https://github.com/nash-io/nash-protocol/compare/v4.5.12...v4.7.0) (2022-01-13)


### Features

* support polygon (matic) ([e1096cf](https://github.com/nash-io/nash-protocol/commit/e1096cf6b106331123f8f666261652b007b3ad72))


### Bug Fixes

* set cointype as 966 ([641da4e](https://github.com/nash-io/nash-protocol/commit/641da4eb101fd00677452b02360582d9051db7e4))

## [4.6.0](https://github.com/nash-io/nash-protocol/compare/v4.5.12...v4.6.0) (2022-01-13)


### Features

* support polygon (matic) ([e1096cf](https://github.com/nash-io/nash-protocol/commit/e1096cf6b106331123f8f666261652b007b3ad72))


### Bug Fixes

* set cointype as 966 ([641da4e](https://github.com/nash-io/nash-protocol/commit/641da4eb101fd00677452b02360582d9051db7e4))

### [4.5.12](https://github.com/nash-io/nash-protocol/compare/v4.5.10...v4.5.12) (2021-12-02)

### [4.5.10](https://github.com/nash-io/nash-protocol/compare/v4.5.8...v4.5.10) (2021-12-02)

### [4.5.8](https://github.com/nash-io/nash-protocol/compare/v4.5.6...v4.5.8) (2021-10-14)

### [4.5.6](https://github.com/nash-io/nash-protocol/compare/v4.5.4...v4.5.6) (2021-10-12)

### [4.5.4](https://github.com/nash-io/nash-protocol/compare/v4.5.1...v4.5.4) (2021-09-27)

### [4.5.1](https://github.com/nash-io/nash-protocol/compare/v4.3.3...v4.5.1) (2021-09-24)

### [4.3.3](https://github.com/nash-io/nash-protocol/compare/v4.3.1...v4.3.3) (2021-09-07)

### [4.3.1](https://github.com/nash-io/nash-protocol/compare/v4.0.15...v4.3.1) (2021-07-05)

### [4.2.2](https://github.com/nash-io/nash-protocol/compare/v4.2.0...v4.2.2) (2021-06-02)

## [4.2.0](https://github.com/nash-io/nash-protocol/compare/v4.0.11...v4.2.0) (2021-06-02)


### Features

* generate AVAXC APIKeys ([453adb3](https://github.com/nash-io/nash-protocol/commit/453adb31acb53f157d4807cf138bbec86253482f))


### Bug Fixes

* **utils/blockchain:** check blockchainSignatures before using it ([86e45fd](https://github.com/nash-io/nash-protocol/commit/86e45fdd07b1836668fe995f8704beb65c2e68ae))

### [4.1.5](https://github.com/nash-io/nash-protocol/compare/v4.1.3...v4.1.5) (2021-05-27)

### [4.1.3](https://github.com/nash-io/nash-protocol/compare/v4.0.9...v4.1.3) (2021-05-27)


### Bug Fixes

* **types/MPC:** include AVAXC; make it optional in APIKey ([a5adce3](https://github.com/nash-io/nash-protocol/commit/a5adce31f40ce1f326cd22a2ccc72649f2c18f87))

### [4.1.1](https://github.com/nash-io/nash-protocol/compare/v4.0.9...v4.1.1) (2021-05-26)


### Bug Fixes

* **utils/blockchain:** check blockchainSignatures before using it ([86e45fd](https://github.com/nash-io/nash-protocol/commit/86e45fdd07b1836668fe995f8704beb65c2e68ae))


## [4.1.0](https://github.com/nash-io/nash-protocol/compare/v4.0.11...v4.1.0) (2021-06-09)


### Features

* generate AVAXC APIKeys ([453adb3](https://github.com/nash-io/nash-protocol/commit/453adb31acb53f157d4807cf138bbec86253482f))

* **utils/blockchain:** check blockchainSignatures before using it ([86e45fd](https://github.com/nash-io/nash-protocol/commit/86e45fdd07b1836668fe995f8704beb65c2e68ae))

### [4.0.15](https://github.com/nash-io/nash-protocol/compare/v4.1.0...v4.0.15) (2021-06-14)

### [4.0.11](https://github.com/nash-io/nash-protocol/compare/v4.0.9...v4.0.11) (2021-05-11)

### [4.0.9](https://github.com/nash-io/nash-protocol/compare/v4.0.7...v4.0.9) (2021-03-04)

### [3.3.21](https://github.com/nash-io/nash-protocol/compare/v4.0.1...v3.3.21) (2020-12-16)

### [4.0.7](https://github.com/nash-io/nash-protocol/compare/v4.0.1...v4.0.7) (2021-01-26)

### [4.0.5](https://github.com/nash-io/nash-protocol/compare/v4.0.3...v4.0.5) (2021-01-21)

### [4.0.3](https://github.com/nash-io/nash-protocol/compare/v4.0.1...v4.0.3) (2021-01-21)

### [4.0.1](https://github.com/nash-io/nash-protocol/compare/v3.3.24...v4.0.1) (2020-12-15)

### [3.3.24](https://github.com/nash-io/nash-protocol/compare/v3.3.14...v3.3.24) (2020-12-15)

### [3.3.14](https://github.com/nash-io/nash-protocol/compare/v3.3.11...v3.3.14) (2020-11-24)

### [3.3.21](https://github.com/nash-io/nash-protocol/compare/v3.3.11...v3.3.21) (2020-12-16)

### [3.3.11](https://github.com/nash-io/nash-protocol/compare/v3.4.7...v3.3.11) (2020-08-11)

### [3.3.7](https://github.com/nash-io/nash-protocol/compare/v3.3.5...v3.3.7) (2020-07-16)

### [3.3.5](https://github.com/nash-io/nash-protocol/compare/v3.3.3...v3.3.5) (2020-07-10)

### [3.3.3](https://github.com/nash-io/nash-protocol/compare/v3.3.1...v3.3.3) (2020-07-09)

### [3.3.1](https://github.com/nash-io/nash-protocol/compare/v3.2.29...v3.3.1) (2020-07-07)

### [3.2.29](https://github.com/nash-io/nash-protocol/compare/v3.2.27...v3.2.29) (2020-06-24)

### [3.2.27](https://github.com/nash-io/nash-protocol/compare/v3.2.25...v3.2.27) (2020-06-23)

### [3.2.25](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.23...v3.2.25) (2020-06-22)

### [3.2.23](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.21...v3.2.23) (2020-05-15)

### [3.2.21](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.15...v3.2.21) (2020-05-15)

### [3.2.19](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.15...v3.2.19) (2020-05-15)

### [3.2.17](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.13...v3.2.17) (2020-05-07)

### [3.2.15](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.13...v3.2.15) (2020-05-07)

### [3.2.13](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.11...v3.2.13) (2020-05-06)

### [3.2.11](https://gitlab.com/nash-io-public/nash-protocol/compare/v3.2.7...v3.2.11) (2020-05-04)

### 3.2.7 (2020-04-10)

### [3.2.5](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.2.3...v3.2.5) (2020-04-01)

### [3.2.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.2.1...v3.2.3) (2020-03-30)

### [0.5.4](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v0.5.2...v0.5.4) (2020-03-24)

### [0.5.2](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.32...v0.5.2) (2020-03-23)

### [3.2.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.32...v3.2.1) (2020-03-23)

### [3.1.43](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.1.41...v3.1.43) (2020-02-18)

### [3.1.41](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.1.3...v3.1.41) (2020-02-18)

### [3.1.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.1.1...v3.1.3) (2020-02-13)

### [3.1.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.30...v3.1.1) (2020-02-13)

### [0.4.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v0.4.1...v0.4.3) (2020-03-16)

### [0.4.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v0.3.1...v0.4.1) (2020-03-16)

### [0.3.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.32...v0.3.1) (2020-03-13)

### [0.2.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v0.2.1...v0.2.3) (2020-03-02)

### [0.2.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.32...v0.2.1) (2020-03-02)

### [3.1.43](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.1.41...v3.1.43) (2020-02-18)

### [3.1.41](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.1.3...v3.1.41) (2020-02-18)

### [3.1.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.1.1...v3.1.3) (2020-02-13)

### [3.1.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.30...v3.1.1) (2020-02-13)

### [3.0.32](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.30...v3.0.32) (2020-02-18)

### [3.0.30](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.28...v3.0.30) (2020-02-12)

### [3.0.28](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.26...v3.0.28) (2020-02-12)

### [3.0.26](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.22...v3.0.26) (2020-02-03)

### [3.0.24](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.22...v3.0.24) (2020-01-07)

### [3.0.22](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.19...v3.0.22) (2019-12-19)

### [3.0.19](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.17...v3.0.19) (2019-12-13)

### [3.0.17](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.15...v3.0.17) (2019-12-12)

### [3.0.15](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.13...v3.0.15) (2019-12-12)

### [3.0.13](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.11...v3.0.13) (2019-12-11)

### [3.0.11](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.7...v3.0.11) (2019-12-09)

### [3.0.9](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.7...v3.0.9) (2019-12-09)

### [3.0.7](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.5...v3.0.7) (2019-11-11)

### [3.0.5](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.3...v3.0.5) (2019-10-29)

### [3.0.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v3.0.1...v3.0.3) (2019-10-29)

<a name="3.0.0"></a>

# [3.0.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.26...v3.0.0) (2019-10-15)

### Bug Fixes

- `minTradeIncrementA` => `minTradeIncrement` ([7d0a77f](https://gitlab.com/nash-io/frontend/nash-protocol/commit/7d0a77f)), closes [#50](https://gitlab.com/nash-io/frontend/nash-protocol/issues/50)

### Features

- Add account order subscription payload ([c2ae3c7](https://gitlab.com/nash-io/frontend/nash-protocol/commit/c2ae3c7))

### BREAKING CHANGES

- When initializing, `minTradeIncrement` should be passed
  instead of `minTradeIncrementA`.

<a name="2.2.2"></a>

## [2.2.2](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.26...v2.2.2) (2019-09-30)

No code changes. Update documentation.

<a name="2.2.1"></a>

## [2.2.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.31...v2.2.1) (2019-09-09)

<a name="2.1.31"></a>

## [2.1.31](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.26...v2.1.31) (2019-08-29)

<a name="2.1.28"></a>

## [2.1.28](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.26...v2.1.28) (2019-08-28)

<a name="2.1.26"></a>

## [2.1.26](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.24...v2.1.26) (2019-08-22)

<a name="2.1.24"></a>

## [2.1.24](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.22...v2.1.24) (2019-08-22)

<a name="2.1.20"></a>

## [2.1.20](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.18...v2.1.20) (2019-08-22)

<a name="2.1.18"></a>

## [2.1.18](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.17...v2.1.18) (2019-08-22)

<a name="2.1.17"></a>

## [2.1.17](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.15...v2.1.17) (2019-08-20)

<a name="2.1.15"></a>

## [2.1.15](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.13...v2.1.15) (2019-08-20)

<a name="2.1.13"></a>

## [2.1.13](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.11...v2.1.13) (2019-08-20)

<a name="2.1.22"></a>

## [2.1.22](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.11...v2.1.22) (2019-08-22)

<a name="2.1.17"></a>

## [2.1.17](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.15...v2.1.17) (2019-08-20)

<a name="2.1.15"></a>

## [2.1.15](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.13...v2.1.15) (2019-08-20)

<a name="2.1.13"></a>

## [2.1.13](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.11...v2.1.13) (2019-08-20)

<a name="2.1.11"></a>

## [2.1.11](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.6...v2.1.11) (2019-08-19)

### Features

- expose createTimestamp as export ([ab14794](https://gitlab.com/nash-io/frontend/nash-protocol/commit/ab14794))

<a name="2.1.10"></a>

## [2.1.10](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.8...v2.1.10) (2019-08-19)

<a name="2.1.8"></a>

## [2.1.8](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.19...v2.1.8) (2019-08-19)

<a name="2.1.6"></a>

## [2.1.6](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.4...v2.1.6) (2019-08-18)

<a name="2.1.4"></a>

## [2.1.4](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.1...v2.1.4) (2019-08-18)

<a name=""></a>

# [](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.1.1...v) (2019-08-18)

<a name="2.1.1"></a>

## [2.1.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.19...v2.1.1) (2019-08-17)

<a name="2.0.19"></a>

## [2.0.19](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.17...v2.0.19) (2019-08-16)

<a name="2.0.17"></a>

## [2.0.17](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.15...v2.0.17) (2019-08-16)

<a name="2.0.15"></a>

## [2.0.15](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.13...v2.0.15) (2019-08-16)

<a name="2.0.13"></a>

## [2.0.13](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.11...v2.0.13) (2019-08-16)

<a name="2.0.11"></a>

## [2.0.11](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.9...v2.0.11) (2019-08-16)

<a name="2.0.9"></a>

## [2.0.9](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.7...v2.0.9) (2019-08-15)

<a name="2.0.7"></a>

## [2.0.7](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.5...v2.0.7) (2019-08-15)

<a name="2.0.5"></a>

## [2.0.5](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.3...v2.0.5) (2019-08-15)

<a name="2.0.3"></a>

## [2.0.3](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v2.0.1...v2.0.3) (2019-08-15)

<a name="2.0.1"></a>

## [2.0.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.7.4...v2.0.1) (2019-08-15)

<a name="1.7.8"></a>

## [1.7.8](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.7.6...v1.7.8) (2019-06-24)

<a name="1.7.6"></a>

## [1.7.6](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.7.4...v1.7.6) (2019-06-24)

<a name="1.7.4"></a>

## [1.7.4](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.7.0...v1.7.4) (2019-06-04)

### Bug Fixes

- **signPayload:** deeply snake case keys for nested params ([ccc04a0](https://gitlab.com/nash-io/frontend/nash-protocol/commit/ccc04a0))

<a name="1.7.1"></a>

## [1.7.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.7.0...v1.7.1) (2019-03-12)

### Bug Fixes

- **signPayload:** deeply snake case keys for nested params ([ccc04a0](https://gitlab.com/nash-io/frontend/nash-protocol/commit/ccc04a0))

<a name="1.7.0"></a>

# [1.7.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.6.0...v1.7.0) (2019-03-09)

### Features

- **signPayload:** Add functionality to sign non-blockchain payloads ([2157bca](https://gitlab.com/nash-io/frontend/nash-protocol/commit/2157bca))

<a name="1.6.0"></a>

# [1.6.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.5.0...v1.6.0) (2019-02-12)

### Features

- **validateMnemonic:** implemented ([3002d53](https://gitlab.com/nash-io/frontend/nash-protocol/commit/3002d53))

<a name="1.5.0"></a>

# [1.5.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.3.0...v1.5.0) (2019-02-12)

### Features

- **mnemonicToSecretKey:** Implemented ([e2a2104](https://gitlab.com/nash-io/frontend/nash-protocol/commit/e2a2104))

<a name="1.3.0"></a>

# [1.3.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.2.2...v1.3.0) (2019-02-11)

### Features

- **getHKDFKeysFromPassword:** Add salt to HKDF ([66fddba](https://gitlab.com/nash-io/frontend/nash-protocol/commit/66fddba))

<a name="1.2.2"></a>

## [1.2.2](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.2.1...v1.2.2) (2018-12-13)

<a name="1.2.1"></a>

## [1.2.1](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.2.0...v1.2.1) (2018-12-08)

### Bug Fixes

- fix type exports ([34f0d33](https://gitlab.com/nash-io/frontend/nash-protocol/commit/34f0d33))

<a name="1.3.0"></a>

# [1.3.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.0.1...v1.3.0) (2018-12-07)

### Bug Fixes

- **scrypt:** Undo 2^14 => 2^20 for now ([8a283c7](https://gitlab.com/nash-io/frontend/nash-protocol/commit/8a283c7))

### Features

- **signing:** Implement sign, sigVerify ([ffd0452](https://gitlab.com/nash-io/frontend/nash-protocol/commit/ffd0452))
- **stringify:** Serialize as base64 instead of hex ([1fd40f9](https://gitlab.com/nash-io/frontend/nash-protocol/commit/1fd40f9))
- bufferize() ([67f26ec](https://gitlab.com/nash-io/frontend/nash-protocol/commit/67f26ec))

<a name="1.1.0"></a>

# [1.1.0](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.0.1...v1.1.0) (2018-11-29)

### Bug Fixes

- **scrypt:** Undo 2^14 => 2^20 for now ([8a283c7](https://gitlab.com/nash-io/frontend/nash-protocol/commit/8a283c7))

### Features

- **signing:** Implement sign, sigVerify ([ffd0452](https://gitlab.com/nash-io/frontend/nash-protocol/commit/ffd0452))

<a name="1.0.2"></a>

## [1.0.2](https://gitlab.com/nash-io/frontend/nash-protocol/compare/v1.0.1...v1.0.2) (2018-11-27)

### Bug Fixes

- **scrypt:** Undo 2^14 => 2^20 for now ([8a283c7](https://gitlab.com/nash-io/frontend/nash-protocol/commit/8a283c7))

<a name="1.0.1"></a>

## 1.0.1 (2018-11-16)
