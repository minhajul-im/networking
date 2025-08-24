-- AlterTable
ALTER TABLE "public"."Admin" ALTER COLUMN "name" DROP DEFAULT,
ALTER COLUMN "email" DROP DEFAULT,
ALTER COLUMN "password" DROP DEFAULT;

-- AlterTable
ALTER TABLE "public"."Config" ADD COLUMN     "facebookAdsId" TEXT,
ADD COLUMN     "googleAdsId" TEXT,
ADD COLUMN     "googleAnalyticsId" TEXT;
