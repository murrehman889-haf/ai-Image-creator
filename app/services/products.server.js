import prisma from "../db.server";
import axios from "axios";

export async function syncProductsForShop(shopDomain) {
  try {

    const shop = await prisma.shop.findUnique({
      where: { myshopify_domain: shopDomain },
    });

    if (!shop) {
      throw new Error(`Shop ${shopDomain} not found in DB`);
    }

    const accessToken = shop.access_token;

    const query = `
      {
        products(first: 20) {
          edges {
            node {
              id
              title
              status
              totalInventory
              images(first: 10) {
                edges {
                  node {
                    id
                    originalSrc
                    altText
                    width
                    height
                  }
                }
              }
            }
          }
        }
      }
    `;

    const response = await axios.post(
      `https://${shopDomain}/admin/api/2023-07/graphql.json`,
      { query },
      {
        headers: {
          "X-Shopify-Access-Token": accessToken,
          "Content-Type": "application/json",
        },
      }
    );

    const products = response.data.data.products.edges;

    for (const edge of products) {
      const product = edge.node;

      const dbProduct = await prisma.product.upsert({
        where: { shopifyId: product.id },
        update: {
          title: product.title,
          status: product.status || "ACTIVE",
          inventory: product.totalInventory,
        },
        create: {
          shopId: shop.id,
          shopifyId: product.id,
          title: product.title,
          status: product.status || "ACTIVE",
          inventory: product.totalInventory,
        },
      });
      for (const imgEdge of product.images.edges) {
        const img = imgEdge.node;

        await prisma.productImage.upsert({
          where: { shopifyId: img.id },
          update: {
            url: img.originalSrc,
            altText: img.altText,
            width: img.width,
            height: img.height,
          },
          create: {
            productId: dbProduct.id,
            shopifyId: img.id,
            url: img.originalSrc,
            altText: img.altText,
            width: img.width,
            height: img.height,
          },
        });
      }
    }

    console.log(`Synced ${products.length} products for shop ${shopDomain}`);
  } catch (err) {
    console.error(" Error syncing products:", err);
    throw err;
  }
}
