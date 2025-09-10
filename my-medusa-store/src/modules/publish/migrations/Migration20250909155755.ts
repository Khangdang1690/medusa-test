import { Migration } from '@mikro-orm/migrations';

export class Migration20250909155755 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "publish" ("id" text not null, "published_start_date" timestamptz not null, "published_end_date" timestamptz not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "publish_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_publish_deleted_at" ON "publish" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "publish" cascade;`);
  }

}
