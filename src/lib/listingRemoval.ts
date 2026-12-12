export const removalReasons = [
  { value: 'leased', label: 'Leased' },
  { value: 'lost', label: 'Lost' },
  { value: 'withdrawn', label: 'Withdrawn' },
] as const

export type RemovalReason = (typeof removalReasons)[number]['value']

export type RemovalInput = {
  slug: string
  reason: string
  leasedTo?: string
  leaseAmount?: string
  leaseTerm?: string
}

export function removalErrors(input: RemovalInput) {
  const errors: Record<string, string> = {}
  if (!removalReasons.some((item) => item.value === input.reason)) errors.reason = 'Choose why the listing is leaving.'
  if (input.reason !== 'leased') return errors
  if (!input.leasedTo?.trim()) errors.leasedTo = 'Enter who it was leased to.'
  if (!input.leaseAmount?.trim() || !Number.isFinite(Number(input.leaseAmount))) errors.leaseAmount = 'Enter the amount.'
  if (!input.leaseTerm?.trim()) errors.leaseTerm = 'Enter the term.'
  return errors
}

export function removalCreatesLease() {
  return false
}

export function removalUpdate(input: RemovalInput) {
  const leased = input.reason === 'leased'
  const removalReason = removalReasons.find((item) => item.value === input.reason)?.value ?? 'withdrawn'
  return {
    slug: input.slug,
    availability: 'unavailable' as const,
    robots: 'noindex' as const,
    sitemap: false,
    removalReason,
    leasedTo: leased ? input.leasedTo?.trim() || '' : '',
    leaseAmount: leased ? Number(input.leaseAmount) : null,
    leaseTerm: leased ? input.leaseTerm?.trim() || '' : '',
    createsLease: removalCreatesLease(),
  }
}
