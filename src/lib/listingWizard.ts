export const wizardSteps = ['place', 'details', 'story', 'confirm'] as const

export type WizardStep = (typeof wizardSteps)[number]

export type WizardDraft = {
  street: string
  city: string
  state: string
  postalCode: string
  kind: string
  propertyType: string
  price: string
  description: string
}

export const emptyWizardDraft: WizardDraft = {
  street: '',
  city: '',
  state: '',
  postalCode: '',
  kind: '',
  propertyType: '',
  price: '',
  description: '',
}

export const wizardConfirmed = 'Listing submitted. It stays out of search until it is approved.'

const kinds = new Set(['sale', 'lease', 'coworking'])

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
    if (!kinds.has(draft.kind)) errors.kind = 'Choose sale, lease, or coworking.'
    if (!draft.propertyType.trim()) errors.propertyType = 'Enter the property type.'
    if (!draft.price.trim() || !Number.isFinite(Number(draft.price))) errors.price = 'Enter the price.'
  }
  if (step === 'story' || step === 'confirm') {
    if (!draft.description.trim()) errors.description = 'Enter a description.'
  }
  return errors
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
    description: draft.description.trim(),
    availability: 'available' as const,
    approved: false,
    robots: 'noindex' as const,
    sitemap: false,
  }
}
