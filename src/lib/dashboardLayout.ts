export const dashboardFrame =
  'bg-sand px-inset-phone pb-section-phone pt-10 md:px-inset-tablet md:pb-section xl:px-inset-desktop 2xl:px-inset-wide'

export function dashboardGrid(role?: string | null) {
  if (role === 'broker' || role === 'owner' || role === 'broker-owner') {
    return 'grid grid-cols-1 gap-6 md:grid-cols-3'
  }
  return 'grid grid-cols-1 gap-6 md:grid-cols-2'
}
