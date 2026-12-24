export const leaseFeeHeld = 'The lease fee is not charged yet.'
export const sendWordingHeld = 'The confirmation wording is not in yet.'
export const screeningHeld = 'The screening provider is not connected.'
export const screeningIdle = 'No screening ordered yet.'
export const screeningRecorded = 'Screening ordered. The screening provider is not connected.'
export const airLocked = 'The lease upload stays locked until an approval is recorded.'
export const signLocked = 'DocuSign stays locked until the lease is marked final.'
export const siteDoesNotDecide = 'The site does not approve or decline an application.'
export const approvalRecorded = 'Approval recorded.'
export const declineRecorded = 'Decline recorded.'
export const approvalAlready = 'Approval is already recorded.'
export const declineAlready = 'Decline is already recorded.'
export const leasePdfSaved = 'Lease PDF saved.'
export const leaseMarkedFinal = 'Lease marked final.'

export type DealDecision = 'approved' | 'declined'

export function recordedDecision(value?: string | null): DealDecision | null {
  if (value === 'approved' || value === 'declined') return value
  return null
}

export function nextDecision(current: string | null | undefined, choice: string) {
  const existing = recordedDecision(current)
  if (existing) return existing
  return recordedDecision(choice)
}

export function canRecordDecision(role?: string | null) {
  return role === 'broker' || role === 'owner' || role === 'broker-owner'
}

export function screeningOpen(decision?: string | null) {
  return recordedDecision(decision) !== 'declined'
}

export function airOpen(decision?: string | null) {
  return recordedDecision(decision) === 'approved'
}

export function docusignOpen(leaseFinal?: boolean | null) {
  return leaseFinal === true
}

export function liveSendOpen(wording?: string | null) {
  return Boolean(wording?.trim())
}

export function leaseFeeCharged() {
  return false
}

export function dealReader(input: {
  userId?: number | null
  staff?: boolean
  applicantId?: number | null
  listingAccountId?: number | null
  participantIds?: number[]
}) {
  if (!input.userId) return false
  if (input.staff) return true
  if (input.applicantId === input.userId) return true
  if (input.listingAccountId === input.userId) return true
  return Boolean(input.participantIds?.includes(input.userId))
}
