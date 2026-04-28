import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

// Recovery attribution.
//
// When an order comes in, look at every line item's variant_id and
// check whether the order's customer (or matching email) has an active
// saved item for that variant. If yes → mark it recovered and emit a
// "recovered_purchase" event for analytics.
//
// We match on either:
//   - customerKey === customer.id  (logged-in shopper)
//   - customerEmail === order.email (anon shopper who later checked out)
export const action = async ({ request }) => {
  const { shop, payload, topic } = await authenticate.webhook(request);
  console.log(`[${topic}] ${shop} order=${payload?.id}`);

  const order = payload;
  if (!order || !Array.isArray(order.line_items)) return new Response();

  const variantIds = order.line_items.map((li) => String(li.variant_id)).filter(Boolean);
  if (variantIds.length === 0) return new Response();

  const customerId = order.customer?.id ? String(order.customer.id) : null;
  const email = order.email || order.contact_email || null;

  const candidates = await prisma.savedItem.findMany({
    where: {
      shopDomain: shop,
      removedAt: null,
      recoveredAt: null,
      variantId: { in: variantIds },
      OR: [
        customerId ? { customerKey: customerId } : undefined,
        email ? { customerEmail: email } : undefined,
      ].filter(Boolean),
    },
  });

  if (candidates.length === 0) return new Response();

  const now = new Date();
  await prisma.$transaction([
    ...candidates.map((c) =>
      prisma.savedItem.update({
        where: { id: c.id },
        data: { recoveredAt: now, recoveredOrderId: String(order.id) },
      })
    ),
    ...candidates.map((c) =>
      prisma.saveEvent.create({
        data: {
          shopDomain: shop,
          kind: "recovered_purchase",
          customerKey: c.customerKey,
          variantId: c.variantId,
          orderId: String(order.id),
          amount: Number(order.total_price ?? 0) / candidates.length,
        },
      })
    ),
  ]);

  return new Response();
};
