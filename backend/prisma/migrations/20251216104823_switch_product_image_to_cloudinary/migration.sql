/*
  Warnings:

  - You are about to drop the column `imageMime` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "imageMime",
ALTER COLUMN "image" SET DATA TYPE TEXT;
