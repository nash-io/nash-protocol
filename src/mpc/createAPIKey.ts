import { CreateApiKeyParams, GenerateProofFn, SignKey } from '../types/MPC'

// The server's Paillier key, verified once per process; later child keys reuse it without a new proof.
// Holds only a key whose proof passed: a failed verification clears it, so the next call verifies again.
let verifiedPaillierPK: Promise<string> | undefined

async function verifyPaillier(secret: string, generateProofFn: GenerateProofFn): Promise<[string, string]> {
  const MPCWallet = await import('../mpc-lib')
  const [initSuccess, apiKeyCreatorOrError1] = JSON.parse(MPCWallet.init_api_childkey_creator(secret)) as [
    boolean,
    string
  ]
  if (initSuccess === false) {
    throw new Error('ERROR: initalization failed. ' + apiKeyCreatorOrError1)
  }
  const response = await generateProofFn({})
  const paillierPK = JSON.stringify(response.paillier_pk)
  const [verifyPaillierSuccess, apiKeyCreatorOrError2] = JSON.parse(
    MPCWallet.verify_paillier(
      JSON.stringify(apiKeyCreatorOrError1),
      paillierPK,
      JSON.stringify(response.correct_key_proof)
    )
  ) as [boolean, string]
  if (verifyPaillierSuccess === false) {
    throw new Error('ERROR: paillier key verification failed. ' + apiKeyCreatorOrError2)
  }
  return [paillierPK, JSON.stringify(apiKeyCreatorOrError2)]
}

export async function createAPIKey({
  curve,
  secret,
  generateProofFn,
  paillierPk
}: CreateApiKeyParams): Promise<SignKey> {
  const MPCWallet = await import('../mpc-lib')
  let apikeycreator: string

  if (paillierPk !== undefined) {
    // Stored key of an existing blob: bypasses the process cache in both directions
    const [ok, creatorOrError] = JSON.parse(
      MPCWallet.init_api_childkey_creator_with_verified_paillier(secret, JSON.stringify(paillierPk))
    ) as [boolean, string]
    if (ok === false) {
      throw new Error('ERROR: (stored key) initalization failed. ' + creatorOrError)
    }
    apikeycreator = JSON.stringify(creatorOrError)
  } else if (verifiedPaillierPK === undefined) {
    // No await between the check and the assignment, so concurrent callers share one verification
    const verification = verifyPaillier(secret, generateProofFn)
    const paillierPK = verification.then(([pk]) => pk)
    verifiedPaillierPK = paillierPK
    paillierPK.catch(() => {
      if (verifiedPaillierPK === paillierPK) {
        verifiedPaillierPK = undefined
      }
    })
    apikeycreator = (await verification)[1]
  } else {
    const [initApiKeyCreatorSuccess, initApiKeyWithCreatorStr] = JSON.parse(
      MPCWallet.init_api_childkey_creator_with_verified_paillier(secret, await verifiedPaillierPK)
    ) as [boolean, string]
    if (initApiKeyCreatorSuccess === false) {
      throw new Error('ERROR: (fast) initalization failed. ' + initApiKeyWithCreatorStr)
    }
    apikeycreator = JSON.stringify(initApiKeyWithCreatorStr)
  }

  const [createKeySuccess, apiKeyOrError] = JSON.parse(
    MPCWallet.create_api_childkey(apikeycreator, JSON.stringify(curve))
  ) as [false, string] | [true, SignKey]
  if (createKeySuccess === false) {
    throw new Error('ERROR: paillier key not verified. ' + apiKeyOrError)
  }
  return apiKeyOrError as SignKey
}
