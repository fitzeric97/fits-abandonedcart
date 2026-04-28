import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import {
  BlockStack,
  Card,
  InlineGrid,
  Layout,
  Link,
  Page,
  Text,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [savesLast30, recoveriesLast30, savedItemsCount, savedItemsRecovered] =
    await Promise.all([
      prisma.saveEvent.count({
        where: { shopDomain, kind: "save", createdAt: { gte: since } },
      }),
      prisma.saveEvent.count({
        where: { shopDomain, kind: "recovered_purchase", createdAt: { gte: since } },
      }),
      prisma.savedItem.count({
        where: { shopDomain, removedAt: null },
      }),
      prisma.savedItem.count({
        where: { shopDomain, recoveredAt: { not: null } },
      }),
    ]);

  const recoveryRate =
    savedItemsCount > 0
      ? Math.round((savedItemsRecovered / (savedItemsRecovered + savedItemsCount)) * 100)
      : 0;

  return json({
    shopDomain,
    metrics: {
      savesLast30,
      recoveriesLast30,
      savedItemsCount,
      recoveryRate,
    },
  });
};

export default function Index() {
  const { metrics, shopDomain } = useLoaderData();

  return (
    <Page title="Fits" subtitle={`Saved intent for ${shopDomain}`}>
      <Layout>
        <Layout.Section>
          <InlineGrid columns={{ xs: 1, sm: 2, md: 4 }} gap="400">
            <MetricCard label="Saves (last 30d)" value={metrics.savesLast30} />
            <MetricCard label="Recoveries (last 30d)" value={metrics.recoveriesLast30} />
            <MetricCard label="Active saved items" value={metrics.savedItemsCount} />
            <MetricCard label="Recovery rate" value={`${metrics.recoveryRate}%`} />
          </InlineGrid>
        </Layout.Section>

        <Layout.Section>
          <Card>
            <BlockStack gap="300">
              <Text as="h2" variant="headingMd">Get Fits live on your storefront</Text>
              <Text as="p" tone="subdued">
                Add the Fits save block to your theme to start capturing saved
                intent. Open your theme editor → Add block → search for "Fits".
              </Text>
              <Link
                url={`https://${shopDomain}/admin/themes/current/editor`}
                target="_blank"
              >
                Open theme editor
              </Link>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card>
            <BlockStack gap="300">
              <Text as="h2" variant="headingMd">How Fits attributes recoveries</Text>
              <Text as="p" tone="subdued">
                When a shopper saves an item, Fits stores a (customer × variant)
                pair. If that variant later appears in any order from that
                customer, the save is marked recovered and counted toward your
                recovery rate. We rely on the <code>orders/create</code> webhook
                — no theme code required.
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

function MetricCard({ label, value }) {
  return (
    <Card>
      <BlockStack gap="100">
        <Text as="p" tone="subdued" variant="bodySm">{label}</Text>
        <Text as="p" variant="heading2xl">{value}</Text>
      </BlockStack>
    </Card>
  );
}
