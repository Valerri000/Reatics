'use server'

import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'

import { sealApplicant } from '@/lib/applicantCipher'
import { currentAccount } from '@/lib/currentAccount'
import {
  localEnvelope,
  sandboxSigners,
  signedCopyFailed,
  signedCopyFirst,
  signedCopyLocal,
  signedCopySaved,
  signerEmailsMissing,
} from '@/lib/docusignSandbox'
import { downloadSignedPdf, readSandboxEnvelope, sendSandboxEnvelope } from '@/lib/docusignSend'
import {
  applicationClosed,
  applicationSaved,
  applicationSignIn,
  leaseApplicationErrors,
  leaseApplicationPacket,
  type LeaseApplicationInput,
} from '@/lib/leaseApplication'
import {
  airLocked,
  airOpen,
  approvalAlready,
  approvalRecorded,
  canRecordDecision,
  declineAlready,
  declineRecorded,
  docusignOpen,
  leaseFeeCharged,
  leaseFeeHeld,
  leaseMarkedFinal,
  leasePdfSaved,
  nextDecision,
  recordedDecision,
  screeningOpen,
  screeningRecorded,
  signLocked,
} from '@/lib/leaseDeal'
import { loadDealBoard } from '@/lib/leaseLoad'
import { leaseToolsOpen, listingAccountId } from '@/lib/leaseScope'
import { isStaff } from '@/lib/roles'
import config from '@/payload.config'

function relatedId(value: unknown) {
  if (typeof value === 'number' && Number.isInteger(value)) return value
  if (value && typeof value === 'object' && 'id' in value) {
    const id = (value as { id?: unknown }).id
    if (typeof id === 'number' && Number.isInteger(id)) return id
  }
  return null
}

export async function submitLeaseApplication(slug: string, input: LeaseApplicationInput) {
  const account = await currentAccount()
  if (!account) return applicationSignIn
  const errors = leaseApplicationErrors(input)
  if (Object.keys(errors).length > 0) return Object.values(errors)[0] || 'Enter the application.'
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { slug: { equals: slug } },
  })
  const listing = found.docs[0]
  if (!listing || !leaseToolsOpen(listing)) return applicationClosed
  const existing = await payload.find({
    collection: 'lease-applications',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: {
      and: [{ listing: { equals: listing.id } }, { seeker: { equals: account.id } }],
    },
  })
  if (existing.docs[0]) return applicationSaved
  const ownerId = listingAccountId(listing.account)
  const deal = await payload.create({
    collection: 'deals',
    overrideAccess: true,
    data: {
      title: `${listing.title} application`,
      listing: listing.id,
      status: 'applied',
    },
  })
  await payload.create({
    collection: 'deal-participants',
    overrideAccess: true,
    data: { deal: deal.id, user: account.id },
  })
  if (ownerId) {
    await payload.create({
      collection: 'deal-participants',
      overrideAccess: true,
      data: { deal: deal.id, user: ownerId },
    })
  }
  const secret = process.env.PAYLOAD_SECRET?.trim() || ''
  const packet = sealApplicant(JSON.stringify(leaseApplicationPacket(input)), secret)
  if (!packet) return 'The application could not be saved.'
  await payload.create({
    collection: 'lease-applications',
    overrideAccess: true,
    data: {
      deal: deal.id,
      listing: listing.id,
      seeker: account.id,
      packet,
      authorized: true,
    },
  })
  return applicationSaved
}

export async function orderScreening(dealId: number) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!account || !board?.canDecide) return 'Only the listing account can order screening.'
  if (!screeningOpen(board.decision)) return 'Screening is closed for a declined application.'
  const payload = await getPayload({ config })
  if (!board.screeningOrdered) {
    await payload.create({
      collection: 'screening-requests',
      overrideAccess: true,
      data: {
        deal: dealId,
        status: 'held',
        orderedBy: account.id,
        note: screeningRecorded,
      },
    })
    await payload.update({
      collection: 'deals',
      id: dealId,
      overrideAccess: true,
      data: { status: 'screening-held' },
    })
  }
  revalidatePath('/account/applications')
  revalidatePath(`/account/applications/${dealId}`)
  return screeningRecorded
}

export async function recordDealDecision(dealId: number, choice: string) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!account || !board?.canDecide || (!canRecordDecision(account.role) && !isStaff(account))) {
    return 'Only the owner or broker can record the decision.'
  }
  const decision = nextDecision(board.decision, choice)
  if (!decision) return 'Choose approve or decline.'
  if (board.decision) return board.decision === 'approved' ? approvalAlready : declineAlready
  const payload = await getPayload({ config })
  await payload.update({
    collection: 'deals',
    id: dealId,
    overrideAccess: true,
    data: {
      decision,
      decidedBy: account.id,
      status: decision,
    },
  })
  revalidatePath('/account/applications')
  revalidatePath(`/account/applications/${dealId}`)
  return decision === 'approved' ? approvalRecorded : declineRecorded
}

