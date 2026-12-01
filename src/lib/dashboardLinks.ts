export type DashboardLink = { href: string; label: string }

export const seekerDashboard: DashboardLink[] = [
  { href: '/account/profile', label: 'Profile' },
  { href: '/account/favorites', label: 'Favorites' },
  { href: '/account/searches', label: 'Searches' },
  { href: '/account/alerts', label: 'Alerts' },
  { href: '/account/saved-brokers', label: 'Saved brokers' },
]

export const brokerDashboard: DashboardLink[] = [
  { href: '/account/profile', label: 'Profile' },
  { href: '/account/listings', label: 'Listings' },
  { href: '/account/inquiries', label: 'Inquiries' },
]

export function dashboardFor(role?: string | null) {
  if (role === 'broker' || role === 'owner' || role === 'broker-owner') return brokerDashboard
  return seekerDashboard
}

export function dashboardOffersAddListing(links: readonly DashboardLink[]) {
  return links.some((link) => {
    const href = link.href.toLowerCase()
    const label = link.label.toLowerCase()
    return href.includes('add-listing') || href.includes('/listings/new') || label.includes('add listing')
  })
}
