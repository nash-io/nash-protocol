import { curveFromMpcCurve } from './MPC'

test('maps server curves', () => {
  expect(curveFromMpcCurve('SECP256K1')).toBe('Secp256k1')
  expect(curveFromMpcCurve('SECP256R1')).toBe('Secp256r1')
  expect(curveFromMpcCurve('CURVE25519')).toBe('Curve25519')
  expect(() => curveFromMpcCurve('SECP256K1_SCHNORR')).toThrow('Taproot is not supported yet')
})
