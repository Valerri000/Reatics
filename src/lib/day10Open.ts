import { mailboxConnected } from '@/lib/alertSender'
import { drupalExportOnHand } from '@/lib/drupalInventory'
import { domainHold } from '@/lib/domainHold'
import { phaseDOpenItems } from '@/lib/phaseDOpen'
import { objectStorageEnabled } from '@/lib/storage'

const listed = (id: string) => phaseDOpenItems.some((item) => item.id === id)

export function day10Open(env: { RESEND_API_KEY?: string; S3_BUCKET?: string }) {
  const hold = domainHold()
  const rows = [
    { id: 'drupal-export', open: drupalExportOnHand.present === false },
    { id: 'search-console', open: true },
    { id: 'dns', open: hold.dnsChanged === false },
    { id: 'terms', open: listed('terms') },
    { id: 'privacy', open: listed('privacy') },
    { id: 'mapbox', open: listed('mapbox-quote') },
    { id: 'stripe', open: listed('stripe-company') },
    { id: 'dre', open: listed('dre-validator') },
    { id: 'coworking', open: listed('coworking-wording') },
    { id: 'sample-listings', open: listed('sample-listings') },
    { id: 'github', open: listed('github') },
    { id: 'contact-email', open: mailboxConnected(env) === false },
    { id: 'object-storage', open: objectStorageEnabled(env) === false },
    { id: 'content-manager', open: true },
  ]
  return rows.filter((row) => row.open).map((row) => row.id)
}
