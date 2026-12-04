'use client'

import React, { useState } from 'react'

import { brandButton } from '@/lib/buttonStyles'
import { portalCopy } from '@/lib/portalCopy'
import { openCustomerPortal } from '@/lib/openCustomerPortal'

export function PortalButton() {
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  async function open() {
    setPending(true)
    try {
      const result = await openCustomerPortal()
      if (result.ok) {
        window.location.href = result.url
        return
      }
      setMessage(result.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="bg-sand px-inset-phone pb-10 md:px-inset-tablet xl:px-inset-desktop">
      <div className="mx-auto w-full max-w-5xl">
        <button
          type="button"
          onClick={open}
          disabled={pending}
          aria-busy={pending}
          className={`inline-flex h-12 w-full items-center justify-center rounded-lg px-6 text-base font-bold md:w-auto ${brandButton}`}
        >
          <span className="text-white">{pending ? 'Opening...' : portalCopy.open}</span>
        </button>
        {message ? <p className="m-0 mt-4 text-base font-bold text-ink">{message}</p> : null}
      </div>
    </div>
  )
}
