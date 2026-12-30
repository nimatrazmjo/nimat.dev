import { describe, expect, it } from "vitest";
import { getGuide, getGuides, resolveGuideUrl } from "@/lib/guides";
import { stubFetch } from "@/lib/testing/stub-fetch";

const guide = {
  slug: "demo-guide",
  title: "Demo",
  description: "A demo.",
  repo: "https://github.com/nimatrazmjo/demo",
  updated: "2026-12-30",
};
const serve = (body: unknown) => stubFetch({ "guides/index.json": () => Response.json(body) });

describe("getGuides", () => {
  it("returns valid guides", async () => {
    serve({ guides: [guide] });
    expect(await getGuides()).toEqual([guide]);
  });

  it("accepts an empty index", async () => {
    serve({ guides: [] });
    expect(await getGuides()).toEqual([]);
  });

  it.each([
    ["null", null],
    ["no list", {}],
    ["a slug that leaves the folder", { guides: [{ ...guide, slug: "../secret" }] }],
    ["a slug with a path after it", { guides: [{ ...guide, slug: "demo/../x" }] }],
    ["a wrong date", { guides: [{ ...guide, updated: "today" }] }],
    ["a repo without https", { guides: [{ ...guide, repo: "javascript:alert(1)" }] }],
    ["a missing title", { guides: [{ ...guide, title: undefined }] }],
  ])("rejects %s", async (_name, body) => {
    serve(body);
    await expect(getGuides()).rejects.toThrow("unexpected shape");
  });

  it("throws when the index is down, so ISR keeps the last good page", async () => {
    stubFetch({ "guides/index.json": () => new Response("down", { status: 503 }) });
    await expect(getGuides()).rejects.toThrow("503");
  });
});

describe("getGuide", () => {
  it("returns the guide with its Markdown", async () => {
    stubFetch({
      "guides/index.json": () => Response.json({ guides: [guide] }),
      "guides/demo-guide/README.md": () => new Response("# Demo"),
    });
    expect(await getGuide("demo-guide")).toEqual({ ...guide, markdown: "# Demo" });
  });

  it("returns null for an unknown slug", async () => {
    serve({ guides: [guide] });
    expect(await getGuide("nope")).toBeNull();
  });

  it("throws when a listed guide has no file", async () => {
    stubFetch({
      "guides/index.json": () => Response.json({ guides: [guide] }),
      "README.md": () => new Response("", { status: 404 }),
    });
    await expect(getGuide("demo-guide")).rejects.toThrow("404");
  });
});

describe("resolveGuideUrl", () => {
  const raw = "https://raw.githubusercontent.com/nimatrazmjo/learning-resources/main/guides";
  const blob = "https://github.com/nimatrazmjo/learning-resources/blob/main/guides";

  it.each([
    ["image", "images/a.png", `${raw}/demo/images/a.png`],
    ["image", "https://example.com/a.png", "https://example.com/a.png"],
    ["link", "../other/README.md", "/resources/guides/other"],
    ["link", "../other/README.md#step-2", "/resources/guides/other#step-2"],
    ["link", "../examples/shop", `${blob}/examples/shop`],
    ["link", "#step-1", "#step-1"],
    ["link", "mailto:a@example.com", "mailto:a@example.com"],
    ["link", "", ""],
  ] as const)("resolves the %s %j", (kind, url, expected) => {
    expect(resolveGuideUrl(url, "demo", kind)).toBe(expected);
  });
});
