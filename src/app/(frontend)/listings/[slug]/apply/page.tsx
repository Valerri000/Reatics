import { notFound } from 'next/navigation'
import React from 'react'

import { LeaseApplyForm } from '@/components/listing/LeaseApplyForm'
import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { applicationClosed } from '@/lib/leaseApplication'
import { leaseToolsOpen } from '@/lib/leaseScope'
import { loadListing } from '@/lib/loadPlaces'

export const dynamic = 'force-dynamic'

export default async function LeaseApplyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const listing = await loadListing(slug)
  if (!listing) notFound()
  const account = await currentAccount()
  const open = leaseToolsOpen(listing)
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Lease application" />
      <section className="bg-sand px-inset-phone py-10 md:px-inset-tablet xl:px-inset-desktop 2xl:px-inset-wide">
        <div className="mx-auto max-w-xl rounded-[2rem] border border-line bg-white p-8">
          <p className="m-0 mb-6 text-base font-bold text-ink">{listing.title}</p>
          {open ? (
            <LeaseApplyForm slug={slug} open={Boolean(account)} />
          ) : (
            <p className="m-0 text-base text-slate">{applicationClosed}</p>
          )}
        </div>
      </section>
    </div>
  )
}
