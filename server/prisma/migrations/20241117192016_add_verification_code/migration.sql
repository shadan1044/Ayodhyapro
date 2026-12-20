/*
  Warnings:

  - You are about to drop the column `location` on the `Hotel` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Hotel" DROP COLUMN "location";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "verificationCode" TEXT;
