import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

export const action = async ({ request }) => {
  const { shop, session, topic } = await authenticate.webhook(request);
  console.log(`Received ${topic} webhook for ${shop}`);

  if (session) {
    await prisma.session.deleteMany({ where: { shop } });
  }
  await prisma.shop.update({
    where: { domain: shop },
    data: { uninstalledAt: new Date() },
  }).catch(() => {});

  return new Response();
};
