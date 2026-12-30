import type { MetadataRoute } from "next";

import { getGuidesOrEmpty } from "@/lib/guides";

export const revalidate = 3600;

const SITE_URL = "https://nimat.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = await getGuidesOrEmpty();

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resources`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...guides.map(({ slug, updated }) => ({
      url: `${SITE_URL}/resources/guides/${slug}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
