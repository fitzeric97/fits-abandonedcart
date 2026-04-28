import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import {
  Badge,
  Card,
  IndexTable,
  Page,
  Text,
  Thumbnail,
  useIndexResourceState,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const items = await prisma.savedItem.findMany({
    where: { shopDomain: session.shop, removedAt: null },
    orderBy: { savedAt: "desc" },
    take: 200,
  });
  return json({ items });
};

export default function Saves() {
  const { items } = useLoaderData();

  const resourceName = { singular: "saved item", plural: "saved items" };
  const { selectedResources, allResourcesSelected, handleSelectionChange } =
    useIndexResourceState(items);

  const rows = items.map((item, idx) => (
    <IndexTable.Row
      id={item.id}
      key={item.id}
      selected={selectedResources.includes(item.id)}
      position={idx}
    >
      <IndexTable.Cell>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {item.productImage ? (
            <Thumbnail source={item.productImage} alt={item.productTitle} size="small" />
          ) : null}
          <Text as="span" variant="bodyMd">{item.productTitle}</Text>
        </div>
      </IndexTable.Cell>
      <IndexTable.Cell>{item.customerEmail || item.customerKey.slice(0, 12) + "…"}</IndexTable.Cell>
      <IndexTable.Cell>{new Date(item.savedAt).toLocaleDateString()}</IndexTable.Cell>
      <IndexTable.Cell>
        {item.recoveredAt ? (
          <Badge tone="success">Recovered</Badge>
        ) : (
          <Badge>Active</Badge>
        )}
      </IndexTable.Cell>
    </IndexTable.Row>
  ));

  return (
    <Page title="Saved items">
      <Card padding="0">
        <IndexTable
          resourceName={resourceName}
          itemCount={items.length}
          selectedItemsCount={allResourcesSelected ? "All" : selectedResources.length}
          onSelectionChange={handleSelectionChange}
          headings={[
            { title: "Product" },
            { title: "Customer" },
            { title: "Saved" },
            { title: "Status" },
          ]}
        >
          {rows}
        </IndexTable>
      </Card>
    </Page>
  );
}
