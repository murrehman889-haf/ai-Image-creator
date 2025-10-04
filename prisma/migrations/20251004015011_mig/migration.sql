/*
  Warnings:

  - A unique constraint covering the columns `[generationId]` on the table `Result` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Result_generationId_key" ON "Result"("generationId");
