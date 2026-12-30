# Spec Delta

## MODIFIED Requirements

### Requirement: Wallet output per blockchain
The derived wallet's public key SHALL be the 65-byte uncompressed key for EVM chains, the 32-byte Ed25519 key for Solana (the derived private key used as the Ed25519 seed), and the 33-byte compressed key for Bitcoin. For Bitcoin `P2TR` it SHALL be the untweaked internal key, and the private key SHALL be the untweaked derived key. Addresses SHALL match what the existing main-wallet derivation produces for the same key and type.

#### Scenario: Solana extra wallet
- **WHEN** a wallet is derived at `m/44'/501'/1'/0/0` for `SOLANA`
- **THEN** the address is the base58 encoding of the 32-byte Ed25519 public key derived from that path's private key as seed

#### Scenario: Taproot keys are untweaked
- **WHEN** a wallet is derived at `m/86'/0'/1'/0/0` for `BTC`, type `P2TR`
- **THEN** its `publicKey` is the 33-byte compressed key of that path and its `privateKey` is that path's private key, neither tweaked

### Requirement: Bitcoin address type
A Bitcoin wallet SHALL require an address type. `P2SH_P2WPKH` SHALL produce a nested SegWit address, `P2WPKH` a native SegWit (bech32) address, and `P2TR` a Taproot (bech32m, BIP-86 key path, no script tree) address, on the network selected by `net` (`TestNet` and `LocalNet` map to regtest).

#### Scenario: BIP-84 vector
- **WHEN** the master seed of the mnemonic `abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about` derives at `m/84'/0'/0'/0/0` for `BTC`, type `P2WPKH`, on `MainNet`
- **THEN** the address is `bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu`

#### Scenario: BIP-49 vector
- **WHEN** the same seed derives at `m/49'/0'/0'/0/0` for `BTC`, type `P2SH_P2WPKH`, on `MainNet`
- **THEN** the address is `37VucYSaXLCAsxYyAPfbSi9eh4iEcbShgf`

#### Scenario: Missing address type
- **WHEN** a `BTC` wallet is derived without an address type
- **THEN** the call fails with an error

#### Scenario: Taproot requested
- **WHEN** a `BTC` wallet is derived with type `P2TR`
- **THEN** the call returns a Taproot wallet instead of failing

#### Scenario: BIP-86 vector
- **WHEN** the same seed derives at `m/86'/0'/0'/0/0` for `BTC`, type `P2TR`, on `MainNet`
- **THEN** the address is `bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr`, the x coordinate of `publicKey` is `cc8a4bc64d897bddc5fbc2f670f7a8ba0b386779106cf1223c6fc5d7cd6fc115`, and the output key's x coordinate is `a60869f0dbcf1dc659c9cecbaf8050135ea9e8cdc487053f1dc6880949dc684c`

#### Scenario: Taproot on a test network
- **WHEN** the same path derives on `TestNet` or `LocalNet`
- **THEN** the address is a regtest bech32m address starting with `bcrt1p`
