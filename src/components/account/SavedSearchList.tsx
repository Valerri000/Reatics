'use client'

import React, { useState } from 'react'

import { alertCadences, alertMonths, type AlertCadence, type AlertMonths } from '@/lib/alertSchedule'
import { brandButton, lineButton } from '@/lib/buttonStyles'
import { searchCopy } from '@/lib/searchCopy'
import { searchLayout } from '@/lib/searchLayout'
import type { SearchSnapshot } from '@/lib/searchSnapshot'
import { shareableMapPath } from '@/lib/mapShare'

const cadenceLabel: Record<AlertCadence, string> = {
  daily: searchCopy.daily,
  weekly: searchCopy.weekly,
  monthly: searchCopy.monthly,
}

export type SavedSearchItem = SearchSnapshot & { id: string; name: string }

export function SavedSearchList({
  searches,
  notice,
  onRename,
  onDelete,
  onSend,
  onAlert,
}: {
  searches: SavedSearchItem[]
  notice: string
  onRename: (id: string, name: string) => void | Promise<void>
  onDelete: (id: string) => void | Promise<void>
  onSend: (id: string, recipients: string) => void | Promise<void>
  onAlert: (id: string, cadence: AlertCadence, months: AlertMonths) => void | Promise<void>
}) {
  const [pending, setPending] = useState('')
  const [busy, setBusy] = useState('')
  const [names, setNames] = useState<Record<string, string>>({})
  const [recipients, setRecipients] = useState<Record<string, string>>({})
  const [schedules, setSchedules] = useState<Record<string, { cadence: AlertCadence; months: AlertMonths }>>({})

  return (
    <section className={searchLayout.frame}>
      <div className={`mx-auto max-w-6xl ${searchLayout.phone} ${searchLayout.tablet} ${searchLayout.desktop}`}>
        {searches.length === 0 ? <p className="m-0 text-base text-ink">{searchCopy.emptySearches}</p> : null}
        {notice ? <p className="m-0 text-base font-semibold text-ink">{notice}</p> : null}
        {searches.map((search) => {
          const name = names[search.id] ?? search.name
          const people = recipients[search.id] ?? ''
          const schedule = schedules[search.id] ?? { cadence: 'weekly' as const, months: 3 as const }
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
                disabled={busy === `save:${search.id}`}
                aria-busy={busy === `save:${search.id}`}
                onClick={() => {
                  setBusy(`save:${search.id}`)
                  void Promise.resolve(onRename(search.id, name)).finally(() => setBusy(''))
                }}
                className={`mt-3 rounded-lg px-4 py-2 text-sm font-bold ${brandButton}`}
              >
                <span className="text-white">{busy === `save:${search.id}` ? 'Saving...' : searchCopy.edit}</span>
              </button>
              <label className="mt-4 block text-sm font-semibold text-ink">
                {searchCopy.cadence}
                <select
                  aria-label={`${searchCopy.cadence} ${search.name}`}
                  value={schedule.cadence}
                  onChange={(event) =>
                    setSchedules((current) => ({
                      ...current,
                      [search.id]: { cadence: event.target.value as AlertCadence, months: schedule.months },
                    }))
                  }
                  className="mt-2 block w-full rounded-lg border border-line px-3 py-2 text-base text-ink"
                >
                  {alertCadences.map((cadence) => (
                    <option key={cadence} value={cadence}>
                      {cadenceLabel[cadence]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="mt-4 block text-sm font-semibold text-ink">
                {searchCopy.months}
                <select
                  aria-label={`${searchCopy.months} ${search.name}`}
                  value={String(schedule.months)}
                  onChange={(event) =>
                    setSchedules((current) => ({
                      ...current,
                      [search.id]: { cadence: schedule.cadence, months: Number(event.target.value) as AlertMonths },
                    }))
                  }
                  className="mt-2 block w-full rounded-lg border border-line px-3 py-2 text-base text-ink"
                >
                  {alertMonths.map((months) => (
                    <option key={months} value={months}>
                      {months}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                disabled={busy === `alert:${search.id}`}
                aria-busy={busy === `alert:${search.id}`}
                onClick={() => {
                  setBusy(`alert:${search.id}`)
                  void Promise.resolve(onAlert(search.id, schedule.cadence, schedule.months)).finally(() => setBusy(''))
                }}
                className={`mt-3 rounded-lg px-4 py-2 text-sm font-bold ${brandButton}`}
              >
                <span className="text-white">{busy === `alert:${search.id}` ? 'Saving...' : searchCopy.saveAlert}</span>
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
                disabled={busy === `send:${search.id}`}
                aria-busy={busy === `send:${search.id}`}
                onClick={() => {
                  setBusy(`send:${search.id}`)
                  void Promise.resolve(onSend(search.id, people)).finally(() => setBusy(''))
                }}
                className={`mt-3 rounded-lg px-4 py-2 text-sm font-bold ${lineButton}`}
              >
                {busy === `send:${search.id}` ? 'Sending...' : searchCopy.recipients}
              </button>
              {pending === search.id ? (
                <div className="mt-4">
                  <p className="m-0 text-base font-semibold text-ink">{searchCopy.deleteSearch}</p>
                  <button
                    type="button"
                    disabled={busy === `delete:${search.id}`}
                    aria-busy={busy === `delete:${search.id}`}
                    onClick={() => {
                      setBusy(`delete:${search.id}`)
                      void Promise.resolve(onDelete(search.id)).finally(() => setBusy(''))
                    }}
                    className={`mt-3 rounded-lg px-4 py-2 text-sm font-bold ${brandButton}`}
                  >
                    <span className="text-white">{busy === `delete:${search.id}` ? 'Deleting...' : searchCopy.confirm}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPending('')}
                    className={`mt-3 ml-3 rounded-lg px-4 py-2 text-sm font-bold ${lineButton}`}
                  >
                    {searchCopy.cancel}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPending(search.id)}
                  className={`mt-4 rounded-lg px-4 py-2 text-sm font-bold ${lineButton}`}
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
