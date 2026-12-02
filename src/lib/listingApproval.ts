import { listingOnMap, listingOnSitemap, listingRobots } from '@/lib/listingPage'

export function listingAwaitingApproval(listing: { approved?: boolean | null }) {
  return listing.approved === false
}

export function approvedListing<T extends { approved?: boolean | null }>(listing: T) {
  return {
    ...listing,
    approved: true,
    robots: 'index' as const,
    sitemap: true,
  }
}

export function searchableListing(listing: Parameters<typeof listingOnMap>[0] & { approved?: boolean | null }) {
  return !listingAwaitingApproval(listing) && listingOnMap(listing)
}

export function indexedListing(listing: Parameters<typeof listingOnSitemap>[0] & { approved?: boolean | null }) {
  return !listingAwaitingApproval(listing) && listingOnSitemap(listing) && listingRobots(listing) === 'index'
}
