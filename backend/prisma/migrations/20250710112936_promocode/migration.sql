/*
  Warnings:

  - You are about to drop the column `discount_value` on the `PromoCode` table. All the data in the column will be lost.
  - Added the required column `discountType` to the `PromoCode` table without a default value. This is not possible if the table is not empty.
  - Added the required column `discountValue` to the `PromoCode` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `PromoCode` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PromoCode" DROP COLUMN "discount_value",
ADD COLUMN     "configId" INTEGER,
ADD COLUMN     "discountType" TEXT NOT NULL,
ADD COLUMN     "discountValue" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL,
ALTER COLUMN "minOrderAmount" DROP NOT NULL,
ALTER COLUMN "maxUses" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "PromoCode" ADD CONSTRAINT "PromoCode_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Config"("id") ON DELETE SET NULL ON UPDATE CASCADE;
