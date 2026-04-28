import { authenticate } from "../shopify.server.js";

// We listen to carts/update so we can in the future push abandonment emails
// or trigger a "your saved item was added to a cart" nudge. For now it just
// logs — keeping the subscription gives us instant visibility once the
// downstream logic lands.
export const action = async ({ request }) => {
  const { shop, topic, payload } = await authenticate.webhook(request);
  console.log(`[${topic}] ${shop} cart token=${payload?.token}`);
  return new Response();
};
