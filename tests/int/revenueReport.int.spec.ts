import { describe, expect, it } from 'vitest'

import { revenueMoney, revenueReport, revenueSample } from '@/lib/revenueReport'

describe('revenue report', () => {
  it('counts new, active, churn, charges, refunds, coupons, and comped accounts', () => {
    const report = revenueReport(revenueSample)
    expect(report.newSubscriptions).toBe(3)
    expect(report.activeSubscriptions).toBe(3)
    expect(report.churn).toBe(1)
    expect(report.grossCharges).toBe(51600)
    expect(report.refunds).toBe(12900)
    expect(report.couponDiscounts).toBe(2000)
    expect(report.compedAccounts).toBe(1)
    expect(report.source).toBe('stripe')
    expect(revenueMoney(report.grossCharges)).toBe('$516')
    expect(revenueMoney(report.refunds)).toBe('$129')
    expect(revenueMoney(report.couponDiscounts)).toBe('$20')
  })
})
