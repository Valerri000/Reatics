'use client'

import React, { useState } from 'react'

import { brandButton } from '@/lib/buttonStyles'
import {
  applicationSaved,
  emptyLeaseApplication,
  leaseApplicationErrors,
  screeningAuthorized,
  type LeaseApplicationErrors,
  type LeaseApplicationInput,
} from '@/lib/leaseApplication'
import { submitLeaseApplication } from '@/lib/leaseActions'

const inputClass = 'w-full rounded-lg border border-line bg-white px-3 text-base text-ink outline-none'

export function LeaseApplyForm({ slug, open }: { slug: string; open: boolean }) {
  const [values, setValues] = useState<LeaseApplicationInput>(emptyLeaseApplication())
  const [errors, setErrors] = useState<LeaseApplicationErrors>({})
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = leaseApplicationErrors(values)
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setPending(true)
    try {
      const result = await submitLeaseApplication(slug, values)
      setMessage(result)
    } finally {
      setPending(false)
    }
  }

  if (!open) {
    return <p className="m-0 text-base text-slate">Sign in to apply for this California lease listing.</p>
  }

  if (message === applicationSaved) {
    return <p className="m-0 text-base font-semibold text-ink">{applicationSaved}</p>
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <Field
        label="Business name"
        value={values.businessName}
        error={errors.businessName}
        onChange={(businessName) => setValues((current) => ({ ...current, businessName }))}
      />
      <Field
        label="Contact name"
        value={values.contactName}
        error={errors.contactName}
        onChange={(contactName) => setValues((current) => ({ ...current, contactName }))}
      />
      <Field
        label="Email"
        value={values.email}
        error={errors.email}
        onChange={(email) => setValues((current) => ({ ...current, email }))}
      />
      <Field
        label="Phone"
        value={values.phone}
        error={errors.phone}
        onChange={(phone) => setValues((current) => ({ ...current, phone }))}
      />
      <Field
        label="Owner or guarantor"
        value={values.guarantorName}
        error={errors.guarantorName}
        onChange={(guarantorName) => setValues((current) => ({ ...current, guarantorName }))}
      />
      <label className="flex items-start gap-3 text-base text-ink">
        <input
          type="checkbox"
          checked={values.authorized}
          onChange={(event) => setValues((current) => ({ ...current, authorized: event.target.checked }))}
        />
        <span>{screeningAuthorized}</span>
      </label>
      {errors.authorized ? <p className="m-0 text-sm text-brand">{errors.authorized}</p> : null}
      {message ? <p className="m-0 text-sm text-brand">{message}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${brandButton}`}
      >
        <span className="text-white">Send application</span>
      </button>
    </form>
  )
}

function Field({
  label,
  value,
  error,
  onChange,
}: {
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-ink">{label}</span>
      <input className={`${inputClass} h-12`} value={value} onChange={(event) => onChange(event.target.value)} />
      {error ? <span className="mt-1 block text-sm text-brand">{error}</span> : null}
    </label>
  )
}
