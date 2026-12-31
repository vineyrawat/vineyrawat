import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"writing">;

// Drafts are listed in `astro dev` but left out of production builds.
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("writing", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postPath = (post: Post) => `/writing/${post.id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
