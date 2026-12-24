export type LeaseApplicationInput = {
  businessName: string
  contactName: string
  email: string
  phone: string
  guarantorName: string
  authorized: boolean
}

export type LeaseApplicationErrors = Partial<Record<keyof LeaseApplicationInput, string>>

export const applicationSaved = 'Application saved.'
export const applicationClosed = 'Applications are open for California lease listings only.'
export const applicationSignIn = 'Sign in to apply.'
export const screeningAuthorized = 'I authorize screening for this application.'

export function emptyLeaseApplication(): LeaseApplicationInput {
  return {
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    guarantorName: '',
    authorized: false,
  }
}

export function leaseApplicationErrors(input: LeaseApplicationInput) {
  const errors: LeaseApplicationErrors = {}
  if (!input.businessName.trim()) errors.businessName = 'Enter the business name.'
  if (!input.contactName.trim()) errors.contactName = 'Enter the contact name.'
  if (!input.email.trim() || !input.email.includes('@')) errors.email = 'Enter an email.'
  if (!input.phone.trim()) errors.phone = 'Enter a phone number.'
  if (!input.guarantorName.trim()) errors.guarantorName = 'Enter the owner or guarantor name.'
  if (!input.authorized) errors.authorized = 'Authorize screening to send the application.'
  return errors
}

export function leaseApplicationPacket(input: LeaseApplicationInput) {
  return {
    businessName: input.businessName.trim(),
    contactName: input.contactName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    guarantorName: input.guarantorName.trim(),
    authorized: true,
  }
}
