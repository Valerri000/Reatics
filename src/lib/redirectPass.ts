import { drupalExportOnHand } from '@/lib/drupalInventory'
import { redirectsFromExport, type OldPublicUrl } from '@/lib/redirectBatch'
import { redirectDifference } from '@/lib/redirectCount'

export const highestTrafficOldUrls: OldPublicUrl[] = []

export function redirectPass() {
  const rows = redirectsFromExport(highestTrafficOldUrls)
  const count = redirectDifference([], rows)
  return {
    listInHand: drupalExportOnHand.present && highestTrafficOldUrls.length > 0,
    checklist: highestTrafficOldUrls.length,
    oldUrls: count.oldUrls,
    redirects: count.redirects,
    missing: count.missing.length,
    extra: count.extra.length,
  }
}
