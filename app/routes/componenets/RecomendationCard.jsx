import {
  Card,
  Box,
  InlineStack,
  Pagination,
} from "@shopify/polaris";
import { useState } from "react";
import RecommendationSubcard from './RecommendationSubcard';

export default function RecommendationCard() {
  const data = [
    {
      img: '/image3.png',
      title: "BetterDocs for Shopify – Advanced Knowledge Base App",
      description:
        "Boost customer satisfaction with an efficient AI-enhanced knowledge base & FAQ system. Build smart documentation and reduce support load effortlessly.",
      list: [
        "Create high-performing docs & FAQs with Magic AI AutoWrite",
        "Enable Live Chat & Instant Answers for seamless customer support",
        "Customize your knowledge base with intuitive design options",
        "Track performance with in-depth analytics",
      ],
    },
    {
      img: '/image4.png',
      title: "EasyFlow Product Options",
      description:
        "EasyFlow is a Shopify app designed to enhance product customization and streamline the management of product options for online stores.",
      list: [
        "Allows customers to personalize products with text, images, and more",
        "Dynamically shows or hides options based on customer selections",
        "Customers can upload files for personalized products",
        "Centralized management of all product options and variants",
      ],
    },
    {
      img: '/image5.png',
      title: "StoreFAQ-Product FAQ Builder",
      description:
        "Create FAQ pages or build individual product FAQS with AI to reduce support tickets and improve the customer experience.",
      list: [
        "Use the advanced Al Autowrite feature for writing FAQs instantly",
        "Design the FAQ page with various customizations",
        "Drag & drop to add the StoreFAQ App block anywhere on a page",
        "Export or import FAQs without any hassle",
      ],
    },
    {
      img: '/image6.png',
      title: "TrustSync - Review Collection App",
      description:
        "Boost your business reputation by collecting reviews for Google Review, Trustpilot, Etsy & more while filtering out negative ratings.",
      list: [
        "Collect customers' reviews via review collection emails ",
        "Auto-publish reviews on popular platforms",
        "Review Settings & Email Configurations",
        "Manage Negative Feedback while filtering out low ratings",
      ],
    },
    {
      img: '/image7.png',
      title: "StoreSEO - AI SEO Agent",
      description:
        "StoreSEO is an AI-powered Shopify app to boost your store’s search engine rankings and organic traffic through AI SEO optimization.",
      list: [
        "Improve ranking in search engines with Product SEO Optimizer & Blog SEO.",
        "Generate meta title, description, and tag with AI.",
        "AI Image Optimizer, Resizer Compressor and boost page speed & alt text image.",
        "Local SEO updates, Schema markup, Sitemaps & LLMs.txt for organic ranking boost",
      ],
    },
  ];

  // Keep track of which item is being shown
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <Card>
      <Box>
        {/* Pass current data to subcard */}
        <RecommendationSubcard data={data[currentIndex]} />

        <Box paddingBlockStart="300" width="100%">
          <InlineStack align="end" width="100%">
            <Pagination
              hasPrevious={currentIndex > 0}
              onPrevious={() =>
                setCurrentIndex((prev) => Math.max(prev - 1, 0))
              }
              hasNext={currentIndex < data.length - 1}
              onNext={() =>
                setCurrentIndex((prev) =>
                  Math.min(prev + 1, data.length - 1)
                )
              }
            />
          </InlineStack>
        </Box>
      </Box>
    </Card>
  );
}
