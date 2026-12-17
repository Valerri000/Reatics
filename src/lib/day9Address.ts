import { domainHold } from '@/lib/domainHold'
import { sampleRedirect } from '@/lib/samples'

export const day9SearchDomains = ['myperfectworkplace.com', 'reatics.com'] as const

export function day9Address() {
  const hold = domainHold()
  return {
    domains: [...day9SearchDomains],
    searchConsole: false,
    changeOfAddress: false,
    dnsChanged: hold.dnsChanged,
    fromPath: sampleRedirect.fromPath,
    toPath: sampleRedirect.toPath,
    statusCode: sampleRedirect.statusCode,
  }
}
