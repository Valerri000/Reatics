import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { MarketQueryForm } from '@/components/market/MarketQueryForm'

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const places = {
  cities: ['Glendale', 'Pasadena'],
  addresses: ['201 N Brand Blvd', '91203'],
}

describe('coworking search suggestions', () => {
  it('opens a city and address menu while typing', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(MarketQueryForm, { mode: 'coworking', places }))
    })
    const input = container.querySelector('input[name="place"]') as HTMLInputElement
    await act(async () => {
      setValue(input, 'glen')
    })
    expect(container.textContent).toContain('City')
    expect(container.textContent).toContain('Glendale')
    expect(container.textContent).not.toContain('Pasadena')
    expect(container.querySelector('[role="listbox"]')).not.toBeNull()
    const option = container.querySelector('[role="option"]') as HTMLButtonElement
    await act(async () => {
      option.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    expect(input.value).toBe('Glendale')
    expect(container.querySelector('[role="listbox"]')).toBeNull()
    await act(async () => root.unmount())
    container.remove()
  })
})

function setValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  setter?.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.dispatchEvent(new Event('change', { bubbles: true }))
}
