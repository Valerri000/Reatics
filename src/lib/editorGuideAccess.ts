import { canEditMarketing, type RoleUser } from '@/lib/roles'

export function canPublishCity(user: RoleUser) {
  return canEditMarketing(user)
}
