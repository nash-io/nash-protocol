import { createExtraWalletChildKey, mergeChildKeys, preSignWithChildKey } from './childKeys'
import { generateWalletAtPath } from '../generateWallet'
import mnemonicToMasterSeed from '../mnemonicToMasterSeed'
import { APIKey, Blockchain, ChildKey } from '../types'

const mockCompute = jest.fn()
const mockCreate = jest.fn()
jest.mock('./computePresig', () => ({ computePresig: (p: unknown) => mockCompute(p) }))
jest.mock('./createAPIKey', () => ({ createAPIKey: (p: unknown) => mockCreate(p) }))

const seed = mnemonicToMasterSeed(
  'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'.split(' ')
)
const generateProofFn = jest.fn()
const paillierPk = { n: 'stored' }
const share = { client_secret_share: 'c', paillier_pk: paillierPk, public_key: 'x', server_secret_share_encrypted: 's' }
const ck = (n: string): ChildKey => ({
  address: n,
  client_secret_share: n,
  public_key: n,
  server_secret_share_encrypted: n
})

const apiKeyOf = (child_keys: object): APIKey => {
  const k: any = { child_keys, paillier_pk: paillierPk }
  return k
}

beforeEach(() => {
  jest.clearAllMocks()
  mockCreate.mockResolvedValue(share)
})

test('native SegWit extra wallet; label may differ from path; no proof', async () => {
  const path = "m/84'/0'/2'/0/0"
  const r = await createExtraWalletChildKey({
    bitcoinAddressType: 'P2WPKH',
    blockchain: Blockchain.BTC,
    childKeyLabel: "m/84'/9'/9'/0/0",
    curve: 'Secp256k1',
    masterSeed: seed,
    net: 'MainNet',
    paillierPk,
    path
  })
  const wallet = await generateWalletAtPath(seed, path, Blockchain.BTC, 'MainNet', 'P2WPKH')
  expect(r.label).toBe("m/84'/9'/9'/0/0")
  expect(r.childKey).toEqual({
    address: wallet.address,
    client_secret_share: 'c',
    public_key: wallet.publicKey,
    server_secret_share_encrypted: 's'
  })
  expect(mockCreate).toHaveBeenCalledWith(expect.objectContaining({ paillierPk, secret: wallet.privateKey }))
  expect(generateProofFn).not.toHaveBeenCalled()
})

test('curve mismatch fails before any split', async () => {
  await expect(
    createExtraWalletChildKey({
      blockchain: Blockchain.SOLANA,
      childKeyLabel: 'l',
      curve: 'Secp256k1',
      masterSeed: seed,
      net: 'MainNet',
      paillierPk,
      path: "m/44'/501'/1'/0/0"
    })
  ).rejects.toThrow()
  expect(mockCreate).not.toHaveBeenCalled()
})

test('merge keeps extra labels and ignores undefined entries', () => {
  const current = apiKeyOf({ extra: ck('e'), "m/44'/0'/0'/0/0": ck('old') })
  const merged = mergeChildKeys(current, { "m/44'/0'/0'/0/0": ck('new'), extra: undefined })
  expect(merged.child_keys.extra).toEqual(ck('e'))
  expect(merged.child_keys["m/44'/0'/0'/0/0"]).toEqual(ck('new'))
  expect(merged.paillier_pk).toBe(paillierPk)
})

test('presign with an extra label, and a missing label', async () => {
  mockCompute.mockResolvedValue({ presig: 'p', r: 'r' })
  const apiKey = apiKeyOf({ extra: ck('e') })
  const fillPoolFn = jest.fn()
  const out = await preSignWithChildKey({
    apiKey,
    blockchain: Blockchain.ETH,
    curve: 'Secp256k1',
    fillPoolFn,
    label: 'extra',
    messageHash: 'h'
  })
  expect(out).toEqual({ blockchain: 'ETH', r: 'r', signature: 'p' })
  expect(mockCompute).toHaveBeenCalledWith(
    expect.objectContaining({
      apiKey: {
        client_secret_share: 'e',
        paillier_pk: paillierPk,
        public_key: 'e',
        server_secret_share_encrypted: 'e'
      },
      curve: 'Secp256k1'
    })
  )

  mockCompute.mockClear()
  await expect(
    preSignWithChildKey({
      apiKey,
      blockchain: Blockchain.ETH,
      curve: 'Secp256k1',
      fillPoolFn,
      label: 'nope',
      messageHash: 'h'
    })
  ).rejects.toThrow('nope')
  expect(mockCompute).not.toHaveBeenCalled()
})
