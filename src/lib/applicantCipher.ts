import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'node:crypto'

function applicantKey(secret: string) {
  return scryptSync(secret, 'reatics-applicant', 32)
}

export function sealApplicant(plain: string, secret: string) {
  if (!secret.trim() || !plain) return ''
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', applicantKey(secret), iv)
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64')
}

export function openApplicant(sealed: string, secret: string) {
  if (!secret.trim() || !sealed) return ''
  try {
    const bytes = Buffer.from(sealed, 'base64')
    if (bytes.length < 29) return ''
    const iv = bytes.subarray(0, 12)
    const tag = bytes.subarray(12, 28)
    const encrypted = bytes.subarray(28)
    const decipher = createDecipheriv('aes-256-gcm', applicantKey(secret), iv)
    decipher.setAuthTag(tag)
    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8')
  } catch {
    return ''
  }
}
