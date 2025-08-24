/*
  Warnings:

  - Added the required column `type` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `SampleCart` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "type" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "SampleCart" ADD COLUMN     "price" INTEGER NOT NULL;
