import { mapDrupalFile } from '@/lib/drupalFile'
import { mapDrupalListing, type DrupalListingNode } from '@/lib/drupalListing'
import { mapDrupalUser } from '@/lib/drupalUser'
import { migratedListingSearchable } from '@/lib/migratedListing'
import { isReviewListing } from '@/lib/reviewSet'

export type DrupalImportSource = {
  nodes: DrupalListingNode[]
  users: { mail: string; roles: string[]; pass?: string; dre?: string }[]
  files: { filename: string }[]
}

export const testDrupalExport: DrupalImportSource = {
  nodes: [
    {
      title: '88 Test Harbor',
      alias: '/listings/88-test-harbor',
      street: '88 Test Harbor Way',
      city: 'Pasadena',
      state: 'CA',
      postalCode: '91101',
      type: 'Coworking',
      price: '2200',
      size: '1800',
      status: '1',
      photos: ['test-harbor.jpg'],
    },
    {
      title: '14 Sample Court',
      alias: '/listings/14-sample-court',
      street: '14 Sample Court',
      city: 'Burbank',
      state: 'CA',
      postalCode: '91502',
      type: 'For sale',
      price: '890000',
      size: '6400',
      status: 'published',
      photos: [],
    },
    {
      title: '201 N Brand',
      alias: '/listings/201-n-brand',
      street: '201 N Brand Blvd',
      city: 'Glendale',
      state: 'CA',
      postalCode: '91203',
      type: 'For lease',
      price: '4500',
      size: '12500',
      status: '1',
      photos: [],
    },
    {
      title: 'Untitled test row',
      street: '',
      city: '',
      state: '',
      postalCode: '',
      type: '',
      price: '',
      size: '',
      status: '',
      photos: [],
    },
  ],
  users: [
    {
      mail: 'Test.Broker@example.com',
      roles: ['broker'],
      pass: 'not-copied',
      dre: '0000000',
    },
  ],
  files: [{ filename: 'folder/test-harbor.jpg' }],
}

export function importDrupalBatch(source: DrupalImportSource) {
  const held: string[] = []
  const listings = []
  for (const node of source.nodes) {
    const listing = mapDrupalListing(node)
    if (!listing.title || !listing.kind || !listing.slug || isReviewListing(listing.slug)) {
      held.push(listing.slug || listing.title || 'row')
      continue
    }
    listings.push(listing)
  }
  return {
    listings,
    users: source.users.map((user) => mapDrupalUser(user)),
    files: source.files.map((file) => mapDrupalFile(file)),
    held,
    searchable: listings.filter((listing) => migratedListingSearchable(listing)).length,
  }
}

export function importTestData() {
  return importDrupalBatch(testDrupalExport)
}
