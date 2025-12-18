-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "keyFeatures" JSONB;

-- CreateIndex
CREATE INDEX "Product_categoryId_idx" ON "Product"("categoryId");
