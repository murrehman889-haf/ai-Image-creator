import { Pagination, Card, InlineStack } from "@shopify/polaris";
import React, { useState } from "react";
export default function PaginationSection({ currentPage, totalPages, onPageChange }) {
  return (
    <Card>
      <InlineStack align="center">
        <Pagination
          label={`${currentPage} of ${totalPages} Pages`}
          hasPrevious={currentPage > 1}
          onPrevious={() => onPageChange(currentPage - 1)}
          hasNext={currentPage < totalPages}
          onNext={() => onPageChange(currentPage + 1)}
        />
      </InlineStack>
    </Card>
  );
}
