import { migrationPair } from '@/lib/drupalCompare'
import { migratedBrokerListed } from '@/lib/drupalDirectory'
import { importMarkedForIndex } from '@/lib/drupalIndex'
import { mapDrupalListing } from '@/lib/drupalListing'
import { migratedPasswordReset } from '@/lib/drupalPassword'
import { mapDrupalRole } from '@/lib/drupalRole'
import { stageDrupalExport } from '@/lib/drupalStage'
import { mapDrupalUser } from '@/lib/drupalUser'

const sampleNode = {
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
  photos: ['property-1.jpg'],
}

export function phaseEDay2Check() {
  const listing = mapDrupalListing(sampleNode)
  const user = mapDrupalUser({ mail: 'broker@example.com', roles: ['broker'], pass: 'drupal-hash', dre: '01234567' })
  const pair = migrationPair(sampleNode)
  const stage = stageDrupalExport()
  const reset = migratedPasswordReset(user.email)
  return {
    role: mapDrupalRole(['broker', 'owner']),
    email: user.email,
    passwordCopied: JSON.stringify(user).includes('drupal-hash'),
    resetWaiting: reset.waiting,
    dreValidated: user.dreValidated,
    listed: migratedBrokerListed({ mail: user.email, roles: ['broker'], dre: user.dreNumber }),
    street: listing.street,
    price: listing.price,
    size: listing.squareFootage,
    photos: listing.photos.length,
    draft: listing.approved === false && listing.robots === 'noindex' && listing.sitemap === false,
    indexed: importMarkedForIndex(sampleNode),
    matchesPhaseC: pair.street && pair.price && pair.photos,
    phone: pair.columns.includes('grid-cols-1'),
    desktop: pair.columns.includes('md:grid-cols-2'),
    staged: stage.staged,
    loaded: stage.loaded,
  }
}
