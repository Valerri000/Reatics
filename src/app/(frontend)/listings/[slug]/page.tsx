import { notFound } from 'next/navigation'
import React from 'react'
import type { Metadata } from 'next'

import { ListingView } from '@/components/listing/ListingView'
import { ReportForm } from '@/components/listing/ReportForm'
import { listingAccountFields } from '@/lib/listingAccount'
import { listingMeta, publicListing } from '@/lib/listingPage'
import { leaseToolsOpen } from '@/lib/leaseScope'
import { loadListing } from '@/lib/loadPlaces'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const listing = await loadListing(slug)
  if (!listing) return {}
  return listingMeta({
    title: listing.title,
    slug: listing.slug,
    kind: listing.kind,
    price: listing.price,
    pricePeriod: listing.pricePeriod,
    availability: listing.availability,
    approved: listing.approved,
    robots: listing.robots,
    canonicalUrl: listing.canonicalUrl,
    pageTitle: listing.pageTitle,
    metaDescription: listing.metaDescription,
    h1: listing.h1,
  })
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const record = await loadListing(slug)
  if (!record) notFound()
  const photo = record.photo
  const gallery = Array.isArray(record.gallery)
    ? record.gallery.flatMap((item) => (item && typeof item === 'object' && item.url ? [item.url] : []))
    : []
  const listing = publicListing({
    ...record,
    imageUrl: photo && typeof photo === 'object' && photo.url ? photo.url : null,
    gallery,
    ...listingAccountFields(record.account),
  })
  return (
    <ListingView
      listing={listing}
      applyHref={leaseToolsOpen(record) ? `/listings/${record.slug}/apply` : null}
      report={listing.unavailable || record.id == null ? null : <ReportForm listingId={record.id} />}
    />
  )
}
