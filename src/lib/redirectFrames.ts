import { migrationRedirect } from '@/lib/migrationRedirect'
import { publicPath } from '@/lib/paths'
import { sampleListing } from '@/lib/samples'

export function redirectFrameColumns() {
  return 'grid grid-cols-1 gap-4 md:grid-cols-3'
}

export function redirectFrames() {
  const one = migrationRedirect('/offices/glendale', '/glendale')
  const listing = migrationRedirect('/property/201-n-brand', publicPath('listings', sampleListing.slug))
  return {
    empty: [],
    one: one ? [one] : [],
    listing: listing ? [listing] : [],
    columns: redirectFrameColumns(),
  }
}
