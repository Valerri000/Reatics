import { getPayload } from 'payload'

import config from '@/payload.config'
import { readVerificationToken } from '@/lib/verificationToken'

export async function acceptVerification(token: string) {
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  const parsed = secret ? readVerificationToken(token, secret) : null
  if (!parsed) return 'invalid' as const
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'users',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { email: { equals: parsed.email } },
  })
  const user = found.docs[0]
  if (!user) return 'invalid' as const
  await payload.update({
    collection: 'users',
    id: user.id,
    data: { verified: true },
    overrideAccess: true,
    context: { accountVerification: 'link' },
  })
  return 'verified' as const
}
