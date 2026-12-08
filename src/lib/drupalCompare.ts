import { mapDrupalListing, type DrupalListingNode } from '@/lib/drupalListing'
import { sampleListing } from '@/lib/samples'

export function migrationFrameColumns() {
  return 'grid grid-cols-1 gap-6 md:grid-cols-2'
}

export const phaseCCompareListing = {
  street: sampleListing.street,
  price: sampleListing.price,
  photos: ['/media/property-1.jpg'],
}

export function migrationPair(node: DrupalListingNode) {
  const draft = mapDrupalListing(node)
  return {
    street: draft.street === phaseCCompareListing.street,
    price: draft.price === phaseCCompareListing.price,
    photos: draft.photos.join('|') === phaseCCompareListing.photos.join('|'),
    columns: migrationFrameColumns(),
  }
}
