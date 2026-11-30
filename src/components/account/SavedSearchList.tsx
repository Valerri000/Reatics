'use client'

import React, { useState } from 'react'

import { searchCopy } from '@/lib/searchCopy'
import { searchLayout } from '@/lib/searchLayout'
import type { SearchSnapshot } from '@/lib/searchSnapshot'
import { shareableMapPath } from '@/lib/mapShare'

export type SavedSearchItem = SearchSnapshot & { id: string; name: string }

export function SavedSearchList({
  searches,
  notice,
  onRename,
  onDelete,
  onSend,
}: {
  searches: SavedSearchItem[]
  notice: string
  onRename: (id: string, name: string) => void
  onDelete: (id: string) => void
  onSend: (id: string, recipients: string) => void
}) {
  const [pending, setPending] = useState('')
  const [names, setNames] = useState<Record<string, string>>({})
  const [recipients, setRecipients] = useState<Record<string, string>>({})

  return (
    <section className={searchLayout.frame}>
      <div className={`mx-auto max-w-6xl ${searchLayout.phone} ${searchLayout.tablet} ${searchLayout.desktop}`}>
        {searches.length === 0 ? <p className="m-0 text-base text-ink">{searchCopy.emptySearches}</p> : null}
        {notice ? <p className="m-0 text-base font-semibold text-ink">{notice}</p> : null}
        {searches.map((search) => {
          const name = names[search.id] ?? search.name
          const people = recipients[search.id] ?? ''
          return (
            <article key={search.id} className="rounded-xl border border-line bg-white p-6">
              <h2 className="m-0 text-xl font-bold text-ink">{search.name}</h2>
              <p className="m-0 mt-2 text-sm text-ink">{shareableMapPath(search)}</p>
              <label className="mt-4 block text-sm font-semibold text-ink">
                {searchCopy.name}
                <input
                  aria-label={`${searchCopy.name} ${search.name}`}
                  value={name}
                  onChange={(event) => setNames((current) => ({ ...current, [search.id]: event.target.value }))}
                  className="mt-2 block w-full rounded-lg border border-line px-3 py-2 text-base text-ink"
                />
              </label>
              <button
                type="button"
                onClick={() => onRename(search.id, name)}
                className="mt-3 rounded-lg bg-brand px-4 py-2 text-sm font-bold"
              >
                <span className="text-white">{searchCopy.edit}</span>
              </button>
              <label className="mt-4 block text-sm font-semibold text-ink">
                {searchCopy.recipients}
                <input
                  aria-label={`${searchCopy.recipients} ${search.name}`}
                  value={people}
                  onChange={(event) => setRecipients((current) => ({ ...current, [search.id]: event.target.value }))}
                  className="mt-2 block w-full rounded-lg border border-line px-3 py-2 text-base text-ink"
                />
              </label>
              <button
                type="button"
                onClick={() => onSend(search.id, people)}
                className="mt-3 rounded-lg border border-line px-4 py-2 text-sm font-bold text-ink"
              >
                {searchCopy.recipients}
              </button>
              {pending === search.id ? (
                <div className="mt-4">
                  <p className="m-0 text-base font-semibold text-ink">{searchCopy.deleteSearch}</p>
                  <button
                    type="button"
                    onClick={() => onDelete(search.id)}
                    className="mt-3 rounded-lg bg-brand px-4 py-2 text-sm font-bold"
                  >
                    <span className="text-white">{searchCopy.confirm}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPending('')}
                    className="mt-3 ml-3 rounded-lg border border-line px-4 py-2 text-sm font-bold text-ink"
                  >
                    {searchCopy.cancel}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPending(search.id)}
                  className="mt-4 rounded-lg border border-line px-4 py-2 text-sm font-bold text-ink"
                >
                  {searchCopy.remove}
                </button>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
