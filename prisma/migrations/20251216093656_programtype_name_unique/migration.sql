/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `ProgramType` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ProgramType_name_key" ON "ProgramType"("name");
