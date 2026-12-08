import { listingOnSitemap, listingRobots } from '@/lib/listingPage'
import { mapDrupalListing, type DrupalListingNode } from '@/lib/drupalListing'

export function importMarkedForIndex(node: DrupalListingNode) {
  const listing = mapDrupalListing(node)
  return listingRobots(listing) === 'index' || listingOnSitemap(listing)
}
