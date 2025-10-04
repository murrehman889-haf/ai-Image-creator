import { MediaCard, Image, Box } from "@shopify/polaris";

export default function ImageStack({ img_source, title, description, btnText }) {
  return (
    <MediaCard
      title={title}
      primaryAction={{
        content: btnText,
        onAction: () => {},
      }}
      description={description}
      popoverActions={[{ content: "Dismiss", onAction: () => {} }]}
    >
      <Box
        as="div"
        style={{
          width: "100%",
          height: "150px", 
          overflow: "hidden",
          borderRadius: "8px",
        }}
      >
        <Image
          alt={title}
          source={img_source}
          width="100%"
          style={{
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </Box>
    </MediaCard>
  );
}
