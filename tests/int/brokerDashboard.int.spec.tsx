import { createRoot, type Root } from 'react-dom/client'
import { act, createElement, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { BrokerDashboard } from '@/components/account/BrokerDashboard'
import { dashboardFor } from '@/lib/dashboardLinks'

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: ReactNode; className?: string }) =>
    createElement('a', { href, className }, children),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('broker dashboard', () => {
  it('shows profile, listings, and inquiries', async () => {
    const links = dashboardFor('broker')
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(BrokerDashboard, { links, signedIn: true }))
    })
    expect(container.textContent).toContain('Profile')
    expect(container.textContent).toContain('Listings')
    expect(container.textContent).toContain('Inquiries')
    expect(container.textContent?.toLowerCase().includes('add listing')).toBe(false)
    expect(container.querySelector('a[href="/account/listings"]')).toBeTruthy()
    expect(container.querySelector('a[href="/account/inquiries"]')).toBeTruthy()
    expect(container.textContent).toContain('Broker')
    expect(container.textContent).toContain('Purchase a plan')
    expect(container.textContent).toContain('DRE validated')
    await act(async () => root.unmount())
    container.remove()
  })
})
