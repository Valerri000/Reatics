import { mailboxConnected } from '@/lib/alertSender'
import { phaseDOpenItems } from '@/lib/phaseDOpen'
import { reviewCardLive, reviewStoresCard, stripeTestCard } from '@/lib/reviewCard'

export const day9From = 'Reatics <info@reatics.com>'

export function day9Vendors(env: { RESEND_API_KEY?: string }) {
  const listed = (id: string) => phaseDOpenItems.some((item) => item.id === id)
  return {
    stripeTestCard,
    liveCard: reviewCardLive(stripeTestCard),
    storesCard: reviewStoresCard(),
    stripeCompany: listed('stripe-company'),
    mapboxQuote: listed('mapbox-quote'),
    emailConnected: mailboxConnected(env),
    from: day9From,
    analyticsConnected: false,
  }
}
