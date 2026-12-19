import { phaseEDay10Check } from '@/lib/phaseEDay10'

export function phaseEDay10Close() {
  const check = phaseEDay10Check()
  return {
    freeze: check.freeze,
    milestone: check.milestone,
    clicks: check.clicks,
    redirects: check.redirects,
    launch: check.launch,
    openList: check.openList,
    review: check.review,
    phase2: check.phase2,
    open: check.open,
    waiting: check.waiting,
  }
}
