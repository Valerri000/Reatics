import { listingOnSitemap, listingRobots } from '@/lib/listingPage'
import { mapRobots } from '@/lib/mapStage'
import { includeInSitemap, publicSitemapPaths, type SitemapRecord } from '@/lib/sitemapRecord'
import { sampleCity, sampleOffice } from '@/lib/samples'

export const day9SearchPages: SitemapRecord[] = [
  {
    collection: 'cities',
    slug: sampleCity.slug,
    status: sampleCity.status,
    robots: sampleCity.robots,
    sitemap: sampleCity.sitemap,
  },
  {
    collection: 'property-types',
    slug: sampleOffice.slug,
    status: sampleOffice.status,
    robots: sampleOffice.robots,
    sitemap: sampleOffice.sitemap,
  },
]

export const day9VisibleListing = {
  approved: true,
  robots: 'index' as const,
  sitemap: true,
  availability: 'available' as const,
  slug: '1000-e-walnut',
  subscriptionStatus: 'active',
}

export const day9DraftListing = {
  approved: false,
  robots: 'noindex' as const,
  sitemap: false,
  availability: 'available' as const,
  slug: '201-n-brand',
}

export const day9HiddenListing = {
  approved: true,
  robots: 'index' as const,
  sitemap: true,
  availability: 'unavailable' as const,
  slug: '450-n-brand',
  subscriptionStatus: 'active',
}

export const day9CanceledListing = {
  approved: true,
  robots: 'index' as const,
  sitemap: true,
  availability: 'available' as const,
  slug: '260-s-los-robles',
  subscriptionStatus: 'canceled',
}

export function searchPageIndexable(record: SitemapRecord) {
  return includeInSitemap(record)
}

export function listingIndexable(listing: {
  availability?: string | null
  robots?: string | null
  sitemap?: boolean | null
  slug?: string | null
  kind?: string | null
  subscriptionStatus?: string | null
  verified?: boolean | null
  published?: boolean | null
  approved?: boolean | null
}) {
  return listingRobots(listing) === 'index' && listingOnSitemap(listing)
}

export function mapIndexable() {
  return mapRobots.index
}

export function mapLeftOut(paths: string[]) {
  return publicSitemapPaths(paths).includes('/map') === false
}
