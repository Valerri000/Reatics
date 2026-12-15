import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { CodeDigits } from '@/components/auth/CodeDigits'
import { ResetView } from '@/components/auth/ResetView'

const actions = vi.hoisted(() => ({
  requestPasswordCode: vi.fn(async () => ({ ok: true as const, sent: true as const })),
  confirmPasswordCode: vi.fn(async () => ({ ok: true as const, message: '' })),
  saveResetPassword: vi.fn(async () => ({ ok: true as const, message: '' })),
}))

vi.mock('@/lib/passwordResetActions', () => actions)

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('reset modal', () => {
  it('keeps the new password fields in the modal after six digits', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(ResetView, { onSignIn: () => undefined }))
    })
    const email = container.querySelector('input[name="email"]') as HTMLInputElement
    await act(async () => {
      setValue(email, 'ada@example.com')
    })
    await act(async () => {
      ;(container.querySelector('button[type="submit"]') as HTMLButtonElement).click()
    })
    const boxes = [...container.querySelectorAll('input')].filter((input) =>
      input.name.startsWith('code-'),
    ) as HTMLInputElement[]
    expect(boxes).toHaveLength(6)
    for (let index = 0; index < boxes.length; index += 1) {
      await act(async () => {
        setValue(boxes[index], String(index + 1))
      })
    }
    expect(boxes.map((box) => box.value).join('')).toBe('123456')
    await act(async () => {
      ;(container.querySelector('button[type="submit"]') as HTMLButtonElement).click()
    })
    expect(container.textContent).toContain('Choose a new password.')
    expect(container.querySelector('input[name="password"]')).toBeTruthy()
    expect(actions.confirmPasswordCode).toHaveBeenCalledWith('ada@example.com', '123456')
    await act(async () => root.unmount())
    container.remove()
  })

  it('fills the six boxes from a pasted code', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    const digits = ['', '', '', '', '', '']
    await act(async () => {
      root.render(
        createElement(CodeDigits, {
          digits,
          onDigits: (next) => {
            digits.splice(0, 6, ...next)
          },
        }),
      )
    })
    const first = container.querySelector('input[name="code-1"]') as HTMLInputElement
    const event = new Event('paste', { bubbles: true, cancelable: true })
    Object.defineProperty(event, 'clipboardData', { value: { getData: () => '654321' } })
    await act(async () => {
      first.dispatchEvent(event)
    })
    expect(digits.join('')).toBe('654321')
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
