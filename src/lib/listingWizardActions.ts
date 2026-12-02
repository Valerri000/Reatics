'use server'

import { getPayload } from 'payload'

import { currentAccount } from '@/lib/currentAccount'
import { wizardConfirmed, wizardPayload, type WizardDraft } from '@/lib/listingWizard'
import { canOpenWizard } from '@/lib/wizardAccess'
import config from '@/payload.config'

export async function submitListing(draft: WizardDraft) {
  const account = await currentAccount()
  if (!canOpenWizard(account)) return 'An active plan is required to add a listing.'
  const data = wizardPayload(draft)
  if (!data || !account) return 'Enter the listing before confirming.'
  const payload = await getPayload({ config })
  await payload.create({
    collection: 'listings',
    overrideAccess: true,
    data: { ...data, account: account.id },
  })
  return wizardConfirmed
}
