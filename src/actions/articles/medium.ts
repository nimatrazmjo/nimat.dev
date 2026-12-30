"use server";
import type { Rss2Json, SourceArticle } from "@/types/source-article.type";

export const mediumBlogs = async (): Promise<SourceArticle[]> => {
  const response = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@nimatrazmjo`,
    { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
  );
  const data: Rss2Json = await response.json();

  return (data.items ?? []).map((item) => ({
    title: item.title,
    slug: item.link.split("/").pop() ?? "",
    brief: item.description?.match(/<p>(.*?)<\/p>/)?.[1].substring(0, 200) ?? "",
    url: item.link,
    coverImage: item.content?.match(/<img[^>]+src="([^">]+cdn-images[^">]+)"/)?.[1] ?? "",
    publishedAt: item.pubDate,
    tags: item.categories ?? [],
    content: item.description ?? "",
  }));
};
