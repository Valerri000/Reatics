'use client'

import React, { useState } from 'react'

import { Button } from '@/components/Button'
import { CodeDigits } from '@/components/auth/CodeDigits'
import { TextField } from '@/components/auth/TextField'
import { confirmPasswordCode, requestPasswordCode, saveResetPassword } from '@/lib/passwordResetActions'
import {
  resetCodeFailedLine,
  resetCodeInvalidLine,
  resetCodeMissingLine,
  resetCodeSentLine,
  resetExpiredLine,
  resetPasswordHeading,
} from '@/lib/resetCopy'
import { MIN_PASSWORD_LENGTH } from '@/lib/session'

function emptyCode() {
  return ['', '', '', '', '', '']
}

type ResetViewProps = {
  onSignIn: () => void
}

export function ResetView({ onSignIn }: ResetViewProps) {
  const [step, setStep] = useState<'request' | 'code' | 'choose' | 'done' | 'expired'>('request')
  const [email, setEmail] = useState('')
  const [digits, setDigits] = useState(emptyCode)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [emailError, setEmailError] = useState('')
  const [codeError, setCodeError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [confirmError, setConfirmError] = useState('')
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function sendCode(event?: React.FormEvent) {
    event?.preventDefault()
    if (!email.trim()) {
      setEmailError('Enter your email address.')
      return
    }
    setEmailError('')
    setPending(true)
    try {
      const result = await requestPasswordCode(email.trim())
      if (!result.sent) {
        setEmailError(resetCodeFailedLine)
        return
      }
      setDigits(emptyCode())
      setCodeError('')
      setStep('code')
    } finally {
      setPending(false)
    }
  }

  async function checkCode(event: React.FormEvent) {
    event.preventDefault()
    const code = digits.join('')
    if (!/^\d{6}$/.test(code)) {
      setCodeError(resetCodeMissingLine)
      return
    }
    setCodeError('')
    setPending(true)
    try {
      const result = await confirmPasswordCode(email.trim(), code)
      if (!result.ok) {
        setCodeError(result.message || resetCodeInvalidLine)
        return
      }
      setStep('choose')
    } finally {
      setPending(false)
    }
  }

  async function savePassword(event: React.FormEvent) {
    event.preventDefault()
    let nextPasswordError = password ? '' : 'Enter your password.'
    if (password && password.length < MIN_PASSWORD_LENGTH) nextPasswordError = 'Use at least 8 characters.'
    const nextConfirmError = !confirm
      ? 'Enter your password.'
      : password !== confirm
        ? 'Passwords do not match.'
        : ''
    setPasswordError(nextPasswordError)
    setConfirmError(nextConfirmError)
    setFormError('')
    if (nextPasswordError || nextConfirmError) return
    setPending(true)
    try {
      const result = await saveResetPassword(password)
      if (!result.ok) {
        if (result.message === resetExpiredLine) setStep('expired')
        else setFormError(result.message)
        return
      }
      setStep('done')
    } finally {
      setPending(false)
    }
  }

  if (step === 'done') {
    return (
      <div>
        <h2 className="text-center text-xl font-bold tracking-tight text-ink">Your password has been reset.</h2>
        <Button className="mt-6 w-full" type="button" onClick={onSignIn}>
          Sign in
        </Button>
      </div>
    )
  }

  if (step === 'expired') {
    return (
      <div>
        <h2 className="text-center text-xl font-bold tracking-tight text-ink">{resetExpiredLine}</h2>
        <Button className="mt-6 w-full" type="button" onClick={() => setStep('request')}>
          Request a new code
        </Button>
      </div>
    )
  }

  if (step === 'choose') {
    return (
      <form onSubmit={savePassword}>
        <h2 className="text-center text-xl font-bold tracking-tight text-ink">{resetPasswordHeading}</h2>
        <div className="mt-6 space-y-4">
          <TextField
            label="New password"
            name="password"
            type="password"
            value={password}
            placeholder="New password"
            autoComplete="new-password"
            error={passwordError}
            onChange={setPassword}
          />
          <TextField
            label="Confirm password"
            name="confirm"
            type="password"
            value={confirm}
            placeholder="Re-enter the password"
            autoComplete="new-password"
            error={confirmError}
            onChange={setConfirm}
          />
        </div>
        {formError ? <p className="mt-4 text-sm text-brand">{formError}</p> : null}
        <Button className="mt-6 w-full" type="submit" disabled={pending} aria-busy={pending}>
          {pending ? 'Saving...' : 'Save password'}
        </Button>
      </form>
    )
  }

  if (step === 'code') {
    return (
      <form onSubmit={checkCode}>
        <h2 className="text-center text-xl font-bold tracking-tight text-ink">Reset password</h2>
        <p className="mt-4 text-base text-ink">{resetCodeSentLine}</p>
        <div className="mt-6">
          <CodeDigits digits={digits} error={codeError} onDigits={setDigits} />
        </div>
        <Button className="mt-6 w-full" type="submit" disabled={pending} aria-busy={pending}>
          {pending ? 'Checking...' : 'Continue'}
        </Button>
        <button
          className="mt-4 block text-base text-brand transition-colors hover:text-brand-deep active:text-brand-deep disabled:cursor-wait"
          type="button"
          disabled={pending}
          onClick={() => void sendCode()}
        >
          {pending ? 'Sending...' : 'Send again'}
        </button>
        <button
          className="mt-2 block text-base text-brand transition-colors hover:text-brand-deep active:text-brand-deep"
          type="button"
          onClick={onSignIn}
        >
          Back to sign in
        </button>
      </form>
    )
  }

  return (
    <form onSubmit={sendCode}>
      <h2 className="text-center text-xl font-bold tracking-tight text-ink">Reset password</h2>
      <div className="mt-6">
        <TextField
          label="Email"
          name="email"
          type="email"
          value={email}
          placeholder="Email address"
          autoComplete="email"
          error={emailError}
          onChange={setEmail}
        />
      </div>
      <Button className="mt-6 w-full" type="submit" disabled={pending} aria-busy={pending}>
        {pending ? 'Sending...' : 'Send code'}
      </Button>
      <button
        className="mt-4 block text-base text-brand transition-colors hover:text-brand-deep active:text-brand-deep"
        type="button"
        onClick={onSignIn}
      >
        Back to sign in
      </button>
    </form>
  )
}
