import { createRoot, type Root } from 'react-dom/client'
import { act, createElement, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { BrokerDirectory } from '@/components/broker/BrokerDirectory'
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
  bio: '',
  officePhone: '',
  mobilePhone: '',
  email: 'ada@example.com',
  company: 'Lee Co',
  dreNumber: '01234567',
  markets: 'Encino',
  propertyTypes: 'Office',
  photoUrl: '',
}

describe('broker directory', () => {
  it('shows the empty directory and a listed broker', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(BrokerDirectory))
    })
    expect(container.textContent).toContain(dashboardCopy.emptyDirectory)
    await act(async () => {
      root.render(createElement(BrokerDirectory, { brokers: [broker] }))
    })
    expect(container.textContent).toContain('Ada Lee')
    expect(container.textContent).not.toContain(dashboardCopy.emptyDirectory)
    expect(container.querySelector('a[href="/brokers/8"]')).toBeTruthy()
    await act(async () => root.unmount())
    container.remove()
  })
})
