# mpc-child-keys Specification

## Purpose

Creates the MPC child keys that split each wallet key between client and server, stores them by label in the account's key blob, and keeps every child key of a blob under the blob's Paillier key.

## Requirements

### Requirement: Map server curves to library curves
The library SHALL export a mapping from the server's `MpcCurve` values to its curves: `SECP256K1` to `Secp256k1`, `SECP256R1` to `Secp256r1`, `CURVE25519` to `Curve25519`. `SECP256K1_SCHNORR` SHALL be refused with an error until Taproot signing is supported.

#### Scenario: Known curve
- **WHEN** `CURVE25519` is mapped
- **THEN** the result is `Curve25519`

#### Scenario: Schnorr curve
- **WHEN** `SECP256K1_SCHNORR` is mapped
- **THEN** the call fails with an error stating that Taproot is not supported yet

### Requirement: Create an extra wallet's child key
Given the master seed, a server row's path, child key label, curve, blockchain, network, optional Bitcoin address type, and the blob's Paillier key, the library SHALL derive the wallet at the path, split its private key on the given curve under that Paillier key, and return the label, the child key and the wallet. It SHALL NOT request a Paillier proof.

#### Scenario: Native SegWit extra wallet
- **WHEN** a child key is created for path `m/84'/0'/2'/0/0`, label `m/84'/0'/2'/0/0`, curve `Secp256k1`, `BTC`, type `P2WPKH`, with the blob's Paillier key
- **THEN** the result has label `m/84'/0'/2'/0/0`, a child key whose `address` and `public_key` are those of the wallet derived at that path, and no Paillier proof was requested

#### Scenario: Label differs from path
- **WHEN** a child key is created with path `m/44'/60'/0'/0/0` and label `m/44'/966'/0'/0/0`
- **THEN** the key is derived from the path and returned under the label

### Requirement: Reject a curve that does not fit the wallet
Creating a child key SHALL fail before any key split when the curve does not fit the blockchain: `Curve25519` for Solana, `Secp256k1` for EVM chains and for Bitcoin `P2SH_P2WPKH` and `P2WPKH`.

#### Scenario: Solana with a secp256k1 curve
- **WHEN** a child key is created for `SOLANA` with curve `Secp256k1`
- **THEN** the call fails with an error and no key is split

### Requirement: Reuse the stored Paillier key
Child key creation SHALL accept an existing Paillier key. When one is given, it SHALL be used without a proof, for that call only, and SHALL NOT change the key that later calls without one use. Without one, the first call in a process SHALL fetch and verify a proof as before.

#### Scenario: Stored key does not leak into new blobs
- **GIVEN** a process whose first verified Paillier key is A
- **WHEN** a child key is created with stored key B, and then another without a key
- **THEN** the first uses B, and the second uses A

#### Scenario: Regenerating main keys into an existing blob
- **WHEN** main-wallet API keys are generated with the blob's Paillier key
- **THEN** every child key is created under that key, the result's `paillier_pk` is that key, and no proof is requested

### Requirement: Merge child keys into a blob
Merging SHALL return a blob that has every label of the current blob, with the labels of the update replaced or added, and the current blob's Paillier key and payload signing keys unchanged.

#### Scenario: Main keys regenerated
- **GIVEN** a blob with main labels and the extra label `m/84'/0'/1'/0/0`
- **WHEN** it is merged with newly generated main child keys
- **THEN** the result has the new main child keys and still has `m/84'/0'/1'/0/0` unchanged

### Requirement: Solana child key in API keys
Generating API keys SHALL also create the Solana main wallet's child key on `Curve25519`, stored under the Solana main label `m/44'/501'/0'/0/0`, when a Solana wallet index is given. Without a Solana index, the result SHALL have no Solana child key.

#### Scenario: Solana index given
- **WHEN** API keys are generated with `walletIndices.solana = 0`
- **THEN** `child_keys["m/44'/501'/0'/0/0"]` holds the address and public key of the Solana wallet at index 0 and a client share and encrypted server share created on `Curve25519`

#### Scenario: No Solana index
- **WHEN** API keys are generated without `walletIndices.solana`
- **THEN** the result has no Solana child key and the other child keys are as before
