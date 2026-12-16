export const day8Listing = {
  slug: '201-n-brand',
  title: '201 N Brand',
}

export function listingComesBack(restored: { slug: string }) {
  return restored.slug === day8Listing.slug
}
