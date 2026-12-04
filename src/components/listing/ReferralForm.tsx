'use client'

import React, { useState } from 'react'

import { TextField } from '@/components/auth/TextField'
import { Button } from '@/components/Button'
import { referralColumns } from '@/lib/referralLayout'
import {
  referralErrors,
  referralReady,
  type ReferralErrors,
  type ReferralInput,
} from '@/lib/referralRecord'

export function ReferralForm({
  listing,
  onStore,
}: {
  listing: string
  onStore?: (input: ReferralInput) => Promise<void>
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<ReferralErrors>({})
  const [stored, setStored] = useState(false)
  const [pending, setPending] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const input = { name, email, message, listing }
    const next = referralErrors(input)
    setErrors(next)
    if (!referralReady(input)) {
      setStored(false)
      return
    }
    setPending(true)
    try {
      if (onStore) {
        await onStore(input)
      } else {
        const { storeReferral } = await import('@/lib/referralActions')
        const result = await storeReferral(input)
        if (!result.ok) {
          setErrors(result.errors)
          setStored(false)
          return
        }
      }
      setName('')
      setEmail('')
      setMessage('')
      setStored(true)
    } finally {
      setPending(false)
    }
  }

  if (stored) {
    return <p className="m-0 text-base font-bold text-ink">Your referral has been stored.</p>
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <h2 className="m-0 text-2xl font-black text-ink">Coworking referral</h2>
      <p className="m-0 text-sm font-medium text-slate">The 10% fee is tracked later.</p>
      <div className={referralColumns()}>
        <TextField label="Name" name="name" value={name} placeholder="Name" error={errors.name} onChange={setName} />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={email}
          placeholder="Email"
          error={errors.email}
          onChange={setEmail}
        />
      </div>
      <label className="block">
        <span className="mb-2 block px-1 text-[10px] font-black uppercase tracking-widest text-slate">Message</span>
        <textarea
          name="message"
          value={message}
          placeholder="Message"
          onChange={(event) => setMessage(event.target.value)}
          className="h-28 w-full rounded-2xl border border-transparent bg-sand px-5 py-5 font-bold text-ink outline-none placeholder:text-gray focus:ring-2 focus:ring-brand"
        />
        {errors.message ? <p className="mt-2 px-1 text-sm text-brand">{errors.message}</p> : null}
      </label>
      <Button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? 'Sending...' : 'Send'}
      </Button>
    </form>
  )
}
