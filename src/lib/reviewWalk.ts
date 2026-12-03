export const reviewClicks = [
  'sign up',
  'dashboard',
  'broker profile',
  'add-listing wizard',
  'coworking referral',
  'revenue report',
] as const

export function reviewWalk() {
  return [...reviewClicks]
}
