/*
  Warnings:

  - Added the required column `packet` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pis` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "packet" INTEGER NOT NULL,
ADD COLUMN     "pis" INTEGER NOT NULL;
