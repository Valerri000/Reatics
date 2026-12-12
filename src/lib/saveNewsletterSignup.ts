'use server'

import { getPayload } from 'payload'

import { deliverNewsletterMail } from '@/lib/newsletterMail'
import { newsletterAddress, newsletterError } from '@/lib/newsletterSignup'
import config from '@/payload.config'

export async function saveNewsletterSignup(email: string) {
  const error = newsletterError(email)
  if (error) return { ok: false as const, error }
  const address = newsletterAddress(email)
  const payload = await getPayload({ config })
  const existing = await payload.find({
    collection: 'newsletter-signups',
    where: { email: { equals: address } },
    limit: 1,
    overrideAccess: true,
  })
  if (existing.docs.length > 0) return { ok: true as const }
  const created = await payload.create({
    collection: 'newsletter-signups',
    data: { email: address },
    overrideAccess: false,
  })
  const sent = await deliverNewsletterMail(address, {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO: process.env.CONTACT_TO,
  })
  if (!sent) {
    await payload.delete({
      collection: 'newsletter-signups',
      id: created.id,
      overrideAccess: true,
    })
    return { ok: false as const, error: 'The email could not be saved.' }
  }
  return { ok: true as const }
}
