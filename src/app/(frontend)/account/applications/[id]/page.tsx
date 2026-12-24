import { notFound } from 'next/navigation'
import React from 'react'

import { LeaseDealBoard } from '@/components/account/LeaseDealBoard'
import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { dashboardFrame } from '@/lib/dashboardLayout'
import { loadDealBoard } from '@/lib/leaseLoad'

export const dynamic = 'force-dynamic'

export default async function ApplicationDealPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const dealId = Number(id)
  if (!Number.isInteger(dealId) || dealId <= 0) notFound()
  const account = await currentAccount()
  const board = await loadDealBoard(dealId, account)
  if (!board) notFound()
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Application" />
      <section className={dashboardFrame}>
        <div className="mx-auto max-w-3xl">
          <LeaseDealBoard
            board={board}
            senderEmail={board.ownerEmail || process.env.CONTACT_TO || account?.email || ''}
          />
        </div>
      </section>
    </div>
  )
}
