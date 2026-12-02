import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `ALTER TABLE "listings" ADD COLUMN IF NOT EXISTS "approved" boolean DEFAULT true`,
  `ALTER TABLE "listings" ADD COLUMN IF NOT EXISTS "removal_reason" varchar`,
  `ALTER TABLE "listings" ADD COLUMN IF NOT EXISTS "leased_to" varchar`,
  `ALTER TABLE "listings" ADD COLUMN IF NOT EXISTS "lease_amount" numeric`,
  `ALTER TABLE "listings" ADD COLUMN IF NOT EXISTS "lease_term" varchar`,
  `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "standing" varchar DEFAULT 'active'`,
]

const downStatements = [
  `ALTER TABLE "users" DROP COLUMN IF EXISTS "standing"`,
  `ALTER TABLE "listings" DROP COLUMN IF EXISTS "lease_term"`,
  `ALTER TABLE "listings" DROP COLUMN IF EXISTS "lease_amount"`,
  `ALTER TABLE "listings" DROP COLUMN IF EXISTS "leased_to"`,
  `ALTER TABLE "listings" DROP COLUMN IF EXISTS "removal_reason"`,
  `ALTER TABLE "listings" DROP COLUMN IF EXISTS "approved"`,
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
