'use server'

import { cookies } from 'next/headers'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { deliverPasswordCode } from '@/lib/passwordResetMail'
import {
  createPasswordCode,
  judgePasswordCode,
  passwordCodeRecord,
  passwordCodeStillLive,
  passwordResetGrant,
  readPasswordResetGrant,
  RESET_CODE_MS,
} from '@/lib/passwordResetCode'
import { resetCodeInvalidLine, resetExpiredLine } from '@/lib/resetCopy'
import { MIN_PASSWORD_LENGTH } from '@/lib/session'

const resetCookie = 'reatics_password_reset'

type ResetUser = {
  id: number
  email?: string | null
  resetPasswordToken?: string | null
  resetPasswordExpiration?: string | null
  resetPasswordRequestedAt?: string | null
}

function addressOf(email: string) {
  return email.trim().toLowerCase()
}

async function findResetUser(email: string) {
  const payload = await getPayload({ config })
  const user = await payload.db.findOne<ResetUser>({
    collection: 'users',
    where: { email: { equals: email } },
  })
  return { payload, user }
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  }
}

export async function requestPasswordCode(email: string) {
  const address = addressOf(email)
  if (!address.includes('@')) return { ok: false as const, sent: false as const }
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  if (!secret) return { ok: false as const, sent: false as const }
  try {
    const { payload, user } = await findResetUser(address)
    if (!user?.email) return { ok: true as const, sent: true as const }
    if (
      passwordCodeStillLive({
        record: user.resetPasswordToken,
        expiration: user.resetPasswordExpiration,
        requestedAt: user.resetPasswordRequestedAt,
      })
    ) {
      return { ok: true as const, sent: true as const }
    }
    const code = createPasswordCode()
    const expiration = new Date(Date.now() + RESET_CODE_MS).toISOString()
    await payload.db.updateOne({
      collection: 'users',
      id: user.id,
      data: {
        resetPasswordToken: passwordCodeRecord(address, code, secret),
        resetPasswordExpiration: expiration,
        resetPasswordRequestedAt: new Date().toISOString(),
      },
    })
    try {
      const sent = await deliverPasswordCode(address, code, { RESEND_API_KEY: process.env.RESEND_API_KEY })
      if (!sent.ok) {
        await payload.db.updateOne({
          collection: 'users',
          id: user.id,
          data: { resetPasswordToken: null, resetPasswordExpiration: null },
        })
        payload.logger.error(`Password code was not accepted. ${sent.reason}`)
        return { ok: false as const, sent: false as const }
      }
    } catch (error) {
      await payload.db.updateOne({
        collection: 'users',
        id: user.id,
        data: { resetPasswordToken: null, resetPasswordExpiration: null },
      })
      payload.logger.error(`Password code was not accepted. ${error instanceof Error ? error.message : ''}`)
      return { ok: false as const, sent: false as const }
    }
    return { ok: true as const, sent: true as const }
  } catch (error) {
    const payload = await getPayload({ config }).catch(() => null)
    payload?.logger.error(
      `Password code was not accepted. ${error instanceof Error ? error.message : ''}`,
    )
    return { ok: false as const, sent: false as const }
  }
}

export async function confirmPasswordCode(email: string, code: string) {
  const address = addressOf(email)
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  if (!address.includes('@') || !secret) return { ok: false as const, message: resetCodeInvalidLine }
  try {
    const { payload, user } = await findResetUser(address)
    if (!user) return { ok: false as const, message: resetCodeInvalidLine }
    const judged = judgePasswordCode({
      record: user.resetPasswordToken,
      expiration: user.resetPasswordExpiration,
      email: address,
      code: code.trim(),
      secret,
    })
    if (judged.status === 'again') {
      await payload.db.updateOne({
        collection: 'users',
        id: user.id,
        data: { resetPasswordToken: judged.record },
      })
      return { ok: false as const, message: resetCodeInvalidLine }
    }
    if (judged.status === 'invalid') {
      await payload.db.updateOne({
        collection: 'users',
        id: user.id,
        data: { resetPasswordToken: null, resetPasswordExpiration: null },
      })
      return { ok: false as const, message: resetCodeInvalidLine }
    }
    await payload.db.updateOne({
      collection: 'users',
      id: user.id,
      data: { resetPasswordToken: null, resetPasswordExpiration: null },
    })
    const jar = await cookies()
    jar.set(resetCookie, passwordResetGrant(address, secret), cookieOptions(Math.floor(RESET_CODE_MS / 1000)))
    return { ok: true as const, message: '' }
  } catch {
    return { ok: false as const, message: resetCodeInvalidLine }
  }
}

export async function saveResetPassword(password: string) {
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  const jar = await cookies()
  const grant = readPasswordResetGrant(jar.get(resetCookie)?.value || '', secret)
  if (!grant) return { ok: false as const, message: resetExpiredLine }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { ok: false as const, message: 'Use at least 8 characters.' }
  }
  try {
    const { payload, user } = await findResetUser(grant.email)
    if (!user) return { ok: false as const, message: resetExpiredLine }
    await payload.update({
      collection: 'users',
      id: user.id,
      data: { password },
      overrideAccess: true,
    })
    await payload.db.updateOne({
      collection: 'users',
      id: user.id,
      data: { loginAttempts: 0, lockUntil: null },
    })
    jar.set(resetCookie, '', cookieOptions(0))
    return { ok: true as const, message: '' }
  } catch {
    return { ok: false as const, message: resetExpiredLine }
  }
}
