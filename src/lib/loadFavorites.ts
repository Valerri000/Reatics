import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'

import type { FavoriteFolder } from '@/lib/favoriteFolders'
import type { SavedListing } from '@/lib/favoriteItems'
import { designPhoto, propertyPhotos } from '@/lib/homeImages'
import { formatListingPrice } from '@/lib/listingPrice'
import { listingOnMap } from '@/lib/listingPage'
import { listingCityLine } from '@/lib/placeList'
import config from '@/payload.config'
import type { Listing } from '@/payload-types'

function savedListing(listing: number | Listing, folder: unknown, id: number, photoIndex: Map<string, number>): SavedListing {
  const record = listing && typeof listing === 'object' ? listing : null
  const photo = record?.photo
  const folderId = relationId(folder)
  const ownPhoto = photo && typeof photo === 'object' && photo.url ? photo.url : ''
  const index = record ? photoIndex.get(record.slug) : undefined
  return {
    id: String(id),
    listingSlug: record?.slug || '',
    title: record?.title || 'Saved listing',
    folderId: folderId == null ? null : String(folderId),
    street: record?.street || '',
    cityLine: record ? listingCityLine(record) : '',
    price: record ? formatListingPrice(record.kind, record.price ?? null, record.pricePeriod) : '',
    imageUrl: index == null ? ownPhoto : designPhoto(ownPhoto, propertyPhotos, index),
    imageAlt: record?.imageAlt || record?.street || record?.title || '',
  }
}

function relationId(value: unknown) {
  if (typeof value === 'number') return value
  if (value && typeof value === 'object' && 'id' in value && typeof (value as { id: unknown }).id === 'number') {
    return (value as { id: number }).id
  }
  return null
}

export async function loadSavedListingSlugs(userId: number) {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'favorites',
    depth: 1,
    limit: 100,
    overrideAccess: true,
    where: { user: { equals: userId } },
  })
  return found.docs.flatMap((favorite) => {
    const listing = favorite.listing
    return listing && typeof listing === 'object' && listing.slug ? [listing.slug] : []
  })
}

export async function loadFavoriteBoard(): Promise<{
  signedIn: boolean
  folders: FavoriteFolder[]
  saved: SavedListing[]
}> {
  const headers = await getHeaders()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })
  if (!user) return { signedIn: false, folders: [], saved: [] }
  const folders = await payload.find({
    collection: 'favorite-folders',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    sort: '-createdAt',
    where: { user: { equals: user.id } },
  })
  const catalog = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 50,
    overrideAccess: true,
    sort: 'title',
  })
  const photoIndex = new Map(
    catalog.docs
      .filter((listing) => listingOnMap(listing) && Boolean(listing.slug?.trim()))
      .map((listing, index) => [listing.slug, index]),
  )
  const saved = await payload.find({
    collection: 'favorites',
    depth: 2,
    limit: 100,
    overrideAccess: true,
    sort: '-createdAt',
    where: { user: { equals: user.id } },
  })
  return {
    signedIn: true,
    folders: folders.docs.map((doc) => ({
      id: String(doc.id),
      name: doc.name,
      createdAt: doc.createdAt,
    })),
    saved: saved.docs.map((doc) => savedListing(doc.listing, doc.folder, doc.id, photoIndex)),
  }
}
