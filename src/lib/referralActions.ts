'use server'

import { getPayload } from 'payload'

import { deliverReferralMail } from '@/lib/referralMail'
import { referralErrors, referralPayload, referralReady, type ReferralInput } from '@/lib/referralRecord'
import config from '@/payload.config'

export async function storeReferral(input: ReferralInput) {
  const errors = referralErrors(input)
  if (!referralReady(input)) return { ok: false as const, errors }
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'listings',
    where: { slug: { equals: input.listing } },
    limit: 1,
    overrideAccess: true,
  })
  const listing = found.docs[0]
  if (!listing) return { ok: false as const, errors: { ...errors, listing: 'Choose a listing.' } }
  const data = referralPayload(input)
  await payload.create({
    collection: 'referrals',
    data: {
      name: data.name,
      email: data.email,
      message: data.message,
      listing: listing.id,
      status: data.status,
      feePercent: data.feePercent,
    },
    overrideAccess: false,
  })
  const sent = await deliverReferralMail(
    { name: data.name, email: data.email, message: data.message, listing: input.listing },
    { RESEND_API_KEY: process.env.RESEND_API_KEY, CONTACT_TO: process.env.CONTACT_TO },
  )
  if (!sent) return { ok: false as const, errors: { ...errors, message: 'The message could not be sent.' } }
  return { ok: true as const }
}
