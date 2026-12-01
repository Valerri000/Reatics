import { createRoot, type Root } from 'react-dom/client'
import { act, createElement, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { InquiriesAccount } from '@/components/account/InquiriesAccount'
import { ListingsAccount } from '@/components/account/ListingsAccount'
import { dashboardCopy } from '@/lib/dashboardCopy'

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: ReactNode; className?: string }) =>
    createElement('a', { href, className }, children),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('broker account lists', () => {
  it('shows empty listings and inquiries without an add-listing control', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(ListingsAccount, { listings: [], signedIn: true }))
    })
    expect(container.textContent).toContain(dashboardCopy.emptyListings)
    expect(container.textContent?.toLowerCase().includes('add listing')).toBe(false)
    await act(async () => {
      root.render(createElement(InquiriesAccount, { signedIn: true }))
    })
    expect(container.textContent).toContain(dashboardCopy.emptyInquiries)
    expect(container.textContent?.toLowerCase().includes('add listing')).toBe(false)
    await act(async () => root.unmount())
    container.remove()
  })
})
