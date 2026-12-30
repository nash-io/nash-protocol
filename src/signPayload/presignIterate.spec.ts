import { presignTransactionDigestsForIterateTransaction } from './signPayload'
import { APIKey, BIP44, Blockchain } from '../types'

const mockCompute = jest.fn()
jest.mock('../mpc/computePresig', () => ({ computePresig: (p: unknown) => mockCompute(p) }))

const paillier_pk = { n: 'pk' }
const solChild = (share: string) => ({
  address: 'a',
  client_secret_share: 'c',
  public_key: 'pub',
  server_secret_share_encrypted: share
})
const key = (child_keys: object): APIKey => {
  const k: any = { child_keys, paillier_pk }
  return k
}
const config = { fillPoolFn: jest.fn() } as any
const el = (blockchain: Blockchain) => ({
  blockchain,
  digest: '',
  payload: 'PAYLOAD',
  payloadHash: 'HASH',
  payloadHashFunction: '',
  signatureFunction: ''
})

beforeEach(() => mockCompute.mockReset().mockResolvedValue({ presig: 'sig', r: 'r' }))

test('Solana element signs the payload on Curve25519', async () => {
  const [out] = await presignTransactionDigestsForIterateTransaction(key({ [BIP44.SOLANA]: solChild('abc') }), config, {
    transactionElements: [el(Blockchain.SOLANA)]
  })
  expect(out).toEqual({
    blockchain: 'SOLANA',
    payload: 'PAYLOAD',
    payloadHash: 'HASH',
    publicKey: 'pub',
    r: 'r',
    serverSecretShareEncrypted: '0abc',
    signature: 'sig'
  })
  expect(mockCompute).toHaveBeenCalledWith(expect.objectContaining({ curve: 'Curve25519', messageHash: 'PAYLOAD' }))
})

test('even-length share is not padded', async () => {
  const [out] = await presignTransactionDigestsForIterateTransaction(key({ [BIP44.SOLANA]: solChild('ab') }), config, {
    transactionElements: [el(Blockchain.SOLANA)]
  })
  expect(out.serverSecretShareEncrypted).toBe('ab')
})

test('missing Solana child key fails', async () => {
  await expect(
    presignTransactionDigestsForIterateTransaction(key({}), config, { transactionElements: [el(Blockchain.SOLANA)] })
  ).rejects.toThrow()
})

test('BTC element is unchanged', async () => {
  const [out] = await presignTransactionDigestsForIterateTransaction(key({ [BIP44.BTC]: solChild('s') }), config, {
    transactionElements: [el(Blockchain.BTC)]
  })
  expect(out).toEqual({ blockchain: 'BTC', payloadHash: 'HASH', r: 'r', signature: 'sig' })
})
