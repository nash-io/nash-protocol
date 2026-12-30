import { generateAPIKeys } from './generateAPIKeys'
import { BIP44, GenerateProofFn } from '../types/MPC'

jest.mock('../mpc-lib', () => ({
  create_api_childkey: (creator: string, curve: string) =>
    JSON.stringify([true, { client_secret_share: curve, server_secret_share_encrypted: creator }]),
  init_api_childkey_creator: () => JSON.stringify([true, 'c']),
  init_api_childkey_creator_with_verified_paillier: (_: string, pk: string) => JSON.stringify([true, pk]),
  verify_paillier: () => JSON.stringify([true, 'c'])
}))

const generateProofFn = jest.fn<ReturnType<GenerateProofFn>, []>(async () => {
  throw new Error('no proof expected')
})
const indices = {
  arbitrum: 0,
  avaxc: 0,
  base: 0,
  bnb: 0,
  btc: 1,
  eth: 0,
  mantle: 0,
  neo: 1,
  neo3: 1,
  neoX: 0,
  optimism: 0,
  polygon: 0
}
const secret = '00'.repeat(32)
const run = (walletIndices: { [k: string]: number }) =>
  generateAPIKeys({ generateProofFn, net: 'MainNet', paillierPk: { n: 'stored' }, secret, walletIndices })

test('stored Paillier key is used for every child key and returned', async () => {
  const key = await run(indices)
  expect(key.paillier_pk).toEqual({ n: 'stored' })
  expect(key.child_keys[BIP44.BTC].server_secret_share_encrypted).toBe('"{\\"n\\":\\"stored\\"}"')
  expect(generateProofFn).not.toHaveBeenCalled()
})

test('Solana child key only with a Solana index', async () => {
  expect((await run(indices)).child_keys[BIP44.SOLANA]).toBeUndefined()
  const sol = (await run({ ...indices, solana: 0 })).child_keys[BIP44.SOLANA]!
  expect(sol.client_secret_share).toBe('"Curve25519"')
  expect(sol.public_key).toHaveLength(64)
})
