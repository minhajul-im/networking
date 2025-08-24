/*
  Warnings:

  - You are about to drop the column `privacyContent` on the `Content` table. All the data in the column will be lost.
  - You are about to drop the column `returnPolicyContent` on the `Content` table. All the data in the column will be lost.
  - You are about to drop the column `termsContent` on the `Content` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Content" DROP COLUMN "privacyContent",
DROP COLUMN "returnPolicyContent",
DROP COLUMN "termsContent",
ADD COLUMN     "content" TEXT;
