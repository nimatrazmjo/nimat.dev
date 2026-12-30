import Link from "next/link";
import Markdown, { defaultUrlTransform, type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { resolveGuideUrl } from "@/lib/guides";

const components: Components = {
  h1: ({ children, id }) => (
    <h1 id={id} className="text-display-lg mb-6 text-band-ink">
      {children}
    </h1>
  ),
  h2: ({ children, id }) => (
    <h2 id={id} className="text-display-md mt-16 mb-5 scroll-mt-28 text-band-ink">
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3 id={id} className="text-display-sm mt-10 mb-4 scroll-mt-28 text-band-ink">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="text-lead my-4">{children}</p>,
  ul: ({ children }) => <ul className="text-lead my-4 list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children, start }) => (
    <ol start={start} className="text-lead my-4 list-decimal space-y-2 pl-6">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="brand-rule-left brand-tint-panel my-6 px-5 py-1">{children}</blockquote>
  ),
  a: ({ children, href = "" }) => {
    if (href.startsWith("/")) return <Link href={href} className="underline">{children}</Link>;
    if (href.startsWith("#")) return <a href={href} className="underline">{children}</a>;
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
        {children}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  },
  // Screenshots come from another host at one fixed size, so next/image adds config and no gain.
  img: ({ src, alt = "" }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      loading="lazy"
      className="my-6 h-auto w-full rounded-xl border border-border"
    />
  ),
  pre: ({ children }) => (
    <pre
      tabIndex={0}
      className="my-6 overflow-x-auto rounded-xl border border-border bg-muted p-5 font-mono text-sm leading-relaxed [&_code]:bg-transparent [&_code]:p-0"
    >
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em]">{children}</code>
  ),
  table: ({ children }) => (
    <div tabIndex={0} role="region" aria-label="Table" className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border px-3 py-2 align-top font-semibold">{children}</th>
  ),
  td: ({ children }) => <td className="border-b border-border px-3 py-2 align-top">{children}</td>,
};

/** Raw HTML in the Markdown is shown as text, never rendered. */
export function GuideMarkdown({ markdown, slug }: { markdown: string; slug: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug]}
      components={components}
      urlTransform={(url, key) =>
        defaultUrlTransform(resolveGuideUrl(url, slug, key === "src" ? "image" : "link"))
      }
    >
      {markdown}
    </Markdown>
  );
}
