import {
  Card,
  Grid,
  BlockStack,
  Text,
  InlineStack,
  Button,
  Box,
  List,
  Image,
} from "@shopify/polaris";
import { menuIcon } from "../utils/menu";

export default function RecommendationSubcard({ data }) {
  return (
    <Card>
      <Box paddingBlockEnd="300" width="100%">
        <InlineStack align="space-between" blockAlign="center" width="100%">
          <Text variant="headingMd">Other apps from Storeware</Text>
          <Button variant="tertiary" icon={menuIcon} />
        </InlineStack>
      </Box>

      <Grid columns={{ xs: 1, sm: 1, md: 2, lg: 5, xl: 7 }}>
        {/* Image */}
        <Grid.Cell columnSpan={{ xs: 1, md: 1, sm: 1, lg: 2, xl: 3 }}>
          <Image
            source={data.img}
            alt={data.title}
            style={{
              width: "100%",
              borderRadius: "8px",
              objectFit: "cover",
            }}
          />
        </Grid.Cell>

        {/* Content */}
        <Grid.Cell columnSpan={{ xs: 1, sm: 1, md: 1, lg: 3, xl: 4 }}>
          <BlockStack gap="200" align="start">
            <Text variant="headingMd" alignment="start">
              {data.title}
            </Text>

            <Text variant="bodyMd" tone="subdued" alignment="start">
              {data.description}
            </Text>
          </BlockStack>

          <List type="bullet">
            {data.list.map((item, index) => (
              <InlineStack align="start" key={index}>
                <List.Item>{item}</List.Item>
              </InlineStack>
            ))}
          </List>

          <InlineStack align="start">
            <Button>Get started</Button>
          </InlineStack>
        </Grid.Cell>
      </Grid>
    </Card>
  );
}
