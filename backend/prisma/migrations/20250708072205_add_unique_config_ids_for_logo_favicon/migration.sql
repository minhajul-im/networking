/*
  Warnings:

  - A unique constraint covering the columns `[siteLogoConfigId]` on the table `Image` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[favIconConfigId]` on the table `Image` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Config" DROP CONSTRAINT "Config_favIcon_fkey";

-- DropForeignKey
ALTER TABLE "Config" DROP CONSTRAINT "Config_siteLogo_fkey";

-- DropIndex
DROP INDEX "Image_configId_key";

-- AlterTable
ALTER TABLE "Image" ADD COLUMN     "favIconConfigId" INTEGER,
ADD COLUMN     "siteLogoConfigId" INTEGER,
ALTER COLUMN "productId" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Image_siteLogoConfigId_key" ON "Image"("siteLogoConfigId");

-- CreateIndex
CREATE UNIQUE INDEX "Image_favIconConfigId_key" ON "Image"("favIconConfigId");

-- RenameForeignKey
ALTER TABLE "Image" RENAME CONSTRAINT "Image_configId_promotionalBanner_fkey" TO "Image_configId_fkey";

-- AddForeignKey
ALTER TABLE "Image" ADD CONSTRAINT "Image_siteLogoConfigId_fkey" FOREIGN KEY ("siteLogoConfigId") REFERENCES "Config"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Image" ADD CONSTRAINT "Image_favIconConfigId_fkey" FOREIGN KEY ("favIconConfigId") REFERENCES "Config"("id") ON DELETE SET NULL ON UPDATE CASCADE;
