// app/routes/products.jsx
import React from "react";
import { Page, Layout, Image } from "@shopify/polaris";
import { json } from "@remix-run/node";
import { useLoaderData, useFetcher } from "@remix-run/react";
import { authenticate, apiVersion } from "../shopify.server";
import ProgressStack from "./componenets/ProgressStack";
import ActionBar from "./componenets/ActionBar";
import Footer from "./componenets/Footer";
import prisma from "../db.server";

const PRODUCTS_QUERY = `
  query getProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      edges {
        cursor
        node {
          id
          title
          status
          totalInventory
          images(first: 10) {
            edges {
              node {
                id
                src
                altText
                width
                height
              }
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export async function loader({ request }) {
  const url = new URL(request.url);
  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
  const limit = Math.max(1, parseInt(url.searchParams.get("limit") || "10", 10));

  const { session } = await authenticate.admin(request);
  const { shop, accessToken } = session;

  try {
    let afterCursor = null;
    // Preload pages if page > 1
    for (let i = 1; i < page; i++) {
      const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": accessToken,
        },
        body: JSON.stringify({
          query: PRODUCTS_QUERY,
          variables: { first: limit, after: afterCursor },
        }),
      });
      const result = await res.json();
      afterCursor = result?.data?.products?.pageInfo?.endCursor ?? null;
      if (!result?.data?.products?.pageInfo?.hasNextPage) break;
    }

    // Fetch current page
    const response = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": accessToken,
      },
      body: JSON.stringify({
        query: PRODUCTS_QUERY,
        variables: { first: limit, after: afterCursor },
      }),
    });
    const data = await response.json();

    const edges = data?.data?.products?.edges || [];
    const pageInfo = data?.data?.products?.pageInfo || {};

    // Fetch shop record
    const shopRecord = await prisma.shop.findUnique({
      where: { myshopifyDomain: shop },
    });

    // Fetch all generations for this shop
    const generations = shopRecord
      ? await prisma.generation.findMany({
          where: { myshopifyDomain: shopRecord.myshopifyDomain },
          select: { productId: true, generationStatus: true },
        })
      : [];

    const generationMap = new Map();
    generations.forEach((gen) => {
      generationMap.set(gen.productId, gen.generationStatus);
    });

    // Prepare products array with progress from DB
    const products = edges.map(({ cursor, node }) => {
      const progressStatus = generationMap.get(node.id) || "PENDING";
      let progressLabel = "Not Generated";
      if (progressStatus === "PROCESSING") progressLabel = "In Progress";
      if (progressStatus === "COMPLETED") progressLabel = "Completed";
      if (progressStatus === "FAILED") progressLabel = "Failed";

      return {
        id: node.id,
        title: node.title,
        status: node.status,
        inventory: node.totalInventory ?? 0,
        images: (node.images?.edges || []).map(({ node: img }) => ({
          id: img.id,
          url: img.src,
          altText: img.altText || null,
          width: img.width,
          height: img.height,
        })),
        progress: progressLabel,
        cursor,
      };
    });

    // --- SAVE PRODUCTS TO DB (Option B for SQLite) ---
    if (shopRecord) {
      const existingProducts = await prisma.product.findMany({
        where: { shopDomain: shopRecord.myshopifyDomain },
        select: { shopifyProductId: true },
      });

      const existingIds = new Set(existingProducts.map((p) => p.shopifyProductId));

      const newProducts = products
        .filter((p) => !existingIds.has(p.id))
        .map((p) => ({
          shopDomain: shopRecord.myshopifyDomain,
          shopifyProductId: p.id,
          title: p.title,
          description: null,
          imageUrl: p.images?.[0]?.url || null,
        }));

      if (newProducts.length > 0) {
        await prisma.product.createMany({ data: newProducts });
        console.log(`[loader] Saved ${newProducts.length} new products to DB`);
      }
    }

    const totalPages = page + (pageInfo?.hasNextPage ? 1 : 0);

    return json({
      products,
      currentPage: page,
      totalPages,
      shop,
    });
  } catch (err) {
    console.error("[loader] Problem fetching products:", err);
    return json({
      products: [],
      currentPage: page,
      totalPages: page,
      error: err.message,
    });
  }
}

export default function Products() {
  const { products, totalPages, currentPage, shop } = useLoaderData();
  const fetcher = useFetcher();

  const displayedProducts = fetcher.data?.products || products;
  const displayedTotalPages = fetcher.data?.totalPages || totalPages;

  const handlePageChange = (newPage) => {
    fetcher.load(`/app/products?page=${newPage}&limit=10`);
  };

  return (
    <Page title="AI Image Generation">
      <Image
        source="/logoimage.png"
        alt="logo"
        style={{ position: "fixed", top: "15px", left: "60px", borderRadius: "8px", zIndex: 1000 }}
      />
      <Layout>
        <Layout.Section>
          <ProgressStack planUsed={35} planLimit={40} />
        </Layout.Section>

        <Layout.Section>
          <ActionBar
            products={displayedProducts}
            currentPage={fetcher.data?.currentPage || currentPage}
            totalPages={displayedTotalPages}
            onPageChange={handlePageChange}
            shop={shop}
          />
        </Layout.Section>

        <Layout.Section>
          <Footer />
        </Layout.Section>
      </Layout>
    </Page>
  );
}
