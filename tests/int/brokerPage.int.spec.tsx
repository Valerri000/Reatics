import { createRoot, type Root } from 'react-dom/client'
import { act, createElement, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { BrokerPage } from '@/components/broker/BrokerPage'
import type { BrokerCard } from '@/lib/brokerCard'
import { dashboardCopy } from '@/lib/dashboardCopy'

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: ReactNode; className?: string }) =>
    createElement('a', { href, className }, children),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const broker: BrokerCard = {
  id: 8,
  href: '/brokers/8',
  name: 'Ada Lee',
  title: 'Broker',
  bio: 'Office broker',
  officePhone: '818-555-0100',
  mobilePhone: '818-555-0101',
  email: 'ada@example.com',
  company: 'Lee Co',
  dreNumber: '01234567',
  markets: 'Encino',
  propertyTypes: 'Office',
  photoUrl: '',
}

describe('broker page', () => {
  it('shows the profile and that broker listings', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(BrokerPage, { broker, listings: [] }))
    })
    expect(container.textContent).toContain('Ada Lee')
    expect(container.textContent).toContain('Office broker')
    expect(container.textContent).toContain('DRE 01234567')
    expect(container.textContent).toContain(dashboardCopy.emptyListings)
    expect(container.textContent?.toLowerCase().includes('add listing')).toBe(false)
    await act(async () => {
      root.render(
        createElement(BrokerPage, {
          broker,
          listings: [{ id: 3, title: 'Brand office', slug: 'brand-office' }],
        }),
      )
    })
    expect(container.querySelector('a[href="/listings/brand-office"]')?.textContent).toBe('Brand office')
    await act(async () => root.unmount())
    container.remove()
  })
})
