// queue.js
import { Queue } from "bullmq";

export const imageQueue = new Queue("image-task", {
  connection: { host: "127.0.0.1", port: 6379 },
});
