import { heldBack } from '@/lib/diagram'
import { canReadStatistics } from '@/lib/statisticsAccess'
import { statisticsFrames } from '@/lib/statisticsFrames'
import { statisticsOmitsLeftOut } from '@/lib/statisticsExcluded'
import { statisticsSource } from '@/lib/statisticsSource'

export function phaseEDay4Check() {
  const frames = statisticsFrames()
  const source = statisticsSource()
  const sample = frames.counts
  return {
    owner: canReadStatistics({ adminRole: 'owner' }),
    manager: canReadStatistics({ adminRole: 'content-manager' }),
    moderator: canReadStatistics({ adminRole: 'moderator' }),
    records: source.records,
    money: source.money,
    accounting: source.accounting,
    signups: sample.signups,
    activeSubscriptions: sample.activeSubscriptions,
    listingsWaiting: sample.listingsWaiting,
    listingsAvailable: sample.listingsAvailable,
    listingsUnavailable: sample.listingsUnavailable,
    alerts: sample.alerts,
    savedListings: sample.savedListings,
    inquiries: sample.inquiries,
    referrals: sample.referrals,
    emptySignups: frames.empty.signups,
    omitted: statisticsOmitsLeftOut(sample),
    held: heldBack.join(','),
    phone: frames.columns.includes('grid-cols-1'),
    desktop: frames.columns.includes('md:grid-cols-2'),
  }
}
