import { createHmac, randomInt, timingSafeEqual } from 'crypto'

export const RESET_CODE_MS = 15 * 60 * 1000
export const RESET_ATTEMPTS = 5
export const RESET_REQUEST_GAP_MS = 15 * 1000

export function createPasswordCode() {
  return String(randomInt(0, 1000000)).padStart(6, '0')
}

export function passwordCodeSeal(email: string, code: string, secret: string) {
  const address = email.trim().toLowerCase()
  return createHmac('sha256', secret).update(`${address}.${code}`).digest('base64url')
}

export function passwordCodeRecord(email: string, code: string, secret: string, attempts = 0) {
  return `${attempts}.${passwordCodeSeal(email, code, secret)}`
}

export function readPasswordCodeRecord(record: string) {
  const cut = record.indexOf('.')
  if (cut <= 0) return null
  const attempts = Number(record.slice(0, cut))
  const seal = record.slice(cut + 1)
  if (!seal || !Number.isInteger(attempts) || attempts < 0) return null
  return { attempts, seal }
}

function sealsMatch(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  return a.length === b.length && timingSafeEqual(a, b)
}

export function judgePasswordCode(input: {
  record?: string | null
  expiration?: string | null
  email: string
  code: string
  secret: string
  now?: number
}) {
  const now = input.now ?? Date.now()
  const exp = input.expiration ? Date.parse(input.expiration) : Number.NaN
  const parsed = input.record ? readPasswordCodeRecord(input.record) : null
  if (!parsed || !input.secret || !Number.isFinite(exp) || exp < now || parsed.attempts >= RESET_ATTEMPTS) {
    return { status: 'invalid' as const }
  }
  const seal = passwordCodeSeal(input.email, input.code, input.secret)
  if (sealsMatch(parsed.seal, seal)) return { status: 'match' as const }
  const attempts = parsed.attempts + 1
  if (attempts >= RESET_ATTEMPTS) return { status: 'invalid' as const }
  return { status: 'again' as const, record: `${attempts}.${parsed.seal}` }
}

export function passwordResetGrant(email: string, secret: string, now = Date.now()) {
  const address = email.trim().toLowerCase()
  const exp = String(now + RESET_CODE_MS)
  const body = `reset.${address}.${exp}`
  const sig = createHmac('sha256', secret).update(body).digest('base64url')
  return `${Buffer.from(body).toString('base64url')}.${sig}`
}

export function readPasswordResetGrant(token: string, secret: string, now = Date.now()) {
  const split = token.split('.')
  if (split.length !== 2 || !secret) return null
  const [encoded, sig] = split
  if (!encoded || !sig) return null
  let body = ''
  try {
    body = Buffer.from(encoded, 'base64url').toString('utf8')
  } catch {
    return null
  }
  const expected = createHmac('sha256', secret).update(body).digest('base64url')
  if (!sealsMatch(sig, expected) || !body.startsWith('reset.')) return null
  const rest = body.slice('reset.'.length)
  const cut = rest.lastIndexOf('.')
  if (cut <= 0) return null
  const email = rest.slice(0, cut)
  const exp = Number(rest.slice(cut + 1))
  if (!email.includes('@') || !Number.isFinite(exp) || exp < now) return null
  return { email }
}

export function passwordCodeStillLive(input: {
  record?: string | null
  expiration?: string | null
  requestedAt?: string | null
  now?: number
}) {
  const now = input.now ?? Date.now()
  const exp = input.expiration ? Date.parse(input.expiration) : Number.NaN
  const requested = input.requestedAt ? Date.parse(input.requestedAt) : Number.NaN
  const parsed = input.record ? readPasswordCodeRecord(input.record) : null
  if (!parsed || parsed.attempts >= RESET_ATTEMPTS || !Number.isFinite(exp) || exp < now) return false
  return Number.isFinite(requested) && now - requested < RESET_REQUEST_GAP_MS
}
