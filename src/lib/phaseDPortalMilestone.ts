import { compedSkipsCharge, compedStaysVisible } from '@/lib/compedPlan'
import { portalCopy } from '@/lib/portalCopy'
import { portalSession } from '@/lib/portalSession'
import { canIssueRefund } from '@/lib/refundAccess'
import { stripeCouponId } from '@/lib/stripeCoupon'

export function phaseDPortalMilestone() {
  const session = portalSession({ customerId: 'cus_test123', origin: 'https://18.118.84.127' })
  return {
    updatesCard: portalCopy.purpose.includes('card'),
    cancels: portalCopy.purpose.toLowerCase().includes('cancel'),
    receipts: portalCopy.purpose.includes('receipt'),
    session: session.ok,
    coupon: stripeCouponId('SAVE10'),
    ownerRefund: canIssueRefund({ adminRole: 'owner' }),
    memberRefund: canIssueRefund({ adminRole: null }),
    comped: compedSkipsCharge('comped'),
    compedVisible: compedStaysVisible(),
  }
}
