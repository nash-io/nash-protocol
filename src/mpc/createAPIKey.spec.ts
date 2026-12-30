import { GenerateProofFn, Proof } from '../types/MPC'
import { createAPIKey } from './createAPIKey'

// Stands in for the MPC library: verify_paillier fails while mockProofValid is false
let mockProofValid = false

jest.mock('../mpc-lib', () => ({
  create_api_childkey: (creator: string) => JSON.stringify([true, { creator: JSON.parse(creator) }]),
  init_api_childkey_creator: () => JSON.stringify([true, 'unverified']),
  init_api_childkey_creator_with_verified_paillier: (_: string, pk: string) => JSON.stringify([true, `fast ${pk}`]),
  verify_paillier: () => JSON.stringify(mockProofValid ? [true, 'verified'] : [false, 'bad proof'])
}))

const proof: Proof = { correct_key_proof: { sigma_vec: [] }, paillier_pk: { n: 'pk' } }
const generateProofFn = jest.fn<ReturnType<GenerateProofFn>, Parameters<GenerateProofFn>>(async () => proof)
const create = () => createAPIKey({ curve: 'Secp256k1', generateProofFn, secret: '' }) as Promise<unknown>

test('a key whose proof fails is not reused', async () => {
  await expect(create()).rejects.toThrow('paillier key verification failed')

  mockProofValid = true
  expect(await create()).toEqual({ creator: 'verified' })
  expect(generateProofFn).toHaveBeenCalledTimes(2)
  expect(await create()).toEqual({ creator: 'fast {"n":"pk"}' })
})

test('callers waiting on a failed proof request fail instead of hanging', async () => {
  jest.resetModules()
  const { createAPIKey: fresh } = await import('./createAPIKey')
  generateProofFn.mockRejectedValueOnce(new Error('offline'))
  const calls = [1, 2].map(() => fresh({ curve: 'Secp256k1', generateProofFn, secret: '' }))

  await expect(calls[0]).rejects.toThrow('offline')
  await expect(calls[1]).rejects.toThrow('offline')
  expect(await fresh({ curve: 'Secp256k1', generateProofFn, secret: '' })).toEqual({ creator: 'verified' })
})

test('a stored key skips the proof and does not change the cached key', async () => {
  jest.resetModules()
  const { createAPIKey: fresh } = await import('./createAPIKey')
  const calls = jest.fn(async () => proof)
  const base = { curve: 'Secp256k1' as const, generateProofFn: calls, secret: '' }

  expect(await fresh({ ...base, paillierPk: { n: 'stored' } })).toEqual({ creator: 'fast {"n":"stored"}' })
  expect(calls).not.toHaveBeenCalled()
  expect(await fresh(base)).toEqual({ creator: 'verified' })
  expect(await fresh({ ...base, paillierPk: { n: 'stored' } })).toEqual({ creator: 'fast {"n":"stored"}' })
  expect(await fresh(base)).toEqual({ creator: 'fast {"n":"pk"}' })
})
