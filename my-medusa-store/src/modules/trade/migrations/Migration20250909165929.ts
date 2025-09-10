import { Migration } from '@mikro-orm/migrations';

export class Migration20250909165929 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "trade" ("id" text not null, "customs_classification_type_code" text not null, "customs_classification_value" text not null, "tariff_code" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "trade_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_trade_deleted_at" ON "trade" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "trade" cascade;`);
  }

}
