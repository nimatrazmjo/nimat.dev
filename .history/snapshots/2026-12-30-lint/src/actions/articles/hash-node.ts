"use server";
import type { HashNode } from "@/types/hashnode.type";

const FEED_URL = "https://razmjo.hashnode.dev/rss.xml";

/** Every text field in a Hashnode feed is one CDATA block, except link and pubDate. */
const readTag = (item: string, tag: string): string =>
  new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([^]*?)(?:\\]\\]>)?</${tag}>`).exec(item)?.[1].trim() ?? "";

/**
 * Reads the public RSS feed: Hashnode's GraphQL API needs a paid plan since May 2026.
 * Not through rss2json, like the other sources: it refuses several feeds at once.
 */
export const hashNodeBlogs = async (): Promise<(HashNode & { tags: { name: string }[] })[]> => {
  const response = await fetch(FEED_URL, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch Hashnode feed: ${response.status}`);
  }

  // The article body can hold any markup, so drop it before reading the tags.
  const feed = (await response.text()).replace(/<content:encoded>[^]*?<\/content:encoded>/g, "");
  const items = feed.match(/<item>[^]*?<\/item>/g);
  if (!items) {
    throw new Error("Hashnode feed has no articles");
  }

  return items.map((item) => {
    const url = readTag(item, "link");
    const brief = readTag(item, "description");
    return {
      title: readTag(item, "title"),
      slug: url.split("/").pop() ?? "",
      brief,
      subtitle: "",
      url,
      coverImage: { url: /<enclosure[^>]+url="([^"]+)"/.exec(item)?.[1] ?? "" },
      views: 0,
      publishedAt: readTag(item, "pubDate"),
      reactionCount: 0,
      content: "",
      tags: (item.match(/<category>[^]*?<\/category>/g) ?? []).map((tag) => ({
        name: readTag(tag, "category"),
      })),
    };
  });
};
