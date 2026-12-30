"use server";
import type { Rss2Json, SourceArticle } from "@/types/source-article.type";

export const substackBlogs = async (
  substackUsername: string
): Promise<SourceArticle[]> => {
  const response = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=https://${substackUsername}.substack.com/feed`,
    { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Substack feed: ${response.statusText}`);
  }

  const data: Rss2Json = await response.json();

  const formattedData =
    data.items?.map((item) => {
      // Extract brief from description (Substack usually has content in description)
      let brief = "";
      if (item.description) {
        // Remove HTML tags and get first 200 characters
        brief = item.description.replace(/<[^>]*>/g, "").substring(0, 200);
        if (brief.length >= 200) {
          brief += "...";
        }
      }

      // Extract cover image from content (Substack images are usually in content)
      let coverImageUrl = "";
      if (item.content) {
        const imgMatch = item.content.match(/<img[^>]+src="([^">]+)"/);
        coverImageUrl = imgMatch ? imgMatch[1] : "";
      }

      return {
        title: item.title,
        slug: item.guid?.split("/").pop() || "", // Extract slug from GUID
        brief: brief,
        url: item.link,
        coverImage: coverImageUrl,
        publishedAt: item.pubDate,
        tags: item.categories || [],
      };
    }) || [];

  return formattedData;
};
