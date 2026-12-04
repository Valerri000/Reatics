import { productRoles } from '@/lib/diagram'
import { asksForDre } from '@/lib/dreRequirement'
import { referralAccepted, requiresReferral } from '@/lib/referralRule'
import { signupPath } from '@/lib/signupPaths'

export function phaseDRolesMilestone() {
  return {
    roles: productRoles.map((role) => role.value),
    seekerFree: signupPath('space-seeker')?.detail.includes('Free') === true,
    brokerDre: asksForDre('broker') && asksForDre('owner') && asksForDre('broker-owner'),
    seekerSkipsDre: asksForDre('space-seeker') === false,
    coworkingReferral: requiresReferral('coworking') && referralAccepted('coworking', false) === false,
  }
}
