export const statisticsCountPlan = [
  { collection: 'users', field: 'signups' },
  { collection: 'subscriptions', field: 'activeSubscriptions', where: { status: { equals: 'active' } } },
  { collection: 'alerts', field: 'alerts' },
  { collection: 'favorites', field: 'savedListings' },
  { collection: 'contact-messages', field: 'inquiries' },
  { collection: 'referrals', field: 'referrals' },
] as const

export function statisticsQueryCollections() {
  return ['listings', ...statisticsCountPlan.map((item) => item.collection)]
}
