import { useEffect, useState } from "react";
import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Modal, Text } from "@shopify/polaris";
import { prisma } from "~/lib/prisma";

export const loader= async ({ request }) => {
  const url = new URL(request.url);
  const productId = url.searchParams.get("productId");

  if (!productId) {
    return json({ results: [] });
  }

  const generations = await prisma.generation.findMany({
    where: { productId, generationStatus: "COMPLETED" },
    include: { results: true },
  });

  const results = generations.flatMap((g) =>
    g.results.map((r) => ({
      outputImage: r.outputImage, // JSON { url: "..." }
    }))
  );

  return json({ results });
};

export default function ViewGeneratedImagesModal({ open, onClose, productId }) {
  const [results, setResults] = useState([]);
  const loaderData = useLoaderData();

  useEffect(() => {
    if (loaderData?.results) setResults(loaderData.results);
  }, [loaderData]);

  return (
    <Modal open={open} onClose={onClose} title="Generated Images">
      <Modal.Section>
        {results.length === 0 ? (
          <Text>No images generated yet</Text>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {results.map((img, idx) => (
              <img
                key={idx}
                src={img.outputImage.url}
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
