// routes/generate.js
import { json } from "@remix-run/node";
import prisma from "../db.server";
import { imageQueue } from "./Backend/queue";

export const action = async ({ request }) => {
  try {
    const body = await request.json();
    const { prompt, image_input, productId, shopId } = body;

    if (!image_input || image_input.length === 0) {
      return json({ error: "At least one image is required" }, { status: 400 });
    }

    if (!shopId) {
      return json({ error: "shopId is required" }, { status: 400 });
    }

    // 🔹 Verify shop exists in DB
    const shopRecord = await prisma.shop.findUnique({
      where: { myshopifyDomain: shopId },
    });

    if (!shopRecord) {
      return json({ error: "Shop not found in DB", shopId }, { status: 404 });
    }

    // 🔹 Create generation record ✅ solved: store in variable
    const generation = await prisma.generation.create({
      data: {
        prompt,
        productId,
        inputImage: image_input, // ✅ fixed reference
        generationStatus: "PENDING",
        jobStatus: "QUEUED",
        shop: { connect: { myshopifyDomain: shopId } }, // ✅ correct FK
      },
    });
   console.log("pushing in queue")
    // 🔹 Queue image generation job ✅ solved: now using `generation.id`
    const job = await imageQueue.add("image-task", {
      generationId: generation.id,
      prompt,
      image_input,
    });
console.log("pushed in queue")
    // 🔹 Save jobId back into generation ✅ solved: using `generation.id`
    await prisma.generation.update({
      where: { id: generation.id },
      data: { jobId: job.id },
    });
console.log("saved in db")
    return json({ id: generation.id, status: "PENDING" });
  } catch (err) {
    console.error("❌ Error in /generate:", err);
    return json(
      { error: "Image generation failed", details: String(err) },
      { status: 500 }
    );
  }
};
