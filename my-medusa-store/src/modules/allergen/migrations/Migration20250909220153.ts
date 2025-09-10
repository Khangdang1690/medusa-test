import { Migration } from '@mikro-orm/migrations';

export class Migration20250909220153 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "allergen" drop column if exists "name_i18n", drop column if exists "description_i18n";`);

    this.addSql(`alter table if exists "allergen" add column if not exists "values_i18n" jsonb not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "allergen" add column if not exists "description_i18n" jsonb not null;`);
    this.addSql(`alter table if exists "allergen" rename column "values_i18n" to "name_i18n";`);
  }

}
