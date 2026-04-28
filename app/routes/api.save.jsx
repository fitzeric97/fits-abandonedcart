import { json } from "@remix-run/node";
import { authenticate, unauthenticated } from "../shopify.server.js";
import prisma from "../db.server.js";

// Storefront-facing save endpoint.
//
// Called from the Fits theme app extension JS via App Proxy:
//   POST https://{shop}/apps/fits/api/save  →  this route
//
// App Proxy already gates the request to the right shop via signed query
// params, so we use authenticate.public.appProxy below.
//
// Body shape:
// {
//   action: "save" | "unsave",
//   customerKey: string,            // logged-in customer ID or anon token
//   customerEmail?: string,
//   productId: string,
//   variantId: string,
//   productTitle: string,
//   productImage?: string,
//   productPrice?: number,
//   productUrl: string
// }

export const action = async ({ request }) => {
  // Verify the App Proxy signature & resolve the shop.
  const { session, liquid } = await authenticate.public.appProxy(request).catch(() => ({}));
  void liquid;
  if (!session?.shop) {
    return json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const shopDomain = session.shop;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const {
    action: kind,
    customerKey,
    customerEmail,
    productId,
    variantId,
    productTitle,
    productImage,
    productPrice,
    productUrl,
  } = body;

  if (!customerKey || !variantId || !productId) {
    return json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  if (kind === "unsave") {
    await prisma.savedItem.updateMany({
      where: { shopDomain, customerKey, variantId },
      data: { removedAt: new Date() },
    });
    await prisma.saveEvent.create({
      data: { shopDomain, kind: "unsave", customerKey, variantId },
    });
    return json({ ok: true });
  }

  // Default: "save"
  await prisma.savedItem.upsert({
    where: {
      shopDomain_customerKey_variantId: { shopDomain, customerKey, variantId },
    },
    update: {
      removedAt: null,
      productTitle,
      productImage,
      productPrice,
      productUrl,
      customerEmail: customerEmail || undefined,
    },
    create: {
      shopDomain,
      customerKey,
      customerEmail,
      productId: String(productId),
      variantId: String(variantId),
      productTitle,
      productImage,
      productPrice,
      productUrl,
    },
  });
  await prisma.saveEvent.create({
    data: { shopDomain, kind: "save", customerKey, variantId },
  });

  return json({ ok: true });
};

// GET on the same route returns the shopper's saved items so the storefront
// can hydrate state on page load.
export const loader = async ({ request }) => {
  const { session } = await authenticate.public.appProxy(request).catch(() => ({}));
  if (!session?.shop) {
    return json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const url = new URL(request.url);
  const customerKey = url.searchParams.get("customerKey");
  if (!customerKey) {
    return json({ ok: true, items: [] });
  }
  const items = await prisma.savedItem.findMany({
    where: { shopDomain: session.shop, customerKey, removedAt: null },
    orderBy: { savedAt: "desc" },
    take: 100,
  });
  return json({ ok: true, items });
};

// Tell the storefront client we accept JSON.
export const headers = () => ({
  "Cache-Control": "no-store",
  "Content-Type": "application/json",
});
