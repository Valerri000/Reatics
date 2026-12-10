import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `CREATE TABLE IF NOT EXISTS "listings_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "media_id" integer
  )`,
  `CREATE INDEX IF NOT EXISTS "listings_rels_order_idx" ON "listings_rels" USING btree ("order")`,
  `CREATE INDEX IF NOT EXISTS "listings_rels_parent_idx" ON "listings_rels" USING btree ("parent_id")`,
  `CREATE INDEX IF NOT EXISTS "listings_rels_path_idx" ON "listings_rels" USING btree ("path")`,
  `CREATE INDEX IF NOT EXISTS "listings_rels_media_id_idx" ON "listings_rels" USING btree ("media_id")`,
  `DO $$ BEGIN
    ALTER TABLE "listings_rels" ADD CONSTRAINT "listings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$`,
  `DO $$ BEGIN
    ALTER TABLE "listings_rels" ADD CONSTRAINT "listings_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$`,
]

const downStatements = [
  `DROP TABLE IF EXISTS "listings_rels"`,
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
