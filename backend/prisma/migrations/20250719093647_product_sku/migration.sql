/*
  Warnings:

  - You are about to drop the column `SKU` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "SKU",
ALTER COLUMN "description" SET DATA TYPE TEXT;
