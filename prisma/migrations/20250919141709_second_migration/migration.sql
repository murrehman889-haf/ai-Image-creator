/*
  Warnings:

  - You are about to drop the `CursorCache` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `GeneratedImageInputImage` table. If the table is not empty, all the data it contains will be lost.
  - The primary key for the `GeneratedImage` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `GeneratedImage` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `GeneratedImage` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `GeneratedImage` table. All the data in the column will be lost.
  - You are about to drop the column `prompt` on the `GeneratedImage` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `GeneratedImage` table. All the data in the column will be lost.
  - You are about to drop the column `storageUrl` on the `GeneratedImage` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `GeneratedImage` table. All the data in the column will be lost.
  - The primary key for the `Product` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `inventory` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `progress` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `shopId` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `shopifyId` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Product` table. All the data in the column will be lost.
  - The primary key for the `ProductImage` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `altText` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `height` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `position` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `shopifyId` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `width` on the `ProductImage` table. All the data in the column will be lost.
  - The primary key for the `Shop` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `domain` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `installation_date` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `installed` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `myshopify_domain` on the `Shop` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Shop` table. All the data in the column will be lost.
  - Added the required column `generated_image_id` to the `GeneratedImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `session_id` to the `GeneratedImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `url` to the `GeneratedImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `product_id` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shop_id` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shopify_product_id` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `image_id` to the `ProductImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `product_id` to the `ProductImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shopify_image_id` to the `ProductImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shop_id` to the `Shop` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shopify_domain` to the `Shop` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "CursorCache_shopId_productId_page_type_key";

-- DropIndex
DROP INDEX "GeneratedImageInputImage_generatedId_imageId_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "CursorCache";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "GeneratedImageInputImage";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "GenerationSession" (
    "session_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "shop_id" INTEGER NOT NULL,
    "product_id" INTEGER NOT NULL,
    "prompt_text" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    CONSTRAINT "GenerationSession_shop_id_fkey" FOREIGN KEY ("shop_id") REFERENCES "Shop" ("shop_id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "GenerationSession_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "Product" ("product_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SessionInputImage" (
    "session_input_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "session_id" INTEGER NOT NULL,
    "product_image_id" INTEGER NOT NULL,
    CONSTRAINT "SessionInputImage_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "GenerationSession" ("session_id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "SessionInputImage_product_image_id_fkey" FOREIGN KEY ("product_image_id") REFERENCES "ProductImage" ("image_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_GeneratedImage" (
    "generated_image_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "session_id" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    CONSTRAINT "GeneratedImage_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "GenerationSession" ("session_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
DROP TABLE "GeneratedImage";
ALTER TABLE "new_GeneratedImage" RENAME TO "GeneratedImage";
CREATE TABLE "new_Product" (
    "product_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "shop_id" INTEGER NOT NULL,
    "shopify_product_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    CONSTRAINT "Product_shop_id_fkey" FOREIGN KEY ("shop_id") REFERENCES "Shop" ("shop_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Product" ("title") SELECT "title" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE TABLE "new_ProductImage" (
    "image_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "product_id" INTEGER NOT NULL,
    "shopify_image_id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "is_selected" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "ProductImage_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "Product" ("product_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_ProductImage" ("url") SELECT "url" FROM "ProductImage";
DROP TABLE "ProductImage";
ALTER TABLE "new_ProductImage" RENAME TO "ProductImage";
CREATE TABLE "new_Shop" (
    "shop_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "shopify_domain" TEXT NOT NULL,
    "access_token" TEXT NOT NULL
);
INSERT INTO "new_Shop" ("access_token") SELECT "access_token" FROM "Shop";
DROP TABLE "Shop";
ALTER TABLE "new_Shop" RENAME TO "Shop";
CREATE UNIQUE INDEX "Shop_shopify_domain_key" ON "Shop"("shopify_domain");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
