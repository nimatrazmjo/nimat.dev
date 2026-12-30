"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SplitSection } from "@/components/ui/split-section"
import { ARTICLES_SHOWN } from "@/config"
import type { ArticleType } from "@/types/article.type"

const SUBSTACK_URL = "https://nimatrazmjo.substack.com"
const SOURCE_NAMES: Record<string, string> = {
  hashnode: "Hashnode",
  medium: "Medium",
  substack: "Substack",
}

function ArticleRow({ article }: { article: ArticleType }) {
  const date = new Date(article.date)
  return (
    <li className="relative grid wrap-anywhere gap-x-10 gap-y-2 border-t border-rule py-6 hover:border-text sm:grid-cols-[minmax(0,1fr)_8.5rem]">
      <div>
        <h3 className="text-display-sm">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-2 underline-offset-4 after:absolute after:inset-0 hover:underline"
          >
            {article.title}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </h3>
        <p className="mt-2 line-clamp-2 max-w-[68ch] text-text-muted">
          {/* Some feeds leave HTML in the excerpt, sometimes cut off inside a tag. */}
          {(article.excerpt || article.brief).replace(/<[^>]*(>|$)/g, "")}
        </p>
        {article.tags.length > 0 && (
          <p className="text-meta mt-2 text-text-muted">{article.tags.join(", ")}</p>
        )}
      </div>
      <p className="text-meta flex flex-wrap gap-x-4 text-text-muted sm:block sm:pt-1">
        <time dateTime={date.toISOString()} className="sm:block">
          {date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          })}
        </time>
        <span className="sm:block">{SOURCE_NAMES[article.source] ?? article.source}</span>
        {article.readingTime ? <span className="sm:block">{article.readingTime} min read</span> : null}
      </p>
    </li>
  )
}

/**
 * The articles section without its state. The page also renders it as the Suspense fallback, so the
 * articles are in the HTML and nothing moves when the interactive version takes over.
 */
export function ArticlesLayout({
  articles,
  unavailable = articles.length === 0,
  showAll = false,
  onShowAll,
  search = "",
  onSearch,
  searchRef,
  children,
}: {
  articles: ArticleType[]
  /** No source answered. An empty search result isn't that. */
  unavailable?: boolean
  showAll?: boolean
  onShowAll?: () => void
  search?: string
  onSearch?: (value: string) => void
  searchRef?: React.Ref<HTMLInputElement>
  children?: React.ReactNode
}) {
  const list = React.useRef<HTMLUListElement>(null)
  const shown = showAll ? articles : articles.slice(0, ARTICLES_SHOWN)

  const handleShowAll = () => {
    // The button goes away, so the focus moves to the first article it reveals.
    flushSync(() => onShowAll?.())
    list.current?.children[ARTICLES_SHOWN]?.querySelector("a")?.focus({ preventScroll: true })
  }

  return (
    <SplitSection
      title="Engineering notes"
      lead="Deep dives into software architecture, cloud native patterns, and modern web development."
      aside={
        !unavailable && (
          <Input
            ref={searchRef}
            type="search"
            value={search}
            onChange={(event) => onSearch?.(event.target.value)}
            readOnly={!onSearch}
            placeholder="Search by title or tag"
            aria-label="Search articles by title or tag"
            className="mt-7 max-w-md"
          />
        )
      }
    >
      {unavailable ? (
        <p className="text-lead border-t border-rule pt-6">
          The articles can&apos;t be loaded right now. You can read them{" "}
          <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="link">
            on Substack<span className="sr-only"> (opens in new tab)</span>
          </a>
          .
        </p>
      ) : (
        // A search shortens the list. A screen of height keeps what follows from jumping up.
        <div className="min-h-svh">
          <ul ref={list}>
            {shown.map((article) => (
              <ArticleRow key={`${article.source}-${article.id}`} article={article} />
            ))}
          </ul>
          {shown.length < articles.length && (
            <Button variant="secondary" onClick={handleShowAll} className="mt-4">
              Show all {articles.length} articles
            </Button>
          )}
          {children}
        </div>
      )}
    </SplitSection>
  )
}
