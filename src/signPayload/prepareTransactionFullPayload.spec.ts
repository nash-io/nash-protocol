import { SigningPayloadID } from '../payload'
import vector from '../__tests__/prepareTransactionFullPayloadVector.json'
import signPayload, { stableCanonicalString } from './signPayload'

const privateKey = Buffer.from('2304cae8deb223fbc6774964af6bc4fcda6ba6cff8276cb2c0f49fb0c8a51d57', 'hex')

describe('prepareTransactionFullPayload', () => {
  const payload = JSON.parse(vector.requestJson)

  it('signs the payload as sent: keys sorted at every depth, nulls left out, nothing else changed', () => {
    const signed = signPayload(privateKey, { kind: SigningPayloadID.prepareTransactionFullPayload, payload })

    expect(signed.canonicalString).toBe(vector.canonicalString)
    expect(signed.signature).toBe(vector.signature)
  })

  it('is the same for any key order and for undefined values', () => {
    const reordered = { ...JSON.parse(vector.requestJson), idempotenceTag: undefined }
    const keys = Object.keys(reordered).reverse()
    const reversed = keys.reduce((acc, key) => ({ ...acc, [key]: reordered[key] }), {})

    expect(stableCanonicalString(reversed)).toBe(stableCanonicalString(payload))
  })

  it('signs a different canonical string for a different transaction', () => {
    const changed = { ...payload, swap: { ...payload.swap, slippage: 0.5 } }

    expect(stableCanonicalString(changed)).not.toBe(stableCanonicalString(payload))
  })
})
