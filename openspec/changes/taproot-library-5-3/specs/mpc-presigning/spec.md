# Spec Delta

## ADDED Requirements

### Requirement: Schnorr nonce pool
Nonce pool fills for the `Secp256k1Schnorr` curve SHALL tell the server the signature scheme `SCHNORR`; fills for every other curve SHALL send `ECDSA`, as before. The Schnorr pool SHALL be separate from the ECDSA pool of the same blockchain.

#### Scenario: Schnorr fill
- **WHEN** a presignature is computed with curve `Secp256k1Schnorr` and blockchain `BTC`, and the pool needs filling
- **THEN** the fill request carries `SCHNORR` and blockchain `BTC`, and the nonce secrets and publics are generated on `Secp256k1Schnorr`

#### Scenario: ECDSA fill unchanged
- **WHEN** a presignature is computed for `BTC` without a curve and the pool needs filling
- **THEN** the fill request carries `ECDSA` and the `Secp256k1` pool is used

### Requirement: Schnorr runs on every platform
Schnorr operations (nonce generation, pool fill, pool size and presigning) SHALL run on every platform the library supports, including platforms whose native MPC binding has no Schnorr support. ECDSA and EdDSA operations SHALL keep their current routing.

#### Scenario: Schnorr on a native platform
- **WHEN** a Schnorr presignature is computed on a platform that has a native MPC binding
- **THEN** it is computed with the WASM module

#### Scenario: ECDSA keeps native routing
- **WHEN** an ECDSA presignature is computed on the same platform
- **THEN** it is computed with the native binding as before

### Requirement: Presign with a Taproot child key
Presigning with a child key on `Secp256k1Schnorr` SHALL use the given 32-byte message (the BIP-341 sighash) as is, not hashed, and return the pool key as `r` and the client's presignature share as `signature`.

#### Scenario: Taproot child key
- **GIVEN** a blob with a child key under `m/86'/0'/1'/0/0`
- **WHEN** a sighash is presigned with that label, curve `Secp256k1Schnorr`, blockchain `BTC`
- **THEN** the presignature is computed on `Secp256k1Schnorr` from that child key's client share, internal public key and the blob's Paillier key, and the result is `{ blockchain: 'BTC', r, signature }`
