import type { AccountRole } from '@/lib/account'

export function mapDrupalRole(roles: string[]): AccountRole {
  const names = roles.map((role) => role.trim().toLowerCase())
  const broker = names.some((role) => role.includes('broker'))
  const owner = names.some((role) => role.includes('owner') || role.includes('landlord'))
  if (broker && owner) return 'broker-owner'
  if (broker) return 'broker'
  if (owner) return 'owner'
  if (names.some((role) => role.includes('cowork'))) return 'coworking'
  return 'space-seeker'
}
