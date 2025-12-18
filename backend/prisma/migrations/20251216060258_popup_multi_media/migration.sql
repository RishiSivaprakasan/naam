/*
  Warnings:

  - You are about to drop the column `imageUrl` on the `Popup` table. All the data in the column will be lost.
  - Added the required column `backgroundImage` to the `Popup` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mediaPrimary` to the `Popup` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Popup" DROP COLUMN "imageUrl",
ADD COLUMN     "backgroundImage" TEXT NOT NULL,
ADD COLUMN     "mediaPrimary" TEXT NOT NULL,
ADD COLUMN     "mediaSecondary" TEXT;
