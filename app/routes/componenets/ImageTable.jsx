import React, { useState } from "react";
import {
  Card,
  IndexTable,
  Text,
  Badge,
  Button,
  Tooltip,
  InlineStack,
} from "@shopify/polaris";
import { viewIcon } from "../utils/View";
import { regenerateIcon } from "../utils/Regenerate";
import { generateIcon } from "../utils/Generate";
import GenerateImageModal from "./GenerateImageModal";
import ViewGeneratedImagesModal from "./ViewGeneratedImagesModal";

export default function ImageTable({ products, shopId, productProgress, onProgressChange }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [viewImagesOpen, setViewImagesOpen] = useState(false);
  const [generationResults, setGenerationResults] = useState([]);

  // --- Handle Image Generation 
  const handleGenerateClick = (product) => {
    setSelectedProduct(product);
    setGenerateModalOpen(true);
    onProgressChange(product.id, "In Progress"); // optimistic UI
  };

  // --- Handle View Generated Images ---
  const handleViewClick = async (product) => {
    setSelectedProduct(product);
    try {
   const res = await fetch(`/app/generated/${encodeURIComponent(product.id)}`);
      const data = await res.json();
      setGenerationResults(data.results || []);
      setViewImagesOpen(true);
    } catch (err) {
      console.error("Failed to fetch generated images", err);
      setGenerationResults([]);
      setViewImagesOpen(true);
    }
  };

  // --- Progress Badge ---
  const getProgressBadge = (progress) => {
    switch (progress) {
      case "Completed":
        return { tone: "success" };
      case "In Progress":
        return { tone: "info" };
      case "Failed":
        return { tone: "critical" };
      default:
        return { tone: "new" };
    }
  };

  // --- Action Button Config ---
  const getActionConfig = (progress) => {
    switch (progress) {
      case "Completed":
        return { icon: regenerateIcon, tooltip: "Regenerate Images", disabled: false };
      case "In Progress":
        return { icon: regenerateIcon, tooltip: "Wait until current generation is done", disabled: true };
      case "Failed":
        return { icon: regenerateIcon, tooltip: "Generation Failed", disabled: true };
      default:
        return { icon: generateIcon, tooltip: "Generate Images", disabled: false };
    }
  };

  return (
    <>
      <Card>
        <IndexTable
          resourceName={{ singular: "product", plural: "products" }}
          itemCount={products.length}
          selectable={false}
          headings={[
            { title: "Product" },
            { title: "Images" },
            { title: "Status" },
            { title: "Inventory" },
            { title: "Progress" },
            { title: "Action" },
          ]}
        >
          {products.map((product, index) => {
            const progress = productProgress[product.id] || product.progress;
            const isViewable = progress === "Completed";
            const actionConfig = getActionConfig(progress);

            return (
              <IndexTable.Row id={product.id} key={product.id} position={index}>
                <IndexTable.Cell>
                  <InlineStack gap="200" blockAlign="center">
                    <img
                      src={product.images[0]?.url || "/placeholder.png"}
                      alt={product.title}
                      width={40}
                      height={40}
                      style={{ borderRadius: "6px", objectFit: "cover" }}
                    />
                    <Text>{product.title}</Text>
                  </InlineStack>
                </IndexTable.Cell>

                <IndexTable.Cell>{product.images.length} Images</IndexTable.Cell>
                <IndexTable.Cell>
                  <Badge
                    tone={
                      product.status === "ACTIVE"
                        ? "success"
                        : product.status === "ARCHIVED"
                        ? "info"
                        : "new"
                    }
                  >
                    {product.status}
                  </Badge>
                </IndexTable.Cell>
                <IndexTable.Cell>{product.inventory}</IndexTable.Cell>
                <IndexTable.Cell>
                  <Badge {...getProgressBadge(progress)}>{progress}</Badge>
                </IndexTable.Cell>

                <IndexTable.Cell>
                  <InlineStack gap="200">
                    <Tooltip content={isViewable ? "View Images" : "Not available"}>
                      <Button
                        icon={viewIcon}
                        disabled={!isViewable}
                        variant="tertiary"
                        onClick={() => handleViewClick(product)}
                      />
                    </Tooltip>

                    <Tooltip content={actionConfig.tooltip}>
                      <Button
                        icon={actionConfig.icon}
                        disabled={actionConfig.disabled}
                        variant="tertiary"
                        onClick={() => handleGenerateClick(product)}
                      />
                    </Tooltip>
                  </InlineStack>
                </IndexTable.Cell>
              </IndexTable.Row>
            );
          })}
        </IndexTable>
      </Card>

      {/* --- Generate Modal --- */}
      {generateModalOpen && selectedProduct && (
        <GenerateImageModal
          open={generateModalOpen}
          onClose={() => setGenerateModalOpen(false)}
          product={selectedProduct}
          shopId={shopId}
          onProgressChange={onProgressChange}
        />
      )}

      {/* --- View Generated Images Modal --- */}
      {viewImagesOpen && selectedProduct && (
        <ViewGeneratedImagesModal
          open={viewImagesOpen}
          onClose={() => setViewImagesOpen(false)}
          images={generationResults}
        />
      )}
    </>
  );
}
