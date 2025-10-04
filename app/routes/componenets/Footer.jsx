import { Box, InlineStack, Text, Image } from "@shopify/polaris";
import React, { useState } from "react";
export default function Footer() {
  return (
    <Box
      as="footer"
      borderBlockStart="divider"
      padding="200"
    >
      <InlineStack align="space-between" blockAlign="center" width="100%">
        <InlineStack gap="100" blockAlign="center">
          <Box
            as="div"
            style={{ borderRadius: "8px", overflow: "hidden", width: "70%" }}
          >
            <Image
              source="/image8.png"
              alt="logo"
              width="100%" // takes 100% of its container (the Box with 70%)
            />
          </Box>
        </InlineStack>

        <Text as="span" variant="bodySm" tone="subdued">
          Copyright © 2025 | Storeware | Version 12.0.0
        </Text>
      </InlineStack>
    </Box>
  );
}
