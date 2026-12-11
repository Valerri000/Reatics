import { createRoot, type Root } from 'react-dom/client'
import { act, createElement, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { SeekerDashboard } from '@/components/account/SeekerDashboard'
import { dashboardFor, dashboardOffersAddListing } from '@/lib/dashboardLinks'

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: ReactNode; className?: string }) =>
    createElement('a', { href, className }, children),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('seeker dashboard', () => {
  it('shows profile, favorites, searches, alerts, and saved brokers', async () => {
    const links = dashboardFor('space-seeker')
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(SeekerDashboard, { links, signedIn: true }))
    })
    expect(container.textContent).toContain('Profile')
    expect(container.textContent).toContain('Favorites')
    expect(container.textContent).toContain('Searches')
    expect(container.textContent).toContain('Alerts')
    expect(container.textContent).toContain('Saved brokers')
    expect(container.textContent?.toLowerCase().includes('add listing')).toBe(false)
    expect(dashboardOffersAddListing(links)).toBe(false)
    expect(container.textContent).toContain('Space seeker')
    expect(container.textContent).toContain('Open the map')
    expect(container.querySelector('a[href="/account/favorites"]')).toBeTruthy()
    await act(async () => root.unmount())
    container.remove()
  })
})
