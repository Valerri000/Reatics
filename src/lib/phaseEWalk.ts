import { cityMapPath } from '@/lib/mapShare'
import { listingCardHref } from '@/lib/placeList'

export const phaseEWalkStops = [] as const

export function phaseEEditorWalk() {
  return {
    city: '/glendale',
    listing: listingCardHref('201-n-brand'),
    map: cityMapPath('Glendale'),
    stops: [...phaseEWalkStops],
  }
}
