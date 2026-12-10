import { getPayload } from 'payload'

import { statisticsFromCounts } from '@/lib/statisticsReport'
import { statisticsCountPlan } from '@/lib/statisticsQuery'
import config from '@/payload.config'

export async function loadStatistics() {
  const payload = await getPayload({ config })
  const counts = await Promise.all(
    statisticsCountPlan.map((item) =>
      payload.count({
        collection: item.collection,
        overrideAccess: true,
        ...('where' in item ? { where: item.where } : {}),
      }),
    ),
  )
  const listings = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 500,
    overrideAccess: true,
  })
  const totals = {
    signups: 0,
    activeSubscriptions: 0,
    alerts: 0,
    savedListings: 0,
    inquiries: 0,
    referrals: 0,
  }
  statisticsCountPlan.forEach((item, index) => {
    totals[item.field] = counts[index]?.totalDocs ?? 0
  })
  return statisticsFromCounts({
    ...totals,
    listings: listings.docs.map((listing) => ({
      approved: listing.approved,
      availability: listing.availability,
    })),
  })
}
