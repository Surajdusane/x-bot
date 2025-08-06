import { Hono } from "hono";
import { postsTable } from "./db/schema.js";
import { db } from "./db/index.js";
import { generateThread } from "./lib/generate-thread.js";
import { postTwitterThread, TwitterConfig } from "./lib/x-post.js";
import { eq } from "drizzle-orm";

const app = new Hono();

app.get("/", async (c) => {
  c.json({ status: "OK" });
});

app.get("/start", async (c) => {
  const [rawPost] = await db.select().from(postsTable).limit(1);

  const story = rawPost.title + " " + rawPost.postText;

  try {
    const thread = await generateThread(story);
    console.log("Thread generated successfully!");

    if (thread.thread.length > 0) {
      const config: TwitterConfig = {
        appKey: process.env.appKey!,
        appSecret: process.env.appSecret!,
        accessToken: process.env.accessToken!,
        accessSecret: process.env.accessSecret!,
      };
      try {
        const results = await postTwitterThread(thread.thread, config);

        if (results.length > 0) {
          await db.delete(postsTable).where(eq(postsTable.id, rawPost.id));
        }
        return c.json({ status: "Thread posted successfully!" });
      } catch (error) {
        c.json({ status: "Failed to post thread:" });
      }
    }
  } catch (error) {
    c.json({ status: "Error generating thread" });
  }
});

export default app;
