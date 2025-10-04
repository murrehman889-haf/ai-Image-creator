import {
  Modal, Text, BlockStack, InlineStack, Image, TextField, Box, Thumbnail, Pagination, Spinner, Toast
} from "@shopify/polaris";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startPrediction, resetPrediction } from "../Redux/predictionReducer";
import { useQuery } from "@tanstack/react-query";
import api from "../Axios/axios";

export default function GenerateImageModal({ open, onClose, product, shopId, onProgressChange }) {
  const dispatch = useDispatch();
  const { id: predictionId, status, loading } = useSelector(state => state.prediction);
  const [selectedImages, setSelectedImages] = useState([]);
  const [prompt, setPrompt] = useState("Please modify this image");
  const [currentPage, setCurrentPage] = useState(0);

  const imagesPerPage = 7;

  const { data: generatedImagesRaw } = useQuery({
    queryKey: ["prediction", predictionId],
    queryFn: async () => {
      const res = await api.get(`/prediction/${predictionId}`);
      return res.data;
    },
    enabled: !!predictionId,
    refetchInterval: (data) => data?.status === "PENDING" || data?.status === "PROCESSING" ? 2000 : false,
    refetchIntervalInBackground: true
  });

  const handleImageSelect = (img) => {
    setSelectedImages(prev =>
      prev.some(i => i.id === img.id) ? prev.filter(i => i.id !== img.id) : [...prev, img]
    );
  };

  const isSelected = (img) => selectedImages.some(i => i.id === img.id);
  const startIndex = currentPage * imagesPerPage;
  const endIndex = startIndex + imagesPerPage;
  const paginatedImages = product.images.slice(startIndex, endIndex);

  const handlePrev = () => currentPage > 0 && setCurrentPage(prev => prev - 1);
  const handleNext = () => endIndex < product.images.length && setCurrentPage(prev => prev + 1);

  const handleGenerate = async () => {
    if (!selectedImages.length) return alert("Select at least one image.");
    dispatch(resetPrediction());
    dispatch(startPrediction({
      prompt,
      image_input: selectedImages.map(img => img.url),
      productId: product.id,
      shopId
    }));
    onProgressChange(product.id, "In Progress"); // Update progress optimistically
  };

  return (
    <Modal
      open={open}
      onClose={() => { dispatch(resetPrediction()); onClose(); }}
      title="Make AI Images"
      primaryAction={{
        content: "Generate AI Images",
        onAction: handleGenerate,
        disabled: loading || !selectedImages.length,
      }}
      secondaryActions={[{ content: "Cancel", onAction: onClose }]}
      large
    >
      <Modal.Section>
        <BlockStack gap="500">
          {/* Product Images */}
          <BlockStack gap="200">
            <Text alignment="start">Select Product Images</Text>
            <InlineStack gap="200" wrap={false}>
              {paginatedImages.map((img, idx) => (
                <Box
                  key={idx}
                  onClick={() => handleImageSelect(img)}
                  style={{
                    position: "relative",
                    border: isSelected(img) ? "3px solid #008060" : "1px solid #ddd",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  <Thumbnail source={img.url} alt={img.altText} size="large" />
                  {isSelected(img) && (
                    <Box style={{
                      position: "absolute",
                      top: 0, right: 0,
                      background: "#008060", color: "white",
                      padding: "2px 5px", borderRadius: "0 8px 0 8px",
                      fontSize: "12px"
                    }}>Selected</Box>
                  )}
                </Box>
              ))}
            </InlineStack>
          </BlockStack>

          {/* Prompt */}
          <TextField
            label="Prompt"
            value={prompt}
            onChange={setPrompt}
            multiline={3}
          />
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}
