export const turnstileTestSiteKey = '3x00000000000000000000FF'
export const turnstileTestSecret = '1x0000000000000000000000000000000AA'

export function turnstileSiteKey(env: { TURNSTILE_SITE_KEY?: string }) {
  const key = env.TURNSTILE_SITE_KEY?.trim()
  return key || turnstileTestSiteKey
}

export function turnstileSecret(env: { TURNSTILE_SECRET_KEY?: string }) {
  const key = env.TURNSTILE_SECRET_KEY?.trim()
  return key || turnstileTestSecret
}

export function turnstileSucceeded(payload: { success?: boolean }) {
  return payload.success === true
}

export async function verifyTurnstileToken(token: string, secret: string) {
  const responseToken = token.trim()
  if (!responseToken || !secret.trim()) return false
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: responseToken }),
  })
  if (!response.ok) return false
  return turnstileSucceeded((await response.json()) as { success?: boolean })
}
