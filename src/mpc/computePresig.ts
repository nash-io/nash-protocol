import { fillRPool, fillRPoolIfNeeded, getDhPoolSize } from './fillRPool'
import { ComputePresigParams, BlockchainCurve, Curve, FillRPoolParams, Presignature } from '../types/MPC'

let MPCWallet

const getMPCWallet = async (): Promise<any> => {
  if (MPCWallet == null) {
    MPCWallet = await import('../mpc-lib')
  }
  return MPCWallet
}

// Signatures of one curve take their pool value one at a time, so that many
// started together cannot empty the pool between the check and the use.
const _LAST_PRESIG: Record<Curve, Promise<unknown>> = {
  Curve25519: Promise.resolve(),
  Secp256k1: Promise.resolve(),
  Secp256r1: Promise.resolve()
}

export async function computePresig(params: ComputePresigParams): Promise<Presignature> {
  const curve = BlockchainCurve[params.blockchain]
  const fillPoolParams = {
    blockchain: params.blockchain,
    fillPoolFn: params.fillPoolFn,
    paillierPkStr: JSON.stringify(params.apiKey.paillier_pk)
  }
  await fillRPoolIfNeeded(fillPoolParams)

  const presig = _LAST_PRESIG[curve].then(() => _computePresig(params, fillPoolParams))
  _LAST_PRESIG[curve] = presig.catch(() => undefined)
  return presig
}

async function _computePresig(params: ComputePresigParams, fillPoolParams: FillRPoolParams): Promise<Presignature> {
  const wallet = await getMPCWallet()
  if ((await getDhPoolSize(fillPoolParams)) === 0) {
    await fillRPool(fillPoolParams)
  }

  const [comutePresigOk, presigOrErrorMessage, r] = JSON.parse(
    wallet.compute_presig(
      JSON.stringify(params.apiKey),
      params.messageHash,
      JSON.stringify(BlockchainCurve[params.blockchain])
    )
  ) as [boolean, string, string]
  if (comutePresigOk === false) {
    throw new Error('Error computing presig: ' + presigOrErrorMessage)
  }
  return {
    presig: presigOrErrorMessage,
    r
  }
}
