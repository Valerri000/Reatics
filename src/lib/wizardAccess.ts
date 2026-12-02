export function canOpenWizard(user: {
  role?: string | null
  verified?: boolean | null
  subscriptionStatus?: string | null
} | null) {
  if (!user || user.role === 'space-seeker') return false
  if (user.subscriptionStatus !== 'active') return false
  if (user.role === 'broker' || user.role === 'owner' || user.role === 'broker-owner') return true
  return user.role === 'coworking' && Boolean(user.verified)
}
