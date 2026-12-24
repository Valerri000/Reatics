import * as migration_20261020_163439_phase_2_empty_tables from './20261020_163439_phase_2_empty_tables'
import * as migration_20261021_102736_audit_log from './20261021_102736_audit_log'
import * as migration_20261021_161927_media_storage from './20261021_161927_media_storage'
import * as migration_20261021_175842_audit_lock from './20261021_175842_audit_lock'
import * as migration_20261026_102718_marketing_tables from './20261026_102718_marketing_tables'
import * as migration_20261026_104936_social_description from './20261026_104936_social_description'
import * as migration_20261027_040247_rich_text_body from './20261027_040247_rich_text_body'
import * as migration_20261027_052121_publish_status from './20261027_052121_publish_status'
import * as migration_20261028_081144_contact_messages from './20261028_081144_contact_messages'
import * as migration_20261109_050819_listing_map_fields from './20261109_050819_listing_map_fields'
import * as migration_20261110_034811_listing_page from './20261110_034811_listing_page'
import * as migration_20261110_101552_listing_reports from './20261110_101552_listing_reports'
import * as migration_20261112_050723_listing_record_fields from './20261112_050723_listing_record_fields'
import * as migration_20261123_091500_subscriptions from './20261123_091500_subscriptions'
import * as migration_20261124_081500_dre_validated from './20261124_081500_dre_validated'
import * as migration_20261125_081500_billing_status from './20261125_081500_billing_status'
import * as migration_20261127_081500_favorites from './20261127_081500_favorites'
import * as migration_20261130_081500_saved_searches from './20261130_081500_saved_searches'
import * as migration_20261201_081500_broker_profile from './20261201_081500_broker_profile'
import * as migration_20261202_081500_listing_review from './20261202_081500_listing_review'
import * as migration_20261203_081500_referrals from './20261203_081500_referrals'
import * as migration_20261203_073500_posts_lock from './20261203_073500_posts_lock'
import * as migration_20261203_203000_alert_sent from './20261203_203000_alert_sent'
import * as migration_20261209_083000_newsletter_signups from './20261209_083000_newsletter_signups'
import * as migration_20261209_211500_listing_gallery from './20261209_211500_listing_gallery'
import * as migration_20261210_144500_newsletter_lock from './20261210_144500_newsletter_lock'
import * as migration_20261210_161800_price_period from './20261210_161800_price_period'
import * as migration_20261223_081500_lease_tools from './20261223_081500_lease_tools'

export const migrations = [
  {
    up: migration_20261020_163439_phase_2_empty_tables.up,
    down: migration_20261020_163439_phase_2_empty_tables.down,
    name: '20261020_163439_phase_2_empty_tables',
  },
  {
    up: migration_20261021_102736_audit_log.up,
    down: migration_20261021_102736_audit_log.down,
    name: '20261021_102736_audit_log',
  },
  {
    up: migration_20261021_161927_media_storage.up,
    down: migration_20261021_161927_media_storage.down,
    name: '20261021_161927_media_storage',
  },
  {
    up: migration_20261021_175842_audit_lock.up,
    down: migration_20261021_175842_audit_lock.down,
    name: '20261021_175842_audit_lock',
  },
  {
    up: migration_20261026_102718_marketing_tables.up,
    down: migration_20261026_102718_marketing_tables.down,
    name: '20261026_102718_marketing_tables',
  },
  {
    up: migration_20261026_104936_social_description.up,
    down: migration_20261026_104936_social_description.down,
    name: '20261026_104936_social_description',
  },
  {
    up: migration_20261027_040247_rich_text_body.up,
    down: migration_20261027_040247_rich_text_body.down,
    name: '20261027_040247_rich_text_body',
  },
  {
    up: migration_20261027_052121_publish_status.up,
    down: migration_20261027_052121_publish_status.down,
    name: '20261027_052121_publish_status',
  },
  {
    up: migration_20261028_081144_contact_messages.up,
    down: migration_20261028_081144_contact_messages.down,
    name: '20261028_081144_contact_messages',
  },
  {
    up: migration_20261109_050819_listing_map_fields.up,
    down: migration_20261109_050819_listing_map_fields.down,
    name: '20261109_050819_listing_map_fields',
  },
  {
    up: migration_20261110_034811_listing_page.up,
    down: migration_20261110_034811_listing_page.down,
    name: '20261110_034811_listing_page',
  },
  {
    up: migration_20261110_101552_listing_reports.up,
    down: migration_20261110_101552_listing_reports.down,
    name: '20261110_101552_listing_reports',
  },
  {
    up: migration_20261112_050723_listing_record_fields.up,
    down: migration_20261112_050723_listing_record_fields.down,
    name: '20261112_050723_listing_record_fields',
  },
  {
    up: migration_20261123_091500_subscriptions.up,
    down: migration_20261123_091500_subscriptions.down,
    name: '20261123_091500_subscriptions',
  },
  {
    up: migration_20261124_081500_dre_validated.up,
    down: migration_20261124_081500_dre_validated.down,
    name: '20261124_081500_dre_validated',
  },
  {
    up: migration_20261125_081500_billing_status.up,
    down: migration_20261125_081500_billing_status.down,
    name: '20261125_081500_billing_status',
  },
  {
    up: migration_20261127_081500_favorites.up,
    down: migration_20261127_081500_favorites.down,
    name: '20261127_081500_favorites',
  },
  {
    up: migration_20261130_081500_saved_searches.up,
    down: migration_20261130_081500_saved_searches.down,
    name: '20261130_081500_saved_searches',
  },
  {
    up: migration_20261201_081500_broker_profile.up,
    down: migration_20261201_081500_broker_profile.down,
    name: '20261201_081500_broker_profile',
  },
  {
    up: migration_20261202_081500_listing_review.up,
    down: migration_20261202_081500_listing_review.down,
    name: '20261202_081500_listing_review',
  },
  {
    up: migration_20261203_081500_referrals.up,
    down: migration_20261203_081500_referrals.down,
    name: '20261203_081500_referrals',
  },
  {
    up: migration_20261203_073500_posts_lock.up,
    down: migration_20261203_073500_posts_lock.down,
    name: '20261203_073500_posts_lock',
  },
  {
    up: migration_20261203_203000_alert_sent.up,
    down: migration_20261203_203000_alert_sent.down,
    name: '20261203_203000_alert_sent',
  },
  {
    up: migration_20261209_083000_newsletter_signups.up,
    down: migration_20261209_083000_newsletter_signups.down,
    name: '20261209_083000_newsletter_signups',
  },
  {
    up: migration_20261209_211500_listing_gallery.up,
    down: migration_20261209_211500_listing_gallery.down,
    name: '20261209_211500_listing_gallery',
  },
  {
    up: migration_20261210_144500_newsletter_lock.up,
    down: migration_20261210_144500_newsletter_lock.down,
    name: '20261210_144500_newsletter_lock',
  },
  {
    up: migration_20261210_161800_price_period.up,
    down: migration_20261210_161800_price_period.down,
    name: '20261210_161800_price_period',
  },
  {
    up: migration_20261223_081500_lease_tools.up,
    down: migration_20261223_081500_lease_tools.down,
    name: '20261223_081500_lease_tools',
  },
]
