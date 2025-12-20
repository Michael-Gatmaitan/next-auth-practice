/*
  Warnings:

  - You are about to drop the column `program` on the `Exercise` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "ProgramTypeValues" AS ENUM ('PUSH', 'PULL', 'LEGS', 'UPPER_BODY', 'LOWER_BODY');

-- AlterTable
ALTER TABLE "Exercise" DROP COLUMN "program",
ADD COLUMN     "programTypeId" TEXT;

-- DropEnum
DROP TYPE "ProgramType";

-- CreateTable
CREATE TABLE "ProgramType" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "ProgramType_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_programTypeId_fkey" FOREIGN KEY ("programTypeId") REFERENCES "ProgramType"("id") ON DELETE SET NULL ON UPDATE CASCADE;
