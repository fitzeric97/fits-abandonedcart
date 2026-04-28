import { authenticate } from "../shopify.server.js";

// Catch-all OAuth route. Handles /auth/login, /auth/callback, etc.
export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};
