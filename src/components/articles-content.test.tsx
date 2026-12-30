import { NuqsTestingAdapter } from "nuqs/adapters/testing"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { ArticlesContent } from "@/components/articles-content"
import type { ArticleType } from "@/types/article.type"

const articles = (count: number): ArticleType[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `${i + 1}`,
    title: `Post ${i + 1}.`,
    brief: "",
    excerpt: "",
    coverImage: "",
    url: `https://example.com/${i + 1}`,
    date: new Date("2026-01-01"),
    tags: i === count - 1 ? ["Oldest"] : [],
    source: "medium",
    readingTime: null,
    status: "PUBLISHED",
  }))

/** The section as first rendered, before any click. */
const render = (count: number, search = "") => {
  const html = renderToStaticMarkup(
    <NuqsTestingAdapter searchParams={search}>
      <ArticlesContent articles={articles(count)} />
    </NuqsTestingAdapter>
  )
  return { html, titles: html.match(/Post \d+\./g) ?? [] }
}

describe("ArticlesContent", () => {
  it("shows the first five and offers the rest", () => {
    const { html, titles } = render(15)
    expect(titles).toEqual(["Post 1.", "Post 2.", "Post 3.", "Post 4.", "Post 5."])
    expect(html).toContain("Show all 15 articles")
  })

  it("offers nothing more when five is all there is", () => {
    const { html, titles } = render(5)
    expect(titles).toHaveLength(5)
    expect(html).not.toContain("Show all")
  })

  it.each([
    ["title", "?q=post+14"],
    ["tag", "?q=oldest"],
  ])("finds an article beyond the first five by %s", (_field, search) => {
    const { html, titles } = render(15, search)
    expect(titles).toHaveLength(1)
    expect(html).toContain("1 article matches")
  })

  it("shows every match, also more than five", () => {
    const { html, titles } = render(15, "?q=post")
    expect(titles).toHaveLength(15)
    expect(html).not.toContain("Show all")
  })

  it("says when nothing matches", () => {
    const { html, titles } = render(15, "?q=zzzz")
    expect(titles).toHaveLength(0)
    expect(html).toContain("No articles match")
    expect(html).toContain("Clear search")
  })

  it("points to Substack when no source answered", () => {
    const { html } = render(0, "?q=docker")
    expect(html).toContain("can&#x27;t be loaded right now")
    expect(html).not.toContain("No articles match")
  })
})
