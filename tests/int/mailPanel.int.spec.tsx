import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { MailPanel } from '@/components/header/ContactPanels'
import { sendContactMessage } from '@/lib/sendContactMessage'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

vi.mock('@/lib/sendContactMessage', () => ({
  sendContactMessage: vi.fn(),
}))

async function openPanel() {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(createElement(MailPanel))
  })
  const opener = container.querySelector('button[aria-label="Mail"]')
  await act(async () => {
    opener?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  })
  return {
    container,
    cleanup() {
      act(() => root.unmount())
      container.remove()
    },
  }
}

describe('header message', () => {
  beforeEach(() => {
    vi.mocked(sendContactMessage).mockReset()
  })

  it('keeps an empty message on the form', async () => {
    const view = await openPanel()
    const form = view.container.querySelector('form')
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(sendContactMessage).not.toHaveBeenCalled()
    expect(view.container.textContent).toContain('Enter your name.')
    expect(view.container.textContent).toContain('Enter your email address.')
    expect(view.container.textContent).toContain('Enter your message.')
    expect(view.container.textContent).not.toContain('Your message has been sent.')
    view.cleanup()
  })

  it('stores a completed message', async () => {
    vi.mocked(sendContactMessage).mockResolvedValue({ ok: true })
    const view = await openPanel()
    const name = view.container.querySelector('input[name="name"]')
    const email = view.container.querySelector('input[name="email"]')
    const message = view.container.querySelector('textarea[name="message"]')
    const form = view.container.querySelector('form')
    await act(async () => {
      const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
      const setText = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set
      set?.call(name, 'Avery Lane')
      name?.dispatchEvent(new Event('input', { bubbles: true }))
      set?.call(email, 'avery@example.com')
      email?.dispatchEvent(new Event('input', { bubbles: true }))
      setText?.call(message, 'I am looking for an office in Glendale.')
      message?.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(sendContactMessage).toHaveBeenCalledWith({
      name: 'Avery Lane',
      email: 'avery@example.com',
      message: 'I am looking for an office in Glendale.',
    })
    expect(view.container.textContent).toContain('Your message has been sent.')
    view.cleanup()
  })

  it('closes from the panel', async () => {
    const view = await openPanel()
    const close = view.container.querySelector('button[aria-label="Close"]')
    await act(async () => {
      close?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(view.container.querySelector('form')).toBeNull()
    expect(view.container.textContent).not.toContain('Send us a message')
    view.cleanup()
  })
})
