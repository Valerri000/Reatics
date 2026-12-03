import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { RevenueReport } from '@/components/billing/RevenueReport'
import { revenueMoney, revenueReport, revenueSample } from '@/lib/revenueReport'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('revenue report view', () => {
  it('shows the test figures and keeps them from other roles', async () => {
    const report = revenueReport(revenueSample)
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(RevenueReport, { allowed: true, report }))
    })
    expect(container.textContent).toContain('New subscriptions')
    expect(container.textContent).toContain('3')
    expect(container.textContent).toContain('Churn')
    expect(container.textContent).toContain(revenueMoney(report.grossCharges))
    expect(container.textContent).toContain(revenueMoney(report.refunds))
    expect(container.textContent).toContain(revenueMoney(report.couponDiscounts))
    expect(container.textContent).toContain('Comped accounts')
    expect(container.textContent).toContain('Stripe remains the accounting source.')
    await act(async () => {
      root.render(createElement(RevenueReport, { allowed: false, report }))
    })
    expect(container.textContent).toContain('An owner can read this report.')
    expect(container.textContent).not.toContain(revenueMoney(report.grossCharges))
    await act(async () => root.unmount())
    container.remove()
  })
})
