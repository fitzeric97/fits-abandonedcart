import { redirect } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { login } from "../shopify.server.js";

// Public landing — what shoppers see if they hit the bare app URL outside Shopify.
// Inside the embedded app, /app is the entry point.
export const loader = async ({ request }) => {
  const url = new URL(request.url);
  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }
  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData();

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", maxWidth: 640, margin: "80px auto", padding: 24 }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Fits</h1>
      <p style={{ color: "#555", marginBottom: 32 }}>
        Save Style. Save Carts. Together. — Recover abandoned shopping intent
        with a 1-click save-for-later experience.
      </p>

      {showForm && (
        <Form method="post" action="/auth/login" style={{ display: "flex", gap: 8 }}>
          <label style={{ flex: 1 }}>
            <span style={{ display: "block", fontSize: 12, color: "#666" }}>Shop domain</span>
            <input
              type="text"
              name="shop"
              placeholder="my-shop.myshopify.com"
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #ccc", borderRadius: 6 }}
            />
          </label>
          <button
            type="submit"
            style={{ alignSelf: "flex-end", padding: "8px 16px", border: 0, borderRadius: 6, background: "#111", color: "#fff" }}
          >
            Install
          </button>
        </Form>
      )}
    </div>
  );
}
