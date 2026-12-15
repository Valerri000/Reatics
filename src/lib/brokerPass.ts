import { listingLeftPublic } from '@/lib/listingVisibility'
import { reviewCardAllowed, reviewCardLive } from '@/lib/reviewCard'
import type { SignedStripeEvent } from '@/lib/stripeSignature'
import { acceptsTestEvent, webhookAccountStatus } from '@/lib/webhookStatus'
import { canOpenWizard } from '@/lib/wizardAccess'

const failedPayment: SignedStripeEvent = {
  id: 'evt_day7_failed',
  livemode: false,
  type: 'invoice.payment_failed',
  data: { object: { customer: 'cus_testbroker01' } },
}

export function brokerCard(number: string) {
  return {
    test: reviewCardAllowed(number),
    live: reviewCardLive(number),
  }
}

export function brokerCanList(status: string) {
  return canOpenWizard({ role: 'broker', subscriptionStatus: status })
}

export function brokerFailedPayment() {
  const status = webhookAccountStatus(failedPayment)
  return {
    accepted: acceptsTestEvent(failedPayment),
    status: status?.status ?? '',
    hidden: listingLeftPublic({
      kind: 'lease',
      availability: 'available',
      subscriptionStatus: status?.status,
    }),
    slug: '450-n-brand',
  }
}

export function brokerRestoredUrl(slug: string) {
  return slug
}
