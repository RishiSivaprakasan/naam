/*
  Warnings:

  - You are about to drop the column `backgroundImage` on the `Popup` table. All the data in the column will be lost.
  - You are about to drop the column `mediaPrimary` on the `Popup` table. All the data in the column will be lost.
  - You are about to drop the column `mediaSecondary` on the `Popup` table. All the data in the column will be lost.
  - Added the required column `imageUrl` to the `Popup` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Popup" DROP COLUMN "backgroundImage",
DROP COLUMN "mediaPrimary",
DROP COLUMN "mediaSecondary",
ADD COLUMN     "imageUrl" TEXT NOT NULL;
