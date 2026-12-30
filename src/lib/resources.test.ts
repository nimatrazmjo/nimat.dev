import { describe, expect, it, vi } from "vitest";
import { getFeaturedResources, getResources } from "@/lib/resources";
import { stubFetch } from "@/lib/testing/stub-fetch";

const resource = {
  id: "a",
  title: "A course",
  url: "https://example.com/a",
  author: "Someone",
  topic: "devops",
  type: "course",
  level: "beginner",
  cost: "free",
  why: "It is short.",
  featured: true,
};
const collection = {
  lastReviewed: "2026-12-30",
  topics: [{ id: "devops", title: "DevOps", scope: "Running things." }],
  resources: [resource],
};
const serve = (body: unknown) => stubFetch({ "resources.json": () => Response.json(body) });

describe("getResources", () => {
  it("returns valid data", async () => {
    serve(collection);
    expect(await getResources()).toEqual(collection);
  });

  it("accepts a topic without a scope", async () => {
    const topics = [{ id: "devops", title: "DevOps" }];
    serve({ ...collection, topics });
    expect((await getResources()).topics).toEqual(topics);
  });

  it("accepts an empty list", async () => {
    serve({ ...collection, resources: [] });
    expect((await getResources()).resources).toEqual([]);
  });

  it.each([
    ["null", null],
    ["no topics", { ...collection, topics: undefined }],
    ["a topic without a title", { ...collection, topics: [{ id: "devops" }] }],
    ["a scope that isn't text", { ...collection, topics: [{ id: "devops", title: "DevOps", scope: 1 }] }],
    ["a resource without a reason", { ...collection, resources: [{ ...resource, why: undefined }] }],
    ["featured as text", { ...collection, resources: [{ ...resource, featured: "yes" }] }],
    ["no review date", { ...collection, lastReviewed: undefined }],
    ["an http link", { ...collection, resources: [{ ...resource, url: "http://example.com" }] }],
    ["a javascript: link", { ...collection, resources: [{ ...resource, url: "javascript:alert(1)" }] }],
  ])("rejects %s", async (_name, body) => {
    serve(body);
    await expect(getResources()).rejects.toThrow("unexpected shape");
  });

  it("throws when the fetch fails, so ISR keeps the last good page", async () => {
    stubFetch({ "resources.json": () => new Response("down", { status: 503 }) });
    await expect(getResources()).rejects.toThrow("503");
  });

  it("throws when the body isn't JSON", async () => {
    stubFetch({ "resources.json": () => new Response("<html>") });
    await expect(getResources()).rejects.toThrow();
  });
});

describe("getFeaturedResources", () => {
  it("returns the first three featured resources", async () => {
    const ids = ["1", "2", "3", "4", "5"];
    serve({
      ...collection,
      resources: ids.map((id) => ({ ...resource, id, featured: id !== "2" })),
    });
    expect((await getFeaturedResources()).map(({ id }) => id)).toEqual(["1", "3", "4"]);
  });

  it("returns nothing on failure, so the home page still renders", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    stubFetch({ "resources.json": () => new Response("down", { status: 503 }) });
    expect(await getFeaturedResources()).toEqual([]);
    expect(log).toHaveBeenCalledOnce();
  });
});
