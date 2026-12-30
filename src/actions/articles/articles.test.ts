import { beforeEach, describe, expect, it, vi } from "vitest";
import fetchAllBlogs from "@/actions/articles/articles";
import { stubFetch } from "@/lib/testing/stub-fetch";

const substack = () =>
  Response.json({
    items: [
      {
        title: "Substack post",
        guid: "https://nimatrazmjo.substack.com/p/sub-post",
        link: "https://nimatrazmjo.substack.com/p/sub-post",
        pubDate: "2026-01-03 10:00:00",
        description: "<p>Hello</p>",
        content: '<img src="https://example.com/s.png">',
        categories: ["devops"],
      },
    ],
  });

const medium = () =>
  Response.json({
    items: [
      {
        title: "Medium post",
        link: "https://medium.com/@nimatrazmjo/medium-post",
        pubDate: "2026-01-01 10:00:00",
        description: `<p>Hello</p>${" word".repeat(250)}`,
        content: '<img alt="" src="https://cdn-images-1.medium.com/m.png">',
        categories: ["aws"],
      },
      { title: "No date", link: "https://medium.com/@nimatrazmjo/no-date", pubDate: "soon" },
    ],
  });

const hashnode = () =>
  new Response(`<rss><channel><title>Blog</title><item>
<title><![CDATA[Hashnode & <b>post</b>]]></title>
<description><![CDATA[A brief]]></description>
<link>https://razmjo.hashnode.dev/hash-post</link>
<pubDate>Fri, 02 Jan 2026 10:00:00 GMT</pubDate>
<category><![CDATA[Node.js]]></category><category><![CDATA[Event Loop ]]></category>
<enclosure url="https://example.com/h.png" length="0" type="image/png"/>
<content:encoded><![CDATA[<title>Not this</title><category>nor this</category>]]></content:encoded>
</item></channel></rss>`);

const down = () => new Response("down", { status: 503 });
/** An error status with a readable body: the status alone has to count as a failure. */
const errorWith = (source: () => Response) => () => new Response(source().body, { status: 503 });
const sources = { "substack.com": substack, "medium.com": medium, "hashnode.dev": hashnode };
const titles = async (options?: Parameters<typeof fetchAllBlogs>[0]) =>
  (await fetchAllBlogs(options)).articles.map(({ title }) => title);

const NEWEST_FIRST = ["Substack post", "Hashnode & <b>post</b>", "Medium post"];

let log: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  log = vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("fetchAllBlogs", () => {
  it("merges the sources, newest first, and drops articles without a date", async () => {
    stubFetch(sources);
    expect(await titles()).toEqual(NEWEST_FIRST);
    expect(log).not.toHaveBeenCalled();
  });

  it("reads each field of the Hashnode feed", async () => {
    stubFetch(sources);
    const { articles } = await fetchAllBlogs();
    expect(articles.find(({ source }) => source === "hashnode")).toMatchObject({
      id: "hash-post",
      title: "Hashnode & <b>post</b>",
      brief: "A brief",
      url: "https://razmjo.hashnode.dev/hash-post",
      coverImage: "https://example.com/h.png",
      date: new Date("2026-01-02T10:00:00Z"),
      tags: ["Node.js", "Event Loop"],
    });
  });

  it("reads each field of the Substack feed", async () => {
    stubFetch(sources);
    const { articles } = await fetchAllBlogs();
    expect(articles.find(({ source }) => source === "substack")).toEqual({
      id: "sub-post",
      title: "Substack post",
      brief: "Hello",
      excerpt: "Hello",
      url: "https://nimatrazmjo.substack.com/p/sub-post",
      coverImage: "https://example.com/s.png",
      date: new Date("2026-01-03 10:00:00"),
      tags: ["devops"],
      source: "substack",
      readingTime: null,
      status: "PUBLISHED",
    });
  });

  it("reads each field of the Medium feed", async () => {
    stubFetch(sources);
    const { articles } = await fetchAllBlogs();
    expect(articles.find(({ source }) => source === "medium")).toEqual({
      id: "medium-post",
      title: "Medium post",
      brief: "Hello",
      excerpt: "Hello",
      url: "https://medium.com/@nimatrazmjo/medium-post",
      coverImage: "https://cdn-images-1.medium.com/m.png",
      date: new Date("2026-01-01 10:00:00"),
      tags: ["aws"],
      source: "medium",
      readingTime: 2,
      status: "PUBLISHED",
    });
  });

  it("splits the articles into pages", async () => {
    stubFetch(sources);
    expect((await fetchAllBlogs({ pageSize: 2 })).totalPages).toBe(2);
    expect(await titles({ pageSize: 2, page: 1 })).toEqual(NEWEST_FIRST.slice(0, 2));
    expect(await titles({ pageSize: 2, page: 2 })).toEqual(NEWEST_FIRST.slice(2));
    expect(await titles({ pageSize: 2, page: 3 })).toEqual([]);
    expect(await titles({ pageSize: 2, page: 0 })).toEqual(NEWEST_FIRST.slice(0, 2));
  });

  it.each([
    ["substack.com", errorWith(substack), NEWEST_FIRST[0]],
    ["hashnode.dev", errorWith(hashnode), NEWEST_FIRST[1]],
    ["hashnode.dev", () => new Response("<html></html>"), NEWEST_FIRST[1]],
    ["medium.com", down, NEWEST_FIRST[2]],
  ])("keeps the other sources when %s fails", async (source, failure, missing) => {
    stubFetch({ ...sources, [source]: failure });
    expect(await titles()).toEqual(NEWEST_FIRST.filter((title) => title !== missing));
    expect(log).toHaveBeenCalledOnce();
  });

  it("returns an empty list when every source fails", async () => {
    stubFetch({ "": down });
    expect(await fetchAllBlogs()).toEqual({ articles: [], totalPages: 0 });
  });
});
