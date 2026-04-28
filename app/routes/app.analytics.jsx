import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import {
  BlockStack,
  Card,
  DataTable,
  Layout,
  Page,
  Text,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

// Top saved variants over the last 30 days. Drives the merchant-facing
// "what shoppers actually want" view.
export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const grouped = await prisma.savedItem.groupBy({
    by: ["variantId", "productTitle", "productImage", "productPrice"],
    where: { shopDomain, savedAt: { gte: since } },
    _count: { variantId: true },
    orderBy: { _count: { variantId: "desc" } },
    take: 20,
  });

  return json({ rows: grouped });
};

export default function Analytics() {
  const { rows } = useLoaderData();

  const tableRows = rows.map((row) => [
    row.productTitle,
    row.variantId,
    `$${(row.productPrice ?? 0).toFixed(2)}`,
    row._count.variantId,
  ]);

  return (
    <Page title="Analytics">
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="300">
              <Text as="h2" variant="headingMd">Most-saved variants — last 30 days</Text>
              <DataTable
                columnContentTypes={["text", "text", "numeric", "numeric"]}
                headings={["Product", "Variant ID", "Price", "Saves"]}
                rows={tableRows.length ? tableRows : [["No saves yet — install the Fits block on your theme.", "", "", ""]]}
              />
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
