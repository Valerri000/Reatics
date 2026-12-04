import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

const upStatements = [
  `ALTER TABLE "alerts" ADD COLUMN IF NOT EXISTS "last_sent_at" timestamp(3) with time zone`,
]

const downStatements = [`ALTER TABLE "alerts" DROP COLUMN IF EXISTS "last_sent_at"`]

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
