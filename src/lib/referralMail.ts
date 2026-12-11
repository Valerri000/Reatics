import { contactRecipient } from '@/lib/contactMail'

export function referralMailMessage(
  input: { name: string; email: string; message: string; listing: string },
  to: string,
) {
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()
  const listing = input.listing.trim()
  return {
    from: 'Reatics <info@reatics.com>',
    to: [to],
    reply_to: email,
    subject: `Coworking referral from ${name}`,
    text: `${name}\n${email}\n${listing}\n\n${message}`,
  }
}

export async function deliverReferralMail(
  input: { name: string; email: string; message: string; listing: string },
  env: { RESEND_API_KEY?: string; CONTACT_TO?: string },
) {
  const key = env.RESEND_API_KEY?.trim()
  if (!key) return false
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(referralMailMessage(input, contactRecipient(env))),
  })
  return response.ok
}
