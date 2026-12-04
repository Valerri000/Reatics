'use client'

import React, { useState } from 'react'

import { Button } from '@/components/Button'
import { nextStanding, type AccountStanding } from '@/lib/accountStanding'
import type { QueueAction } from '@/lib/listingQueue'
import type { StoredReport } from '@/lib/reportQueue'
import { wizardFrame } from '@/lib/wizardLayout'

export type QueueListing = { id: number; title: string; slug: string; approved?: boolean | null }
export type QueueUser = { id: number; email: string; standing?: string | null }

export function StaffQueues({
  allowed,
  listings,
  reports,
  users,
  onListing,
  onStanding,
}: {
  allowed: boolean
  listings: QueueListing[]
  reports: StoredReport[]
  users: QueueUser[]
  onListing: (id: number, action: QueueAction) => Promise<void>
  onStanding: (id: number, standing: AccountStanding) => Promise<void>
}) {
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState('')
  if (!allowed) {
    return (
      <section className={wizardFrame}>
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white px-8 py-16 text-center">
          <h2 className="m-0 text-2xl font-black tracking-tight text-ink">A moderator or an owner can work these queues.</h2>
        </div>
      </section>
    )
  }

  return (
    <section className={wizardFrame}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6">
        {notice ? <p className="m-0 text-sm font-bold text-ink">{notice}</p> : null}
        <QueueCard title="Listing queue">
          {listings.length === 0 ? <Empty label="No listings are waiting." /> : null}
          {listings.map((listing) => (
            <div key={listing.id} className="flex flex-col gap-3 border-t border-line py-4 md:flex-row md:items-center md:justify-between">
              <p className="m-0 font-bold text-ink">{listing.title}</p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  disabled={busy === `approve:${listing.id}`}
                  aria-busy={busy === `approve:${listing.id}`}
                  onClick={() =>
                    void run(`approve:${listing.id}`, onListing(listing.id, 'approve'), 'Listing approved.', setNotice, setBusy)
                  }
                >
                  {busy === `approve:${listing.id}` ? 'Working...' : 'Approve'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={busy === `edit:${listing.id}`}
                  aria-busy={busy === `edit:${listing.id}`}
                  onClick={() =>
                    void run(`edit:${listing.id}`, onListing(listing.id, 'edit'), 'Listing opened for edit.', setNotice, setBusy)
                  }
                >
                  {busy === `edit:${listing.id}` ? 'Working...' : 'Edit'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={busy === `delete:${listing.id}`}
                  aria-busy={busy === `delete:${listing.id}`}
                  onClick={() =>
                    void run(`delete:${listing.id}`, onListing(listing.id, 'delete'), 'Listing deleted.', setNotice, setBusy)
                  }
                >
                  {busy === `delete:${listing.id}` ? 'Working...' : 'Delete'}
                </Button>
              </div>
            </div>
          ))}
        </QueueCard>
        <QueueCard title="Report queue">
          {reports.length === 0 ? <Empty label="No reports are waiting." /> : null}
          {reports.map((report) => (
            <div key={report.id} className="border-t border-line py-4">
              <p className="m-0 font-bold text-ink">{report.name}</p>
              <p className="m-0 mt-1 text-sm text-slate">{report.errorType}</p>
              <p className="m-0 mt-2 text-sm text-ink">{report.description}</p>
            </div>
          ))}
        </QueueCard>
        <QueueCard title="Users">
          {users.map((user) => (
            <div key={user.id} className="flex flex-col gap-3 border-t border-line py-4 md:flex-row md:items-center md:justify-between">
              <p className="m-0 font-bold text-ink">{user.email}</p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={busy === `block:${user.id}`}
                  aria-busy={busy === `block:${user.id}`}
                  onClick={() =>
                    void run(`block:${user.id}`, onStanding(user.id, nextStanding('block')), 'User blocked.', setNotice, setBusy)
                  }
                >
                  {busy === `block:${user.id}` ? 'Working...' : 'Block'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={busy === `suspend:${user.id}`}
                  aria-busy={busy === `suspend:${user.id}`}
                  onClick={() =>
                    void run(
                      `suspend:${user.id}`,
                      onStanding(user.id, nextStanding('suspend')),
                      'User suspended.',
                      setNotice,
                      setBusy,
                    )
                  }
                >
                  {busy === `suspend:${user.id}` ? 'Working...' : 'Suspend'}
                </Button>
              </div>
            </div>
          ))}
        </QueueCard>
      </div>
    </section>
  )
}

async function run(
  key: string,
  work: Promise<void>,
  message: string,
  setNotice: (value: string) => void,
  setBusy: (value: string) => void,
) {
  setBusy(key)
  try {
    await work
    setNotice(message)
  } finally {
    setBusy('')
  }
}

function QueueCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[2rem] border border-line bg-white p-6">
      <h2 className="m-0 text-2xl font-black tracking-tight text-ink">{title}</h2>
      {children}
    </div>
  )
}

function Empty({ label }: { label: string }) {
  return <p className="m-0 mt-4 text-base font-medium text-slate">{label}</p>
}
