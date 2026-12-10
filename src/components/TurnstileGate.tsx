'use client'

import { useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import { acceptTurnstile } from '@/lib/acceptTurnstile'

type TurnstileApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      'error-callback'?: (code?: string) => void
      appearance?: 'always' | 'execute' | 'interaction-only'
    },
  ) => string
  remove: (id: string) => void
  reset: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const scriptSrc = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

export function TurnstileGate({
  passed,
  siteKey,
  children,
}: {
  passed: boolean
  siteKey: string
  children: React.ReactNode
}) {
  const router = useRouter()
  const box = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(!passed)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    const node = box.current
    if (!node) return
    let widgetId = ''
    let stopped = false

    const fail = (code?: string) => {
      if (stopped) return
      if (code === '110200') {
        setError('This address is not allowed for the check. Add it under the widget hostnames.')
        return
      }
      setError('The check could not be completed.')
    }

    const mount = () => {
      if (stopped || widgetId || !node.isConnected || !window.turnstile) return
      node.replaceChildren()
      try {
        widgetId = window.turnstile.render(node, {
          sitekey: siteKey,
          appearance: 'always',
          callback: async (token) => {
            const ok = await acceptTurnstile(token)
            if (!ok) {
              fail()
              if (widgetId) window.turnstile?.reset(widgetId)
              return
            }
            setOpen(false)
            router.refresh()
          },
          'error-callback': fail,
        })
      } catch {
        fail()
      }
    }

    let script = document.querySelector<HTMLScriptElement>('script[data-turnstile="1"]')
    if (!script) {
      script = document.createElement('script')
      script.src = scriptSrc
      script.async = true
      script.dataset.turnstile = '1'
      script.onerror = () => fail()
      document.head.appendChild(script)
    }
    script.addEventListener('load', mount)

    const poll = window.setInterval(mount, 200)
    const kick = window.setTimeout(mount, 0)
    const giveUp = window.setTimeout(() => {
      if (!widgetId) fail()
    }, 8000)

    return () => {
      stopped = true
      script?.removeEventListener('load', mount)
      window.clearInterval(poll)
      window.clearTimeout(kick)
      window.clearTimeout(giveUp)
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [open, router, siteKey])

  if (!open) return children

  return (
    <>
      <div className="pointer-events-none" aria-hidden="true">
        {children}
      </div>
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-mist px-4" role="dialog" aria-modal="true" aria-labelledby="turnstile-title">
        <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8 text-center shadow-lg">
          <h1 id="turnstile-title" className="m-0 text-2xl font-bold text-ink">
            Confirm you are a person
          </h1>
          <p className="m-0 mt-3 text-base leading-7 text-slate">This check runs when the site first opens.</p>
          <div className="mt-6 flex justify-center">
            <div ref={box} style={{ width: 300, height: 65 }} />
          </div>
          {error ? <p className="m-0 mt-4 text-sm text-brand">{error}</p> : null}
        </div>
      </div>
    </>
  )
}
