'use server'

import { getPayload } from 'payload'

import type { AccountStanding } from '@/lib/accountStanding'
import { currentAccount } from '@/lib/currentAccount'
import { applyQueueAction, canWorkQueues, type QueueAction } from '@/lib/listingQueue'
import config from '@/payload.config'

export async function workListing(id: number, action: QueueAction) {
  const account = await currentAccount()
  if (!canWorkQueues(account)) return
  const payload = await getPayload({ config })
  const listing = await payload.findByID({ collection: 'listings', id, depth: 0, overrideAccess: true })
  const result = applyQueueAction(action, { id: listing.id, slug: listing.slug, approved: listing.approved })
  if (result.deleted) {
    await payload.delete({ collection: 'listings', id, overrideAccess: true })
    return
  }
  if (result.edited) return
  await payload.update({
    collection: 'listings',
    id,
    overrideAccess: true,
    data: { approved: true, robots: 'index', sitemap: true },
  })
}

export async function setStanding(id: number, standing: AccountStanding) {
  const account = await currentAccount()
  if (!canWorkQueues(account)) return
  const payload = await getPayload({ config })
  await payload.update({
    collection: 'users',
    id,
    overrideAccess: true,
    data: { standing },
  })
}
