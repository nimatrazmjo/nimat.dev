/** What each article source returns, before `fetchAllBlogs` merges them. */
export type SourceArticle = {
  title: string;
  slug: string;
  brief: string;
  url: string;
  coverImage: string;
  publishedAt: string;
  tags: string[];
  /** Only for the reading time. */
  content?: string;
};

/** The answer of api.rss2json.com, with the fields used here. */
export type Rss2Json = {
  items?: {
    title: string;
    link: string;
    pubDate: string;
    guid?: string;
    description?: string;
    content?: string;
    categories?: string[];
  }[];
};
