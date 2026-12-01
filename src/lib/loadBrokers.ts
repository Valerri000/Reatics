import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'

import { brokerCardFrom, type BrokerCard } from '@/lib/brokerCard'
import { visibleBrokerListings } from '@/lib/brokerListings'
import { profileView, type BrokerProfileView } from '@/lib/brokerProfile'
import config from '@/payload.config'
import type { User } from '@/payload-types'

function photoUrl(photo: User['photo']) {
  if (photo && typeof photo === 'object' && photo.url) return photo.url
  return ''
}

function cardFromUser(user: User): BrokerCard | null {
  return brokerCardFrom({
    id: user.id,
    role: user.role,
    firstName: user.firstName,
    lastName: user.lastName,
    jobTitle: user.jobTitle,
    bio: user.bio,
    officePhone: user.officePhone,
    mobilePhone: user.mobilePhone,
    email: user.email,
    company: user.company,
    dreNumber: user.dreNumber,
    dreValidated: user.dreValidated,
    markets: user.markets,
    propertyTypes: user.propertyTypes,
    subscriptionStatus: user.subscriptionStatus,
    photoUrl: photoUrl(user.photo),
  })
}

export async function loadPublicBrokers(): Promise<BrokerCard[]> {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'users',
      depth: 1,
      limit: 100,
      overrideAccess: true,
      where: {
        and: [
          { role: { in: ['broker', 'broker-owner'] } },
          { dreValidated: { equals: true } },
          { subscriptionStatus: { equals: 'active' } },
        ],
      },
    })
    return result.docs.flatMap((doc) => {
      const card = cardFromUser(doc)
      return card ? [card] : []
    })
  } catch {
    return []
  }
}

export async function loadPublicBroker(id: number) {
  try {
    const payload = await getPayload({ config })
    const user = await payload.findByID({ collection: 'users', id, depth: 1, overrideAccess: true })
    const broker = cardFromUser(user)
    if (!broker) return null
    const listings = await payload.find({
      collection: 'listings',
      depth: 0,
      limit: 50,
      overrideAccess: true,
      where: { account: { equals: id } },
    })
    const visible = visibleBrokerListings(
      listings.docs.map((listing) => ({
        id: listing.id,
        title: listing.title,
        slug: listing.slug,
        kind: listing.kind,
        availability: listing.availability,
      })),
      { subscriptionStatus: user.subscriptionStatus, verified: user.verified },
    )
    return {
      broker,
      listings: visible.map((listing) => ({ id: listing.id, title: listing.title, slug: listing.slug })),
    }
  } catch {
    return null
  }
}

export async function loadOwnProfile(): Promise<BrokerProfileView | null> {
  try {
    const headers = await getHeaders()
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers })
    if (!user) return null
    const full = await payload.findByID({ collection: 'users', id: user.id, depth: 1, overrideAccess: true })
    return profileView({
      firstName: full.firstName,
      lastName: full.lastName,
      jobTitle: full.jobTitle,
      bio: full.bio,
      officePhone: full.officePhone,
      mobilePhone: full.mobilePhone,
      email: full.email,
      company: full.company,
      dreNumber: full.dreNumber,
      markets: full.markets,
      propertyTypes: full.propertyTypes,
      photoUrl: photoUrl(full.photo),
    })
  } catch {
    return null
  }
}

export async function loadAccountListings() {
  try {
    const headers = await getHeaders()
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers })
    if (!user) return []
    const listings = await payload.find({
      collection: 'listings',
      depth: 0,
      limit: 50,
      overrideAccess: true,
      where: { account: { equals: user.id } },
    })
    return visibleBrokerListings(
      listings.docs.map((listing) => ({
        id: listing.id,
        title: listing.title,
        slug: listing.slug,
        kind: listing.kind,
        availability: listing.availability,
      })),
      { subscriptionStatus: user.subscriptionStatus, verified: user.verified },
    ).map((listing) => ({ id: listing.id, title: listing.title, slug: listing.slug }))
  } catch {
    return []
  }
}
