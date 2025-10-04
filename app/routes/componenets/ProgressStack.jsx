import React, { useState } from "react";
import {
  Card,
  Text,
  BlockStack,
  Button,
  ProgressBar,
  InlineStack,
} from "@shopify/polaris";

export default function ProgressStack({ planUsed, planLimit }) {
  const planPercent = (planUsed / planLimit) * 100;

  return (
    <Card>
      <BlockStack gap="200">
        <BlockStack gap="050">
        <InlineStack align="space-between" blockAlign="center">
            <Text as="span" variant="headingMd">
              Current Plan: Explorer – {planLimit} AI Videos / Month
            </Text>
          <Button size="slim">Upgrade your plan</Button>
        </InlineStack>
         
            <Text as="span" variant="bodyLg" tone="subdued" alignment="start">
              {planUsed}/{planLimit} Videos
            </Text>
          </BlockStack>
       <ProgressBar
          progress={planPercent}
          tone="success" 
          size="small"   
        />
      </BlockStack>

     
    </Card>
  );
}
