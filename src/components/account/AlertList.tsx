'use client'

import React, { useState } from 'react'

import { alertCadences, alertMonths, type AlertCadence, type AlertMonths } from '@/lib/alertSchedule'
import { searchCopy } from '@/lib/searchCopy'
import { searchLayout } from '@/lib/searchLayout'

export type AlertItem = {
  id: string
  name: string
  searchId: string
  cadence: AlertCadence
  months: AlertMonths
}

const cadenceLabel: Record<AlertCadence, string> = {
  daily: searchCopy.daily,
  weekly: searchCopy.weekly,
  monthly: searchCopy.monthly,
}

export function AlertList({
  alerts,
  notice,
  onUpdate,
  onDelete,
}: {
  alerts: AlertItem[]
  notice: string
  onUpdate: (id: string, cadence: AlertCadence, months: AlertMonths) => void
  onDelete: (id: string) => void
}) {
  const [pending, setPending] = useState('')
  const [drafts, setDrafts] = useState<Record<string, { cadence: AlertCadence; months: AlertMonths }>>({})

  return (
    <section className={searchLayout.frame}>
      <div className={`mx-auto max-w-6xl ${searchLayout.phone} ${searchLayout.tablet} ${searchLayout.desktop}`}>
        {alerts.length === 0 ? <p className="m-0 text-base text-ink">{searchCopy.emptyAlerts}</p> : null}
        {notice ? <p className="m-0 text-base font-semibold text-ink">{notice}</p> : null}
        {alerts.map((alert) => {
          const draft = drafts[alert.id] ?? { cadence: alert.cadence, months: alert.months }
          return (
            <article key={alert.id} className="rounded-xl border border-line bg-white p-6">
              <h2 className="m-0 text-xl font-bold text-ink">{alert.name}</h2>
              <label className="mt-4 block text-sm font-semibold text-ink">
                {searchCopy.cadence}
                <select
                  aria-label={`${searchCopy.cadence} ${alert.name}`}
                  value={draft.cadence}
                  onChange={(event) =>
                    setDrafts((current) => ({
                      ...current,
                      [alert.id]: { cadence: event.target.value as AlertCadence, months: draft.months },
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
                  aria-label={`${searchCopy.months} ${alert.name}`}
                  value={String(draft.months)}
                  onChange={(event) =>
                    setDrafts((current) => ({
                      ...current,
                      [alert.id]: { cadence: draft.cadence, months: Number(event.target.value) as AlertMonths },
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
                onClick={() => onUpdate(alert.id, draft.cadence, draft.months)}
                className="mt-3 rounded-lg bg-brand px-4 py-2 text-sm font-bold"
              >
                <span className="text-white">{searchCopy.edit}</span>
              </button>
              {pending === alert.id ? (
                <div className="mt-4">
                  <p className="m-0 text-base font-semibold text-ink">{searchCopy.deleteAlert}</p>
                  <button
                    type="button"
                    onClick={() => onDelete(alert.id)}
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
                  onClick={() => setPending(alert.id)}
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
