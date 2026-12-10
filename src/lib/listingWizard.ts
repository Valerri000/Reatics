import { acceptedPricePeriod } from '@/lib/listingPrice'
import { typesForKind } from '@/lib/mapFilters'
import { photoSizeMessage } from '@/lib/photoSize'

export const wizardSteps = ['place', 'details', 'story', 'photos', 'confirm'] as const

export const detailImageLimit = 8

export type WizardStep = (typeof wizardSteps)[number]

export type WizardImage = {
  name: string
  size: number
  type: string
  id: number
}

export type WizardDraft = {
  street: string
  city: string
  state: string
  postalCode: string
  kind: string
  propertyType: string
  price: string
  pricePeriod: string
  description: string
  photoName: string
  photoSize: number
  photoType: string
  photoId: number
  details: WizardImage[]
}

export const emptyWizardDraft: WizardDraft = {
  street: '',
  city: '',
  state: '',
  postalCode: '',
  kind: '',
  propertyType: '',
  price: '',
  pricePeriod: '',
  description: '',
  photoName: '',
  photoSize: 0,
  photoType: '',
  photoId: 0,
  details: [],
}

export const wizardConfirmed = 'Listing submitted. It stays out of search until it is approved.'
export const listingAddressTaken = 'A listing for this address is already saved.'

export function listingSaveTarget(
  accountId: number,
  existing: { id: number; accountId: number | null; approved: boolean } | null,
) {
  if (!existing) return { action: 'create' as const }
  if (existing.accountId !== accountId) return { action: 'reject' as const, message: listingAddressTaken }
  return { action: 'update' as const, id: existing.id, keepApproved: existing.approved }
}

export function wizardMove(step: WizardStep, direction: 'back' | 'next'): WizardStep {
  const index = wizardSteps.indexOf(step)
  const next = direction === 'next' ? index + 1 : index - 1
  return wizardSteps[Math.min(wizardSteps.length - 1, Math.max(0, next))]
}

export function wizardErrors(step: WizardStep, draft: WizardDraft) {
  const errors: Record<string, string> = {}
  if (step === 'place' || step === 'confirm') {
    if (!draft.street.trim()) errors.street = 'Enter the street.'
    if (!draft.city.trim()) errors.city = 'Enter the city.'
    if (!draft.state.trim()) errors.state = 'Enter the state.'
    if (!draft.postalCode.trim()) errors.postalCode = 'Enter the ZIP code.'
  }
  if (step === 'details' || step === 'confirm') {
    const kind = draft.kind === 'sale' || draft.kind === 'lease' || draft.kind === 'coworking' ? draft.kind : ''
    if (!kind) errors.kind = 'Choose sale, lease, or coworking.'
    else if (!typesForKind(kind).includes(draft.propertyType)) errors.propertyType = 'Choose the property type.'
    const priceError = wizardPriceError(draft.price)
    if (priceError) errors.price = priceError
    if (!acceptedPricePeriod(draft.pricePeriod)) errors.pricePeriod = 'Choose how often this price is charged.'
  }
  if (step === 'story' || step === 'confirm') {
    if (!draft.description.trim()) errors.description = 'Enter a description.'
  }
  if (step === 'photos' || step === 'confirm') {
    const photo = wizardPhotoError(draft)
    if (photo) errors.photo = photo
    else if (!Number.isInteger(draft.photoId) || draft.photoId <= 0) errors.photo = 'Add a photo of the property.'
    const details = wizardDetailError(draft.details)
    if (details) errors.details = details
  }
  return errors
}

export function wizardPriceError(price: string) {
  const value = price.trim()
  if (!value) return 'Enter the price.'
  if (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) <= 0) return 'Enter the price as a number.'
  return ''
}

export function acceptedListingPhoto(type: string, name: string) {
  const mime = type.toLowerCase()
  if (mime === 'image/jpeg' || mime === 'image/png' || mime === 'image/webp' || mime === 'image/jpg') return true
  return /\.(jpe?g|png|webp)$/i.test(name)
}

export function wizardPhotoError(draft: Pick<WizardDraft, 'photoName' | 'photoSize' | 'photoType'>) {
  if (!draft.photoName.trim() || draft.photoSize <= 0) return 'Add a photo of the property.'
  const size = photoSizeMessage(draft.photoSize)
  if (size) return size
  if (!acceptedListingPhoto(draft.photoType, draft.photoName)) return 'Use a JPEG, PNG, or WebP photo.'
  return ''
}

export function wizardDetailError(details: WizardImage[]) {
  if (details.length > detailImageLimit) return `Add up to ${detailImageLimit} detail images.`
  for (const image of details) {
    const error = wizardPhotoError({ photoName: image.name, photoSize: image.size, photoType: image.type })
    if (error) return error
    if (!Number.isInteger(image.id) || image.id <= 0) return 'The detail image was not saved.'
  }
  return ''
}

export function assignListingImages(
  current: { primary: WizardImage | null; details: WizardImage[] },
  incoming: WizardImage[],
) {
  let primary = current.primary
  const details = [...current.details]
  let error = ''
  for (const image of incoming) {
    const photoError = wizardPhotoError({ photoName: image.name, photoSize: image.size, photoType: image.type })
    if (photoError) {
      error = photoError
      break
    }
    if (!Number.isInteger(image.id) || image.id <= 0) {
      error = 'The detail image was not saved.'
      break
    }
    if (primary?.id === image.id || details.some((item) => item.id === image.id)) continue
    if (!primary) {
      primary = image
      continue
    }
    if (details.length >= detailImageLimit) {
      error = `Add up to ${detailImageLimit} detail images.`
      break
    }
    details.push(image)
  }
  return { primary, details, error }
}

export function wizardPayload(draft: WizardDraft) {
  if (Object.keys(wizardErrors('confirm', draft)).length > 0) return null
  const title = draft.street.trim()
  return {
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    street: title,
    city: draft.city.trim(),
    state: draft.state.trim(),
    postalCode: draft.postalCode.trim(),
    kind: draft.kind as 'sale' | 'lease' | 'coworking',
    propertyType: draft.propertyType.trim(),
    price: Number(draft.price),
    pricePeriod: draft.pricePeriod as 'week' | 'month' | 'year',
    description: draft.description.trim(),
    availability: 'available' as const,
    approved: false,
    robots: 'noindex' as const,
    sitemap: false,
  }
}
