'use client'

import React, { useState } from 'react'

import { Button } from '@/components/Button'
import {
  emptyWizardDraft,
  wizardConfirmed,
  wizardErrors,
  wizardMove,
  wizardPayload,
  type WizardDraft,
  type WizardStep,
} from '@/lib/listingWizard'
import { wizardColumns, wizardFrame } from '@/lib/wizardLayout'

const stepTitle: Record<WizardStep, string> = {
  place: 'Address',
  details: 'Details',
  story: 'Description',
  confirm: 'Confirmation',
}

export function ListingWizard({
  open,
  onSubmit,
}: {
  open: boolean
  onSubmit: (draft: WizardDraft) => Promise<string>
}) {
  const [step, setStep] = useState<WizardStep>('place')
  const [draft, setDraft] = useState<WizardDraft>(emptyWizardDraft)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState('')
  const [pending, setPending] = useState(false)

  function change(field: keyof WizardDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function next() {
    const found = wizardErrors(step, draft)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setStep((current) => wizardMove(current, 'next'))
  }

  async function confirm() {
    const found = wizardErrors('confirm', draft)
    setErrors(found)
    if (!wizardPayload(draft)) return
    setPending(true)
    try {
      setDone(await onSubmit(draft))
    } finally {
      setPending(false)
    }
  }

  if (!open) {
    return (
      <section className={wizardFrame}>
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white px-8 py-16 text-center">
          <h2 className="m-0 text-2xl font-black tracking-tight text-ink">An active plan is required to add a listing.</h2>
        </div>
      </section>
    )
  }

  return (
    <section className={wizardFrame}>
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-8">
        <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-slate">{stepTitle[step]}</p>
        {done ? <p className="m-0 mt-6 text-lg font-bold text-ink">{done || wizardConfirmed}</p> : null}
        {!done && step === 'place' ? <PlaceFields draft={draft} errors={errors} onChange={change} /> : null}
        {!done && step === 'details' ? <DetailFields draft={draft} errors={errors} onChange={change} /> : null}
        {!done && step === 'story' ? <StoryFields draft={draft} errors={errors} onChange={change} /> : null}
        {!done && step === 'confirm' ? <ConfirmFields draft={draft} errors={errors} /> : null}
        {!done ? (
          <div className="mt-8 flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep((current) => wizardMove(current, 'back'))}>
              Back
            </Button>
            {step === 'confirm' ? (
              <Button type="button" disabled={pending} aria-busy={pending} onClick={() => void confirm()}>
                {pending ? 'Saving...' : 'Confirm'}
              </Button>
            ) : (
              <Button type="button" onClick={next}>
                Next
              </Button>
            )}
          </div>
        ) : null}
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
}: {
  label: string
  name: keyof WizardDraft
  value: string
  error?: string
  onChange: (field: keyof WizardDraft, value: string) => void
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      <input
        name={name}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none"
      />
      {error ? <span className="mt-2 block text-sm font-medium text-red-600">{error}</span> : null}
    </label>
  )
}

function PlaceFields({
  draft,
  errors,
  onChange,
}: {
  draft: WizardDraft
  errors: Record<string, string>
  onChange: (field: keyof WizardDraft, value: string) => void
}) {
  return (
    <div className={`mt-6 ${wizardColumns()}`}>
      <Field label="Street" name="street" value={draft.street} error={errors.street} onChange={onChange} />
      <Field label="City" name="city" value={draft.city} error={errors.city} onChange={onChange} />
      <Field label="State" name="state" value={draft.state} error={errors.state} onChange={onChange} />
      <Field label="ZIP code" name="postalCode" value={draft.postalCode} error={errors.postalCode} onChange={onChange} />
    </div>
  )
}

function DetailFields({
  draft,
  errors,
  onChange,
}: {
  draft: WizardDraft
  errors: Record<string, string>
  onChange: (field: keyof WizardDraft, value: string) => void
}) {
  return (
    <div className={`mt-6 ${wizardColumns()}`}>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink">Transaction</span>
        <select
          name="kind"
          value={draft.kind}
          onChange={(event) => onChange('kind', event.target.value)}
          className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none"
        >
          <option value="">Choose</option>
          <option value="sale">For sale</option>
          <option value="lease">For lease</option>
          <option value="coworking">Coworking</option>
        </select>
        {errors.kind ? <span className="mt-2 block text-sm font-medium text-red-600">{errors.kind}</span> : null}
      </label>
      <Field label="Property type" name="propertyType" value={draft.propertyType} error={errors.propertyType} onChange={onChange} />
      <Field label="Price" name="price" value={draft.price} error={errors.price} onChange={onChange} />
    </div>
  )
}

function StoryFields({
  draft,
  errors,
  onChange,
}: {
  draft: WizardDraft
  errors: Record<string, string>
  onChange: (field: keyof WizardDraft, value: string) => void
}) {
  return (
    <label className="mt-6 block">
      <span className="mb-2 block text-sm font-semibold text-ink">Description</span>
      <textarea
        name="description"
        value={draft.description}
        onChange={(event) => onChange('description', event.target.value)}
        className="min-h-32 w-full rounded-xl border border-line bg-white px-3 py-3 text-base text-ink outline-none"
      />
      {errors.description ? <span className="mt-2 block text-sm font-medium text-red-600">{errors.description}</span> : null}
    </label>
  )
}

function ConfirmFields({ draft, errors }: { draft: WizardDraft; errors: Record<string, string> }) {
  const errorText = Object.values(errors)[0]
  return (
    <div className="mt-6">
      <p className="m-0 text-lg font-bold text-ink">{draft.street || 'New listing'}</p>
      <p className="m-0 mt-2 text-base text-slate">
        {[draft.city, draft.state, draft.postalCode].filter(Boolean).join(', ') || 'Address not entered'}
      </p>
      {errorText ? <p className="m-0 mt-4 text-sm font-medium text-red-600">{errorText}</p> : null}
    </div>
  )
}
