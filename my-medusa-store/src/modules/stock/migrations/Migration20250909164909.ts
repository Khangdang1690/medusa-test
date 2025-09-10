import { Migration } from '@mikro-orm/migrations';

export class Migration20250909164909 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "stock" ("id" text not null, "shelf_life" integer not null, "shelf_life_uom" text not null, "storage_temperature" integer not null, "storage_temperature_uom" text not null, "minimum_order_quantity" integer not null, "minimum_order_quantity_uom" text not null, "availability_start_date" timestamptz not null, "availability_end_date" timestamptz not null, "order_lead_time" integer not null, "order_lead_time_uom" text not null, "shelf_stable" boolean not null, "perishable" boolean not null, "peggable" boolean not null, "available_for_private_label" boolean not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "stock_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_stock_deleted_at" ON "stock" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "stock" cascade;`);
  }

}
