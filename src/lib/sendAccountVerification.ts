import type { CollectionAfterChangeHook } from 'payload'

import { checkoutOrigin } from '@/lib/checkoutForm'
import { deliverVerificationMail } from '@/lib/verificationMail'
import { verificationLink, verificationToken } from '@/lib/verificationToken'

export const sendAccountVerification: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const email = typeof doc?.email === 'string' ? doc.email.trim() : ''
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  if (!email || !secret) return doc
  const link = verificationLink(
    checkoutOrigin({ NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL }),
    verificationToken(email, secret),
  )
  try {
    const sent = await deliverVerificationMail(email, link, { RESEND_API_KEY: process.env.RESEND_API_KEY })
    if (!sent.ok) req.payload.logger.error(`Verification mail was not accepted. ${sent.reason}`)
  } catch (error) {
    req.payload.logger.error(`Verification mail was not accepted. ${error instanceof Error ? error.message : ''}`)
  }
  return doc
}
