'use server'

import { getPayload } from 'payload'

import config from '@/payload.config'

export async function storePasswordReset(email: string) {
  const address = email.trim()
  if (!address) return { ok: false as const, sent: false as const }
  const payload = await getPayload({ config })
  try {
    await payload.forgotPassword({
      collection: 'users',
      data: { email: address },
      disableEmail: true,
    })
  } catch {
    return { ok: true as const, sent: false as const }
  }
  return { ok: true as const, sent: false as const }
}