export async function uploadCompletedLease(dealId: number, file: File) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!account || !board?.canDecide) return 'Only the listing account can upload the lease.'
  if (!airOpen(board.decision)) return airLocked
  if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) return 'Upload the completed lease as a PDF.'
  const payload = await getPayload({ config })
  const bytes = Buffer.from(await file.arrayBuffer())
  const media = await payload.create({
    collection: 'media',
    overrideAccess: true,
    data: { alt: 'Completed lease' },
    file: {
      data: bytes,
      mimetype: 'application/pdf',
      name: file.name || 'lease.pdf',
      size: bytes.length,
    },
  })
  const drafts = await payload.find({
    collection: 'lease-drafts',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { deal: { equals: dealId } },
  })
  if (drafts.docs[0]) {
    await payload.update({
      collection: 'lease-drafts',
      id: drafts.docs[0].id,
      overrideAccess: true,
      data: { file: media.id, title: 'Completed lease' },
    })
  } else {
    await payload.create({
      collection: 'lease-drafts',
      overrideAccess: true,
      data: { deal: dealId, file: media.id, title: 'Completed lease' },
    })
  }
  await payload.update({
    collection: 'deals',
    id: dealId,
    overrideAccess: true,
    data: { status: 'lease-uploaded', leaseFinal: false },
  })
  revalidatePath('/account/applications')
  revalidatePath(`/account/applications/${dealId}`)
  return leasePdfSaved
}

export async function markLeaseFinal(dealId: number) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!account || !board?.canDecide) return 'Only the listing account can mark the lease final.'
  if (!airOpen(board.decision)) return airLocked
  if (!board.leaseUploaded) return 'Upload the completed lease first.'
  if (leaseFeeCharged()) return leaseFeeHeld
  const payload = await getPayload({ config })
  await payload.update({
    collection: 'deals',
    id: dealId,
    overrideAccess: true,
    data: { leaseFinal: true, status: 'final' },
  })
  revalidatePath('/account/applications')
  revalidatePath(`/account/applications/${dealId}`)
  return `${leaseFeeHeld} ${leaseMarkedFinal}`
}

function accountName(account: { firstName?: string | null; lastName?: string | null; email: string }) {
  return [account.firstName, account.lastName].filter(Boolean).join(' ') || account.email
}

export async function sendSandboxLease(dealId: number) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!account || !board?.canDecide) return 'Only the listing account can send the lease.'
  if (!docusignOpen(board.leaseFinal)) return signLocked
  const signers = sandboxSigners({
    tenantEmail: board.tenantEmail,
    tenantName: board.tenantName,
    ownerEmail: board.ownerEmail || process.env.CONTACT_TO || account.email,
    ownerName: board.ownerName || accountName(account),
  })
  if (!signers) return signerEmailsMissing
  const sent = await sendSandboxEnvelope(dealId, signers)
  const payload = await getPayload({ config })
  await payload.update({
    collection: 'deals',
    id: dealId,
    overrideAccess: true,
    data: { envelopeId: sent.envelopeId, status: 'sandbox-held' },
  })
  revalidatePath('/account/applications')
  revalidatePath(`/account/applications/${dealId}`)
  return `${sent.message} Envelope: ${sent.envelopeId}`
}

export async function saveSignedLease(dealId: number) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!account || !board?.canDecide) return 'Only the listing account can save the signed copy.'
  if (!docusignOpen(board.leaseFinal)) return signLocked
  if (!board.envelopeId) return signedCopyFirst
  if (localEnvelope(board.envelopeId)) return signedCopyLocal
  if (board.signedSaved && board.status === 'signed') return signedCopySaved
  const status = await readSandboxEnvelope(board.envelopeId)
  if (!status.completed) return status.message
  const bytes = await downloadSignedPdf(board.envelopeId)
  if (!bytes?.length) return signedCopyFailed
  const payload = await getPayload({ config })
  const drafts = await payload.find({
    collection: 'lease-drafts',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { deal: { equals: dealId } },
  })
  if (!drafts.docs[0]) return signedCopyFailed
  const media = await payload.create({
    collection: 'media',
    overrideAccess: true,
    data: { alt: 'Signed lease' },
    file: {
      data: bytes,
      mimetype: 'application/pdf',
      name: `signed-lease-${dealId}.pdf`,
      size: bytes.length,
    },
  })
  const existing = await payload.find({
    collection: 'signed-documents',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { leaseDraft: { equals: drafts.docs[0].id } },
  })
  if (existing.docs[0]) {
    await payload.update({
      collection: 'signed-documents',
      id: existing.docs[0].id,
      overrideAccess: true,
      data: { file: media.id, title: 'Signed lease' },
    })
  } else {
    await payload.create({
      collection: 'signed-documents',
      overrideAccess: true,
      data: { leaseDraft: drafts.docs[0].id, file: media.id, title: 'Signed lease' },
    })
  }
  await payload.update({
    collection: 'deals',
    id: dealId,
    overrideAccess: true,
    data: { status: 'signed' },
  })
  revalidatePath('/account/applications')
  revalidatePath(`/account/applications/${dealId}`)
  return signedCopySaved
}

export async function readDealDecision(dealId: number) {
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  return recordedDecision(board?.decision)
}
