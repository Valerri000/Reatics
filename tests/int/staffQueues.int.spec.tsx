import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { StaffQueues } from '@/components/staff/StaffQueues'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('staff queues', () => {
  it('shows the listing queue, the report queue, and user standing', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    const actions: string[] = []
    await act(async () => {
      root.render(
        createElement(StaffQueues, {
          allowed: false,
          listings: [],
          reports: [],
          users: [],
          onListing: async () => undefined,
          onStanding: async () => undefined,
        }),
      )
    })
    expect(container.textContent).toContain('A moderator or an owner')
    await act(async () => {
      root.render(
        createElement(StaffQueues, {
          allowed: true,
          listings: [{ id: 4, title: '201 N Brand', slug: '201-n-brand', approved: false }],
          reports: [{ id: 3, name: 'Ada', email: 'ada@example.com', errorType: 'incorrect-price', description: 'The price is old.' }],
          users: [{ id: 8, email: 'broker@example.com', standing: 'active' }],
          onListing: async (_id, action) => {
            actions.push(action)
          },
          onStanding: async () => undefined,
        }),
      )
    })
    expect(container.textContent).toContain('Listing queue')
    expect(container.textContent).toContain('Report queue')
    expect(container.textContent).toContain('Block')
    expect(container.textContent).toContain('Suspend')
    const approve = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Approve')
    await act(async () => {
      approve?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(actions).toEqual(['approve'])
    await act(async () => root.unmount())
    container.remove()
  })
})
