/*
  Warnings:

  - You are about to drop the column `image` on the `Category` table. All the data in the column will be lost.
  - You are about to drop the column `imageMime` on the `Category` table. All the data in the column will be lost.
  - You are about to drop the column `imageName` on the `Category` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `keyFeatures` on the `Product` table. All the data in the column will be lost.
  - You are about to alter the column `price` on the `Product` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(10,2)`.

*/
-- AlterTable
ALTER TABLE "Category" DROP COLUMN "image",
DROP COLUMN "imageMime",
DROP COLUMN "imageName",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "imageUrl" TEXT;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "description",
DROP COLUMN "keyFeatures",
ADD COLUMN     "additionalDetails" JSONB,
ADD COLUMN     "featured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "features" JSONB,
ADD COLUMN     "fullDescription" TEXT,
ADD COLUMN     "rating" DOUBLE PRECISION,
ADD COLUMN     "shortDescription" TEXT,
ADD COLUMN     "specifications" JSONB,
ALTER COLUMN "price" SET DATA TYPE DECIMAL(10,2);
