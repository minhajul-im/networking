/*
  Warnings:

  - Added the required column `limitDescription` to the `Sample` table without a default value. This is not possible if the table is not empty.
  - Added the required column `limitTitle` to the `Sample` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `Sample` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Sample" ADD COLUMN     "limitDescription" TEXT NOT NULL,
ADD COLUMN     "limitTitle" TEXT NOT NULL,
ADD COLUMN     "price" DOUBLE PRECISION NOT NULL;
