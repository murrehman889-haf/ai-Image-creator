// routes/status.$id.js
import { json } from "@remix-run/node";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const loader = async ({ params }) => {
  try {
    console.log("coming in prediction in try block")
    const generation = await prisma.generation.findUnique({
      where: { id: params.id },
      include: { results: true },
    });

    if (!generation) {
      return json({ error: "Not found" }, { status: 404 });
    }

    return json(generation);
  } catch (err) {
    console.error("❌ Error fetching status:", err.message);
    return json(
      { error: "Failed to fetch status", details: err.message },
      { status: 500 }
    );
  }
};
