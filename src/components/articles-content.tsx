"use client"

import * as React from "react"
import { useQueryState } from "nuqs"
import { Button } from "@/components/ui/button"
import { ArticlesLayout } from "@/components/articles-layout"
import type { ArticleType } from "@/types/article.type"

export function ArticlesContent({ articles }: { articles: ArticleType[] }) {
  const [search, setSearch] = useQueryState("q", { defaultValue: "" })
  const [showAll, setShowAll] = React.useState(false)
  const searchRef = React.useRef<HTMLInputElement>(null)

  const query = search.toLowerCase()
  const matches = articles.filter(
    ({ title, tags }) =>
      title.toLowerCase().includes(query) || tags.some((tag) => tag.toLowerCase().includes(query))
  )

  return (
    <ArticlesLayout
      articles={matches}
      unavailable={articles.length === 0}
      showAll={showAll || search !== ""}
      onShowAll={() => setShowAll(true)}
      search={search}
      onSearch={setSearch}
      searchRef={searchRef}
    >
      <p role="status" className="sr-only">
        {search && articles.length > 0 && `${matches.length} ${matches.length === 1 ? "article matches" : "articles match"}`}
      </p>
      {articles.length > 0 && matches.length === 0 && (
        <div className="border-t border-rule pt-6">
          <p>No articles match &quot;{search}&quot;.</p>
          <Button
            variant="secondary"
            onClick={() => {
              setSearch("")
              // This button goes away with the message.
              searchRef.current?.focus({ preventScroll: true })
            }}
            className="mt-5"
          >
            Clear search
          </Button>
        </div>
      )}
    </ArticlesLayout>
  )
}
