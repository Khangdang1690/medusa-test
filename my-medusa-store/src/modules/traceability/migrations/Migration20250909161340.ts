import { Migration } from '@mikro-orm/migrations';

export class Migration20250909161340 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "traceability" ("id" text not null, "lot" text not null, "batch" text not null, "harvest" timestamptz not null, "production" timestamptz not null, "expiration" timestamptz not null, "origin_name" text not null, "origin_country" text not null, "certifications" text not null, "supplier_gln" text not null, "distributor_gln" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "traceability_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_traceability_deleted_at" ON "traceability" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "traceability" cascade;`);
  }

}
