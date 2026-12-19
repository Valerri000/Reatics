import { day10ClickList } from '@/lib/day10Clicks'
import { day10Freeze } from '@/lib/day10Freeze'
import { day10Launch } from '@/lib/day10Launch'
import { day10Milestone } from '@/lib/day10Milestone'
import { day10Open } from '@/lib/day10Open'
import { day10Phase2 } from '@/lib/day10Phase2'
import { day10Redirects } from '@/lib/day10Redirects'
import { day10Review } from '@/lib/day10Review'

export type Day10Result = { id: string; passed: boolean }

const day10Waiting = [
  'drupal-export',
  'search-console',
  'dns',
  'terms',
  'privacy',
  'mapbox',
  'stripe',
  'dre',
  'coworking',
  'sample-listings',
  'github',
  'object-storage',
  'content-manager',
] as const

export function phaseEDay10Results(env: {
  RESEND_API_KEY?: string
  S3_BUCKET?: string
}): Day10Result[] {
  const freeze = day10Freeze()
  const milestone = day10Milestone()
  const clicks = day10ClickList()
  const redirects = day10Redirects()
  const launch = day10Launch()
  const review = day10Review()
  const phase2 = day10Phase2()
  const open = day10Open(env)
  return [
    {
      id: 'freeze',
      passed:
        freeze.frozen &&
        freeze.host === 'https://77.113.55.110' &&
        freeze.pushed === false &&
        freeze.dnsChanged === false &&
        freeze.switched === false,
    },
    {
      id: 'milestone',
      passed:
        milestone.exportPresent === false &&
        milestone.migratedDraft &&
        milestone.oldUrls === 0 &&
        milestone.redirects === 0 &&
        milestone.statisticsOwner &&
        milestone.statisticsManager === false &&
        milestone.accounting === 'stripe' &&
        milestone.dnsChanged === false &&
        milestone.drupalUp &&
        milestone.checklistWritten,
    },
    {
      id: 'clicks',
      passed: clicks.length === 5 && clicks[0] === 'https://77.113.55.110/',
    },
    {
      id: 'redirects',
      passed:
        redirects.oldUrls === 0 &&
        redirects.redirects === 0 &&
        redirects.sampleStatus === 301 &&
        redirects.sampleFrom === '/listings/brand-glendale' &&
        redirects.sampleTo === '/listings/201-n-brand',
    },
    {
      id: 'launch',
      passed:
        launch.checklistAccepted === false &&
        launch.redirectSampleApproved === false &&
        launch.listingCountApproved === false &&
        launch.switched === false &&
        launch.dnsChanged === false &&
        launch.drupalUp,
    },
    { id: 'open', passed: open.join(',') === day10Waiting.join(',') },
    {
      id: 'review',
      passed:
        review.draft &&
        review.statistics &&
        review.redirect &&
        review.corrections === 0 &&
        review.scopeChanges === 0,
    },
    {
      id: 'phase2',
      passed: phase2.live === false && phase2.kickoffApproved === false && phase2.starts === false,
    },
  ]
}

export function phaseEDay10Check() {
  const env = { RESEND_API_KEY: 'connected' }
  const results = phaseEDay10Results(env)
  const passed = (id: string) => results.find((result) => result.id === id)?.passed === true
  return {
    freeze: passed('freeze'),
    milestone: passed('milestone'),
    clicks: passed('clicks'),
    redirects: passed('redirects'),
    launch: passed('launch'),
    openList: passed('open'),
    review: passed('review'),
    phase2: passed('phase2'),
    open: results
      .filter((result) => !result.passed)
      .map((result) => result.id)
      .join(','),
    waiting: day10Open(env).join(','),
  }
}
