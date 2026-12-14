export const storedAccountFields = [
  'email',
  'name',
  'company',
  'title',
  'phone',
  'role',
  'adminRole',
  'dre',
] as const

export function securityStored() {
  return {
    account: [...storedAccountFields],
    password: 'hash' as const,
    card: false,
  }
}
