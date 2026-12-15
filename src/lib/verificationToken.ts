import { createHmac, timingSafeEqual } from 'crypto'

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

export function verificationToken(email: string, secret: string, now = Date.now()) {
  const address = email.trim().toLowerCase()
  const exp = String(now + WEEK_MS)
  const body = `${address}.${exp}`
  const sig = createHmac('sha256', secret).update(body).digest('base64url')
  return `${Buffer.from(body).toString('base64url')}.${sig}`
}

export function readVerificationToken(token: string, secret: string, now = Date.now()) {
  const split = token.split('.')
  if (split.length !== 2) return null
  const [encoded, sig] = split
  if (!encoded || !sig || !secret) return null
  let body = ''
  try {
    body = Buffer.from(encoded, 'base64url').toString('utf8')
  } catch {
    return null
  }
  const expected = createHmac('sha256', secret).update(body).digest('base64url')
  const left = Buffer.from(sig)
  const right = Buffer.from(expected)
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null
  const cut = body.lastIndexOf('.')
  if (cut <= 0) return null
  const email = body.slice(0, cut)
  const exp = Number(body.slice(cut + 1))
  if (!email.includes('@') || !Number.isFinite(exp) || exp < now) return null
  return { email }
}

export function verificationLink(origin: string, token: string) {
  const base = origin.replace(/\/$/, '')
  return `${base}/verify-account?approval=${encodeURIComponent(token)}`
}
