import { canCheckout, planById } from '@/lib/plans'
import { reviewCardAllowed, reviewCardLive, reviewStoresCard } from '@/lib/reviewCard'

export function phaseDPlansMilestone() {
  const broker = planById('broker')
  const owner = planById('owner')
  return {
    brokerCents: broker?.cents ?? 0,
    ownerCents: owner?.cents ?? 0,
    brokerCheckout: canCheckout('broker'),
    ownerCheckout: canCheckout('owner'),
    testCard: reviewCardAllowed('4242 4242 4242 4242'),
    liveCard: reviewCardLive('4111111111111111'),
    storesCard: reviewStoresCard(),
  }
}
