import { domainHold } from '@/lib/domainHold'

export const day9RollbackDays = 14

export function day9Rollback() {
  const hold = domainHold()
  return {
    days: day9RollbackDays,
    accepted: false,
    dnsChanged: hold.dnsChanged,
    switched: hold.switched,
    drupalUp: hold.drupalUp,
    shutdownApproved: false,
    host: hold.host,
  }
}
