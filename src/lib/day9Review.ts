import { day9ReviewHost } from '@/lib/day9Ownership'
import { phaseEDay5Midday } from '@/lib/phaseEDay5Midday'
import { reviewCardAllowed, reviewCardLive, stripeTestCard } from '@/lib/reviewCard'
import { statisticsViewWrites } from '@/lib/securityStatistics'
import { stagingAccounts } from '@/lib/stagingAccounts'
import { canReadStatistics } from '@/lib/statisticsAccess'

export const day9Corrections = [] as const

export const day9WalkScreens = ['statistics', 'draft', 'redirect'] as const

export function day9Review() {
  const midday = phaseEDay5Midday()
  return {
    host: day9ReviewHost,
    accounts: stagingAccounts.map((account) => account.email),
    testCard: reviewCardAllowed(stripeTestCard),
    liveCard: reviewCardLive(stripeTestCard),
    statistics:
      midday.statisticsOwner === true &&
      canReadStatistics({ adminRole: 'content-manager' }) === false,
    statisticsWrites: statisticsViewWrites(),
    draft: midday.draft,
    redirect:
      midday.redirectStatus === 301 &&
      midday.redirectFrom === '/offices/glendale' &&
      midday.redirectTo === '/glendale',
    corrections: day9Corrections.length,
    screens: [...day9WalkScreens],
  }
}
