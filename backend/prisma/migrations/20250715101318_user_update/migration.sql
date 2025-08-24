/*
  Warnings:

  - You are about to drop the column `phone` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[content]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `contact` to the `Address` table without a default value. This is not possible if the table is not empty.
  - Made the column `userId` on table `Address` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `content` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "User_email_key";

-- DropIndex
DROP INDEX "User_phone_key";

-- AlterTable
ALTER TABLE "Address" DROP COLUMN "phone",
ADD COLUMN     "contact" TEXT NOT NULL,
ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "email",
DROP COLUMN "phone",
ADD COLUMN     "content" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "User_content_key" ON "User"("content");
