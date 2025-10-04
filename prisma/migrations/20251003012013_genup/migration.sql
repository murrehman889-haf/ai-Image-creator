/*
  Warnings:

  - You are about to drop the column `shopDomain` on the `generations` table. All the data in the column will be lost.
  - Added the required column `myshopifyDomain` to the `generations` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_generations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "generation_id" TEXT,
    "product_id" TEXT,
    "prompt" TEXT NOT NULL,
    "generationStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "job_id" TEXT,
    "job_status" TEXT,
    "error" JSONB,
    "inputImage" JSONB,
    "myshopifyDomain" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "generations_myshopifyDomain_fkey" FOREIGN KEY ("myshopifyDomain") REFERENCES "Shop" ("myshopifyDomain") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_generations" ("createdAt", "error", "generationStatus", "generation_id", "id", "inputImage", "job_id", "job_status", "product_id", "prompt", "updatedAt") SELECT "createdAt", "error", "generationStatus", "generation_id", "id", "inputImage", "job_id", "job_status", "product_id", "prompt", "updatedAt" FROM "generations";
DROP TABLE "generations";
ALTER TABLE "new_generations" RENAME TO "generations";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
