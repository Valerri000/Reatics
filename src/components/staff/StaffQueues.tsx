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
                <Button type="button" onClick={() => void run(onListing(listing.id, 'approve'), 'Listing approved.', setNotice)}>
                  Approve
                </Button>
                <Button type="button" variant="secondary" onClick={() => void run(onListing(listing.id, 'edit'), 'Listing opened for edit.', setNotice)}>
                  Edit
                </Button>
                <Button type="button" variant="secondary" onClick={() => void run(onListing(listing.id, 'delete'), 'Listing deleted.', setNotice)}>
                  Delete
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
                <Button type="button" variant="secondary" onClick={() => void run(onStanding(user.id, nextStanding('block')), 'User blocked.', setNotice)}>
                  Block
                </Button>
                <Button type="button" variant="secondary" onClick={() => void run(onStanding(user.id, nextStanding('suspend')), 'User suspended.', setNotice)}>
                  Suspend
                </Button>
              </div>
            </div>
          ))}
        </QueueCard>
      </div>
    </section>
  )
}

async function run(work: Promise<void>, message: string, setNotice: (value: string) => void) {
  await work
  setNotice(message)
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
