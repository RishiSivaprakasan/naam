/*
  Warnings:

  - You are about to drop the column `url` on the `youtube_links` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[embedSrc]` on the table `youtube_links` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `embedSrc` to the `youtube_links` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "youtube_links_url_key";

-- AlterTable
ALTER TABLE "youtube_links" DROP COLUMN "url",
ADD COLUMN     "embedSrc" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "youtube_links_embedSrc_key" ON "youtube_links"("embedSrc");
