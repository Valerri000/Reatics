import { canWorkQueues } from '@/lib/listingQueue'
import { canIssueRefund } from '@/lib/refundAccess'
import type { RoleUser } from '@/lib/roles'

export function moderatorQueueOnly(user: RoleUser) {
  return canWorkQueues(user) && !canIssueRefund(user)
}
