import { notFound } from 'next/navigation'
import React from 'react'

import { AlertsAccount } from '@/components/account/AlertsAccount'
import { BrokerDashboard } from '@/components/account/BrokerDashboard'
import { FavoritesAccount } from '@/components/account/FavoritesAccount'
import { InquiriesAccount } from '@/components/account/InquiriesAccount'
import { ListingsAccount } from '@/components/account/ListingsAccount'
import { ProfileAccount } from '@/components/account/ProfileAccount'
import { SavedBrokers } from '@/components/account/SavedBrokers'
import { SearchesAccount } from '@/components/account/SearchesAccount'
import { SeekerDashboard } from '@/components/account/SeekerDashboard'
import { BillingStates } from '@/components/billing/BillingStates'
import { PortalButton } from '@/components/billing/PortalButton'
import { PageBanner } from '@/components/content/PageBanner'
import { canList } from '@/lib/access'
import { currentAccount } from '@/lib/currentAccount'
import { dashboardFor } from '@/lib/dashboardLinks'
import { loadFavoriteBoard } from '@/lib/loadFavorites'
import { loadAccountListings, loadOwnProfile } from '@/lib/loadBrokers'
import { removeOwnListing } from '@/lib/listingRemovalActions'
import { loadSearchBoard } from '@/lib/loadSearches'
import { accountTitles } from '@/lib/navigation'
import { canOpenWizard } from '@/lib/wizardAccess'

const accountSections = new Set(['billing', 'dashboard', 'profile', 'listings', 'inquiries'])

export default async function AccountPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const title = accountTitles[section]
  if (!title) notFound()
  const account = accountSections.has(section) ? await currentAccount() : null
  const favorites = section === 'favorites' ? await loadFavoriteBoard() : null
  const searches = section === 'searches' || section === 'alerts' ? await loadSearchBoard() : null
  const profile = section === 'profile' ? await loadOwnProfile() : null
  const listings = section === 'listings' ? await loadAccountListings() : []
  const links = dashboardFor(account?.role)
  const brokerDash = account?.role === 'broker' || account?.role === 'owner' || account?.role === 'broker-owner'

  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title={title} />
      {section === 'dashboard' && brokerDash ? (
        <BrokerDashboard links={links} signedIn={Boolean(account)} role={account?.role} />
      ) : null}
      {section === 'dashboard' && !brokerDash ? (
        <SeekerDashboard links={links} signedIn={Boolean(account)} role={account?.role} verified={account?.verified} />
      ) : null}
      {section === 'profile' ? <ProfileAccount profile={profile} /> : null}
      {section === 'listings' ? (
        <ListingsAccount
          listings={listings}
          signedIn={Boolean(account)}
          canAdd={canOpenWizard(account)}
          needsPlan={Boolean(account) && canList(account) && !canOpenWizard(account)}
          onRemove={removeOwnListing}
        />
      ) : null}
      {section === 'inquiries' ? <InquiriesAccount signedIn={Boolean(account)} /> : null}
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
