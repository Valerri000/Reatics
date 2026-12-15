import { resetCodeSentLine } from '@/lib/resetCopy'

export function passwordCodeMessage(email: string, code: string) {
  return {
    from: 'Reatics <info@reatics.com>',
    to: [email.trim().toLowerCase()],
    subject: 'Your Reatics password code',
    text: `${resetCodeSentLine}\n${code}\n`,
  }
}

export async function deliverPasswordCode(
  email: string,
  code: string,
  env: { RESEND_API_KEY?: string },
) {
  const key = env.RESEND_API_KEY?.trim()
  if (!key) return { ok: false as const, reason: 'missing key' }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(passwordCodeMessage(email, code)),
  })
  if (response.ok) return { ok: true as const, reason: '' }
  const reason = await response.text().catch(() => '')
  return { ok: false as const, reason }
}
