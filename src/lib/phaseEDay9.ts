import { day9Address } from '@/lib/day9Address'
import {
  day9CanceledListing,
  day9DraftListing,
  day9HiddenListing,
  day9SearchPages,
  day9VisibleListing,
  listingIndexable,
  mapIndexable,
  searchPageIndexable,
} from '@/lib/day9Index'
import { day9LegalReady } from '@/lib/day9Legal'
import { day9Ownership } from '@/lib/day9Ownership'
import { day9Review } from '@/lib/day9Review'
import { day9Rollback } from '@/lib/day9Rollback'
import { day9SitemapPath, day9SitemapRow, day9SitemapXml } from '@/lib/day9Sitemap'
import { day9Vendors } from '@/lib/day9Vendors'

export type Day9Result = { id: string; passed: boolean }

const day9Waiting = [
  'repository',
  'stripe',
  'mapbox',
  'analytics',
  'search-console',
  'change-of-address',
  'terms',
  'privacy',
  'dns',
] as const

export function phaseEDay9Results(env: { RESEND_API_KEY?: string }): Day9Result[] {
  const ownership = day9Ownership()
  const vendors = day9Vendors(env)
  const address = day9Address()
  const rollback = day9Rollback()
  const review = day9Review()
  const city = {
    collection: 'cities' as const,
    slug: 'glendale',
    status: 'published' as const,
    robots: 'index' as const,
    sitemap: true,
  }
  return [
    {
      id: 'repository',
      passed:
        ownership.companyOrganization === false &&
        ownership.repository === 'https://github.com/Valerri000/Reatics',
    },
    {
      id: 'hosting',
      passed:
        ownership.hosting === 'https://77.113.55.110' &&
        ownership.backupAccount === 'company' &&
        ownership.backupSchedule === 'daily' &&
        ownership.backupRetentionDays === 30,
    },
    {
      id: 'dns',
      passed:
        ownership.dnsChanged === false &&
        ownership.switched === false &&
        ownership.host === 'myperfectworkplace.com',
    },
    {
      id: 'stripe',
      passed:
        vendors.liveCard === false &&
        vendors.storesCard === false &&
        vendors.stripeCompany === true &&
        vendors.stripeTestCard === '4242424242424242',
    },
    { id: 'mapbox', passed: vendors.mapboxQuote === true },
    {
      id: 'email',
      passed: vendors.emailConnected && vendors.from === 'Reatics <info@reatics.com>',
    },
    { id: 'analytics', passed: vendors.analyticsConnected === false },
    {
      id: 'index',
      passed:
        day9SearchPages.every(searchPageIndexable) &&
        listingIndexable(day9VisibleListing) &&
        listingIndexable(day9DraftListing) === false &&
        listingIndexable(day9HiddenListing) === false &&
        listingIndexable(day9CanceledListing) === false &&
        mapIndexable() === false,
    },
    {
      id: 'sitemap',
      passed:
        day9SitemapPath === '/sitemap.xml' &&
        day9SitemapRow(city) === '/glendale' &&
        day9SitemapRow({ ...city, status: 'draft' }) === null &&
        day9SitemapXml(['/map', '/glendale']).includes('/glendale') &&
        day9SitemapXml(['/map', '/glendale']).includes('<loc>/map</loc>') === false,
    },
    {
      id: 'search-console',
      passed:
        address.searchConsole === false &&
        address.domains.join(',') === 'myperfectworkplace.com,reatics.com',
    },
    {
      id: 'change-of-address',
      passed: address.changeOfAddress === false && address.dnsChanged === false,
    },
    {
      id: 'redirect',
      passed:
        address.statusCode === 301 &&
        address.fromPath === '/listings/brand-glendale' &&
        address.toPath === '/listings/201-n-brand',
    },
    { id: 'legal', passed: day9LegalReady() },
    {
      id: 'rollback',
      passed:
        rollback.days === 14 &&
        rollback.accepted === false &&
        rollback.dnsChanged === false &&
        rollback.switched === false,
    },
    { id: 'drupal', passed: rollback.drupalUp === true && rollback.shutdownApproved === false },
    { id: 'corrections', passed: review.corrections === 0 },
    {
      id: 'review',
      passed:
        review.host === 'https://77.113.55.110' &&
        review.testCard === true &&
        review.liveCard === false &&
        review.statistics === true &&
        review.statisticsWrites === false &&
        review.draft === true &&
        review.redirect === true,
    },
    { id: 'walkthrough', passed: review.screens.join(',') === 'statistics,draft,redirect' },
  ]
}

export function phaseEDay9Waiting(env: { RESEND_API_KEY?: string }) {
  const waiting: string[] = [...day9Waiting]
  if (!day9Vendors(env).emailConnected) waiting.push('email')
  return waiting
}

export function phaseEDay9Check() {
  const env = { RESEND_API_KEY: 'connected' }
  const results = phaseEDay9Results(env)
  const passed = (id: string) => results.find((result) => result.id === id)?.passed === true
  return {
    repository: passed('repository'),
    hosting: passed('hosting'),
    dns: passed('dns'),
    stripe: passed('stripe'),
    mapbox: passed('mapbox'),
    email: passed('email'),
    analytics: passed('analytics'),
    index: passed('index'),
    sitemap: passed('sitemap'),
    searchConsole: passed('search-console'),
    changeOfAddress: passed('change-of-address'),
    redirect: passed('redirect'),
    legal: passed('legal'),
    rollback: passed('rollback'),
    drupal: passed('drupal'),
    corrections: passed('corrections'),
    review: passed('review'),
    walkthrough: passed('walkthrough'),
    open: results
      .filter((result) => !result.passed)
      .map((result) => result.id)
      .join(','),
    waiting: phaseEDay9Waiting(env).join(','),
  }
}
