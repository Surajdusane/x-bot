import { integer, pgTable, serial, text } from "drizzle-orm/pg-core";

export const postsTable = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title"),
  postText: text("postText"),
  score: integer("score"),
});

export const schema = {postsTable}