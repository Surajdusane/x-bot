import { postsTable } from "./db/schema.js";  // adjust the path to your schema file
import { db } from "./db/index.js";
import * as fs from 'fs';

const jsonData = JSON.parse(fs.readFileSync('./output.json', 'utf8'));

const main = async () => {

  const postsToInsert = jsonData
  .filter((item: { Score: string }) => parseInt(item.Score, 10) > 10)
  .map((item: { "Title": string; "Post Text": string; "Score": string }) => ({
    title: item["Title"],
    postText: item["Post Text"],
    score: parseInt(item["Score"], 10),
  }));

  await db.insert(postsTable).values(postsToInsert);

  console.log("✅ Seed data inserted successfully.");
};

main().catch((err) => {
  console.error("❌ Error seeding database:", err);
});
