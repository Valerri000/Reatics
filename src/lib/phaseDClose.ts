import { phaseDDay10Check } from '@/lib/phaseDDay10'
import { phaseDFrozen, phaseDPushed, phaseEStarts } from '@/lib/phaseDFreeze'
import { phaseDOpenItems } from '@/lib/phaseDOpen'
import { phaseDWalk } from '@/lib/phaseDWalk'

export function phaseDClose() {
  const check = phaseDDay10Check()
  return {
    frozen: phaseDFrozen && check.frozen,
    pushed: phaseDPushed || check.pushed,
    milestone:
      check.roleCount === 5 &&
      check.brokerCents === 12900 &&
      check.storesCard === false &&
      check.answers &&
      check.samePath &&
      check.coworkingStays &&
      check.five &&
      check.directory &&
      check.wizard &&
      check.revenue,
    openCount: phaseDOpenItems.length,
    walk: phaseDWalk(),
    phaseE: phaseEStarts,
  }
}
