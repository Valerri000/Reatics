import { listingOnMap, listingOnSitemap, unavailableListing } from '@/lib/listingPage'
import { canceledListingAnswers, canceledListingCopy, canceledListingHidden } from '@/lib/reviewVisibility'

export function restoredListingPath(slug: string) {
  const clean = slug.trim()
  return clean ? `/listings/${clean}` : ''
}

export function phaseDVisibilityMilestone() {
  const slug = '201-n-brand'
  const shared = {
    slug,
    kind: 'lease' as const,
    availability: 'available' as const,
    approved: true,
    robots: 'index' as const,
    sitemap: true,
  }
  return {
    hidden: canceledListingHidden('lease'),
    copy: canceledListingCopy() === unavailableListing,
    answers: canceledListingAnswers(),
    offMap: listingOnMap({ ...shared, subscriptionStatus: 'canceled' }) === false,
    offSitemap: listingOnSitemap({ ...shared, subscriptionStatus: 'canceled' }) === false,
    samePath: restoredListingPath(slug) === `/listings/${slug}`,
    returns: listingOnMap({ ...shared, subscriptionStatus: 'active' }),
  }
}
