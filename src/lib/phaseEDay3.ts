import { domainHold } from '@/lib/domainHold'
import { redirectDifference } from '@/lib/redirectCount'
import { redirectEditableFields } from '@/lib/redirectEditable'
import { redirectsFromExport } from '@/lib/redirectBatch'
import { redirectFrames } from '@/lib/redirectFrames'
import { redirectIsOneToOne } from '@/lib/redirectPair'
import { slugStillRedirects } from '@/lib/slugStillRedirects'

export function phaseEDay3Check() {
  const slug = slugStillRedirects('201-n-brand', '201-n-brand-blvd')
  const produced = redirectsFromExport([
    { url: 'https://myperfectworkplace.com/property/201-n-brand', toPath: '/listings/201-n-brand' },
  ])
  const counted = redirectDifference([], produced)
  const frames = redirectFrames()
  const hold = domainHold()
  return {
    status: slug?.statusCode ?? 0,
    fromPath: slug?.fromPath ?? '',
    toPath: slug?.toPath ?? '',
    sameSlug: slugStillRedirects('201-n-brand', '201-n-brand') === null,
    editable: redirectEditableFields().join(','),
    oneToOne: redirectIsOneToOne([...frames.one, ...frames.listing]),
    produced: produced.length,
    oldUrls: counted.oldUrls,
    missing: counted.missing.length,
    extra: counted.extra.length,
    switched: hold.switched,
    drupalUp: hold.drupalUp,
    dnsChanged: hold.dnsChanged,
    empty: frames.empty.length,
    one: frames.one.length,
    listing: frames.listing[0]?.toPath === '/listings/201-n-brand',
    phone: frames.columns.includes('grid-cols-1'),
    desktop: frames.columns.includes('md:grid-cols-3'),
  }
}
