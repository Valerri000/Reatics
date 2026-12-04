'use client'

import React, { useState } from 'react'

import { Button } from '@/components/Button'
import { CloseIcon, MailIcon, PhoneIcon } from '@/components/icons'
import { PhoneNumber } from '@/components/PhoneNumber'
import { TextField } from '@/components/auth/TextField'
import { contactErrors, type ContactErrors } from '@/lib/contactMessage'
import { sendContactMessage } from '@/lib/sendContactMessage'

export function PhonePanel() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        className="flex h-10 w-10 items-center justify-center text-slate transition-colors hover:text-brand active:text-brand-deep"
        aria-label="Phone"
        onClick={() => setOpen((value) => !value)}
      >
        <PhoneIcon />
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-30 w-56 border border-line bg-white p-4">
          <p className="text-base text-slate">Main office</p>
          <PhoneNumber />
        </div>
      ) : null}
    </div>
  )
}

export function MailPanel() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [pending, setPending] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = { name, email, message }
    const next = contactErrors(input)
    setErrors(next)
    if (next.name || next.email || next.message) {
      setSent(false)
      return
    }
    setPending(true)
    try {
      const result = await sendContactMessage(input)
      if (!result.ok) {
        setErrors(result.errors)
        setSent(false)
        return
      }
      setName('')
      setEmail('')
      setMessage('')
      setSent(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="relative">
      <button
        className="flex h-10 w-10 items-center justify-center text-slate transition-colors hover:text-brand active:text-brand-deep"
        aria-label="Mail"
        onClick={() => setOpen((value) => !value)}
      >
        <MailIcon />
      </button>
      {open ? (
        <form className="absolute right-0 top-full z-30 w-80 border border-line bg-white p-4" onSubmit={onSubmit}>
          <div className="mb-4 flex items-start justify-between gap-3">
            <p className="text-base font-bold text-ink">Send us a message</p>
            <button
              type="button"
              aria-label="Close"
              className="flex h-6 w-6 shrink-0 items-center justify-center text-slate transition-colors hover:text-ink active:text-brand"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-4">
            <TextField
              label="Name"
              name="name"
              value={name}
              placeholder="Name"
              error={errors.name}
              onChange={setName}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={email}
              placeholder="Email address"
              error={errors.email}
              onChange={setEmail}
            />
            <label className="block">
              <span className="mb-2 block text-base font-semibold leading-6 text-ink">Message</span>
              <textarea
                name="message"
                value={message}
                placeholder="Message"
                onChange={(event) => setMessage(event.target.value)}
                className={`h-28 w-full border bg-white px-3 py-3 text-base text-ink outline-none placeholder:text-placeholder ${
                  errors.message ? 'border-2 border-brand' : 'border-hairline'
                }`}
              />
              {errors.message ? <p className="mt-2 text-sm text-brand">{errors.message}</p> : null}
            </label>
          </div>
          <Button className="mt-6 w-full" type="submit" disabled={pending} aria-busy={pending}>
            {pending ? 'Sending...' : 'Send'}
          </Button>
          {sent ? <p className="mt-4 text-base text-slate">Your message has been sent.</p> : null}
        </form>
      ) : null}
    </div>
  )
}

export function PhoneBar() {
  return (
    <div className="flex h-10 items-center justify-center gap-2 border-t border-line bg-mist px-inset-phone md:hidden">
      <PhoneIcon className="h-5 w-5 text-brand" />
      <PhoneNumber size="md" />
    </div>
  )
}
