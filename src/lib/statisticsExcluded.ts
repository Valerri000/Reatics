import { heldBack } from '@/lib/diagram'

export const statisticsLeftOut = ['ads', 'campaigns', 'prospects'] as const

export function statisticsOmitsLeftOut(report: object) {
  return statisticsLeftOut.every((key) => !(key in report))
}

export function statisticsHeldBack() {
  return [...heldBack]
}
