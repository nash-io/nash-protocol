import { Blockchain, FillRPoolParams, BlockchainCurve, Curve } from '../types/MPC'

// A pool size of 100 is unsuitable for browser applications
// As the presigning takes half a minute
let RPOOL_SIZE = 100
let MIN_RPOOL_SIZE = 10
const BLOCK_RPOOL_SIZE = 4
// dh_init refuses more values than this at once, here and on the server
const MAX_DH_INIT_SIZE = 100

// This can be used to reconfigure the pooling size to a more manageble levels
// We have a bunch of community users who attempt to use the SDK in the browser. So we should support this.
export const configurePoolSettings = (poolSize: number, minPoolSize?: number) => {
  RPOOL_SIZE = poolSize
  MIN_RPOOL_SIZE = Math.max(BLOCK_RPOOL_SIZE, minPoolSize || poolSize / 2)
}

export async function getDhPoolSize(fillPoolParams: FillRPoolParams): Promise<number> {
  const MPCWallet = await import('../mpc-lib')
  const curveStr = JSON.stringify(curveOf(fillPoolParams))
  const [getRPoolSizeSuccess, msgOrSize] = JSON.parse(MPCWallet.get_rpool_size(curveStr)) as [boolean, number | string]
  if (getRPoolSizeSuccess === false) {
    throw new Error('Error querying rpool size. ' + (msgOrSize as string))
  }
  return msgOrSize as number
}

export const curveOf = (params: { blockchain: Blockchain; curve?: Curve }): Curve =>
  params.curve ?? BlockchainCurve[params.blockchain]

const _FILL_JOB: Record<Curve, Promise<void> | null> = {
  Curve25519: null,
  Secp256k1: null,
  Secp256r1: null
}

async function _fillBatch(fillPoolParams: FillRPoolParams, size: number): Promise<void> {
  const { fillPoolFn, blockchain, paillierPkStr } = fillPoolParams
  const MPCWallet = await import('../mpc-lib')
  const curveStr = JSON.stringify(curveOf(fillPoolParams))
  const [initDHSuccess, clientDHSecrets, clientDHPublics] = JSON.parse(MPCWallet.dh_init(size, curveStr)) as [
    boolean,
    string[],
    string[]
  ]

  if (initDHSuccess === false) {
    throw new Error('ERROR: DH init failed. ' + clientDHSecrets)
  }
  const serverDHPublics = await fillPoolFn({
    blockchain,
    client_dh_publics: clientDHPublics
  })
  const [fillRpoolSuccess, msg] = JSON.parse(
    MPCWallet.fill_rpool(JSON.stringify(clientDHSecrets), JSON.stringify(serverDHPublics), curveStr, paillierPkStr)
  ) as [boolean, string]
  if (fillRpoolSuccess === false) {
    throw new Error('ERROR: computing r_pool failed: ' + msg)
  }
}

async function _fill(fillPoolParams: FillRPoolParams): Promise<void> {
  for (let left = RPOOL_SIZE; left > 0; left -= MAX_DH_INIT_SIZE) {
    await _fillBatch(fillPoolParams, Math.min(left, MAX_DH_INIT_SIZE))
  }
}

export async function fillRPool(fillPoolParams: FillRPoolParams): Promise<void> {
  const curve = curveOf(fillPoolParams)
  if (_FILL_JOB[curve] == null) {
    _FILL_JOB[curve] = _fill(fillPoolParams)
    try {
      await _FILL_JOB[curve]
    } finally {
      _FILL_JOB[curve] = null
    }
  } else {
    await _FILL_JOB[curve]
  }
}

export async function fillRPoolIfNeeded(fillPoolParams: FillRPoolParams): Promise<void> {
  const rpoolSize = await getDhPoolSize(fillPoolParams)
  if (rpoolSize > MIN_RPOOL_SIZE) {
    return
  }
  const p = fillRPool(fillPoolParams)
  if (rpoolSize <= BLOCK_RPOOL_SIZE) {
    await p
  } else {
    // A failed background fill is retried by the next signature
    p.catch(() => undefined)
  }
}
