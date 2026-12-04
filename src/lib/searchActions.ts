'use server'

import { revalidatePath } from 'next/cache'
import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'

import { alertEndsOn, alertSchedule, type AlertCadence, type AlertMonths } from '@/lib/alertSchedule'
import { emailAlertNow } from '@/lib/alertNotice'
import { checkoutOrigin } from '@/lib/checkoutForm'
import { confirmedDelete } from '@/lib/deleteConfirm'
import { searchCopy } from '@/lib/searchCopy'
import { deliverSearchShare, searchShareLink } from '@/lib/searchMail'
import { sharedSearchName } from '@/lib/searchName'
import { prepareRecipients } from '@/lib/searchRecipients'
import { searchSnapshot, type SearchSnapshot } from '@/lib/searchSnapshot'
import { shareableMapPath } from '@/lib/mapShare'
import config from '@/payload.config'

function relationId(value: unknown) {
  if (typeof value === 'number') return value
  if (value && typeof value === 'object' && 'id' in value && typeof (value as { id: unknown }).id === 'number') {
    return (value as { id: number }).id
  }
  return null
}

async function member() {
  const headers = await getHeaders()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })
  return { payload, user }
}

export async function saveNamedSearch(name: string, filters: SearchSnapshot) {
  const shared = sharedSearchName(name)
  if (!shared) return { ok: false as const, message: searchCopy.needName }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const snapshot = searchSnapshot(filters)
  await payload.create({
    collection: 'saved-searches',
    overrideAccess: true,
    data: { name: shared, user: user.id, ...snapshot },
  })
  return { ok: true as const, message: searchCopy.saved }
}

export async function renameNamedSearch(id: string, name: string) {
  const shared = sharedSearchName(name)
  const searchId = Number(id)
  if (!shared || !Number.isInteger(searchId)) return { ok: false as const, message: searchCopy.missing }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const found = await payload.find({
    collection: 'saved-searches',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { id: { equals: searchId } },
  })
  const search = found.docs[0]
  if (!search || relationId(search.user) !== user.id) return { ok: false as const, message: searchCopy.missing }
  await payload.update({
    collection: 'saved-searches',
    id: searchId,
    overrideAccess: true,
    data: { name: shared },
  })
  const alerts = await payload.find({
    collection: 'alerts',
    depth: 0,
    limit: 20,
    overrideAccess: true,
    where: { and: [{ user: { equals: user.id } }, { search: { equals: searchId } }] },
  })
  for (const alert of alerts.docs) {
    await payload.update({
      collection: 'alerts',
      id: alert.id,
      overrideAccess: true,
      data: { name: shared },
    })
  }
  return { ok: true as const, message: searchCopy.renamed }
}

export async function deleteNamedSearch(id: string) {
  if (!confirmedDelete(true)) return { ok: false as const, message: searchCopy.deleteSearch }
  const searchId = Number(id)
  if (!Number.isInteger(searchId)) return { ok: false as const, message: searchCopy.missing }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const found = await payload.find({
    collection: 'saved-searches',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { id: { equals: searchId } },
  })
  const search = found.docs[0]
  if (!search || relationId(search.user) !== user.id) return { ok: false as const, message: searchCopy.missing }
  const alerts = await payload.find({
    collection: 'alerts',
    depth: 0,
    limit: 20,
    overrideAccess: true,
    where: { and: [{ user: { equals: user.id } }, { search: { equals: searchId } }] },
  })
  for (const alert of alerts.docs) {
    await payload.delete({ collection: 'alerts', id: alert.id, overrideAccess: true })
  }
  await payload.delete({ collection: 'saved-searches', id: searchId, overrideAccess: true })
  return { ok: true as const, message: searchCopy.removed }
}

