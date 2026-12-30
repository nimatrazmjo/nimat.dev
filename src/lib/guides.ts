import { RESOURCES_REPO_URL } from "@/lib/resources";
import type { Guide } from "@/types/guide.type";

const GUIDES_BASE_URL =
  process.env.GUIDES_BASE_URL ??
  "https://raw.githubusercontent.com/nimatrazmjo/learning-resources/main/guides";

const GUIDES_BLOB_URL = `${RESOURCES_REPO_URL}/blob/main/guides`;

const isGuide = (value: unknown): value is Guide => {
  if (typeof value !== "object" || value === null) return false;
  const guide = value as Record<string, unknown>;
  return (
    ["slug", "title", "description", "repo", "updated"].every(
      (field) => typeof guide[field] === "string"
    ) &&
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(guide.slug as string) &&
    /^\d{4}-\d{2}-\d{2}$/.test(guide.updated as string) &&
    (guide.repo as string).startsWith("https://")
  );
};

async function fetchGuideFile(path: string): Promise<Response> {
  const response = await fetch(`${GUIDES_BASE_URL}/${path}`, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch guides/${path}: ${response.status}`);
  }
  return response;
}

/** Throws on failure so ISR keeps serving the last good page. */
export async function getGuides(): Promise<Guide[]> {
  const data: unknown = await (await fetchGuideFile("index.json")).json();
  const guides = (data as { guides?: unknown } | null)?.guides;
  if (!Array.isArray(guides) || !guides.every(isGuide)) {
    throw new Error("Guides index has an unexpected shape");
  }
  return guides;
}

/** For pages where guides are an extra: empty on failure, so the page still renders. */
export async function getGuidesOrEmpty(): Promise<Guide[]> {
  try {
    return await getGuides();
  } catch (error) {
    console.error("Error fetching guides:", error);
    return [];
  }
}

/** Null when the slug isn't in the index. Throws when the guide can't be fetched. */
export async function getGuide(slug: string): Promise<(Guide & { markdown: string }) | null> {
  const guide = (await getGuides()).find((item) => item.slug === slug);
  if (!guide) return null;
  const markdown = await (await fetchGuideFile(`${guide.slug}/README.md`)).text();
  return { ...guide, markdown };
}

export const guideSourceUrl = (slug: string) => `${GUIDES_BLOB_URL}/${slug}/README.md`;

/** Resolves a URL written relative to guides/<slug>/README.md. */
export function resolveGuideUrl(url: string, slug: string, kind: "image" | "link"): string {
  if (url === "" || url.startsWith("#") || /^[a-z][a-z0-9+.-]*:/i.test(url)) return url;

  const sibling = /^\.\.\/([a-z0-9-]+)\/README\.md(#.*)?$/.exec(url);
  if (kind === "link" && sibling) return `/resources/guides/${sibling[1]}${sibling[2] ?? ""}`;

  const base = kind === "image" ? GUIDES_BASE_URL : GUIDES_BLOB_URL;
  return new URL(url, `${base}/${slug}/`).toString();
}
