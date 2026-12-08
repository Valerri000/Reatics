import { mapDrupalFile } from '@/lib/drupalFile'

export type DrupalListingNode = {
  title: string
  alias?: string
  street?: string
  city?: string
  state?: string
  postalCode?: string
  type?: string
  price?: string | number
  size?: string | number
  status?: string | number
  photos?: string[]
}

export function mapDrupalKind(type: string) {
  const value = type.trim().toLowerCase()
  if (value.includes('cowork')) return 'coworking' as const
  if (value.includes('sale')) return 'sale' as const
  if (value.includes('lease') || value.includes('rent')) return 'lease' as const
  return '' as const
}

function amount(value: string | number | undefined) {
  const clean = String(value ?? '').replace(/[^0-9.]/g, '')
  if (!clean) return null
  const number = Number(clean)
  return Number.isFinite(number) ? number : null
}

function listingSlug(title: string, alias?: string) {
  const path = (alias || '').trim().replace(/^\/+/, '')
  if (path.startsWith('listings/')) return path.slice('listings/'.length)
  if (path) return path
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function mapDrupalListing(node: DrupalListingNode) {
  const status = String(node.status ?? '').trim().toLowerCase()
  const available = status === '1' || status === 'available' || status === 'published'
  return {
    collection: 'listings' as const,
    title: node.title.trim(),
    slug: listingSlug(node.title, node.alias),
    street: (node.street || '').trim(),
    city: (node.city || '').trim(),
    state: (node.state || '').trim(),
    postalCode: (node.postalCode || '').trim(),
    kind: mapDrupalKind(node.type || ''),
    price: amount(node.price),
    squareFootage: amount(node.size),
    availability: available ? ('available' as const) : ('unavailable' as const),
    photos: (node.photos || []).map((filename) => mapDrupalFile({ filename }).url).filter(Boolean),
    approved: false as const,
    robots: 'noindex' as const,
    sitemap: false,
    source: 'drupal' as const,
  }
}
