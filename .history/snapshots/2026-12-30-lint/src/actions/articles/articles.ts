import { ArticleType } from "@/types/article.type";
import { hashNodeBlogs } from "@/actions/articles/hash-node";
import { mediumBlogs } from "@/actions/articles/medium";
import { calculateReadingTime } from "@/lib/utils/calculate-reading-time";
import { substackBlogs } from "@/actions/articles/substack";

/** Every published article from all sources, newest first. */
const fetchAllBlogs = async (): Promise<ArticleType[]> => {
  try {
    // Fetch all sources with individual error handling
    const [substacks, hashnodeBlogsResult, mediums] = await Promise.all([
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

    const hashnodeBlogs = hashnodeBlogsResult ?? [];

    // Normalize the substack articles
    const normalizedSubstackBlogs: ArticleType[] = (substacks ?? []).map(
      (article: any) => ({
        id: article.slug,
        title: article.title,
        excerpt: article.brief,
        brief: article.brief,
        coverImage: article?.coverImage?.url,
        url: article.url,
        date: new Date(article.publishedAt),
        tags: article?.tags,
        source: "substack",
        readingTime: null,
        status: "PUBLISHED",
      })
    );

    // Normalize the articles structure
    const normalizedHashnodeBlogs: ArticleType[] = (hashnodeBlogs ?? []).map(
      (article: any) => ({
        id: article.slug,
        title: article.title,
        excerpt: article.brief,
        brief: article.brief,
        coverImage: article?.coverImage?.url,
        url: article.url,
        date: new Date(article.publishedAt),
        tags: article?.tags.map((tag: any) => tag.name),
        source: "hashnode",
        readingTime: null,
        status: "PUBLISHED",
      })
    );

    const normalizedMediumBlogs: ArticleType[] = (mediums ?? []).map(
      (article: any) => ({
        id: article.url.split("/").pop(),
        title: article.title,
        excerpt: article.brief,
        brief: article.brief,
        coverImage: article.coverImage?.url,
        url: article.url,
        date: new Date(article.publishedAt),
        tags: article?.tags,
        source: "medium",
        readingTime: calculateReadingTime(article.content || ""),
        status: "PUBLISHED",
      })
    );

    // Combine all articles
    const allBlogs = [
      ...normalizedSubstackBlogs,
      ...normalizedHashnodeBlogs,
      ...normalizedMediumBlogs,
    ].filter(blog => blog.date && !isNaN(blog.date.getTime()));

    // Sort all articles by date
    allBlogs.sort((a, b) => b.date.getTime() - a.date.getTime());

    return allBlogs;
  } catch (error) {
    console.error("Error fetching articles:", error);
    throw new Error("Failed to fetch articles");
  }
};

export default fetchAllBlogs;
