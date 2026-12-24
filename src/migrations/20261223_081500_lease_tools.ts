import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `DO $$ BEGIN
    CREATE TYPE "public"."enum_deals_decision" AS ENUM('approved', 'declined');
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;`,
  `ALTER TABLE "deals" ADD COLUMN IF NOT EXISTS "status" varchar`,
  `ALTER TABLE "deals" ADD COLUMN IF NOT EXISTS "decision" "enum_deals_decision"`,
  `ALTER TABLE "deals" ADD COLUMN IF NOT EXISTS "decided_by_id" integer`,
  `ALTER TABLE "deals" ADD COLUMN IF NOT EXISTS "lease_final" boolean DEFAULT false`,
  `ALTER TABLE "deals" ADD COLUMN IF NOT EXISTS "envelope_id" varchar`,
  `ALTER TABLE "screening_requests" ADD COLUMN IF NOT EXISTS "status" varchar`,
  `ALTER TABLE "screening_requests" ADD COLUMN IF NOT EXISTS "ordered_by_id" integer`,
  `ALTER TABLE "lease_drafts" ADD COLUMN IF NOT EXISTS "file_id" integer`,
  `ALTER TABLE "lease_drafts" ADD COLUMN IF NOT EXISTS "marked_final" boolean DEFAULT false`,
  `CREATE TABLE IF NOT EXISTS "lease_applications" (
    "id" serial PRIMARY KEY NOT NULL,
    "deal_id" integer,
    "listing_id" integer,
    "seeker_id" integer,
    "packet" varchar,
    "authorized" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS "lease_applications_deal_idx" ON "lease_applications" USING btree ("deal_id")`,
  `CREATE INDEX IF NOT EXISTS "lease_applications_listing_idx" ON "lease_applications" USING btree ("listing_id")`,
  `CREATE INDEX IF NOT EXISTS "lease_applications_seeker_idx" ON "lease_applications" USING btree ("seeker_id")`,
  `CREATE INDEX IF NOT EXISTS "lease_applications_updated_at_idx" ON "lease_applications" USING btree ("updated_at")`,
  `CREATE INDEX IF NOT EXISTS "lease_applications_created_at_idx" ON "lease_applications" USING btree ("created_at")`,
  `DO $$ BEGIN
    ALTER TABLE "deals" ADD CONSTRAINT "deals_decided_by_id_users_id_fk" FOREIGN KEY ("decided_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "screening_requests" ADD CONSTRAINT "screening_requests_ordered_by_id_users_id_fk" FOREIGN KEY ("ordered_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "lease_drafts" ADD CONSTRAINT "lease_drafts_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "lease_applications" ADD CONSTRAINT "lease_applications_deal_id_deals_id_fk" FOREIGN KEY ("deal_id") REFERENCES "public"."deals"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "lease_applications" ADD CONSTRAINT "lease_applications_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "lease_applications" ADD CONSTRAINT "lease_applications_seeker_id_users_id_fk" FOREIGN KEY ("seeker_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "lease_applications_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_lease_applications_id_idx" ON "payload_locked_documents_rels" USING btree ("lease_applications_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lease_applications_fk" FOREIGN KEY ("lease_applications_id") REFERENCES "public"."lease_applications"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
]

const downStatements = [
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_lease_applications_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_lease_applications_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "lease_applications_id"`,
  `DROP TABLE IF EXISTS "lease_applications"`,
  `ALTER TABLE "lease_drafts" DROP CONSTRAINT IF EXISTS "lease_drafts_file_id_media_id_fk"`,
  `ALTER TABLE "lease_drafts" DROP COLUMN IF EXISTS "marked_final"`,
  `ALTER TABLE "lease_drafts" DROP COLUMN IF EXISTS "file_id"`,
  `ALTER TABLE "screening_requests" DROP CONSTRAINT IF EXISTS "screening_requests_ordered_by_id_users_id_fk"`,
  `ALTER TABLE "screening_requests" DROP COLUMN IF EXISTS "ordered_by_id"`,
  `ALTER TABLE "screening_requests" DROP COLUMN IF EXISTS "status"`,
  `ALTER TABLE "deals" DROP CONSTRAINT IF EXISTS "deals_decided_by_id_users_id_fk"`,
  `ALTER TABLE "deals" DROP COLUMN IF EXISTS "envelope_id"`,
  `ALTER TABLE "deals" DROP COLUMN IF EXISTS "lease_final"`,
  `ALTER TABLE "deals" DROP COLUMN IF EXISTS "decided_by_id"`,
  `ALTER TABLE "deals" DROP COLUMN IF EXISTS "decision"`,
  `ALTER TABLE "deals" DROP COLUMN IF EXISTS "status"`,
  `DROP TYPE IF EXISTS "public"."enum_deals_decision"`,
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
