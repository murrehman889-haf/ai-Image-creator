/*
  Warnings:

  - You are about to drop the column `shopId` on the `Product` table. All the data in the column will be lost.
  - The primary key for the `Shop` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `shopId` on the `generations` table. All the data in the column will be lost.
  - Added the required column `shopDomain` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shopDomain` to the `generations` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shopDomain" TEXT NOT NULL,
    "shopify_product_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Product_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop" ("myshopifyDomain") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Product" ("createdAt", "description", "id", "imageUrl", "shopify_product_id", "title", "updatedAt") SELECT "createdAt", "description", "id", "imageUrl", "shopify_product_id", "title", "updatedAt" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE INDEX "Product_shopDomain_idx" ON "Product"("shopDomain");
CREATE TABLE "new_Shop" (
    "myshopifyDomain" TEXT NOT NULL PRIMARY KEY,
    "accessToken" TEXT NOT NULL,
    "email" TEXT,
    "install_date" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Shop" ("accessToken", "createdAt", "email", "install_date", "myshopifyDomain", "updatedAt") SELECT "accessToken", "createdAt", "email", "install_date", "myshopifyDomain", "updatedAt" FROM "Shop";
DROP TABLE "Shop";
ALTER TABLE "new_Shop" RENAME TO "Shop";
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
    "shopDomain" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "generations_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop" ("myshopifyDomain") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_generations" ("createdAt", "error", "generationStatus", "generation_id", "id", "inputImage", "job_id", "job_status", "product_id", "prompt", "updatedAt") SELECT "createdAt", "error", "generationStatus", "generation_id", "id", "inputImage", "job_id", "job_status", "product_id", "prompt", "updatedAt" FROM "generations";
DROP TABLE "generations";
ALTER TABLE "new_generations" RENAME TO "generations";
CREATE INDEX "generations_shopDomain_idx" ON "generations"("shopDomain");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
