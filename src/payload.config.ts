import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { AuditLog } from './collections/AuditLog'
import { Billing } from './collections/Billing'
import { Cities } from './collections/Cities'
import { Companies } from './collections/Companies'
import { CompanyMembers } from './collections/CompanyMembers'
import { ContactMessages } from './collections/ContactMessages'
import { Alerts } from './collections/Alerts'
import { FavoriteFolders } from './collections/FavoriteFolders'
import { Favorites } from './collections/Favorites'
import { SavedSearches } from './collections/SavedSearches'
import { SearchMessages } from './collections/SearchMessages'
import { DealParticipants } from './collections/DealParticipants'
import { Deals } from './collections/Deals'
import { Glossary } from './collections/Glossary'
import { LeaseApplications } from './collections/LeaseApplications'
import { LeaseDrafts } from './collections/LeaseDrafts'
import { ListingReports } from './collections/ListingReports'
import { Mailbox } from './collections/Mailbox'
import { Listings } from './collections/Listings'
import { Media } from './collections/Media'
import { NewsletterSignups } from './collections/NewsletterSignups'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { PropertyTypes } from './collections/PropertyTypes'
import { Redirects } from './collections/Redirects'
import { Referrals } from './collections/Referrals'
import { ScreeningRequests } from './collections/ScreeningRequests'
import { SignedDocuments } from './collections/SignedDocuments'
import { Subscriptions } from './collections/Subscriptions'
import { Users } from './collections/Users'
import { mediaStorage } from './lib/storage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const databaseUrl = process.env.DATABASE_URL || ''
const hostedDatabase = !/@(localhost|127\.0\.0\.1)(:|\/|$)/.test(databaseUrl)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeNavLinks: ['/components/admin/ListingQueueLink'],
      views: {
        listingQueue: {
          Component: '/components/admin/ListingQueueView',
          path: '/listing-queue',
          exact: true,
        },
      },
    },
  },
  collections: [
    Users,
    Pages,
    Posts,
    Glossary,
    Cities,
    PropertyTypes,
    Listings,
    ListingReports,
    Referrals,
    Billing,
    Subscriptions,
    Mailbox,
    FavoriteFolders,
    Favorites,
    SavedSearches,
    Alerts,
    SearchMessages,
    Media,
    Redirects,
    Companies,
    CompanyMembers,
    ContactMessages,
    NewsletterSignups,
    Deals,
    DealParticipants,
    ScreeningRequests,
    LeaseApplications,
    LeaseDrafts,
    SignedDocuments,
    AuditLog,
  ],
  onInit: async (payload) => {
    try {
      const { ensureHomepage, ensureLegalPages, ensurePlaceSamples, ensurePublicPages, ensureStorySamples } =
        await import('./lib/seedReview')
      await ensurePublicPages(payload)
      await ensureHomepage(payload)
      await ensureLegalPages(payload)
      await ensureStorySamples(payload)
      await ensurePlaceSamples(payload)
    } catch {
      return
    }
  },
  editor: lexicalEditor(),
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    migrationDir: path.resolve(dirname, 'migrations'),
    push: false,
    pool: {
      connectionString: databaseUrl,
      ...(hostedDatabase && databaseUrl ? { ssl: { rejectUnauthorized: false } } : {}),
    },
  }),
  sharp,
  plugins: [mediaStorage()],
})
