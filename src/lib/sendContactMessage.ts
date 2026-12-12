'use server'

import { getPayload } from 'payload'

import { deliverContactMail } from '@/lib/contactMail'
import { contactErrors, contactPayload, type ContactInput } from '@/lib/contactMessage'
import config from '@/payload.config'

export async function sendContactMessage(input: ContactInput) {
  const errors = contactErrors(input)
  if (errors.name || errors.email || errors.message) {
    return { ok: false as const, errors }
  }
  const payload = await getPayload({ config })
  const data = contactPayload(input)
  await payload.create({
    collection: 'contact-messages',
    data,
    overrideAccess: false,
  })
  const sent = await deliverContactMail(data, {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO: process.env.CONTACT_TO,
  })
  if (!sent) return { ok: false as const, errors: { message: 'The message could not be sent.' } }
  return { ok: true as const }
}
