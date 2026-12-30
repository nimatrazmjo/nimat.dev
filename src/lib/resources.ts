import type { Resource, ResourceCollection, ResourceTopic } from "@/types/resource.type";

export const RESOURCES_REPO_URL = "https://github.com/nimatrazmjo/learning-resources";

const RESOURCES_DATA_URL =
  process.env.RESOURCES_DATA_URL ??
  "https://raw.githubusercontent.com/nimatrazmjo/learning-resources/main/resources.json";

const RESOURCE_TEXT_FIELDS = [
  "id",
  "title",
  "url",
  "author",
  "topic",
  "type",
  "level",
  "cost",
  "why",
] as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isTopic = (value: unknown): value is ResourceTopic =>
  isRecord(value) &&
  typeof value.id === "string" &&
  typeof value.title === "string" &&
  (value.scope === undefined || typeof value.scope === "string");

const isResource = (value: unknown): value is Resource =>
  isRecord(value) &&
  RESOURCE_TEXT_FIELDS.every((field) => typeof value[field] === "string") &&
  typeof value.featured === "boolean" &&
  (value.url as string).startsWith("https://");

/**
 * Reads the public learning-resources repo, the single source of truth.
 * Throws on failure so ISR keeps serving the last good page.
 */
export async function getResources(): Promise<ResourceCollection> {
  const response = await fetch(RESOURCES_DATA_URL, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch learning resources: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (
    !isRecord(data) ||
    typeof data.lastReviewed !== "string" ||
    !Array.isArray(data.topics) ||
    !data.topics.every(isTopic) ||
    !Array.isArray(data.resources) ||
    !data.resources.every(isResource)
  ) {
    throw new Error("Learning resources data has an unexpected shape");
  }

  return {
    lastReviewed: data.lastReviewed,
    topics: data.topics,
    resources: data.resources,
  };
}

/** Up to three home-page picks. Empty on failure, so home still renders. */
export async function getFeaturedResources(): Promise<Resource[]> {
  try {
    const { resources } = await getResources();
    return resources.filter((resource) => resource.featured).slice(0, 3);
  } catch (error) {
    console.error("Error fetching learning resources:", error);
    return [];
  }
}
