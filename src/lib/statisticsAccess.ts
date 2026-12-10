import { isOwner, type RoleUser } from '@/lib/roles'

export function canReadStatistics(user: RoleUser) {
  return isOwner(user)
}

export function statisticsHref(user: RoleUser) {
  if (!canReadStatistics(user)) return ''
  return '/statistics'
}
