import { Migration } from '@mikro-orm/migrations';

export class Migration20250909153211 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "packaging" ("id" text not null, "sellable_unit_name" text not null, "sellable_unit_count" integer not null, "sellable_unit_count_type" text not null, "sellable_unit_weight" integer not null, "sellable_unit_weight_uom" text not null, "sellable_unit_dimensions_uom" text not null, "sellable_unit_dimensions_height" integer not null, "sellable_unit_dimensions_width" integer not null, "sellable_unit_dimensions_depth" integer not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "packaging_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_packaging_deleted_at" ON "packaging" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "packaging" cascade;`);
  }

}
