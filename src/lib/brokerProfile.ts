import { asksForDre } from '@/lib/dreRequirement'

export const brokerProfileFields = [
  'photo',
  'name',
  'title',
  'bio',
  'officePhone',
  'mobilePhone',
  'email',
  'company',
  'dreNumber',
  'markets',
  'propertyTypes',
] as const

export type BrokerProfileInput = {
  firstName?: string | null
  lastName?: string | null
  jobTitle?: string | null
  bio?: string | null
  officePhone?: string | null
  mobilePhone?: string | null
  email?: string | null
  company?: string | null
  dreNumber?: string | null
  markets?: string | null
  propertyTypes?: string | null
  photoUrl?: string | null
}

export function cleanProfileText(value: string | null | undefined, max = 240) {
  return (value || '').replace(/\s+/g, ' ').trim().slice(0, max)
}

export function brokerName(account: { firstName?: string | null; lastName?: string | null }) {
  return [cleanProfileText(account.firstName, 80), cleanProfileText(account.lastName, 80)].filter(Boolean).join(' ')
}

export function profileView(account: BrokerProfileInput) {
  const firstName = cleanProfileText(account.firstName, 80)
  const lastName = cleanProfileText(account.lastName, 80)
  return {
    firstName,
    lastName,
    name: [firstName, lastName].filter(Boolean).join(' '),
    title: cleanProfileText(account.jobTitle, 80),
    bio: cleanProfileText(account.bio, 400),
    officePhone: cleanProfileText(account.officePhone, 40),
    mobilePhone: cleanProfileText(account.mobilePhone, 40),
    email: cleanProfileText(account.email, 120),
    company: cleanProfileText(account.company, 120),
    dreNumber: cleanProfileText(account.dreNumber, 20),
    markets: cleanProfileText(account.markets, 160),
    propertyTypes: cleanProfileText(account.propertyTypes, 160),
    photoUrl: account.photoUrl?.trim() || '',
  }
}

export type BrokerProfileView = ReturnType<typeof profileView>

export function profileUpdate(input: BrokerProfileInput & { role?: string | null; title?: string | null }) {
  const data: Record<string, string> = {
    firstName: cleanProfileText(input.firstName, 80),
    lastName: cleanProfileText(input.lastName, 80),
    jobTitle: cleanProfileText(input.title ?? input.jobTitle, 80),
    bio: cleanProfileText(input.bio, 400),
    officePhone: cleanProfileText(input.officePhone, 40),
    mobilePhone: cleanProfileText(input.mobilePhone, 40),
    company: cleanProfileText(input.company, 120),
    markets: cleanProfileText(input.markets, 160),
    propertyTypes: cleanProfileText(input.propertyTypes, 160),
  }
  if (asksForDre(input.role)) data.dreNumber = cleanProfileText(input.dreNumber, 20)
  return data
}
