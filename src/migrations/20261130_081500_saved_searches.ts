import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `CREATE TABLE IF NOT EXISTS "saved_searches" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar NOT NULL,
    "user_id" integer NOT NULL,
    "place" varchar,
    "kind" varchar,
    "property_type" varchar,
    "price_min" varchar,
    "price_max" varchar,
    "square_footage_min" varchar,
    "square_footage_max" varchar,
    "keywords" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS "saved_searches_user_idx" ON "saved_searches" USING btree ("user_id")`,
  `CREATE INDEX IF NOT EXISTS "saved_searches_updated_at_idx" ON "saved_searches" USING btree ("updated_at")`,
  `CREATE INDEX IF NOT EXISTS "saved_searches_created_at_idx" ON "saved_searches" USING btree ("created_at")`,
  `DO $$ BEGIN
    ALTER TABLE "saved_searches" ADD CONSTRAINT "saved_searches_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `CREATE TABLE IF NOT EXISTS "alerts" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar NOT NULL,
    "user_id" integer NOT NULL,
    "search_id" integer NOT NULL,
    "cadence" varchar NOT NULL,
    "months" numeric NOT NULL,
    "ends_on" timestamp(3) with time zone NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS "alerts_user_idx" ON "alerts" USING btree ("user_id")`,
  `CREATE INDEX IF NOT EXISTS "alerts_search_idx" ON "alerts" USING btree ("search_id")`,
  `CREATE INDEX IF NOT EXISTS "alerts_updated_at_idx" ON "alerts" USING btree ("updated_at")`,
  `CREATE INDEX IF NOT EXISTS "alerts_created_at_idx" ON "alerts" USING btree ("created_at")`,
  `DO $$ BEGIN
    ALTER TABLE "alerts" ADD CONSTRAINT "alerts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "alerts" ADD CONSTRAINT "alerts_search_id_saved_searches_id_fk" FOREIGN KEY ("search_id") REFERENCES "public"."saved_searches"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `CREATE TABLE IF NOT EXISTS "search_messages" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar NOT NULL,
    "user_id" integer NOT NULL,
    "search_id" integer NOT NULL,
    "to_address" varchar NOT NULL,
    "body" varchar NOT NULL,
    "status" varchar NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS "search_messages_user_idx" ON "search_messages" USING btree ("user_id")`,
  `CREATE INDEX IF NOT EXISTS "search_messages_search_idx" ON "search_messages" USING btree ("search_id")`,
  `CREATE INDEX IF NOT EXISTS "search_messages_updated_at_idx" ON "search_messages" USING btree ("updated_at")`,
  `CREATE INDEX IF NOT EXISTS "search_messages_created_at_idx" ON "search_messages" USING btree ("created_at")`,
  `DO $$ BEGIN
    ALTER TABLE "search_messages" ADD CONSTRAINT "search_messages_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `DO $$ BEGIN
    ALTER TABLE "search_messages" ADD CONSTRAINT "search_messages_search_id_saved_searches_id_fk" FOREIGN KEY ("search_id") REFERENCES "public"."saved_searches"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "saved_searches_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_saved_searches_id_idx" ON "payload_locked_documents_rels" USING btree ("saved_searches_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_saved_searches_fk" FOREIGN KEY ("saved_searches_id") REFERENCES "public"."saved_searches"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "alerts_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_alerts_id_idx" ON "payload_locked_documents_rels" USING btree ("alerts_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_alerts_fk" FOREIGN KEY ("alerts_id") REFERENCES "public"."alerts"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
  `ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "search_messages_id" integer`,
  `CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_search_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("search_messages_id")`,
  `DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_messages_fk" FOREIGN KEY ("search_messages_id") REFERENCES "public"."search_messages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
]

const downStatements = [
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_search_messages_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_search_messages_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "search_messages_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_alerts_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_alerts_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "alerts_id"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_saved_searches_fk"`,
  `DROP INDEX IF EXISTS "payload_locked_documents_rels_saved_searches_id_idx"`,
  `ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "saved_searches_id"`,
  `DROP TABLE IF EXISTS "search_messages"`,
  `DROP TABLE IF EXISTS "alerts"`,
  `DROP TABLE IF EXISTS "saved_searches"`,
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
