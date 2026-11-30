import { notFound } from 'next/navigation'
import React from 'react'

import { AlertsAccount } from '@/components/account/AlertsAccount'
import { FavoritesAccount } from '@/components/account/FavoritesAccount'
import { SavedBrokers } from '@/components/account/SavedBrokers'
import { SearchesAccount } from '@/components/account/SearchesAccount'
import { BillingStates } from '@/components/billing/BillingStates'
import { PortalButton } from '@/components/billing/PortalButton'
import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { loadFavoriteBoard } from '@/lib/loadFavorites'
import { loadSearchBoard } from '@/lib/loadSearches'
import { accountTitles } from '@/lib/navigation'

export default async function AccountPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const title = accountTitles[section]
  if (!title) notFound()
  const account = section === 'billing' ? await currentAccount() : null
  const favorites = section === 'favorites' ? await loadFavoriteBoard() : null
  const searches = section === 'searches' || section === 'alerts' ? await loadSearchBoard() : null

  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title={title} />
      {section === 'saved-brokers' ? <SavedBrokers /> : null}
      {section === 'favorites' && favorites ? (
        <FavoritesAccount folders={favorites.folders} saved={favorites.saved} signedIn={favorites.signedIn} />
      ) : null}
      {section === 'searches' && searches ? <SearchesAccount searches={searches.searches} /> : null}
      {section === 'alerts' && searches ? <AlertsAccount alerts={searches.alerts} /> : null}
      {section === 'billing' ? (
        <>
          <BillingStates status={account?.subscriptionStatus ?? null} />
          <PortalButton />
        </>
      ) : null}
    </div>
  )
}
