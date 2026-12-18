import { redirectPass } from '@/lib/redirectPass'
import { sampleRedirect } from '@/lib/samples'

export function day10Redirects() {
  const counted = redirectPass()
  return {
    oldUrls: counted.oldUrls,
    redirects: counted.redirects,
    listInHand: counted.listInHand,
    sampleFrom: sampleRedirect.fromPath,
    sampleTo: sampleRedirect.toPath,
    sampleStatus: sampleRedirect.statusCode,
  }
}
