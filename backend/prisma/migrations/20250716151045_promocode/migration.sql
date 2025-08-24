/*
  Warnings:

  - Made the column `configId` on table `PromoCode` required. This step will fail if there are existing NULL values in that column.
  - Changed the type of `discountType` on the `PromoCode` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "PromoCode" DROP CONSTRAINT "PromoCode_configId_fkey";

-- AlterTable
ALTER TABLE "PromoCode" ALTER COLUMN "configId" SET NOT NULL,
DROP COLUMN "discountType",
ADD COLUMN     "discountType" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "PromoCode" ADD CONSTRAINT "PromoCode_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Config"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
