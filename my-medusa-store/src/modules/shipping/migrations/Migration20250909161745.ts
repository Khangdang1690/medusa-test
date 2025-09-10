import { Migration } from '@mikro-orm/migrations';

export class Migration20250909161745 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "shipping" ("id" text not null, "case_weight" integer not null, "case_weight_uom" text not null, "case_dimensions_uom" text not null, "case_dimensions_height" integer not null, "case_dimensions_width" integer not null, "case_dimensions_depth" integer not null, "cases_per_pallet" integer not null, "cases_per_pallet_layer" text not null, "case_cube" integer not null, "case_cube_uom" text not null, "ti" integer not null, "hi" integer not null, "shipping_temperature" integer not null, "shipping_temperature_uom" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "shipping_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_shipping_deleted_at" ON "shipping" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "shipping" cascade;`);
  }

}
