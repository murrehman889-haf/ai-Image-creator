import { Text, Icon, Box, BlockStack, InlineStack,Card } from "@shopify/polaris";
import { documentIcon } from "../utils/svgicons";
import { walkthroughtIcon } from "../utils/walkthrough";
import { supportIcon } from "../utils/support";
import ResourceItemCard from './ViewGeneratedImagesModal';
export default function ResourcesSection() {
  const resources = [
    {
      id: 1,
      icon: documentIcon,
      title: "Documentation",
      description:
        "Read our step-by-step guidelines to explore and master every Vidify feature.",
    },
    {
      id: 2,
      icon: supportIcon,
      title: "Support",
      description:
        "Our team is always ready to help reach out anytime to solve any issue.",
    },
    {
      id: 3,
      icon: walkthroughtIcon,
      title: "Vidify Walkthrough",
      description:
        "Book a session with our experts and learn how to get the most out of Vidify.",
    },
  ];

  return (
   <Box
  style={{
    backgroundColor: "#eeebebff", 
    border: "1px solid #e0e0e0",
    padding: "2rem",          
    borderRadius: "8px",       
  }}
>
      <BlockStack gap="300">
        {/* Header */}
        <BlockStack gap="050">
          <Text as="span" variant="headingMd" alignment="start">
            Drive More Sales with Vidify AI Product Videos
          </Text>
          <Text as="span" variant="bodyMd" alignment="start">
            Transform product marketing & your brand presence with stunning videos.
          </Text>
        </BlockStack>

        {/* Resource Items */}
        <BlockStack gap="300">
          {resources.map((resource) => (
            <ResourceItemCard
              key={resource.id}
              id={resource.id}
              icon={resource.icon}
              title={resource.title}
              description={resource.description}
            />
          ))}
        </BlockStack>
      </BlockStack>
    </Box>
  );
}