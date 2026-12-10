'use client'

import React, { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/Button'
import { PlanRequired } from '@/components/listing/PlanRequired'
import { formatListingPrice } from '@/lib/listingPrice'
import {
  assignListingImages,
  detailImageLimit,
  emptyWizardDraft,
  wizardConfirmed,
  wizardErrors,
  wizardMove,
  wizardPayload,
  wizardPhotoError,
  type WizardDraft,
  type WizardImage,
  type WizardStep,
} from '@/lib/listingWizard'
import { typesForKind } from '@/lib/mapFilters'
import { wizardColumns, wizardFrame } from '@/lib/wizardLayout'

const stepTitle: Record<WizardStep, string> = {
  place: 'Address',
  details: 'Details',
  story: 'Description',
  photos: 'Photos',
  confirm: 'Confirmation',
}

export function ListingWizard({
  open,
  onUpload,
  onSubmit,
}: {
  open: boolean
  onUpload: (file: File) => Promise<{ ok: true; id: number; message: string } | { ok: false; id: number; message: string }>
  onSubmit: (draft: WizardDraft) => Promise<string>
}) {
  const [step, setStep] = useState<WizardStep>('place')
  const [draft, setDraft] = useState<WizardDraft>(emptyWizardDraft)
  const [preview, setPreview] = useState('')
  const [detailViews, setDetailViews] = useState<{ id: number; url: string }[]>([])
  const previewUrl = useRef('')
  const detailUrls = useRef<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState('')
  const [pending, setPending] = useState(false)

  useEffect(() => {
    return () => {
      if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
      for (const url of detailUrls.current) URL.revokeObjectURL(url)
    }
  }, [])

  function change(
    field: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description',
    value: string,
  ) {
    setDraft((current) => {
      if (field !== 'kind') return { ...current, [field]: value }
      const kind = value === 'sale' || value === 'lease' || value === 'coworking' ? value : ''
      const propertyType = typesForKind(kind).includes(current.propertyType) ? current.propertyType : ''
      return { ...current, kind, propertyType }
    })
  }

  async function addImages(files: File[]) {
    if (files.length === 0) return
    setPending(true)
    let primary: WizardImage | null =
      draft.photoId > 0
        ? { name: draft.photoName, size: draft.photoSize, type: draft.photoType, id: draft.photoId }
        : null
    let details = [...draft.details]
    const views: { id: number; url: string }[] = []
    let message = ''
    try {
      for (const file of files) {
        const found = wizardPhotoError({ photoName: file.name, photoSize: file.size, photoType: file.type })
        if (found) {
          message = found
          break
        }
        if (primary && details.length >= detailImageLimit) {
          message = `Add up to ${detailImageLimit} detail images.`
          break
        }
        const saved = await onUpload(file)
        if (!saved.ok) {
          message = saved.message
          break
        }
        const image = { name: file.name, size: file.size, type: file.type, id: saved.id }
        const placed = assignListingImages({ primary, details }, [image])
        if (placed.primary?.id === image.id && primary?.id !== image.id) {
          const url = URL.createObjectURL(file)
          if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
          previewUrl.current = url
          setPreview(url)
        } else if (placed.details.some((item) => item.id === image.id) && !details.some((item) => item.id === image.id)) {
          const url = URL.createObjectURL(file)
          detailUrls.current.push(url)
          views.push({ id: image.id, url })
        }
        primary = placed.primary
        details = placed.details
        if (placed.error) {
          message = placed.error
          break
        }
      }
      setDraft((current) => ({
        ...current,
        photoName: primary?.name || '',
        photoSize: primary?.size || 0,
        photoType: primary?.type || '',
        photoId: primary?.id || 0,
        details,
      }))
      if (views.length > 0) setDetailViews((current) => [...current, ...views])
      setErrors(message ? { photo: message } : {})
    } finally {
      setPending(false)
    }
  }

  function makePrimary(id: number) {
    const detail = draft.details.find((item) => item.id === id)
    const view = detailViews.find((item) => item.id === id)
    if (!detail || !view || draft.photoId <= 0) return
    const previous = { name: draft.photoName, size: draft.photoSize, type: draft.photoType, id: draft.photoId }
    const previousUrl = preview
    detailUrls.current = detailUrls.current.filter((url) => url !== view.url)
    if (previousUrl) detailUrls.current.push(previousUrl)
    previewUrl.current = view.url
    setPreview(view.url)
    setDetailViews((current) => [...current.filter((item) => item.id !== id), { id: previous.id, url: previousUrl }])
    setDraft((current) => ({
      ...current,
      photoName: detail.name,
      photoSize: detail.size,
      photoType: detail.type,
      photoId: detail.id,
      details: [...current.details.filter((item) => item.id !== id), previous],
    }))
  }

  function removeImage(id: number) {
    if (id === draft.photoId) {
      if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
      const next = draft.details[0]
      const nextView = next ? detailViews.find((item) => item.id === next.id) : undefined
      if (next && nextView) {
        detailUrls.current = detailUrls.current.filter((url) => url !== nextView.url)
        previewUrl.current = nextView.url
        setPreview(nextView.url)
        setDetailViews((current) => current.filter((item) => item.id !== next.id))
        setDraft((current) => ({
          ...current,
          photoName: next.name,
          photoSize: next.size,
          photoType: next.type,
          photoId: next.id,
          details: current.details.filter((item) => item.id !== next.id),
        }))
        return
      }
      previewUrl.current = ''
      setPreview('')
      setDraft((current) => ({ ...current, photoName: '', photoSize: 0, photoType: '', photoId: 0 }))
      return
    }
    const view = detailViews.find((item) => item.id === id)
    if (view) {
      URL.revokeObjectURL(view.url)
      detailUrls.current = detailUrls.current.filter((url) => url !== view.url)
    }
    setDetailViews((current) => current.filter((item) => item.id !== id))
    setDraft((current) => ({ ...current, details: current.details.filter((item) => item.id !== id) }))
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
      const message = await onSubmit(draft)
      if (message === wizardConfirmed) setDone(message)
      else setErrors({ form: message })
    } finally {
      setPending(false)
    }
  }

  if (!open) {
    return (
      <section className={wizardFrame}>
        <div className="mx-auto max-w-3xl">
          <PlanRequired />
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
        {!done && step === 'photos' ? (
          <PhotoFields
            primary={
              preview && draft.photoId > 0
                ? { id: draft.photoId, name: draft.photoName, url: preview }
                : null
            }
            details={detailViews.map((image) => ({
              ...image,
              name: draft.details.find((item) => item.id === image.id)?.name || 'image',
            }))}
            error={errors.photo || errors.details}
            onAdd={addImages}
            onMakePrimary={makePrimary}
            onRemove={removeImage}
          />
        ) : null}
        {!done && step === 'confirm' ? (
          <ConfirmFields draft={draft} preview={preview} details={detailViews} errors={errors} />
        ) : null}
        {!done ? (
          <div className="mt-8 flex gap-3">
            <Button
              type="button"
              variant="secondary"
              disabled={pending}
              onClick={() => setStep((current) => wizardMove(current, 'back'))}
            >
              Back
            </Button>
            {step === 'confirm' ? (
              <Button type="button" disabled={pending} aria-busy={pending} onClick={() => void confirm()}>
                {pending ? 'Saving...' : 'Confirm'}
              </Button>
            ) : (
              <Button type="button" disabled={pending} aria-busy={pending} onClick={next}>
                {pending ? 'Saving...' : 'Next'}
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
  name: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description'
  value: string
  error?: string
  onChange: (
    field: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description',
    value: string,
  ) => void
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
  onChange: (
    field: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description',
    value: string,
  ) => void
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

function numericPrice(value: string) {
  const cleaned = value.replace(/[^\d.]/g, '')
  const dot = cleaned.indexOf('.')
  if (dot < 0) return cleaned
  return `${cleaned.slice(0, dot + 1)}${cleaned.slice(dot + 1).replace(/\./g, '').slice(0, 2)}`
}

function DetailFields({
  draft,
  errors,
  onChange,
}: {
  draft: WizardDraft
  errors: Record<string, string>
  onChange: (
    field: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description',
    value: string,
  ) => void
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
      <PropertyTypeField draft={draft} error={errors.propertyType} onChange={onChange} />
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink">Price</span>
        <input
          name="price"
          inputMode="decimal"
          value={draft.price}
          onChange={(event) => onChange('price', numericPrice(event.target.value))}
          className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none"
        />
        {errors.price ? <span className="mt-2 block text-sm font-medium text-red-600">{errors.price}</span> : null}
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink">Price period</span>
        <select
          name="pricePeriod"
          value={draft.pricePeriod}
          onChange={(event) => onChange('pricePeriod', event.target.value)}
          className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none"
        >
          <option value="">Choose</option>
          <option value="week">Weekly</option>
          <option value="month">Monthly</option>
          <option value="year">Yearly</option>
        </select>
        {errors.pricePeriod ? <span className="mt-2 block text-sm font-medium text-red-600">{errors.pricePeriod}</span> : null}
      </label>
    </div>
  )
}

function PropertyTypeField({
  draft,
  error,
  onChange,
}: {
  draft: WizardDraft
  error?: string
  onChange: (
    field: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description',
    value: string,
  ) => void
}) {
  const kind = draft.kind === 'sale' || draft.kind === 'lease' || draft.kind === 'coworking' ? draft.kind : ''
  const options = typesForKind(kind)
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">Property type</span>
      <select
        name="propertyType"
        value={options.includes(draft.propertyType) ? draft.propertyType : ''}
        disabled={options.length === 0}
        onChange={(event) => onChange('propertyType', event.target.value)}
        className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none disabled:bg-sand"
      >
        <option value="">Choose</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="mt-2 block text-sm font-medium text-red-600">{error}</span> : null}
    </label>
  )
}

function StoryFields({
  draft,
  errors,
  onChange,
}: {
  draft: WizardDraft
  errors: Record<string, string>
  onChange: (
    field: 'street' | 'city' | 'state' | 'postalCode' | 'kind' | 'propertyType' | 'price' | 'pricePeriod' | 'description',
    value: string,
  ) => void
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

const previewStyle = { width: '100%', maxHeight: 240, objectFit: 'cover' as const, borderRadius: 16 }

function PhotoFields({
  primary,
  details,
  error,
  onAdd,
  onMakePrimary,
  onRemove,
}: {
  primary: { id: number; name: string; url: string } | null
  details: { id: number; name: string; url: string }[]
  error?: string
  onAdd: (files: File[]) => void
  onMakePrimary: (id: number) => void
  onRemove: (id: number) => void
}) {
  const images = primary ? [primary, ...details] : details
  return (
    <div className="mt-6">
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-ink">Add images</span>
        <span className="mb-2 block text-sm text-slate">
          Each image you add stays. The first image is the primary image, shown on the listing. Later images are shown
          when the listing is opened.
        </span>
        <input
          name="photos"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={(event) => {
            onAdd([...(event.target.files || [])])
            event.target.value = ''
          }}
          className="block w-full text-base text-ink"
        />
      </label>
      {images.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {images.map((image) => {
            const isPrimary = primary?.id === image.id
            return (
              <div key={image.id}>
                <img src={image.url} alt="" style={{ width: '100%', height: 96, objectFit: 'cover', borderRadius: 12 }} />
                <p className="m-0 mt-2 text-sm font-semibold text-ink">{isPrimary ? 'Primary image' : image.name}</p>
                {isPrimary ? null : (
                  <button type="button" onClick={() => onMakePrimary(image.id)} className="mt-1 text-sm font-semibold text-ink">
                    Use as primary
                  </button>
                )}
                <button type="button" onClick={() => onRemove(image.id)} className="mt-1 block text-sm font-semibold text-ink">
                  Remove
                </button>
              </div>
            )
          })}
        </div>
      ) : null}
      {error ? <span className="mt-2 block text-sm font-medium text-red-600">{error}</span> : null}
    </div>
  )
}

function ConfirmFields({
  draft,
  preview,
  details,
  errors,
}: {
  draft: WizardDraft
  preview: string
  details: { id: number; url: string }[]
  errors: Record<string, string>
}) {
  const errorText = Object.values(errors)[0]
  return (
    <div className="mt-6">
      <p className="m-0 text-lg font-bold text-ink">{draft.street || 'New listing'}</p>
      <p className="m-0 mt-2 text-base text-slate">
        {[draft.city, draft.state, draft.postalCode].filter(Boolean).join(', ') || 'Address not entered'}
      </p>
      <p className="m-0 mt-2 text-base font-bold text-ink">
        {formatListingPrice(
          draft.kind === 'sale' || draft.kind === 'lease' || draft.kind === 'coworking' ? draft.kind : 'lease',
          /^\d+(\.\d{1,2})?$/.test(draft.price.trim()) ? Number(draft.price) : null,
          draft.pricePeriod,
        )}
      </p>
      {preview ? (
        <div className="mt-4">
          <p className="m-0 text-sm font-semibold text-ink">Primary image</p>
          <img src={preview} alt="" style={{ ...previewStyle, marginTop: 8 }} />
        </div>
      ) : null}
      {details.length > 0 ? (
        <div className="mt-4">
          <p className="m-0 text-sm font-semibold text-ink">Detail images</p>
          <div className="mt-2 grid grid-cols-4 gap-3">
            {details.map((image) => (
              <img key={image.id} src={image.url} alt="" style={{ width: '100%', height: 72, objectFit: 'cover', borderRadius: 12 }} />
            ))}
          </div>
        </div>
      ) : null}
      {errorText ? <p className="m-0 mt-4 text-sm font-medium text-red-600">{errorText}</p> : null}
    </div>
  )
}
