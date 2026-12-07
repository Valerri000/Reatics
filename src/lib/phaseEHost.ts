import { reviewAccounts, reviewPassword, stagingAdmin, stagingOrigin } from '@/lib/reviewAccounts'

export function phaseEHostCheck() {
  return {
    home: stagingOrigin,
    admin: stagingAdmin,
    homePath: '/',
    adminPath: '/admin',
    passwordKept: reviewPassword === 'Review-day9-shell',
    accounts: reviewAccounts.map((account) => account.email),
  }
}
