import type { ContactInput } from '@/lib/contactMessage'

export function contactRecipient(env: { CONTACT_TO?: string }) {
  const to = env.CONTACT_TO?.trim()
  return to || 'info@reatics.com'
}

export function contactMailMessage(input: ContactInput, to: string) {
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()
  return {
    from: 'Reatics <info@reatics.com>',
    to: [to],
    reply_to: email,
    subject: `Message from ${name}`,
    text: `${name}\n${email}\n\n${message}`,
  }
}

export async function deliverContactMail(
  input: ContactInput,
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
    body: JSON.stringify(contactMailMessage(input, contactRecipient(env))),
  })
  return response.ok
}
