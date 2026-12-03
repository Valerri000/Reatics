import { canBill, type RoleUser } from '@/lib/roles'

export function canReadRevenue(user: RoleUser) {
  return canBill(user)
}
