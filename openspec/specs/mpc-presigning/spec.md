# mpc-presigning Specification

## Purpose

Computes the client's half of an MPC signature (a presignature and its pool value `r`) for a child key on its curve, and presigns the transaction elements the server prepares for Rails API and SDK transfers.

## Requirements

### Requirement: Curve chosen by the caller
Presigning and the nonce pool functions SHALL accept an optional curve. When given, it SHALL select the pool and the signing curve. When omitted, the curve SHALL be the blockchain's curve, so existing calls behave as before.

#### Scenario: Existing call
- **WHEN** a presignature is computed for `BTC` without a curve
- **THEN** it uses `Secp256k1` and its result is the same as before this change

#### Scenario: Curve given
- **WHEN** a presignature is computed with curve `Curve25519`
- **THEN** the `Curve25519` pool is used and filled if needed, whatever the blockchain

### Requirement: Presign with any child key
The library SHALL presign a message with the child key stored under a given label, on a given curve and blockchain, and return the blockchain, `r` and the presignature as `signature`. It SHALL fail with an error naming the label when the blob has no child key under that label.

#### Scenario: Extra wallet child key
- **GIVEN** a blob with a child key under `m/44'/60'/3'/0/0`
- **WHEN** a message hash is presigned with label `m/44'/60'/3'/0/0`, curve `Secp256k1`, blockchain `ETH`
- **THEN** the presignature is computed with that child key's client share, public key and encrypted server share and the blob's Paillier key, and the result is `{ blockchain: 'ETH', r, signature }`

#### Scenario: Missing label
- **WHEN** a message is presigned with a label the blob does not have
- **THEN** the call fails with an error naming the label and no pool value is used

### Requirement: Presign Solana transaction elements
Presigning an iterate-transaction payload SHALL handle `SOLANA` elements with the Solana main child key on `Curve25519`, signing the element's `payload` (not its hash). Each signed element SHALL carry `blockchain`, `payload`, `payloadHash`, `r`, `signature`, the child key's `publicKey` and its `serverSecretShareEncrypted`, the latter left-padded with one `0` when its hex length is odd.

#### Scenario: Solana element
- **GIVEN** an API key with a Solana child key
- **WHEN** a payload with one `SOLANA` transaction element is presigned
- **THEN** the returned element has the element's `payload` and `payloadHash`, `r` and `signature` from presigning `payload` on `Curve25519`, and the Solana child key's public key and encrypted server share

#### Scenario: Odd-length encrypted share
- **WHEN** the Solana child key's encrypted server share has an odd number of hex digits
- **THEN** `serverSecretShareEncrypted` is that value with one leading `0`

#### Scenario: No Solana child key
- **WHEN** a `SOLANA` element is presigned with an API key that has no Solana child key
- **THEN** the call fails with an error

#### Scenario: Other blockchains unchanged
- **WHEN** a payload with `BTC`, `ETH`, `POLYGON` or `NEO` elements is presigned
- **THEN** the returned elements are the same as before this change
