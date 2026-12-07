import { listingOnMap, listingOnSitemap } from '@/lib/listingPage'

export function migratedListingDraft(input: { title: string; slug: string }) {
  return {
    title: input.title.trim(),
    slug: input.slug.trim(),
    approved: false as const,
    availability: 'available' as const,
    robots: 'noindex' as const,
    sitemap: false,
    source: 'drupal' as const,
  }
}

export function migratedListingSearchable(listing: {
  approved?: boolean | null
  availability?: string | null
  robots?: string | null
  sitemap?: boolean | null
  slug?: string | null
}) {
  return listingOnMap(listing) || listingOnSitemap(listing)
}
