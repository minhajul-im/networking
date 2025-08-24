-- CreateTable
CREATE TABLE "Content" (
    "id" SERIAL NOT NULL,
    "termsContent" TEXT,
    "privacyContent" TEXT,
    "returnPolicyContent" TEXT,
    "type" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Content_pkey" PRIMARY KEY ("id")
);
