"use client"

import * as React from "react"
import { useQueryState } from "nuqs"
import { Button } from "@/components/ui/button"
import { ArticlesLayout } from "@/components/articles-layout"
import type { ArticleType } from "@/types/article.type"

import fetchAllBlogs from "@/actions/articles/articles"

interface ArticlesContentProps {
  initialArticles: ArticleType[]
  totalPages: number
}

export function ArticlesContent({ initialArticles, totalPages }: ArticlesContentProps) {
  const [search, setSearch] = useQueryState("q", { defaultValue: "" })
  const [articles, setArticles] = React.useState<ArticleType[]>(initialArticles)
  const [page, setPage] = React.useState(1)
  const [loading, setLoading] = React.useState(false)
  const [hasMore, setHasMore] = React.useState(page < totalPages)

  const loaderRef = React.useRef<HTMLDivElement>(null)
  const focusBelow = React.useRef<{ element: Element; top: number } | null>(null)

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase()) ||
    article.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
  )

  const loadMore = React.useCallback(async () => {
    if (loading || !hasMore) return

    setLoading(true)
    try {
      const nextPage = page + 1
      const result = await fetchAllBlogs({ page: nextPage })

      // New articles push everything below them down. If the focus is there and in view, keep it in view.
      const element = document.activeElement
      const isBelow =
        element &&
        loaderRef.current &&
        loaderRef.current.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING
      const box = isBelow ? element.getBoundingClientRect() : null
      const isInView = box && box.bottom > 0 && box.top < window.innerHeight
      focusBelow.current = element && isInView ? { element, top: box.top } : null

      setArticles(prev => [...prev, ...result.articles])
      setPage(nextPage)
      setHasMore(nextPage < result.totalPages)
    } catch (error) {
      console.error("Error loading more articles:", error)
    } finally {
      setLoading(false)
    }
  }, [loading, hasMore, page])

  React.useLayoutEffect(() => {
    if (!focusBelow.current) return
    const { element, top } = focusBelow.current
    focusBelow.current = null
    window.scrollBy(0, element.getBoundingClientRect().top - top)
  }, [articles])

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !search) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()
  }, [loadMore, hasMore, loading, search])

  const matches = `${filteredArticles.length} ${filteredArticles.length === 1 ? "article matches" : "articles match"}`

  return (
    <ArticlesLayout
      articles={filteredArticles}
      unavailable={articles.length === 0}
      search={search} onSearch={setSearch}
    >
      <p role="status" className="sr-only">
        {loading ? "Loading more articles" : search && articles.length > 0 && matches}
      </p>
      {articles.length > 0 && filteredArticles.length === 0 && (
        <div className="border-t-2 border-rule pt-6">
          <p>No articles match &quot;{search}&quot;.</p>
          <Button variant="secondary" onClick={() => setSearch("")} className="mt-5">
            Clear search
          </Button>
        </div>
      )}
      <div ref={loaderRef} className="min-h-px">
        {loading && (
          <p aria-hidden="true" className="border-t-2 border-rule py-6 text-text-muted">
            Loading more articles…
          </p>
        )}
      </div>
    </ArticlesLayout>
  )
}
