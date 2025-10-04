import React from "react";
import { Modal, Text } from "@shopify/polaris";

export default function ViewGeneratedImagesModal({ open, onClose, images = [] }) {
  return (
    <Modal open={open} onClose={onClose} title="Generated Images">
      <Modal.Section>
        {images.length === 0 ? (
          <Text>No images generated yet</Text>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img.url}
                alt={`Generated ${idx}`}
                style={{ width: 150, margin: 4, borderRadius: 4 }}
              />
            ))}
          </div>
        )}
      </Modal.Section>
    </Modal>
  );
}
