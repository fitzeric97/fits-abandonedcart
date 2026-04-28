import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

// GDPR-mandated webhooks. Shopify tests these during App Store review.
// Topics:
//   customers/data_request — return data we hold for that customer
//   customers/redact       — delete data we hold for that customer
//   shop/redact            — delete all data for a shop (48h after uninstall)
//
// We reply 200 quickly; heavy work (if any) is queued.
export const action = async ({ request }) => {
  const { topic, shop, payload } = await authenticate.webhook(request);
  console.log(`[compliance:${topic}] shop=${shop}`);

  switch (topic) {
    case "CUSTOMERS_DATA_REQUEST": {
      // Fits doesn't yet expose a portal that returns data to the merchant.
      // Surface the request in logs so the team can fulfill manually within
      // 30 days. A future iteration writes to a DataRequest table.
      console.log("data_request payload:", JSON.stringify(payload));
      return new Response();
    }
    case "CUSTOMERS_REDACT": {
      const customerId = payload?.customer?.id ? String(payload.customer.id) : null;
      const customerEmail = payload?.customer?.email ?? null;
      if (customerId || customerEmail) {
        await prisma.savedItem.deleteMany({
          where: {
            shopDomain: shop,
            OR: [
              customerId ? { customerKey: customerId } : undefined,
              customerEmail ? { customerEmail } : undefined,
            ].filter(Boolean),
          },
        });
        await prisma.saveEvent.deleteMany({
          where: {
            shopDomain: shop,
            customerKey: customerId ?? "__no_match__",
          },
        });
      }
      return new Response();
    }
    case "SHOP_REDACT": {
      await prisma.savedItem.deleteMany({ where: { shopDomain: shop } });
      await prisma.saveEvent.deleteMany({ where: { shopDomain: shop } });
      await prisma.shop.deleteMany({ where: { domain: shop } });
      return new Response();
    }
    default:
      return new Response();
  }
};
