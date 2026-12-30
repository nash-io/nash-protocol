import { BitcoinAddressType, generateWalletAtPath } from '../generateWallet'
import {
  APIKey,
  Blockchain,
  BlockchainCurve,
  BlockchainSignature,
  ChildKey,
  Curve,
  FillPoolFn,
  PallierPK,
  Wallet
} from '../types'
import { createAPIKey } from './createAPIKey'
import { computePresig } from './computePresig'

export interface CreateExtraWalletChildKeyParams {
  masterSeed: Buffer
  path: string
  /** Key under which the child key is stored in `APIKey.child_keys`; may differ from `path`. */
  childKeyLabel: string
  curve: Curve
  blockchain: Blockchain
  net: string
  bitcoinAddressType?: BitcoinAddressType
  /** The blob's Paillier key (`apiKey.paillier_pk`). */
  paillierPk: PallierPK
}

export async function createExtraWalletChildKey(
  p: CreateExtraWalletChildKeyParams
): Promise<{ label: string; childKey: ChildKey; wallet: Wallet }> {
  // ponytail: with P2TR refused, every valid combination uses the blockchain's own curve
  if (p.curve !== BlockchainCurve[p.blockchain]) {
    throw new Error(`curve ${p.curve} does not fit ${p.blockchain}`)
  }
  const wallet = await generateWalletAtPath(p.masterSeed, p.path, p.blockchain, p.net, p.bitcoinAddressType)
  const key = await createAPIKey({
    curve: p.curve,
    generateProofFn: () => Promise.reject(new Error('a stored Paillier key never requests a proof')),
    paillierPk: p.paillierPk,
    secret: wallet.privateKey
  })
  return {
    childKey: {
      address: wallet.address,
      client_secret_share: key.client_secret_share,
      public_key: wallet.publicKey,
      server_secret_share_encrypted: key.server_secret_share_encrypted
    },
    label: p.childKeyLabel,
    wallet
  }
}

/** Replaces or adds the labels of `update`; `undefined` entries are skipped. */
export function mergeChildKeys(current: APIKey, update: Partial<APIKey['child_keys']>): APIKey {
  const child_keys = { ...current.child_keys }
  for (const [label, key] of Object.entries(update)) {
    if (key !== undefined) {
      child_keys[label] = key
    }
  }
  return { ...current, child_keys }
}

export async function preSignWithChildKey(p: {
  apiKey: APIKey
  fillPoolFn: FillPoolFn
  label: string
  curve: Curve
  blockchain: Blockchain
  messageHash: string
}): Promise<BlockchainSignature> {
  const childKey = p.apiKey.child_keys[p.label]
  if (childKey === undefined) {
    throw new Error(`No child key for label ${p.label}`)
  }
  const { r, presig } = await computePresig({
    apiKey: {
      client_secret_share: childKey.client_secret_share,
      paillier_pk: p.apiKey.paillier_pk,
      public_key: childKey.public_key,
      server_secret_share_encrypted: childKey.server_secret_share_encrypted
    },
    blockchain: p.blockchain,
    curve: p.curve,
    fillPoolFn: p.fillPoolFn,
    messageHash: p.messageHash
  })
  return { blockchain: p.blockchain, r, signature: presig }
}
