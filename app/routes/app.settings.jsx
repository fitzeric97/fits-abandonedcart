import { json, redirect } from "@remix-run/node";
import { Form, useLoaderData, useNavigation } from "@remix-run/react";
import {
  BlockStack,
  Button,
  Card,
  FormLayout,
  Layout,
  Page,
  Select,
  Text,
  TextField,
} from "@shopify/polaris";
import { useState } from "react";
import { authenticate } from "../shopify.server.js";
import prisma from "../db.server.js";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shop = await prisma.shop.upsert({
    where: { domain: session.shop },
    update: {},
    create: { domain: session.shop },
  });
  return json({ shop });
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  await prisma.shop.update({
    where: { domain: session.shop },
    data: {
      buttonLabel: String(formData.get("buttonLabel") || "Save for later"),
      buttonStyle: String(formData.get("buttonStyle") || "outline"),
      rewardCopy: String(formData.get("rewardCopy") || "") || null,
    },
  });
  return redirect("/app/settings?saved=1");
};

export default function Settings() {
  const { shop } = useLoaderData();
  const navigation = useNavigation();
  const [label, setLabel] = useState(shop.buttonLabel);
  const [style, setStyle] = useState(shop.buttonStyle);
  const [reward, setReward] = useState(shop.rewardCopy ?? "");

  return (
    <Page title="Settings">
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <Text as="h2" variant="headingMd">Save button</Text>
              <Form method="post">
                <FormLayout>
                  <TextField
                    label="Button label"
                    name="buttonLabel"
                    value={label}
                    onChange={setLabel}
                    autoComplete="off"
                  />
                  <Select
                    label="Button style"
                    name="buttonStyle"
                    options={[
                      { label: "Outline", value: "outline" },
                      { label: "Solid", value: "solid" },
                      { label: "Minimal (text-only)", value: "minimal" },
                    ]}
                    value={style}
                    onChange={setStyle}
                  />
                  <TextField
                    label="Reward copy (optional)"
                    name="rewardCopy"
                    value={reward}
                    onChange={setReward}
                    helpText='Shown under the button — e.g. "Get 10% off when you save 3 items"'
                    autoComplete="off"
                  />
                  <Button submit loading={navigation.state === "submitting"}>
                    Save changes
                  </Button>
                </FormLayout>
              </Form>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
