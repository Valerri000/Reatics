import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import React from 'react'
import type { AdminViewServerProps } from 'payload'

import { approveFromAdmin } from '@/lib/approveFromAdmin'
import { canModerate } from '@/lib/roles'

export default async function ListingQueueView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const req = initPageResult.req
  const allowed = canModerate(req.user)
  const waiting = allowed
    ? await req.payload.find({
        collection: 'listings',
        depth: 0,
        limit: 50,
        overrideAccess: true,
        sort: '-createdAt',
        where: { approved: { equals: false } },
      })
    : null

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={req.payload}
      permissions={initPageResult.permissions}
      searchParams={searchParams}
      user={req.user || undefined}
      visibleEntities={{
        collections: [...initPageResult.visibleEntities.collections],
        globals: [...initPageResult.visibleEntities.globals],
      }}
    >
      <Gutter>
        <h1>Listing queue</h1>
        <p>Approve a listing here to show it in search.</p>
        {!allowed ? <p>A moderator or an owner can approve listings.</p> : null}
        {allowed && waiting?.docs.length === 0 ? <p>No listings are waiting.</p> : null}
        {waiting?.docs.map((listing) => (
          <div
            key={listing.id}
            style={{
              alignItems: 'center',
              borderTop: '1px solid var(--theme-elevation-150)',
              display: 'flex',
              gap: '16px',
              justifyContent: 'space-between',
              padding: '16px 0',
            }}
          >
            <div>
              <p style={{ fontWeight: 600, margin: 0 }}>{listing.title}</p>
              <p style={{ margin: '4px 0 0' }}>{[listing.city, listing.state].filter(Boolean).join(', ')}</p>
            </div>
            <form action={approveFromAdmin.bind(null, listing.id)}>
              <button className="btn btn--style-primary" type="submit">
                Approve
              </button>
            </form>
          </div>
        ))}
      </Gutter>
    </DefaultTemplate>
  )
}
