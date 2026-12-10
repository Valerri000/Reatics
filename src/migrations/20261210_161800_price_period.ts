import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `DO $$ BEGIN
    CREATE TYPE "public"."enum_listings_price_period" AS ENUM('week', 'month', 'year');
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;`,
  `ALTER TABLE "listings" ADD COLUMN IF NOT EXISTS "price_period" "enum_listings_price_period"`,
]

const downStatements = [
  `ALTER TABLE "listings" DROP COLUMN IF EXISTS "price_period"`,
  `DROP TYPE IF EXISTS "public"."enum_listings_price_period"`,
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
