'use client'

import React, { useState } from 'react'

import { Button } from '@/components/Button'
import { removalErrors, removalReasons, removalUpdate, type RemovalInput } from '@/lib/listingRemoval'

export function ListingRemoval({
  slug,
  onRemove,
}: {
  slug: string
  onRemove: (input: RemovalInput) => Promise<string>
}) {
  const [reason, setReason] = useState('')
  const [leasedTo, setLeasedTo] = useState('')
  const [leaseAmount, setLeaseAmount] = useState('')
  const [leaseTerm, setLeaseTerm] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const input = { slug, reason, leasedTo, leaseAmount, leaseTerm }
    const found = removalErrors(input)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const update = removalUpdate(input)
    if (update.createsLease || update.slug !== slug) return
    setPending(true)
    try {
      setDone(await onRemove(input))
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="mt-4 rounded-2xl border border-line bg-sand p-4">
      <p className="m-0 text-sm font-bold text-ink">Remove this listing</p>
      {done ? <p className="m-0 mt-3 text-sm font-medium text-ink">{done}</p> : null}
      {!done ? (
        <>
          <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-3">
            {removalReasons.map((item) => (
              <label key={item.value} className="flex items-center gap-2 text-sm font-medium text-ink">
                <input
                  type="radio"
                  name={`reason-${slug}`}
                  value={item.value}
                  checked={reason === item.value}
                  onChange={() => setReason(item.value)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
          {errors.reason ? <p className="m-0 mt-2 text-sm font-medium text-red-600">{errors.reason}</p> : null}
          {reason === 'leased' ? (
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              <LeaseField label="Leased to" name="leasedTo" value={leasedTo} error={errors.leasedTo} onChange={setLeasedTo} />
              <LeaseField label="Amount" name="leaseAmount" value={leaseAmount} error={errors.leaseAmount} onChange={setLeaseAmount} />
              <LeaseField label="Term" name="leaseTerm" value={leaseTerm} error={errors.leaseTerm} onChange={setLeaseTerm} />
            </div>
          ) : null}
          <Button className="mt-4" type="submit" disabled={pending} aria-busy={pending}>
            {pending ? 'Removing...' : 'Remove listing'}
          </Button>
        </>
      ) : null}
    </form>
  )
}

function LeaseField({
  label,
  name,
  value,
  error,
  onChange,
}: {
  label: string
  name: string
  value: string
  error?: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      <input
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none"
      />
      {error ? <span className="mt-2 block text-sm font-medium text-red-600">{error}</span> : null}
    </label>
  )
}
