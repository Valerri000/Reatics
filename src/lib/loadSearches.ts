import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'

import { emailDueAlerts } from '@/lib/alertNotice'
import { alertCadences, alertMonths, type AlertCadence, type AlertMonths } from '@/lib/alertSchedule'
import type { AlertItem } from '@/components/account/AlertList'
import type { SavedSearchItem } from '@/components/account/SavedSearchList'
import config from '@/payload.config'

function text(value: string | null | undefined) {
  return value || ''
}

function cadenceOf(value: string | null | undefined): AlertCadence {
  return alertCadences.includes(value as AlertCadence) ? (value as AlertCadence) : 'weekly'
}

function monthsOf(value: number | null | undefined): AlertMonths {
  return alertMonths.includes(value as AlertMonths) ? (value as AlertMonths) : 3
}

export async function loadSearchBoard(): Promise<{
  signedIn: boolean
  searches: SavedSearchItem[]
  alerts: AlertItem[]
}> {
  const headers = await getHeaders()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })
  if (!user) return { signedIn: false, searches: [], alerts: [] }
  await emailDueAlerts(user.id)
  const searches = await payload.find({
    collection: 'saved-searches',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    sort: '-createdAt',
    where: { user: { equals: user.id } },
  })
  const alerts = await payload.find({
    collection: 'alerts',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    sort: '-createdAt',
    where: { user: { equals: user.id } },
  })
  return {
    signedIn: true,
    searches: searches.docs.map((doc) => ({
      id: String(doc.id),
      name: doc.name,
      place: text(doc.place),
      kind: doc.kind === 'sale' || doc.kind === 'lease' || doc.kind === 'coworking' ? doc.kind : '',
      propertyType: text(doc.propertyType),
      priceMin: text(doc.priceMin),
      priceMax: text(doc.priceMax),
      squareFootageMin: text(doc.squareFootageMin),
      squareFootageMax: text(doc.squareFootageMax),
      keywords: text(doc.keywords),
    })),
    alerts: alerts.docs.map((doc) => ({
      id: String(doc.id),
      name: doc.name,
      searchId: String(typeof doc.search === 'object' ? doc.search.id : doc.search),
      cadence: cadenceOf(doc.cadence),
      months: monthsOf(doc.months),
    })),
  }
}
