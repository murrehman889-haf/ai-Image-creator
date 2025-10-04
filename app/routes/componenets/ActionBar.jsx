import React, { useState, useCallback } from "react";
import { LegacyCard, Tabs } from "@shopify/polaris";
import ImageTable from "./ImageTable";
import PaginationSection from "./PaginationSection";

export default function ActionBar({ products, currentPage, totalPages, onPageChange, shop }) {
  const [selected, setSelected] = useState(0);

  // ✅ Track dynamic progress per product
  const [productProgress, setProductProgress] = useState(
    products.reduce((acc, p) => ({ ...acc, [p.id]: p.progress }), {})
  );

  const handleTabChange = useCallback((selectedTabIndex) => setSelected(selectedTabIndex), []);

  const tabs = [
    { id: "generate-videos", content: "Generate All Videos", panelID: "generate-videos-panel" },
    { id: "view-videos", content: "View All Videos", panelID: "view-videos-panel" },
  ];

  // ✅ Callback to update progress dynamically
  const onProgressChange = (productId, newProgress) => {
    setProductProgress((prev) => ({ ...prev, [productId]: newProgress }));
  };

  return (
    <LegacyCard>
      <Tabs tabs={tabs} selected={selected} onSelect={handleTabChange}>
        <LegacyCard.Section title={tabs[selected].content}>
          {selected === 0 && (
            <>
              <ImageTable
                products={products}
                shopId={shop}
                productProgress={productProgress}
                onProgressChange={onProgressChange}
              />
              <PaginationSection
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
              />
            </>
          )}
          {selected === 1 && (
            <p style={{ padding: "16px" }}>Here you can show past generated videos.</p>
          )}
        </LegacyCard.Section>
      </Tabs>
    </LegacyCard>
  );
}
