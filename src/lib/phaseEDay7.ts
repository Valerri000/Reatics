import { brokerCanList, brokerCard, brokerFailedPayment, brokerRestoredUrl } from '@/lib/brokerPass'
import { day7CorrectionCount } from '@/lib/day7Corrections'
import { day7Frames } from '@/lib/day7Frames'
import { openChecks, type Day7Result } from '@/lib/day7Open'
import { editorPublishes, editorUrlRedirect } from '@/lib/editorPass'
import { emptyMapFilters } from '@/lib/mapFilters'
import { redirectPass } from '@/lib/redirectPass'
import { seekerAlert, seekerFilter, seekerSaves, seekerSearch } from '@/lib/seekerPass'

export function phaseEDay7Results(): Day7Result[] {
  const redirect = editorUrlRedirect('about', 'about-the-office')
  const search = seekerSearch({ place: 'Glendale', kind: 'lease', type: 'Office' })
  const filtered = seekerFilter({ ...emptyMapFilters(), kind: 'lease', propertyType: 'Flex' }, 'sale')
  const alert = seekerAlert('weekly', 3)
  const card = brokerCard('4242 4242 4242 4242')
  const other = brokerCard('4111111111111111')
  const failed = brokerFailedPayment()
  const counted = redirectPass()
  const frames = day7Frames()
  return [
    { id: 'editor-publish', passed: editorPublishes({ adminRole: 'content-manager' }) && !editorPublishes({ adminRole: 'moderator' }) },
    {
      id: 'editor-redirect',
      passed: redirect?.statusCode === 301 && redirect.fromPath === '/about' && redirect.toPath === '/about-the-office',
    },
    {
      id: 'seeker-search',
      passed: search.place === 'Glendale' && search.kind === 'lease' && search.propertyType === 'Office',
    },
    { id: 'seeker-filter', passed: filtered.kind === 'sale' && filtered.propertyType === '' },
    { id: 'seeker-save', passed: seekerSaves(null) === false && seekerSaves({ id: 4 }) === true },
    { id: 'seeker-alert', passed: alert.saved && alert.cadence === 'weekly' && alert.senderRuns === false },
    { id: 'broker-card', passed: card.test && card.live === false && other.test === false && other.live === true },
    { id: 'broker-list', passed: brokerCanList('active') && brokerCanList('past_due') === false },
    { id: 'broker-hide', passed: failed.accepted && failed.status === 'past_due' && failed.hidden },
    { id: 'broker-url', passed: brokerRestoredUrl(failed.slug) === '450-n-brand' },
    { id: 'redirect-count', passed: counted.oldUrls === 0 && counted.redirects === 0 },
    { id: 'redirect-list', passed: counted.listInHand },
    {
      id: 'frames',
      passed:
        frames.screens.join(',') === 'homepage,search,listing,city' &&
        frames.columns.includes('grid-cols-1') &&
        frames.columns.includes('md:grid-cols-2'),
    },
    { id: 'corrections', passed: day7CorrectionCount() === 0 },
  ]
}

export function phaseEDay7Check() {
  const results = phaseEDay7Results()
  const passed = (id: string) => results.find((result) => result.id === id)?.passed === true
  return {
    editorPublish: passed('editor-publish'),
    editorRedirect: passed('editor-redirect'),
    seekerSearch: passed('seeker-search'),
    seekerFilter: passed('seeker-filter'),
    seekerSave: passed('seeker-save'),
    seekerAlert: passed('seeker-alert'),
    brokerCard: passed('broker-card'),
    brokerList: passed('broker-list'),
    brokerHide: passed('broker-hide'),
    brokerUrl: passed('broker-url'),
    redirectCount: passed('redirect-count'),
    redirectList: passed('redirect-list'),
    frames: passed('frames'),
    corrections: passed('corrections'),
    open: openChecks(results).join(','),
  }
}
