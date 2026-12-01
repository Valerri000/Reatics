import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "bio" varchar`,
  `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "markets" varchar`,
  `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "property_types" varchar`,
  `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "photo_id" integer`,
  `CREATE INDEX IF NOT EXISTS "users_photo_idx" ON "users" USING btree ("photo_id")`,
  `DO $$ BEGIN
    ALTER TABLE "users" ADD CONSTRAINT "users_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$;`,
]

const downStatements = [
  `ALTER TABLE "users" DROP CONSTRAINT IF EXISTS "users_photo_id_media_id_fk"`,
  `DROP INDEX IF EXISTS "users_photo_idx"`,
  `ALTER TABLE "users" DROP COLUMN IF EXISTS "photo_id"`,
  `ALTER TABLE "users" DROP COLUMN IF EXISTS "property_types"`,
  `ALTER TABLE "users" DROP COLUMN IF EXISTS "markets"`,
  `ALTER TABLE "users" DROP COLUMN IF EXISTS "bio"`,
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
