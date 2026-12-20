/*
  Warnings:

  - You are about to drop the column `askedTime` on the `Question` table. All the data in the column will be lost.
  - Added the required column `editedTime` to the `Question` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Question" DROP COLUMN "askedTime",
ADD COLUMN     "editedTime" TIMESTAMP(3) NOT NULL;
