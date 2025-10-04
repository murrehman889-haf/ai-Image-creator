import { redirect } from "@remix-run/node";
import prisma from "../db.server";
export async function loader({ request }) {
  const url = new URL(request.url);
  const shop = url.searchParams.get("shop");
  if (!shop) {
    return new Response("Missing shop parameter", { status: 400 });
  }
  const existingShop = await prisma.shop.findUnique({
    where: { myshopify_domain: shop },
  });
  const APP_URL = process.env.APP_URL;
  const SHOPIFY_API_KEY = process.env.SHOPIFY_API_KEY;
  if (existingShop && existingShop.installed) {
    return redirect(`${APP_URL}/app?shop=${shop}`);
  } else {
    const installUrl = `https://${shop}/admin/oauth/authorize?client_id=${SHOPIFY_API_KEY}&scope=read_products,write_products&redirect_uri=${APP_URL}/auth/callback&state=randomstring&grant_options[]=per-user`;

    return redirect(installUrl);
  }
}
