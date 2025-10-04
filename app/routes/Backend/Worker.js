// worker.js
import "dotenv/config";
import { Worker } from "bullmq";
import Replicate from "replicate";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const worker = new Worker(
  "image-task",
  async (job) => {
    console.log("👨‍🍳 Processing job:", job.id, job.data);

    const { generationId, prompt, image_input } = job.data;

    // Mark as processing
    await prisma.generation.update({
      where: { id: generationId },
      data: { generationStatus: "PROCESSING", jobStatus: "RUNNING" },
    });

    try {
      // Call Replicate
      const prediction = await replicate.predictions.create({
        model: "google/nano-banana",
        input: { prompt, image_input },
      });

      // Poll until done
      let finalPrediction = prediction;
      while (
        finalPrediction.status === "starting" ||
        finalPrediction.status === "processing"
      ) {
        await new Promise((r) => setTimeout(r, 2000));
        finalPrediction = await replicate.predictions.get(prediction.id);
      }

      if (finalPrediction.status === "succeeded") {
        for (const imgUrl of finalPrediction.output) {
      for (const imgUrl of finalPrediction.output) {
  await prisma.result.create({
    data: {
      generationId,
      outputImage: imgUrl, 
    },
  });
}
        }
        await prisma.generation.update({
          where: { id: generationId },
          data: {
            generationStatus: "COMPLETED",
            jobStatus: "SUCCEEDED",
          },
        });

        return { success: true };
      } else {
        throw new Error(finalPrediction.error || "Generation failed");
      }
    } catch (err) {
      console.error("❌ Job failed:", err.message);

      await prisma.generation.update({
        where: { id: generationId },
        data: {
          generationStatus: "FAILED",
          jobStatus: "FAILED",
          error: { message: err.message },
        },
      });

      throw err;
    }
  },
  { connection: { host: "127.0.0.1", port: 6379 } }
);

worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job.id} failed:`, err.message);
});
