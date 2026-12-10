import { contactRecipient } from '@/lib/contactMail'

export function newsletterMailMessage(email: string, to: string) {
  const address = email.trim().toLowerCase()
  return {
    from: 'Reatics <info@reatics.com>',
    to: [to],
    reply_to: address,
    subject: 'Newsletter signup',
    text: `${address}\n\nPlease add this address to news and updates.`,
  }
}

export async function deliverNewsletterMail(email: string, env: { RESEND_API_KEY?: string; CONTACT_TO?: string }) {
  const key = env.RESEND_API_KEY?.trim()
  if (!key) return false
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newsletterMailMessage(email, contactRecipient(env))),
  })
  return response.ok
}
