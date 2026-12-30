import type { ArticleType } from "@/types/article.type";
import type { SourceArticle } from "@/types/source-article.type";
import { hashNodeBlogs } from "@/actions/articles/hash-node";
import { mediumBlogs } from "@/actions/articles/medium";
import { calculateReadingTime } from "@/lib/utils/calculate-reading-time";
import { substackBlogs } from "@/actions/articles/substack";

const toArticle = (
  article: SourceArticle,
  source: string,
  readingTime: number | null = null
): ArticleType => ({
  id: article.slug,
  title: article.title,
  excerpt: article.brief,
  brief: article.brief,
  coverImage: article.coverImage,
  url: article.url,
  date: new Date(article.publishedAt),
  tags: article.tags,
  source,
  readingTime,
  status: "PUBLISHED",
});

/** Every published article from all sources, newest first. */
const fetchAllBlogs = async (): Promise<ArticleType[]> => {
  try {
    // Fetch all sources with individual error handling
    const [substacks, hashnodes, mediums] = await Promise.all([
      substackBlogs("nimatrazmjo").catch(err => {
        console.error("Error fetching Substack articles:", err);
        return [];
      }),
      hashNodeBlogs().catch(err => {
        console.error("Error fetching Hashnode articles:", err);
        return [];
      }),
      mediumBlogs().catch(err => {
        console.error("Error fetching Medium articles:", err);
        return [];
      }),
    ]);

    const allBlogs = [
      ...substacks.map((article) => toArticle(article, "substack")),
      ...hashnodes.map((article) => toArticle(article, "hashnode")),
      ...mediums.map((article) =>
        toArticle(article, "medium", calculateReadingTime(article.content ?? ""))
      ),
    ].filter(blog => !isNaN(blog.date.getTime()));

    // Sort all articles by date
    allBlogs.sort((a, b) => b.date.getTime() - a.date.getTime());

    return allBlogs;
  } catch (error) {
    console.error("Error fetching articles:", error);
    throw new Error("Failed to fetch articles");
  }
};

export default fetchAllBlogs;
