/*
  Warnings:

  - A unique constraint covering the columns `[configId]` on the table `Image` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Image" DROP CONSTRAINT "Image_configId_favIcon_fkey";

-- DropForeignKey
ALTER TABLE "Image" DROP CONSTRAINT "Image_configId_siteLogo_fkey";

-- AlterTable
ALTER TABLE "Image" ALTER COLUMN "configId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "Video" (
    "id" SERIAL NOT NULL,
    "productId" INTEGER,
    "categoryId" INTEGER,
    "brandId" INTEGER,
    "videoUrl" TEXT NOT NULL,

    CONSTRAINT "Video_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Video_productId_key" ON "Video"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "Video_categoryId_key" ON "Video"("categoryId");

-- CreateIndex
CREATE UNIQUE INDEX "Video_brandId_key" ON "Video"("brandId");

-- CreateIndex
CREATE UNIQUE INDEX "Image_configId_key" ON "Image"("configId");

-- AddForeignKey
ALTER TABLE "Image" ADD CONSTRAINT "Image_configId_promotionalBanner_fkey" FOREIGN KEY ("configId") REFERENCES "Config"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Config" ADD CONSTRAINT "Config_siteLogo_fkey" FOREIGN KEY ("id") REFERENCES "Image"("configId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Config" ADD CONSTRAINT "Config_favIcon_fkey" FOREIGN KEY ("id") REFERENCES "Image"("configId") ON DELETE RESTRICT ON UPDATE CASCADE;
