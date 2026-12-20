/*
  Warnings:

  - You are about to drop the column `restaurantId` on the `Review` table. All the data in the column will be lost.
  - Added the required column `entityId` to the `Review` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_restaurantId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_userId_fkey";

-- AlterTable
ALTER TABLE "Review" DROP COLUMN "restaurantId",
ADD COLUMN     "entityId" TEXT NOT NULL;
