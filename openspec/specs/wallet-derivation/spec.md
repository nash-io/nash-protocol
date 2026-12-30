# wallet-derivation Specification

## Purpose

Derives the wallet (address, public key, private key) of a blockchain from the account's master seed at a BIP-32 path the server provides, so every client derives the same extra wallets.

## Requirements

### Requirement: Derive a wallet at a given path
The library SHALL derive a wallet for an EVM blockchain, Solana or Bitcoin at a caller-provided path of the form `m/<purpose>'/<coin>'/<account>'/0/<index>` (hardened first three levels, change level `0`). It SHALL use the path as given and SHALL NOT substitute another coin type for any blockchain.

#### Scenario: Extra EVM wallet on a non-Ethereum chain
- **WHEN** a wallet is derived at `m/44'/60'/2'/0/0` for `POLYGON`
- **THEN** the result equals the wallet derived at that path for `ETH`

#### Scenario: NEO requested
- **WHEN** a wallet is derived for `NEO` or `NEO3`
- **THEN** the call fails with an error

#### Scenario: Main wallet equality
- **WHEN** a wallet is derived at `m/44'/60'/0'/0/0` for `ETH`, and at `m/44'/0'/0'/0/1` for `BTC` with address type `P2SH_P2WPKH`
- **THEN** each result equals what the existing main-wallet derivation returns for `ETH` at index 0 and for `BTC` at index 1 on the same network

### Requirement: Reject malformed paths
The library SHALL reject any path that is not of the form `m/<p>'/<c>'/<a>'/0/<i>` with an error, before deriving anything.

#### Scenario: Unhardened account level
- **WHEN** a wallet is derived at `m/44'/60'/1/0/0`
- **THEN** the call fails with an error naming the path

#### Scenario: Wrong depth
- **WHEN** a wallet is derived at `m/44'/60'/1'/0`
- **THEN** the call fails with an error naming the path

### Requirement: Wallet output per blockchain
The derived wallet's public key SHALL be the 65-byte uncompressed key for EVM chains, the 32-byte Ed25519 key for Solana (the derived private key used as the Ed25519 seed), and the 33-byte compressed key for Bitcoin. Addresses SHALL match what the existing main-wallet derivation produces for the same key and type.

#### Scenario: Solana extra wallet
- **WHEN** a wallet is derived at `m/44'/501'/1'/0/0` for `SOLANA`
- **THEN** the address is the base58 encoding of the 32-byte Ed25519 public key derived from that path's private key as seed

### Requirement: Bitcoin address type
A Bitcoin wallet SHALL require an address type. `P2SH_P2WPKH` SHALL produce a nested SegWit address and `P2WPKH` a native SegWit (bech32) address, on the network selected by `net` (`TestNet` and `LocalNet` map to regtest). `P2TR` SHALL be refused until Taproot signing is supported.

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
- **THEN** the call fails with an error stating that Taproot is not supported yet
