import React from 'react'

import { ListingWizard } from '@/components/listing/ListingWizard'
import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { submitListing, uploadListingPhoto } from '@/lib/listingWizardActions'
import { canOpenWizard } from '@/lib/wizardAccess'

export const dynamic = 'force-dynamic'

export default async function NewListingPage() {
  const account = await currentAccount()
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Add a listing" />
      <ListingWizard open={canOpenWizard(account)} onUpload={uploadListingPhoto} onSubmit={submitListing} />
    </div>
  )
}
