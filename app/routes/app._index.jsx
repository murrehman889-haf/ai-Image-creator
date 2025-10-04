import { Page, Layout, Text, BlockStack, Box, InlineStack, Image } from "@shopify/polaris";
import ResourcesSection from './componenets/ResourcesSection';
import ImageStack from "./componenets/ImageStack";
import RecomendationCard from './componenets/RecomendationCard';
import ProgressStack from "./componenets/ProgressStack";
import Footer from "./componenets/Footer";
// app/routes/_index.jsx (your homepage route)
import { json } from "@remix-run/node";
import prisma from "../db.server";
import { syncShopFromSession } from "../services/shop.server";


export async function loader() {
  // get the latest session (or filter by shop if needed)
  const session = await prisma.session.findFirst({
    orderBy: { expires: "desc" }, // latest session
  });

  if (session) {
    await syncShopFromSession(session.id);
  }

  return json({ message: "Homepage loaded, shop synced!" });
}


export default function Dashboard() {
  return (
    <Page>
      <Box
        as="div"
        style={{
          position: "fixed",
          top: "15px",
          left: "60px",
          borderRadius: "8px",
          zIndex: 1000,
        }}
      >
        <Image
          source="/logoimage.png"
          alt="logo"
          width={60}   // you can adjust as needed
        />
      </Box>

      <Box padding="400" marginBlockEnd="500">
        <BlockStack gap="100">
          <Text variant="headingLg" alignment="start">
            Welcome to Vidify
          </Text>
          <Text variant="bodyMd" tone="subdued" alignment="start">
            Enhance your video creation with the power of AI
          </Text>
        </BlockStack>
      </Box>

      <Layout>
        <Layout.Section>
          <ProgressStack planUsed={30} planLimit={40} />
        </Layout.Section>

        <Layout.Section>
          <ImageStack
            img_source={'/image.png'}
            title="Generate Stunning AI-Videos from Product Images"
            description="Turn your product images into scroll-stopping marketing videos in seconds. 
            Just upload images; we'll add dynamic animations and effects for a high-converting result."
            btnText="Generate AI Video"
          />
        </Layout.Section>

        <Layout.Section>
          <ResourcesSection />
        </Layout.Section>

        <Layout.Section>
          <ImageStack
            img_source={'/image2.png'}
            title="Want to schedule a call?"
            description="We have marketing experts ready to help build your video marketing strategy and guide you 
            in scaling your store with video. Want to book a one-to-one session? It's FREE!"
            btnText="Talk to Vidify Expert"
          />
        </Layout.Section>

        <Layout.Section>
          <RecomendationCard />
        </Layout.Section>

        <Layout.Section>
          <Footer />
        </Layout.Section>
      </Layout>
    </Page>
  );
}
