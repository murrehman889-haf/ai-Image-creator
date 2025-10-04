
import prisma from "../db.server";

export async function syncShopFromSession(sessionId) {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
  });

  if (!session) return null;

  return prisma.shop.upsert({
    where: { myshopifyDomain: session.shop },
    update: {
      accessToken: session.accessToken,
      email: session.email,
    },
    create: {
      myshopifyDomain: session.shop,
      accessToken: session.accessToken,
      email: session.email,
    },
  });
}
