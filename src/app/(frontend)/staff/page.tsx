import { getPayload } from 'payload'
import React from 'react'

import { PageBanner } from '@/components/content/PageBanner'
import { StaffQueues } from '@/components/staff/StaffQueues'
import { currentAccount } from '@/lib/currentAccount'
import { canWorkQueues } from '@/lib/listingQueue'
import { reportQueue } from '@/lib/reportQueue'
import { setStanding, workListing } from '@/lib/staffActions'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export default async function StaffPage() {
  const account = await currentAccount()
  const allowed = canWorkQueues(account)
  const queues = allowed ? await loadQueues() : { listings: [], reports: [], users: [] }
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Queues" />
      <StaffQueues
        allowed={allowed}
        listings={queues.listings}
        reports={queues.reports}
        users={queues.users}
        onListing={workListing}
        onStanding={setStanding}
      />
    </div>
  )
}

async function loadQueues() {
  const payload = await getPayload({ config })
  const [listings, reports, users] = await Promise.all([
    payload.find({
      collection: 'listings',
      depth: 0,
      limit: 50,
      overrideAccess: true,
      where: { approved: { equals: false } },
    }),
    payload.find({ collection: 'listing-reports', depth: 0, limit: 50, overrideAccess: true }),
    payload.find({ collection: 'users', depth: 0, limit: 50, overrideAccess: true }),
  ])
  return {
    listings: listings.docs.map((listing) => ({
      id: listing.id,
      title: listing.title,
      slug: listing.slug,
      approved: listing.approved,
    })),
    reports: reportQueue(
      reports.docs.map((report) => ({
        id: report.id,
        name: report.name,
        email: report.email,
        errorType: report.errorType,
        description: report.description,
      })),
    ),
    users: users.docs.map((user) => ({ id: user.id, email: user.email, standing: user.standing })),
  }
}
