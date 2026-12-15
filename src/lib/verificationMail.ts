export const verificationSentLine = 'A verification link was sent to your email.'
export const verificationDoneLine = 'This account is verified.'
export const verificationInvalidLine = 'This verification link is not valid.'

export function verificationMailMessage(email: string, link: string) {
  return {
    from: 'Reatics <info@reatics.com>',
    to: [email.trim().toLowerCase()],
    subject: 'Verify your Reatics account',
    text: `${verificationSentLine}\n${link}\n`,
  }
}

export async function deliverVerificationMail(
  email: string,
  link: string,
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
    body: JSON.stringify(verificationMailMessage(email, link)),
  })
  if (response.ok) return { ok: true as const, reason: '' }
  const reason = await response.text().catch(() => '')
  return { ok: false as const, reason }
}
