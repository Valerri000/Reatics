import { mapDrupalListing } from '@/lib/drupalListing'
import { phaseEDay4Check } from '@/lib/phaseEDay4'
import { redirectFrames } from '@/lib/redirectFrames'

const migrated = {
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

export function phaseEDay5Midday() {
  const listing = mapDrupalListing(migrated)
  const redirect = redirectFrames().one[0]
  const statistics = phaseEDay4Check()
  return {
    draft: listing.approved === false && listing.robots === 'noindex' && listing.sitemap === false,
    redirectFrom: redirect?.fromPath ?? '',
    redirectTo: redirect?.toPath ?? '',
    redirectStatus: redirect?.statusCode ?? 0,
    statisticsOwner: statistics.owner,
    statisticsSignups: statistics.signups,
  }
}
