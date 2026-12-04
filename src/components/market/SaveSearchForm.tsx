'use client'

import React, { useState } from 'react'

import { brandButton } from '@/lib/buttonStyles'
import { searchCopy } from '@/lib/searchCopy'
import type { MapFilters } from '@/lib/mapFilters'

export function SaveSearchForm({
  filters,
  signedIn,
  onSignIn,
  onNotice,
}: {
  filters: MapFilters
  signedIn: boolean
  onSignIn: () => void
  onNotice?: (message: string) => void
}) {
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')
  const [pending, setPending] = useState(false)

  return (
    <form
      className="mt-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (!signedIn) {
          onSignIn()
          return
        }
        if (!name.trim()) {
          setNotice(searchCopy.needName)
          onNotice?.(searchCopy.needName)
          return
        }
        setPending(true)
        void import('@/lib/searchActions')
          .then(async ({ saveNamedSearch }) => {
            const result = await saveNamedSearch(name, filters)
            setNotice(result.message)
            onNotice?.(result.message)
            if (result.ok) setName('')
          })
          .finally(() => setPending(false))
      }}
    >
      <label className="block text-sm font-semibold text-ink">
        {searchCopy.name}
        <input
          aria-label="Search name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            if (event.target.value.trim()) {
              setNotice('')
              onNotice?.('')
            }
          }}
          className={`mt-2 block w-full rounded-lg border px-3 py-2 text-base text-ink ${notice === searchCopy.needName ? 'border-red-600' : 'border-line'}`}
        />
      </label>
      {notice ? (
        <p role="alert" className={`m-0 mt-3 text-sm font-bold ${notice === searchCopy.needName ? 'text-red-600' : 'text-ink'}`}>
          {notice}
        </p>
      ) : null}
      <button type="submit" disabled={pending} aria-busy={pending} className={`mt-3 w-full rounded-lg px-4 py-3 text-sm font-bold ${brandButton}`}>
        <span className="text-white">{pending ? 'Saving...' : searchCopy.save}</span>
      </button>
    </form>
  )
}
