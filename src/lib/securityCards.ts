import { subscriptionRecord, type SubscriptionRecord } from '@/lib/subscriptionRecord'

const sample: SubscriptionRecord = {
  userId: 1,
  planId: 'broker',
  status: 'active',
  amountCents: 12900,
  stripeCustomerId: 'cus_test',
  stripeSubscriptionId: 'sub_test',
  stripeCheckoutSessionId: 'cs_test',
}

export function cardNumberStored() {
  const rejected = subscriptionRecord({ ...sample, card: 'present' } as SubscriptionRecord)
  const kept = subscriptionRecord(sample)
  return rejected !== null || kept === null
}
