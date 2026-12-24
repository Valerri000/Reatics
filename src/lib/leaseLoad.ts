import { getPayload } from 'payload'

import { openApplicant } from '@/lib/applicantCipher'
import type { AccountUser } from '@/lib/account'
import { dealReader, recordedDecision } from '@/lib/leaseDeal'
import { listingAccountId } from '@/lib/leaseScope'
import { canModerate, isStaff } from '@/lib/roles'
import config from '@/payload.config'

function relatedId(value: unknown) {
  if (typeof value === 'number' && Number.isInteger(value)) return value
  if (value && typeof value === 'object' && 'id' in value) {
    const id = (value as { id?: unknown }).id
    if (typeof id === 'number' && Number.isInteger(id)) return id
  }
  return null
}

export async function loadDealBoard(dealId: number, account: AccountUser | null) {
  if (!account) return null
  const payload = await getPayload({ config })
  const deal = await payload.findByID({
    collection: 'deals',
    id: dealId,
    depth: 1,
    overrideAccess: true,
  })
  if (!deal) return null
  const listingId = relatedId(deal.listing)
  const listing = listingId
    ? await payload.findByID({ collection: 'listings', id: listingId, depth: 0, overrideAccess: true })
    : null
  const applications = await payload.find({
    collection: 'lease-applications',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { deal: { equals: dealId } },
  })
  const application = applications.docs[0]
  const participants = await payload.find({
    collection: 'deal-participants',
    depth: 0,
    limit: 20,
    overrideAccess: true,
    where: { deal: { equals: dealId } },
  })
  const allowed = dealReader({
    userId: account.id,
    staff: isStaff(account),
    applicantId: relatedId(application?.seeker),
    listingAccountId: listingAccountId(listing?.account),
    participantIds: participants.docs.flatMap((row) => {
      const id = relatedId(row.user)
      return id ? [id] : []
    }),
  })
  if (!allowed) return null
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  const packetText = application?.packet ? openApplicant(application.packet, secret) : ''
  let packet: Record<string, string> | null = null
  if (packetText) {
    try {
      packet = JSON.parse(packetText) as Record<string, string>
    } catch {
      packet = null
    }
  }
  const screening = await payload.find({
    collection: 'screening-requests',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { deal: { equals: dealId } },
  })
  const drafts = await payload.find({
    collection: 'lease-drafts',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { deal: { equals: dealId } },
  })
  const ownerId = listingAccountId(listing?.account)
  const owner = ownerId
    ? await payload.findByID({ collection: 'users', id: ownerId, depth: 0, overrideAccess: true })
    : null
  const signed = drafts.docs[0]
    ? await payload.find({
        collection: 'signed-documents',
        depth: 1,
        limit: 1,
        overrideAccess: true,
        where: { leaseDraft: { equals: drafts.docs[0].id } },
      })
    : { docs: [] }
  const signedFile = signed.docs[0]?.file
  const signedFileUrl =
    signedFile && typeof signedFile === 'object' && 'url' in signedFile
      ? String(signedFile.url || '')
      : ''
  return {
    id: deal.id,
    title: deal.title,
    status: deal.status || '',
    decision: recordedDecision(deal.decision),
    leaseFinal: Boolean(deal.leaseFinal),
    envelopeId: deal.envelopeId || '',
    listingTitle: listing?.title || '',
    listingSlug: listing?.slug || '',
    listingAccountId: ownerId,
    applicantId: relatedId(application?.seeker),
    packet,
    screeningOrdered: screening.docs.length > 0,
    leaseUploaded: Boolean(drafts.docs[0]?.file),
    tenantEmail: packet?.email || '',
    tenantName: packet?.contactName || '',
    ownerEmail: owner?.email || '',
    ownerName: [owner?.firstName, owner?.lastName].filter(Boolean).join(' '),
    signedSaved: Boolean(signed.docs[0]?.file),
    signedFileUrl,
    canDecide: ownerId === account.id || isStaff(account),
  }
}

export async function loadAccountDeals(account: AccountUser | null) {
  if (!account) return []
  const payload = await getPayload({ config })
  const applications = canModerate(account)
    ? await payload.find({
        collection: 'lease-applications',
        depth: 0,
        limit: 50,
        overrideAccess: true,
      })
    : await payload.find({
        collection: 'lease-applications',
        depth: 0,
        limit: 50,
        overrideAccess: true,
        where: { seeker: { equals: account.id } },
      })
  const listings = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 50,
    overrideAccess: true,
    where: { account: { equals: account.id } },
  })
  const listingIds = listings.docs.map((listing) => listing.id)
  const owned = listingIds.length
    ? await payload.find({
        collection: 'deals',
        depth: 0,
        limit: 50,
        overrideAccess: true,
        where: { listing: { in: listingIds } },
      })
    : { docs: [] }
  const ids = new Set<number>()
  for (const row of applications.docs) {
    const id = relatedId(row.deal)
    if (id) ids.add(id)
  }
  for (const row of owned.docs) ids.add(row.id)
  const deals = []
  for (const id of ids) {
    const board = await loadDealBoard(id, account)
    if (board) deals.push(board)
  }
  return deals
}
