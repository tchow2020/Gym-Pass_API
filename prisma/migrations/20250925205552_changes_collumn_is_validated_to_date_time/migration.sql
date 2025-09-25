/*
  Warnings:

  - The `is_validated` column on the `check_ins` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "public"."check_ins" DROP COLUMN "is_validated",
ADD COLUMN     "is_validated" TIMESTAMP(3);
