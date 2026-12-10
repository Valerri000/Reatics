import { Link } from '@payloadcms/ui'
import React from 'react'
import type { ServerProps } from 'payload'

import { canModerate } from '@/lib/roles'

export default function ListingQueueLink({ user }: ServerProps) {
  if (!canModerate(user)) return null
  return (
    <Link className="nav__link" href="/admin/listing-queue" id="nav-listing-queue" prefetch={false}>
      <span className="nav__link-label">Listing queue</span>
    </Link>
  )
}
