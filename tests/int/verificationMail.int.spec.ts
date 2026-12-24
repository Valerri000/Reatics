import { describe, expect, it, vi } from 'vitest'

import { Users } from '@/collections/Users'
import { signupGuard } from '@/lib/signupGuard'
import { sendAccountVerification } from '@/lib/sendAccountVerification'
import { verificationMailMessage, verificationSentLine } from '@/lib/verificationMail'
import { readVerificationToken, verificationLink, verificationToken } from '@/lib/verificationToken'

describe('account verification mail', () => {
  it('sends an approval link to the new profile email', async () => {
    const secret = 'verification-secret'
    const now = Date.parse('2026-12-15T12:00:00Z')
    const token = verificationToken('Ada@Example.com', secret, now)
    const parsed = readVerificationToken(token, secret, now)
    expect(parsed).toEqual({ email: 'ada@example.com' })
    expect(readVerificationToken(`${token}x`, secret, now)).toBeNull()
    expect(readVerificationToken(token, secret, now + 8 * 24 * 60 * 60 * 1000)).toBeNull()
    const link = verificationLink('http://localhost:3000/', token)
    expect(link.startsWith('http://localhost:3000/verify-account?approval=')).toBe(true)
    expect(verificationMailMessage('Ada@Example.com', link)).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['ada@example.com'],
      subject: 'Verify your Reatics account',
      text: `${verificationSentLine}\n${link}\n`,
    })
    expect(Users.hooks?.afterChange).toContain(sendAccountVerification)
    const kept = signupGuard({
      data: { verified: true },
      operation: 'update',
      originalDoc: { role: 'coworking' },
      req: { user: null, context: { accountVerification: 'link' } },
    } as never) as { verified?: boolean }
    expect(kept.verified).toBe(true)

    const previousKey = process.env.RESEND_API_KEY
    const previousSecret = process.env.PAYLOAD_SECRET
    const previousOrigin = process.env.NEXT_PUBLIC_SERVER_URL
    process.env.RESEND_API_KEY = 'test-key'
    process.env.PAYLOAD_SECRET = secret
    process.env.NEXT_PUBLIC_SERVER_URL = 'http://localhost:3000'
    const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => ({ ok: true }))
    vi.stubGlobal('fetch', fetchMock)
    try {
      await sendAccountVerification({
        doc: { email: 'Ada@Example.com' },
        operation: 'create',
        req: { payload: { logger: { error: () => undefined } } },
      } as never)
      const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))
      expect(fetchMock.mock.calls[0]?.[0]).toBe('https://api.resend.com/emails')
      expect(body.from).toBe('Reatics <info@reatics.com>')
      expect(body.to).toEqual(['ada@example.com'])
      expect(body.text).toContain('http://localhost:3000/verify-account?approval=')
      await sendAccountVerification({
        doc: { email: 'Ada@Example.com' },
        operation: 'update',
        req: { payload: { logger: { error: () => undefined } } },
      } as never)
      expect(fetchMock).toHaveBeenCalledTimes(1)
    } finally {
      if (previousKey === undefined) delete process.env.RESEND_API_KEY
      else process.env.RESEND_API_KEY = previousKey
      if (previousSecret === undefined) delete process.env.PAYLOAD_SECRET
      else process.env.PAYLOAD_SECRET = previousSecret
      if (previousOrigin === undefined) delete process.env.NEXT_PUBLIC_SERVER_URL
      else process.env.NEXT_PUBLIC_SERVER_URL = previousOrigin
      vi.unstubAllGlobals()
    }
  })
})
