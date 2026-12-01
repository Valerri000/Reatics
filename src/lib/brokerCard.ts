import { brokerName, cleanProfileText } from '@/lib/brokerProfile'
import { inBrokerDirectory } from '@/lib/directoryRule'

export type BrokerCard = {
  id: number
  href: string
  name: string
  title: string
  bio: string
  officePhone: string
  mobilePhone: string
  email: string
  company: string
  dreNumber: string
  markets: string
  propertyTypes: string
  photoUrl: string
}

export function brokerCardFrom(account: {
  id: number
  role?: string | null
  firstName?: string | null
  lastName?: string | null
  jobTitle?: string | null
  bio?: string | null
  officePhone?: string | null
  mobilePhone?: string | null
  email?: string | null
  company?: string | null
  dreNumber?: string | null
  dreValidated?: boolean | null
  markets?: string | null
  propertyTypes?: string | null
  subscriptionStatus?: string | null
  photoUrl?: string | null
}): BrokerCard | null {
  if (!inBrokerDirectory(account)) return null
  return {
    id: account.id,
    href: `/brokers/${account.id}`,
    name: brokerName(account),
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
