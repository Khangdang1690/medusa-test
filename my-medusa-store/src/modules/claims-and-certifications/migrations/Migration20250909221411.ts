import { Migration } from '@mikro-orm/migrations';

export class Migration20250909221411 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "claims_and_certifications" drop column if exists "name_i18n", drop column if exists "description_i18n";`);

    this.addSql(`alter table if exists "claims_and_certifications" add column if not exists "values_i18n" jsonb not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "claims_and_certifications" add column if not exists "description_i18n" jsonb not null;`);
    this.addSql(`alter table if exists "claims_and_certifications" rename column "values_i18n" to "name_i18n";`);
  }

}
