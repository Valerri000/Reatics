import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { passwordCodeMessage } from '@/lib/passwordResetMail'
import {
  createPasswordCode,
  judgePasswordCode,
  passwordCodeRecord,
  passwordCodeStillLive,
  passwordResetGrant,
  readPasswordResetGrant,
  RESET_CODE_MS,
} from '@/lib/passwordResetCode'
import { resetCodeSentLine } from '@/lib/resetCopy'
import { verificationToken } from '@/lib/verificationToken'

describe('password reset code', () => {
  it('emails a 6-digit code and opens the password page after the code matches', () => {
    const secret = 'reset-secret'
    const now = Date.parse('2026-12-15T12:00:00Z')
    const code = '123456'
    const record = passwordCodeRecord('Ada@Example.com', code, secret)
    const expiration = new Date(now + RESET_CODE_MS).toISOString()
    expect(record.includes(code)).toBe(false)
    expect(createPasswordCode()).toMatch(/^\d{6}$/)
    expect(
      judgePasswordCode({
        record,
        expiration,
        email: 'ada@example.com',
        code,
        secret,
        now,
      }).status,
    ).toBe('match')

    let current = record
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const judged = judgePasswordCode({
        record: current,
        expiration,
        email: 'ada@example.com',
        code: '000000',
        secret,
        now,
      })
      expect(judged.status).toBe('again')
      current = judged.status === 'again' ? judged.record : current
    }
    expect(
      judgePasswordCode({
        record: current,
        expiration,
        email: 'ada@example.com',
        code: '000000',
        secret,
        now,
      }).status,
    ).toBe('invalid')
    expect(
      judgePasswordCode({
        record,
        expiration,
        email: 'ada@example.com',
        code,
        secret,
        now: now + RESET_CODE_MS + 1,
      }).status,
    ).toBe('invalid')
    expect(
      passwordCodeStillLive({
        record,
        expiration,
        requestedAt: new Date(now).toISOString(),
        now: now + 1000,
      }),
    ).toBe(true)

    const grant = passwordResetGrant('Ada@Example.com', secret, now)
    expect(readPasswordResetGrant(grant, secret, now)).toEqual({ email: 'ada@example.com' })
    expect(readPasswordResetGrant(grant, secret, now + RESET_CODE_MS + 1)).toBeNull()
    expect(readPasswordResetGrant(verificationToken('ada@example.com', secret, now), secret, now)).toBeNull()
    expect(passwordCodeMessage('Ada@Example.com', code)).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['ada@example.com'],
      subject: 'Your Reatics password code',
      text: `${resetCodeSentLine}\n${code}\n`,
    })

    const actions = readFileSync('src/lib/passwordResetActions.ts', 'utf8')
    const view = readFileSync('src/components/auth/ResetView.tsx', 'utf8')
    const digits = readFileSync('src/components/auth/CodeDigits.tsx', 'utf8')
    expect(actions).toContain('deliverPasswordCode')
    expect(actions).not.toContain('disableEmail')
    expect(view).toContain('setStep(\'choose\')')
    expect(view).not.toContain('router.push')
    expect(view).toContain('CodeDigits')
    expect(digits).toContain('Digit ${index + 1}')
    expect(digits).toContain('repeat(6, minmax(0, 1fr))')
  })
})