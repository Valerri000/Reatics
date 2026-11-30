export const alertCadences = ['daily', 'weekly', 'monthly'] as const
export const alertMonths = [1, 3, 6, 12] as const

export type AlertCadence = (typeof alertCadences)[number]
export type AlertMonths = (typeof alertMonths)[number]

export function alertSchedule(cadence: string, months: number) {
  if (!alertCadences.includes(cadence as AlertCadence)) return null
  if (!alertMonths.includes(months as AlertMonths)) return null
  return { cadence: cadence as AlertCadence, months: months as AlertMonths }
}

export function alertEndsOn(start: string, months: AlertMonths) {
  const date = new Date(start)
  if (Number.isNaN(date.getTime())) return ''
  const next = new Date(date)
  next.setUTCMonth(next.getUTCMonth() + months)
  return next.toISOString()
}
