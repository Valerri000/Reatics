import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { AlertList } from '@/components/account/AlertList'
import { searchCopy } from '@/lib/searchCopy'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('alert list', () => {
  it('shows the empty list, a saved alert, and the delete confirmation', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    let removed = ''
    await act(async () => {
      root.render(
        createElement(AlertList, {
          alerts: [],
          notice: '',
          onUpdate: () => undefined,
          onDelete: () => undefined,
        }),
      )
    })
    expect(container.textContent).toContain(searchCopy.emptyAlerts)
    await act(async () => {
      root.render(
        createElement(AlertList, {
          alerts: [{ id: '8', name: 'Glendale office', searchId: '4', cadence: 'weekly', months: 3 }],
          notice: '',
          onUpdate: () => undefined,
          onDelete: (id: string) => {
            removed = id
          },
        }),
      )
    })
    expect(container.textContent).toContain('Glendale office')
    expect(container.textContent).toContain('Weekly')
    const remove = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Delete')
    await act(async () => {
      remove?.click()
    })
    expect(container.textContent).toContain(searchCopy.deleteAlert)
    const confirm = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Delete permanently')
    await act(async () => {
      confirm?.click()
    })
    expect(removed).toBe('8')
    await act(async () => root.unmount())
    container.remove()
  })
})
