import { MigrationInterface, QueryRunner } from 'typeorm';

export class UnitGrams1800000000006 implements MigrationInterface {
  name = 'UnitGrams1800000000006';

  public async up(q: QueryRunner): Promise<void> {
    await q.query(`ALTER TABLE "menu_items" ADD "unitGrams" integer`);
  }

  public async down(q: QueryRunner): Promise<void> {
    await q.query(`ALTER TABLE "menu_items" DROP COLUMN "unitGrams"`);
  }
}
