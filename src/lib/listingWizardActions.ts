'use server'

import { getPayload } from 'payload'

import { currentAccount } from '@/lib/currentAccount'
import { listingSaveTarget, wizardConfirmed, wizardPayload, wizardPhotoError, type WizardDraft } from '@/lib/listingWizard'
import { canOpenWizard } from '@/lib/wizardAccess'
import config from '@/payload.config'

function photoMime(photo: File) {
  const mime = photo.type.toLowerCase()
  if (mime === 'image/jpg') return 'image/jpeg'
  if (mime === 'image/jpeg' || mime === 'image/png' || mime === 'image/webp') return mime
  if (/\.png$/i.test(photo.name)) return 'image/png'
  if (/\.webp$/i.test(photo.name)) return 'image/webp'
  return 'image/jpeg'
}

function photoAlt(name: string) {
  const trimmed = name.replace(/\.[^.]+$/, '').trim()
  return trimmed || 'Property photo'
}

export async function uploadListingPhoto(file: File) {
  const account = await currentAccount()
  if (!canOpenWizard(account)) {
    return { ok: false as const, id: 0, message: 'An active plan is required to add a listing.' }
  }
  const photoError = wizardPhotoError({
    photoName: file?.name || '',
    photoSize: file?.size || 0,
    photoType: file?.type || '',
  })
  if (photoError) return { ok: false as const, id: 0, message: photoError }
  const payload = await getPayload({ config })
  const bytes = Buffer.from(await file.arrayBuffer())
  const media = await payload.create({
    collection: 'media',
    overrideAccess: true,
    data: { alt: photoAlt(file.name) },
    file: {
      data: bytes,
      mimetype: photoMime(file),
      name: file.name || 'photo',
      size: bytes.length,
    },
  })
  return { ok: true as const, id: media.id, message: '' }
}

export async function submitListing(draft: WizardDraft) {
  const account = await currentAccount()
  if (!canOpenWizard(account)) return 'An active plan is required to add a listing.'
  const data = wizardPayload(draft)
  if (!data || !account) return 'Enter the listing before confirming.'
  if (!Number.isInteger(draft.photoId) || draft.photoId <= 0) return 'Add a photo of the property.'
  const gallery = draft.details.map((image) => image.id).filter((id) => Number.isInteger(id) && id > 0)
  const payload = await getPayload({ config })
  const listingData = {
    ...data,
    account: account.id,
    photo: draft.photoId,
    gallery,
    imageAlt: data.title,
  }
  try {
    const existing = await payload.find({
      collection: 'listings',
      where: { slug: { equals: data.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const saved = existing.docs[0]
    const savedAccount = saved ? relationId(saved.account) : null
    const target = listingSaveTarget(
      account.id,
      saved ? { id: saved.id, accountId: savedAccount, approved: saved.approved === true } : null,
    )
    if (target.action === 'reject') return target.message
    if (target.action === 'update') {
      await payload.update({
        collection: 'listings',
        id: target.id,
        overrideAccess: true,
        data: target.keepApproved ? { ...listingData, approved: true } : listingData,
      })
    } else {
      await payload.create({
        collection: 'listings',
        overrideAccess: true,
        data: listingData,
      })
    }
  } catch {
    return 'The listing was not saved.'
  }
  return wizardConfirmed
}

function relationId(value: number | { id?: number | null } | null | undefined) {
  if (typeof value === 'number') return value
  if (value && typeof value.id === 'number') return value.id
  return null
}
