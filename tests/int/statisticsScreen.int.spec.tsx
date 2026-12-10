import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { StatisticsScreen } from '@/components/billing/StatisticsScreen'
import { statisticsFrames } from '@/lib/statisticsFrames'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('statistics screen', () => {
  it('shows the empty counts, the test counts, and keeps them from other roles', async () => {
    const frames = statisticsFrames()
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(StatisticsScreen, { allowed: true, report: frames.empty }))
    })
    expect(container.textContent).toContain('Listings by status')
    expect(container.textContent).toContain('Sign-ups')
    expect(container.textContent).toContain('Coworking referrals')
    expect(container.querySelector('.grid-cols-1')).not.toBeNull()
    expect(container.textContent).toContain('0')
    await act(async () => {
      root.render(createElement(StatisticsScreen, { allowed: true, report: frames.counts }))
    })
    expect(container.textContent).toContain('3')
    expect(container.textContent).toContain('Active subscriptions')
    expect(container.textContent).toContain('Stripe remains the accounting source.')
    expect(container.textContent).toContain('The revenue report stays the money view.')
    expect(container.textContent).not.toContain('$')
    await act(async () => {
      root.render(createElement(StatisticsScreen, { allowed: false, report: frames.counts }))
    })
    expect(container.textContent).toContain('An owner can read statistics.')
    expect(container.textContent).not.toContain('Sign-ups')
    await act(async () => root.unmount())
    container.remove()
  })
})
