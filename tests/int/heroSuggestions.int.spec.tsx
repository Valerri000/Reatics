import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { HeroSearch } from '@/components/home/HeroSearch'

const router = vi.hoisted(() => ({ push: vi.fn() }))

vi.mock('next/navigation', () => ({
  useRouter: () => router,
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const places = {
  cities: ['Los Angeles'],
  addresses: ['260 S Los Robles Ave', '700 S Flower St'],
}

describe('homepage suggestion keys', () => {
  it('fills the location field and searches the highlighted place', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(HeroSearch, { places }))
    })
    const input = container.querySelector('input[name="place"]') as HTMLInputElement
    await act(async () => {
      setValue(input, 'lo')
    })
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(input.value).toBe('Los Angeles')
    expect(container.textContent).toContain('700 S Flower St')
    router.push.mockClear()
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    expect(router.push.mock.calls.at(-1)?.[0]).toBe('/map?place=Los+Angeles&kind=sale&use=all')

    await act(async () => root.unmount())
    container.remove()
  })

  it('uses the search button for the highlighted place', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(HeroSearch, { places }))
    })
    const input = container.querySelector('input[name="place"]') as HTMLInputElement
    await act(async () => {
      setValue(input, 'lo')
    })
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(input.value).toBe('260 S Los Robles Ave')
    router.push.mockClear()
    const button = container.querySelector('button[type="submit"]') as HTMLButtonElement
    await act(async () => {
      button.click()
    })
    expect(router.push.mock.calls.at(-1)?.[0]).toBe('/map?place=260+S+Los+Robles+Ave&kind=sale&use=all')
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
