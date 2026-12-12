'use server'

import { cookies } from 'next/headers'

import { signTurnstilePass, turnstileCookie } from '@/lib/turnstilePass'
import { turnstileSecret, verifyTurnstileToken } from '@/lib/turnstile'

export async function acceptTurnstile(token: string) {
  const signingSecret = process.env.PAYLOAD_SECRET?.trim() || ''
  const ok = await verifyTurnstileToken(token, turnstileSecret({ TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY }))
  if (!ok || !signingSecret) return false
  const jar = await cookies()
  jar.set(turnstileCookie, signTurnstilePass(signingSecret), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8,
  })
  return true
}
