import { mapDrupalRole } from '@/lib/drupalRole'

export function mapDrupalUser(input: { mail: string; roles: string[]; pass?: string; dre?: string }) {
  return {
    collection: 'users' as const,
    email: input.mail.trim().toLowerCase(),
    role: mapDrupalRole(input.roles),
    dreNumber: input.dre?.trim() || '',
    dreValidated: false,
  }
}
