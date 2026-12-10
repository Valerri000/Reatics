import { Link } from '@payloadcms/ui'
import React from 'react'
import type { ServerProps } from 'payload'

import { canModerate } from '@/lib/roles'

export default async function ListingQueueNotice({ payload, user }: ServerProps) {
  if (!canModerate(user) || !payload) return null
  const waiting = await payload.find({
    collection: 'listings',
    depth: 0,
    limit: 0,
    overrideAccess: true,
    where: { approved: { equals: false } },
  })
  const count = waiting.totalDocs
  const waitingLabel =
    count === 1 ? '1 listing is waiting for approval.' : `${count} listings are waiting for approval.`
  return (
    <p>
      <Link href="/admin/listing-queue">Listing queue</Link>
      {`: ${waitingLabel}`}
    </p>
  )
}
