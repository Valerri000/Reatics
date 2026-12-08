import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "posts_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "glossary_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_glossary_id_idx" ON "payload_locked_documents_rels" USING btree ("glossary_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_glossary_fk" FOREIGN KEY ("glossary_id") REFERENCES "public"."glossary"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "cities_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_cities_id_idx" ON "payload_locked_documents_rels" USING btree ("cities_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "property_types_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_property_types_id_idx" ON "payload_locked_documents_rels" USING btree ("property_types_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_property_types_fk" FOREIGN KEY ("property_types_id") REFERENCES "public"."property_types"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "listing_reports_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_listing_reports_id_idx" ON "payload_locked_documents_rels" USING btree ("listing_reports_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_listing_reports_fk" FOREIGN KEY ("listing_reports_id") REFERENCES "public"."listing_reports"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "contact_messages_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_contact_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_messages_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_messages_fk" FOREIGN KEY ("contact_messages_id") REFERENCES "public"."contact_messages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "saved_searches_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_saved_searches_id_idx" ON "payload_locked_documents_rels" USING btree ("saved_searches_id")`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "alerts_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_alerts_id_idx" ON "payload_locked_documents_rels" USING btree ("alerts_id")`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "search_messages_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_search_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("search_messages_id")`,
]

const downStatements = [
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_search_messages_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "search_messages_id"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_alerts_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "alerts_id"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_saved_searches_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "saved_searches_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_contact_messages_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_contact_messages_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "contact_messages_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_listing_reports_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_listing_reports_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "listing_reports_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_property_types_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_property_types_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "property_types_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_cities_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_cities_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "cities_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_glossary_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_glossary_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "glossary_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_posts_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_posts_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "posts_id"`,
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const statement of upStatements) {
    await db.execute(sql.raw(statement))
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const statement of downStatements) {
    await db.execute(sql.raw(statement))
  }
}
