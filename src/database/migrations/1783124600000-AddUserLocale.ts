import { MigrationInterface, QueryRunner } from 'typeorm';

// Preferred language for transactional emails ('vi' | 'en').
export class AddUserLocale1783124600000 implements MigrationInterface {
  name = 'AddUserLocale1783124600000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "locale" VARCHAR(5) NOT NULL DEFAULT 'vi'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "locale"`);
  }
}
