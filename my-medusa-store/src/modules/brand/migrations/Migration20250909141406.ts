import { Migration } from '@mikro-orm/migrations';

export class Migration20250909141406 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "brand" drop column if exists "logoUrl", drop column if exists "marketingUrl", drop column if exists "otherLegal";`);

    this.addSql(`alter table if exists "brand" add column if not exists "logo_url" text not null, add column if not exists "marketing_url" text not null, add column if not exists "other_legal" text not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "brand" drop column if exists "logo_url", drop column if exists "marketing_url", drop column if exists "other_legal";`);

    this.addSql(`alter table if exists "brand" add column if not exists "logoUrl" text not null, add column if not exists "marketingUrl" text not null, add column if not exists "otherLegal" text not null;`);
  }

}
