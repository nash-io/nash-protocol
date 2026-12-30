# Spec Delta

## MODIFIED Requirements

### Requirement: Map server curves to library curves
The library SHALL export a mapping from the server's `MpcCurve` values to its curves: `SECP256K1` to `Secp256k1`, `SECP256R1` to `Secp256r1`, `CURVE25519` to `Curve25519`, `SECP256K1_SCHNORR` to `Secp256k1Schnorr`.

#### Scenario: Known curve
- **WHEN** `CURVE25519` is mapped
- **THEN** the result is `Curve25519`

#### Scenario: Schnorr curve
- **WHEN** `SECP256K1_SCHNORR` is mapped
- **THEN** the result is `Secp256k1Schnorr`

### Requirement: Create an extra wallet's child key
Given the master seed, a server row's path, child key label, curve, blockchain, network, optional Bitcoin address type, and the blob's Paillier key, the library SHALL derive the wallet at the path, split its private key on the given curve under that Paillier key, and return the label, the child key and the wallet. For `P2TR` it SHALL split the untweaked private key and store the untweaked internal key as the child key's `public_key`. It SHALL NOT request a Paillier proof.

#### Scenario: Native SegWit extra wallet
- **WHEN** a child key is created for path `m/84'/0'/2'/0/0`, label `m/84'/0'/2'/0/0`, curve `Secp256k1`, `BTC`, type `P2WPKH`, with the blob's Paillier key
- **THEN** the result has label `m/84'/0'/2'/0/0`, a child key whose `address` and `public_key` are those of the wallet derived at that path, and no Paillier proof was requested

#### Scenario: Label differs from path
- **WHEN** a child key is created with path `m/44'/60'/0'/0/0` and label `m/44'/966'/0'/0/0`
- **THEN** the key is derived from the path and returned under the label

#### Scenario: Taproot extra wallet
- **WHEN** a child key is created for path `m/86'/0'/1'/0/0`, curve `Secp256k1Schnorr`, `BTC`, type `P2TR`, with the blob's Paillier key
- **THEN** the key is split on `Secp256k1Schnorr` from the untweaked private key, the child key's `address` is the `bc1p…` address, its `public_key` is the internal key, and no Paillier proof was requested

### Requirement: Reject a curve that does not fit the wallet
Creating a child key SHALL fail before any key split when the curve does not fit the wallet: `Curve25519` for Solana, `Secp256k1Schnorr` for Bitcoin `P2TR`, and `Secp256k1` for EVM chains and for Bitcoin `P2SH_P2WPKH` and `P2WPKH`.

#### Scenario: Solana with a secp256k1 curve
- **WHEN** a child key is created for `SOLANA` with curve `Secp256k1`
- **THEN** the call fails with an error and no key is split

#### Scenario: Taproot with an ECDSA curve
- **WHEN** a child key is created for `BTC` type `P2TR` with curve `Secp256k1`
- **THEN** the call fails with an error and no key is split

#### Scenario: Schnorr curve on SegWit
- **WHEN** a child key is created for `BTC` type `P2WPKH` with curve `Secp256k1Schnorr`
- **THEN** the call fails with an error and no key is split
