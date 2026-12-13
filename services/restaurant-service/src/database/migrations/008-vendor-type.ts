import { MigrationInterface, QueryRunner } from 'typeorm';

export class VendorType1800000000008 implements MigrationInterface {
  name = 'VendorType1800000000008';

  public async up(q: QueryRunner): Promise<void> {
    await q.query(`ALTER TABLE "restaurants" ADD "vendorType" character varying(20) NOT NULL DEFAULT 'restaurant'`);
  }

  public async down(q: QueryRunner): Promise<void> {
    await q.query(`ALTER TABLE "restaurants" DROP COLUMN "vendorType"`);
  }
}
