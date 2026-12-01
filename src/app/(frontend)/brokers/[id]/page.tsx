import { notFound } from 'next/navigation'
import React from 'react'
import type { Metadata } from 'next'

import { BrokerPage } from '@/components/broker/BrokerPage'
import { loadPublicBroker } from '@/lib/loadBrokers'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const numeric = Number(id)
  if (!Number.isInteger(numeric) || numeric <= 0) return { robots: { index: false, follow: false } }
  const record = await loadPublicBroker(numeric)
  if (!record) return { robots: { index: false, follow: false } }
  return { title: record.broker.name || 'Broker' }
}

export default async function PublicBrokerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const numeric = Number(id)
  if (!Number.isInteger(numeric) || numeric <= 0) notFound()
  const record = await loadPublicBroker(numeric)
  if (!record) notFound()
  return <BrokerPage broker={record.broker} listings={record.listings} />
}
