import { Migration } from '@mikro-orm/migrations';

export class Migration20250909173103 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "allergen" ("id" text not null, "name_i18n" jsonb not null, "description_i18n" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "allergen_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_allergen_deleted_at" ON "allergen" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "allergen" cascade;`);
  }

}
