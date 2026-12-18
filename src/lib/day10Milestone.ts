import { drupalExportOnHand } from '@/lib/drupalInventory'
import { domainHold } from '@/lib/domainHold'
import { phaseEDay4Check } from '@/lib/phaseEDay4'
import { phaseEDay5Midday } from '@/lib/phaseEDay5Midday'
import { redirectPass } from '@/lib/redirectPass'

export function day10Milestone() {
  const hold = domainHold()
  const statistics = phaseEDay4Check()
  const midday = phaseEDay5Midday()
  const redirects = redirectPass()
  return {
    exportPresent: drupalExportOnHand.present,
    migratedDraft: midday.draft,
    oldUrls: redirects.oldUrls,
    redirects: redirects.redirects,
    statisticsOwner: statistics.owner,
    statisticsManager: statistics.manager,
    accounting: statistics.accounting,
    dnsChanged: hold.dnsChanged,
    drupalUp: hold.drupalUp,
    checklistWritten: true,
  }
}
