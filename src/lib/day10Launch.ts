import { domainHold } from '@/lib/domainHold'
import { drupalExportOnHand } from '@/lib/drupalInventory'

export function day10Launch() {
  const hold = domainHold()
  return {
    checklistAccepted: false,
    redirectSampleApproved: false,
    listingCountApproved: drupalExportOnHand.present,
    switched: hold.switched,
    dnsChanged: hold.dnsChanged,
    host: hold.host,
    drupalUp: hold.drupalUp,
  }
}
