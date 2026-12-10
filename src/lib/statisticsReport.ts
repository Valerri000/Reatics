import { countAlerts } from '@/lib/statisticsAlerts'
import { countInquiries } from '@/lib/statisticsInquiries'
import { countListingStatuses, type ListingStatistic } from '@/lib/statisticsListings'
import { countReferrals } from '@/lib/statisticsReferrals'
import { countSavedListings } from '@/lib/statisticsSaved'
import { countSignups } from '@/lib/statisticsSignups'
import { countActiveSubscriptions } from '@/lib/statisticsSubscriptions'

export type StatisticsRecords = {
  users: readonly unknown[]
  subscriptions: readonly { status?: string | null }[]
  listings: readonly ListingStatistic[]
  alerts: readonly unknown[]
  favorites: readonly unknown[]
  inquiries: readonly unknown[]
  referrals: readonly unknown[]
}

export type StatisticsReport = {
  signups: number
  activeSubscriptions: number
  listingsWaiting: number
  listingsAvailable: number
  listingsUnavailable: number
  alerts: number
  savedListings: number
  inquiries: number
  referrals: number
}

export const emptyStatisticsRecords: StatisticsRecords = {
  users: [],
  subscriptions: [],
  listings: [],
  alerts: [],
  favorites: [],
  inquiries: [],
  referrals: [],
}

export const statisticsSample: StatisticsRecords = {
  users: [{}, {}, {}],
  subscriptions: [{ status: 'active' }, { status: 'active' }, { status: 'canceled' }],
  listings: [
    { approved: false, availability: 'available' },
    { approved: true, availability: 'available' },
    { approved: true, availability: 'unavailable' },
  ],
  alerts: [{}],
  favorites: [{}, {}],
  inquiries: [{}],
  referrals: [{}],
}

export function statisticsReport(records: StatisticsRecords): StatisticsReport {
  const listings = countListingStatuses(records.listings)
  return {
    signups: countSignups(records.users),
    activeSubscriptions: countActiveSubscriptions(records.subscriptions),
    listingsWaiting: listings.waiting,
    listingsAvailable: listings.available,
    listingsUnavailable: listings.unavailable,
    alerts: countAlerts(records.alerts),
    savedListings: countSavedListings(records.favorites),
    inquiries: countInquiries(records.inquiries),
    referrals: countReferrals(records.referrals),
  }
}

export function statisticsFromCounts(input: {
  signups: number
  activeSubscriptions: number
  listings: readonly ListingStatistic[]
  alerts: number
  savedListings: number
  inquiries: number
  referrals: number
}): StatisticsReport {
  const listings = countListingStatuses(input.listings)
  return {
    signups: input.signups,
    activeSubscriptions: input.activeSubscriptions,
    listingsWaiting: listings.waiting,
    listingsAvailable: listings.available,
    listingsUnavailable: listings.unavailable,
    alerts: input.alerts,
    savedListings: input.savedListings,
    inquiries: input.inquiries,
    referrals: input.referrals,
  }
}
