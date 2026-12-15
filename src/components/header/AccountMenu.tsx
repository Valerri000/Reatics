'use client'

import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

import { AuthSpinner } from '@/components/auth/AuthBusy'
import { ChevronIcon } from '@/components/icons'
import { accountLinks } from '@/lib/access'
import type { AccountUser } from '@/lib/account'

type AccountMenuProps = {
  user: AccountUser
  busy?: boolean
  onSignOut: () => void
}

export function AccountMenu({ user, busy = false, onSignOut }: AccountMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const links = accountLinks(user)

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', onPointer)
    return () => window.removeEventListener('mousedown', onPointer)
  }, [open])

  return (
    <div className="relative" ref={menuRef}>
      <button
        className="inline-flex items-center gap-2 text-[16px] font-bold text-ink transition-colors hover:text-brand active:text-brand-deep disabled:cursor-wait"
        disabled={busy}
        aria-busy={busy}
        onClick={() => setOpen((value) => !value)}
      >
        {busy ? <AuthSpinner /> : null}
        {busy ? 'Signing out' : user.firstName || 'Account'}
        {busy ? null : <ChevronIcon />}
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-30 mt-2 w-60 border border-line bg-white">
          {links.map((item) => (
            <Link
              className="flex h-[44px] items-center px-4 text-[16px] text-ink transition-colors hover:bg-sand hover:text-brand active:bg-sand"
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button
            className="flex h-[44px] w-full items-center gap-2 border-t border-line px-4 text-left text-[16px] text-slate transition-colors hover:bg-sand hover:text-ink active:bg-sand disabled:cursor-wait"
            disabled={busy}
            aria-busy={busy}
            onClick={onSignOut}
          >
            {busy ? <AuthSpinner /> : null}
            {busy ? 'Signing out' : 'Sign out'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
