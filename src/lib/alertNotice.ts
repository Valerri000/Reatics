import { getPayload, type Payload } from 'payload'

import { mailboxConnected } from '@/lib/alertSender'
import { alertIsDue, deliverAlertNotice } from '@/lib/alertMail'
import { checkoutOrigin } from '@/lib/checkoutForm'
import { listingOnMap } from '@/lib/listingPage'
import { filterMapListings, type MapFilters, type MapListing } from '@/lib/mapFilters'
import { shareableMapPath } from '@/lib/mapShare'
import { searchShareLink } from '@/lib/searchMail'
import { searchSnapshot } from '@/lib/searchSnapshot'
import config from '@/payload.config'
import type { Alert, Listing, SavedSearch, User } from '@/payload-types'

function kindOf(value: string | null | undefined): MapFilters['kind'] {
  return value === 'sale' || value === 'lease' || value === 'coworking' ? value : ''
}

function searchOf(alert: Alert): SavedSearch | null {
  return alert.search && typeof alert.search === 'object' ? alert.search : null
}

function userOf(alert: Alert): User | null {
  return alert.user && typeof alert.user === 'object' ? alert.user : null
}

function filtersOf(search: SavedSearch): MapFilters {
  return searchSnapshot({
    place: search.place || '',
    kind: kindOf(search.kind),
    propertyType: search.propertyType || '',
    priceMin: search.priceMin || '',
    priceMax: search.priceMax || '',
    squareFootageMin: search.squareFootageMin || '',
    squareFootageMax: search.squareFootageMax || '',
    keywords: search.keywords || '',
  })
}

async function matches(payload: Payload, filters: MapFilters) {
  const found = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 200,
    overrideAccess: true,
  })
  const rows = found.docs.filter((listing) => listingOnMap(listing)).map(toMapListing)
  return filterMapListings(rows, filters).map((listing) => ({
    title: listing.title || 'Listing',
    city: listing.city || '',
  }))
}

function toMapListing(listing: Listing): MapListing {
  return {
    slug: listing.slug || '',
    kind: listing.kind,
    price: listing.price,
    propertyType: listing.propertyType,
    squareFootage: listing.squareFootage,
    keywords: listing.keywords,
    title: listing.title,
    street: listing.street,
    city: listing.city,
    state: listing.state,
    county: listing.county,
    postalCode: listing.postalCode,
    latitude: listing.latitude,
    longitude: listing.longitude,
  }
}

export async function emailAlertNow(alertId: number) {
  const payload = await getPayload({ config })
  const alert = await payload.findByID({
    collection: 'alerts',
    id: alertId,
    depth: 1,
    overrideAccess: true,
  })
  return sendAlert(payload, alert, true)
}

export async function emailDueAlerts(userId: number) {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'alerts',
    depth: 1,
    limit: 100,
    overrideAccess: true,
    where: { user: { equals: userId } },
  })
  const sent: string[] = []
  for (const alert of found.docs) {
    const result = await sendAlert(payload, alert, false)
    if (result.sent) sent.push(result.id)
  }
  return sent
}

async function sendAlert(payload: Payload, alert: Alert, force: boolean) {
  const search = searchOf(alert)
  const user = userOf(alert)
  const cadence = alert.cadence
  if (!search || !user?.email || (cadence !== 'daily' && cadence !== 'weekly' && cadence !== 'monthly')) {
    return { ok: false, sent: false, id: '' }
  }
  const due = alertIsDue({
    lastSentAt: alert.lastSentAt,
    cadence,
    endsOn: alert.endsOn,
    now: new Date().toISOString(),
  })
  if (!force && !due) return { ok: true, sent: false, id: '' }
  if (!mailboxConnected({ RESEND_API_KEY: process.env.RESEND_API_KEY, POSTMARK_SERVER_TOKEN: process.env.POSTMARK_SERVER_TOKEN })) {
    return { ok: false, sent: false, id: '' }
  }
  const filters = filtersOf(search)
  const listings = await matches(payload, filters)
  const link = searchShareLink(
    shareableMapPath(filters),
    checkoutOrigin({ NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL }),
  )
  const delivered = await deliverAlertNotice(
    { name: alert.name, email: user.email, cadence, endsOn: alert.endsOn, link, listings },
    { RESEND_API_KEY: process.env.RESEND_API_KEY },
  )
  if (!delivered.ok) return { ok: false, sent: false, id: '' }
  await payload.update({
    collection: 'alerts',
    id: alert.id,
    overrideAccess: true,
    data: { lastSentAt: new Date().toISOString() },
  })
  return { ok: true, sent: true, id: delivered.id }
}
