import { createHmac, timingSafeEqual } from 'node:crypto'

export const turnstileCookie = 'reatics_turnstile'
const passHours = 8

export function signTurnstilePass(secret: string, now = Date.now()) {
  const exp = String(now + passHours * 60 * 60 * 1000)
  const sig = createHmac('sha256', secret).update(exp).digest('hex')
  return `${exp}.${sig}`
}

export function turnstilePassValid(value: string | undefined, secret: string, now = Date.now()) {
  if (!value || !secret) return false
  const [exp, sig] = value.split('.')
  if (!exp || !sig || Number(exp) <= now) return false
  const expected = createHmac('sha256', secret).update(exp).digest('hex')
  const left = Buffer.from(sig)
  const right = Buffer.from(expected)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}
