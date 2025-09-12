import { Migration } from '@mikro-orm/migrations';

export class Migration20250912013010 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "packaging" add column if not exists "sellable_unit_per_case" integer not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "packaging" drop column if exists "sellable_unit_per_case";`);
  }

}
