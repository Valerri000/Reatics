import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { HelpPage } from '@/components/help/HelpPage'
import { dashboardCopy } from '@/lib/dashboardCopy'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('help page', () => {
  it('shows empty video slots', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(HelpPage))
    })
    expect(container.textContent).toContain('Search')
    expect(container.textContent).toContain('Favorites')
    expect(container.textContent).toContain('Brokers')
    expect(container.textContent?.match(/This video slot is empty/g)).toHaveLength(3)
    expect(container.textContent).toContain(dashboardCopy.emptyHelp)
    expect(container.querySelector('video')).toBeNull()
    await act(async () => root.unmount())
    container.remove()
  })
})
