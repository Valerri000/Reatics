import Link from 'next/link'
import React from 'react'

import { dashboardCopy } from '@/lib/dashboardCopy'
import { dashboardFrame } from '@/lib/dashboardLayout'

export function ListingsAccount({
  listings,
  signedIn,
}: {
  listings: { id: number; title: string; slug: string }[]
  signedIn: boolean
}) {
  return (
    <section className={dashboardFrame}>
      <div className="mx-auto max-w-3xl">
        {!signedIn ? <p className="m-0 text-base font-medium text-slate">{dashboardCopy.signIn}</p> : null}
        {signedIn && listings.length === 0 ? (
          <div className="rounded-[2.5rem] border border-line bg-white px-8 py-16 text-center">
            <h2 className="m-0 text-2xl font-black tracking-tight text-ink">{dashboardCopy.emptyListings}</h2>
          </div>
        ) : null}
        {signedIn && listings.length > 0 ? (
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0">
            {listings.map((listing) => (
              <li key={listing.id} className="rounded-[2rem] border border-line bg-white p-6">
                <Link href={`/listings/${listing.slug}`} className="text-lg font-bold no-underline">
                  <span className="text-ink">{listing.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
