import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { MarketQueryForm } from '@/components/market/MarketQueryForm'

const router = vi.hoisted(() => ({ push: vi.fn() }))

vi.mock('next/navigation', () => ({
  useRouter: () => router,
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

  it('moves through the suggestions with the arrow keys', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    const catalog = {
      cities: ['Los Angeles'],
      addresses: ['260 S Los Robles Ave', '700 S Flower St'],
    }
    await act(async () => {
      root.render(createElement(MarketQueryForm, { mode: 'commercial', places: catalog }))
    })
    const input = container.querySelector('input[name="place"]') as HTMLInputElement
    await act(async () => {
      setValue(input, 'lo')
    })
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(input.value).toBe('Los Angeles')
    expect(container.querySelector('[aria-selected="true"]')?.textContent).toContain('Los Angeles')
    expect(container.textContent).toContain('700 S Flower St')
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(input.value).toBe('260 S Los Robles Ave')
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
    })
    expect(input.value).toBe('Los Angeles')
    router.push.mockClear()
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    const entered = router.push.mock.calls.at(-1)?.[0]
    expect(entered).toBe('/featured?place=Los+Angeles&kind=sale&use=all')
    expect(input.value).toBe('Los Angeles')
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
