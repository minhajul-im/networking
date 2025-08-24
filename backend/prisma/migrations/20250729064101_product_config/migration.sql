-- CreateTable
CREATE TABLE "ProductConfig" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "limit" INTEGER NOT NULL,
    "pis" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductConfig_pkey" PRIMARY KEY ("id")
);
