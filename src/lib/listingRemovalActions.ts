'use server'

import { getPayload } from 'payload'

import { currentAccount } from '@/lib/currentAccount'
import { removalErrors, removalUpdate, type RemovalInput } from '@/lib/listingRemoval'
import { canOpenWizard } from '@/lib/wizardAccess'
import config from '@/payload.config'

export async function removeOwnListing(input: RemovalInput) {
  const account = await currentAccount()
  if (!account) return 'Sign in to remove a listing.'
  if (!canOpenWizard(account)) return 'An active plan is required to remove a listing.'
  if (Object.keys(removalErrors(input)).length > 0) return 'Choose why the listing is leaving.'
  const update = removalUpdate(input)
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { and: [{ slug: { equals: update.slug } }, { account: { equals: account.id } }] },
  })
  const listing = found.docs[0]
  if (!listing) return 'That listing was not found.'
  const { createsLease, slug, ...data } = update
  if (createsLease || slug !== listing.slug) return 'The listing stays on its address.'
  await payload.update({
    collection: 'listings',
    id: listing.id,
    overrideAccess: true,
    data,
  })
  return 'This listing is no longer available.'
}
