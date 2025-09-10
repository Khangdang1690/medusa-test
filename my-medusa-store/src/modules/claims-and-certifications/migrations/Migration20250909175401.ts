import { Migration } from '@mikro-orm/migrations';

export class Migration20250909175401 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "claims_and_certifications" ("id" text not null, "name_i18n" jsonb not null, "description_i18n" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "claims_and_certifications_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_claims_and_certifications_deleted_at" ON "claims_and_certifications" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "claims_and_certifications" cascade;`);
  }

}
