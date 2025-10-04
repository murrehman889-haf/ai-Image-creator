import { redirect } from "@remix-run/node";
import shopify from "../shopify.server";
import { prisma } from "../db.server";

/**
 * Loader: triggered after Shopify OAuth
 */
export const loader = async ({ request }) => {
  console.log("[Loader] Entered auth/callback loader"); // Start point

  try {
    // -------------------------
    //  Validate OAuth callback and get session
    // -------------------------
    console.log("[OAuth] Validating callback...");
    const session = await shopify.auth.validateAuthCallback(request);
    const shopifyDomain = session.shop;
    const accessToken = session.accessToken;

    console.log(`[OAuth] Shop session validated → ${shopifyDomain}`);
    console.log(`[OAuth] Access Token received → ${accessToken ? "YES" : "NO"}`);

    // -------------------------
    //  Store or update shop
    // -------------------------
    console.log(`[DB] Upserting shop → ${shopifyDomain}`);
    const savedShop = await prisma.shop.upsert({
      where: { myshopify_domain: shopifyDomain },
      update: { access_token: accessToken, installed: true, updatedAt: new Date() },
      create: {
        myshopify_domain: shopifyDomain,
        domain: shopifyDomain,
        access_token: accessToken,
        installed: true,
        installation_date: new Date(),
      },
    });
    console.log(`[DB] Shop saved with ID: ${savedShop.id}`);

    // -------------------------
    //  Fetch products page by page
    // -------------------------
    let page = 1;
    const limit = 50; // Shopify REST default is max 250
    let hasMore = true;

    while (hasMore) {
      console.log(`[Products] Fetching page ${page} for ${shopifyDomain}`);

      const products = await shopify.api.rest.Product.all({
        session,
        limit,
        page,
      });

      console.log(`[Products] Page ${page} fetched → count: ${products.length}`);

      if (!products.length) {
        console.log(`[Products] No more products after page ${page}`);
        hasMore = false;
        break;
      }

      // -------------------------
      //  Store products and images
      // -------------------------
      for (const product of products) {
        console.log(`[DB] Upserting product → ${product.title} (${product.id})`);
        const savedProduct = await prisma.product.upsert({
          where: { shopifyId: String(product.id) },
          update: {
            title: product.title,
            status: product.status,
            inventory: product.variants?.[0]?.inventory_quantity || 0,
            updatedAt: new Date(),
          },
          create: {
            shopId: savedShop.id,
            shopifyId: String(product.id),
            title: product.title,
            status: product.status,
            inventory: product.variants?.[0]?.inventory_quantity || 0,
          },
        });
        console.log(`[DB] Product saved → ${savedProduct.id}`);

        // Fetch product images
        console.log(`[Images] Fetching images for product ID ${product.id}`);
        const images = await shopify.api.rest.ProductImage.all({
          session,
          product_id: product.id,
        });
        console.log(`[Images] Found ${images.length} images for product ${product.id}`);

        for (const image of images) {
          console.log(`[DB] Upserting image → ${image.id} for product ${product.id}`);
          await prisma.productImage.upsert({
            where: {
              productId_shopifyId: {
                productId: savedProduct.id,
                shopifyId: String(image.id),
              },
            },
            update: {
              url: image.src,
              altText: image.alt || null,
              width: image.width,
              height: image.height,
              position: image.position,
              createdAt: new Date(image.created_at),
            },
            create: {
              productId: savedProduct.id,
              shopifyId: String(image.id),
              url: image.src,
              altText: image.alt || null,
              width: image.width,
              height: image.height,
              position: image.position,
              createdAt: new Date(image.created_at),
            },
          });
        }
      }

      page += 1;
      hasMore = products.length === limit;
    }

    console.log(`[Shopify Sync]  Finished fetching all products for ${shopifyDomain}`);

    return redirect("/");
  } catch (error) {
    console.error("[OAuth Callback]  Error occurred:", error);
    throw error;
  }
};
