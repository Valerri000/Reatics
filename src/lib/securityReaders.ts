import { canBill, canModerate, isOwner, isStaff, type RoleUser } from '@/lib/roles'
import { canReadStatistics } from '@/lib/statisticsAccess'

export function securityReaders(user: RoleUser) {
  return {
    ownAccount: Boolean(user),
    anyAccount: canModerate(user),
    billing: canBill(user),
    audit: isOwner(user),
    statistics: canReadStatistics(user),
    redirects: isStaff(user),
  }
}
