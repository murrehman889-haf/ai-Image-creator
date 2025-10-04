import { json } from "@remix-run/node";
import prisma from "../db.server";

export const loader = async ({ params }) => {
  const { productId } = params;
  if (!productId) {
    return json({ results: [] });
  }
 const product = await prisma.product.findFirst({
  where: { shopifyProductId: productId },
});
  if (!product) {
    return json({ results: [] });
  }
 const generations = await prisma.generation.findMany({
  where: { productId: product.shopifyProductId, generationStatus: "COMPLETED" },
  include: { results: true },
});

 const results = generations.flatMap((g) =>
  g.results.map((r) => ({ url: r.outputImage }))
);


  return json({ results });
};