export async function saveSearchAlert(searchId: string, cadence: string, months: number) {
  const schedule = alertSchedule(cadence, months)
  const id = Number(searchId)
  if (!schedule || !Number.isInteger(id)) return { ok: false as const, message: searchCopy.missing }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const found = await payload.find({
    collection: 'saved-searches',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { id: { equals: id } },
  })
  const search = found.docs[0]
  if (!search || relationId(search.user) !== user.id) return { ok: false as const, message: searchCopy.missing }
  const endsOn = alertEndsOn(new Date().toISOString(), schedule.months)
  const existing = await payload.find({
    collection: 'alerts',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { and: [{ user: { equals: user.id } }, { search: { equals: id } }] },
  })
  const data = {
    name: search.name,
    user: user.id,
    search: id,
    cadence: schedule.cadence,
    months: schedule.months,
    endsOn,
  }
  const saved = existing.docs[0]
    ? await payload.update({
        collection: 'alerts',
        id: existing.docs[0].id,
        overrideAccess: true,
        data,
      })
    : await payload.create({ collection: 'alerts', overrideAccess: true, data })
  const emailed = await emailAlertNow(saved.id)
  revalidatePath('/account/alerts')
  revalidatePath('/account/searches')
  if (!emailed.sent) return { ok: false as const, message: searchCopy.alertNotEmailed }
  return { ok: true as const, message: searchCopy.alertEmailed }
}

export async function updateSearchAlert(id: string, cadence: AlertCadence, months: AlertMonths) {
  const schedule = alertSchedule(cadence, months)
  const alertId = Number(id)
  if (!schedule || !Number.isInteger(alertId)) return { ok: false as const, message: searchCopy.missing }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const found = await payload.find({
    collection: 'alerts',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { id: { equals: alertId } },
  })
  const alert = found.docs[0]
  if (!alert || relationId(alert.user) !== user.id) return { ok: false as const, message: searchCopy.missing }
  await payload.update({
    collection: 'alerts',
    id: alertId,
    overrideAccess: true,
    data: {
      name: alert.name,
      cadence: schedule.cadence,
      months: schedule.months,
      endsOn: alertEndsOn(new Date().toISOString(), schedule.months),
    },
  })
  return { ok: true as const, message: searchCopy.saved }
}

export async function deleteSearchAlert(id: string) {
  if (!confirmedDelete(true)) return { ok: false as const, message: searchCopy.deleteAlert }
  const alertId = Number(id)
  if (!Number.isInteger(alertId)) return { ok: false as const, message: searchCopy.missing }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const found = await payload.find({
    collection: 'alerts',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { id: { equals: alertId } },
  })
  const alert = found.docs[0]
  if (!alert || relationId(alert.user) !== user.id) return { ok: false as const, message: searchCopy.missing }
  await payload.delete({ collection: 'alerts', id: alertId, overrideAccess: true })
  return { ok: true as const, message: searchCopy.removed }
}

export async function sendNamedSearch(id: string, recipients: string) {
  const prepared = prepareRecipients(recipients)
  if (!prepared.ok) {
    return { ok: false as const, message: prepared.reason === 'limit' ? searchCopy.limit : searchCopy.needEmail }
  }
  const searchId = Number(id)
  if (!Number.isInteger(searchId)) return { ok: false as const, message: searchCopy.missing }
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: searchCopy.signIn }
  const found = await payload.find({
    collection: 'saved-searches',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { id: { equals: searchId } },
  })
  const search = found.docs[0]
  if (!search || relationId(search.user) !== user.id) return { ok: false as const, message: searchCopy.missing }
  const path = shareableMapPath({
    place: search.place || '',
    kind: search.kind === 'sale' || search.kind === 'lease' || search.kind === 'coworking' ? search.kind : '',
    propertyType: search.propertyType || '',
    priceMin: search.priceMin || '',
    priceMax: search.priceMax || '',
    squareFootageMin: search.squareFootageMin || '',
    squareFootageMax: search.squareFootageMax || '',
    keywords: search.keywords || '',
  })
  const link = searchShareLink(path, checkoutOrigin({ NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL }))
  for (const address of prepared.addresses) {
    const delivered = await deliverSearchShare(
      { name: search.name, address, link, replyTo: user.email },
      { RESEND_API_KEY: process.env.RESEND_API_KEY },
    )
    if (!delivered) return { ok: false as const, message: searchCopy.couldNotSend }
    await payload.create({
      collection: 'search-messages',
      overrideAccess: true,
      data: {
        name: search.name,
        user: user.id,
        search: searchId,
        toAddress: address,
        body: link,
        status: 'sent',
      },
    })
  }
  return { ok: true as const, message: searchCopy.emailed }
}
