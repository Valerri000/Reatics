export const referralFeePercent = 10

export const referralStatuses = ['received', 'signed', 'settled'] as const

export type ReferralStatus = (typeof referralStatuses)[number]

export type ReferralInput = {
  name: string
  email: string
  message: string
  listing: string
  providerPhone?: string
  providerEmail?: string
}

export type ReferralErrors = {
  name?: string
  email?: string
  message?: string
  listing?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function referralErrors(input: ReferralInput): ReferralErrors {
  const errors: ReferralErrors = {}
  if (!input.name.trim()) errors.name = 'Enter your name.'
  const email = input.email.trim()
  if (!email) errors.email = 'Enter your email address.'
  else if (!emailPattern.test(email)) errors.email = 'Enter a valid email address.'
  if (!input.message.trim()) errors.message = 'Enter your message.'
  if (!input.listing.trim()) errors.listing = 'Choose a listing.'
  return errors
}

export function referralReady(input: ReferralInput) {
  const errors = referralErrors(input)
  return !errors.name && !errors.email && !errors.message && !errors.listing
}

export function referralPayload(input: ReferralInput) {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    listing: input.listing.trim(),
    status: 'received' as const,
    feePercent: referralFeePercent,
  }
}

export function referralCreatesCharge() {
  return false
}

export function referralHidesProvider(record: Record<string, unknown>) {
  return !('providerPhone' in record) && !('providerEmail' in record)
}
