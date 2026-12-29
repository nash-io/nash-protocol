import { Blockchain, FillPoolFn } from '../types/MPC'
import { computePresig } from './computePresig'
import { configurePoolSettings, fillRPool } from './fillRPool'

// Stands in for the MPC library: a pool of nonces, each used once
const mockPool: string[] = []
let mockNonce = 0

jest.mock('../mpc-lib', () => ({
  compute_presig: () => {
    const r = mockPool.pop()
    return JSON.stringify(r ? [true, 'presig', r] : [false, 'error: rpool empty', ''])
  },
  dh_init: (n: number) => {
    const values = Array.from({ length: n }, () => `${mockNonce++}`)
    return JSON.stringify(n > 100 ? [false, 'error: n is too big.'] : [true, values, values])
  },
  fill_rpool: (secrets: string) => {
    mockPool.push(...JSON.parse(secrets))
    return JSON.stringify([true, ''])
  },
  get_rpool_size: () => JSON.stringify([true, mockPool.length])
}))

const apiKey = {
  client_secret_share: '',
  paillier_pk: { n: '' },
  public_key: '',
  server_secret_share_encrypted: ''
}

const fillPoolFn = jest.fn<ReturnType<FillPoolFn>, Parameters<FillPoolFn>>(
  async ({ client_dh_publics }) => client_dh_publics
)

const signAll = (count: number) =>
  Promise.all(
    Array.from({ length: count }, () =>
      computePresig({ apiKey, blockchain: Blockchain.BTC, fillPoolFn, messageHash: '' })
    )
  )

const requested = () => fillPoolFn.mock.calls.map(([arg]) => arg.client_dh_publics.length)

beforeEach(() => {
  mockPool.length = 0
})

test('signs a transaction with more than 100 inputs', async () => {
  configurePoolSettings(103)
  const presigs = await signAll(103)

  expect(new Set(presigs.map(({ r }) => r)).size).toBe(103)
  expect(requested()).toEqual([100, 3])
})

test('signs more inputs than the pool holds', async () => {
  configurePoolSettings(20, 10)
  const presigs = await signAll(45)

  expect(new Set(presigs.map(({ r }) => r)).size).toBe(45)
  expect(requested()).toEqual([20, 20, 20])
})

test('signs more inputs than a partly used pool has left', async () => {
  configurePoolSettings(20)
  await fillRPool({ blockchain: Blockchain.BTC, fillPoolFn, paillierPkStr: '' })
  configurePoolSettings(26)

  expect(await signAll(26)).toHaveLength(26)
})

test('a failed fill does not fail the next signature', async () => {
  configurePoolSettings(20)
  fillPoolFn.mockRejectedValueOnce(new Error('offline'))
  await expect(signAll(1)).rejects.toThrow('offline')

  expect(await signAll(1)).toHaveLength(1)
})
