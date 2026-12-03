export type RevenueStatus = 'active' | 'canceled' | 'comped' | 'past_due' | 'none' | 'incomplete'

export type RevenueRow = {
  status: RevenueStatus
  amountCents: number
  createdInPeriod: boolean
  refundCents?: number
  couponCents?: number
}

export const revenueSample: RevenueRow[] = [
  { status: 'active', amountCents: 12900, createdInPeriod: true },
  { status: 'active', amountCents: 12900, createdInPeriod: true, couponCents: 2000 },
  { status: 'active', amountCents: 12900, createdInPeriod: false },
  { status: 'canceled', amountCents: 12900, createdInPeriod: true, refundCents: 12900 },
  { status: 'comped', amountCents: 0, createdInPeriod: false },
]

export function revenueMoney(cents: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

export function revenueReport(rows: RevenueRow[]) {
  const grossCharges = rows
    .filter((row) => row.status !== 'comped')
    .reduce((sum, row) => sum + row.amountCents, 0)
  const refunds = rows.reduce((sum, row) => sum + (row.refundCents ?? 0), 0)
  const couponDiscounts = rows.reduce((sum, row) => sum + (row.couponCents ?? 0), 0)
  return {
    newSubscriptions: rows.filter((row) => row.createdInPeriod).length,
    activeSubscriptions: rows.filter((row) => row.status === 'active').length,
    churn: rows.filter((row) => row.status === 'canceled').length,
    grossCharges,
    refunds,
    couponDiscounts,
    compedAccounts: rows.filter((row) => row.status === 'comped').length,
    source: 'stripe' as const,
  }
}
