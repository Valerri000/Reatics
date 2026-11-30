'use client'

import React, { useState } from 'react'

import { searchCopy } from '@/lib/searchCopy'
import type { MapFilters } from '@/lib/mapFilters'

export function SaveSearchForm({
  filters,
  signedIn,
  onSignIn,
}: {
  filters: MapFilters
  signedIn: boolean
  onSignIn: () => void
}) {
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')

  return (
    <form
      className="mt-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (!signedIn) {
          onSignIn()
          return
        }
        void import('@/lib/searchActions').then(async ({ saveNamedSearch }) => {
          const result = await saveNamedSearch(name, filters)
          setNotice(result.message)
          if (result.ok) setName('')
        })
      }}
    >
      <label className="block text-sm font-semibold text-ink">
        {searchCopy.save}
        <input
          aria-label="Search name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-2 block w-full rounded-lg border border-line px-3 py-2 text-base text-ink"
        />
      </label>
      <button type="submit" className="mt-3 w-full rounded-lg bg-brand px-4 py-3 text-sm font-bold">
        <span className="text-white">{searchCopy.save}</span>
      </button>
      {notice ? <p className="m-0 mt-3 text-sm font-semibold text-ink">{notice}</p> : null}
    </form>
  )
}
