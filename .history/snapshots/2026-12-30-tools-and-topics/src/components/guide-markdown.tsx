import Link from "next/link";
import Markdown, { defaultUrlTransform, type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { resolveGuideUrl } from "@/lib/guides";

const components: Components = {
  h1: ({ children, id }) => (
    <h1 id={id} className="text-display-lg mb-8">
      {children}
    </h1>
  ),
  h2: ({ children, id }) => (
    <h2 id={id} className="text-display-md mt-16 mb-5">
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3 id={id} className="text-display-sm mt-10 mb-3">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="my-4">{children}</p>,
  ul: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children, start }) => (
    <ol start={start} className="my-4 list-decimal space-y-2 pl-6">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-7 bg-panel px-6 py-2">{children}</blockquote>
  ),
  a: ({ children, href = "" }) => {
    if (href.startsWith("/")) return <Link href={href} className="link">{children}</Link>;
    if (href.startsWith("#")) return <a href={href} className="link">{children}</a>;
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="link">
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
      className="my-6 h-auto w-full border-2 border-ink"
    />
  ),
  pre: ({ children }) => (
    <pre
      tabIndex={0}
      className="my-7 overflow-x-auto bg-ink px-5 py-5 font-mono text-[0.9375rem] leading-relaxed text-enamel sm:px-6 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]"
    >
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="bg-panel/60 px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>
  ),
  table: ({ children }) => (
    <div tabIndex={0} role="region" aria-label="Table" className="my-7 overflow-x-auto">
      <table className="w-full border-collapse text-left">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b-2 border-ink py-2.5 pr-6 align-bottom font-display font-semibold">{children}</th>
  ),
  td: ({ children }) => <td className="border-b-2 border-rule py-2.5 pr-6 align-top">{children}</td>,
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

const contentsComponents: Components = {
  h2: ({ children, id }) => (
    <li>
      <a
        href={`#${id}`}
        className="block py-2.5 decoration-2 underline-offset-4 hover:underline"
      >
        {children}
      </a>
    </li>
  ),
  // A link can't hold another link.
  a: ({ children }) => children,
  code: ({ children }) => children,
};

/** Runs after rehype-slug, so repeated headings keep the ids they have in the guide. */
const keepOnlyH2 = () => (tree: { children: { tagName?: string }[] }) => {
  tree.children = tree.children.filter((node) => node.tagName === "h2");
};

const FENCED_CODE = /^(```|~~~)[^]*?^\1/gm;

/** Links to the guide's h2 headings. Runs the same plugins as the guide, so the ids match. */
export function GuideContents({ markdown }: { markdown: string }) {
  if (!/^## /m.test(markdown.replace(FENCED_CODE, ""))) return null;
  const list = (
    <ul>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, keepOnlyH2]}
        components={contentsComponents}
      >
        {markdown}
      </Markdown>
    </ul>
  );
  return (
    <>
      <details className="border-y-2 border-rule lg:hidden">
        <summary className="min-h-11 cursor-pointer py-3 font-display font-semibold">
          On this page
        </summary>
        <nav aria-label="On this page" className="pb-3">
          {list}
        </nav>
      </details>
      <nav
        aria-labelledby="contents"
        className="-m-2 hidden max-h-[calc(100svh-9rem)] self-start overflow-y-auto p-2 lg:sticky lg:top-28 lg:col-span-3 lg:block"
      >
        <p id="contents" className="mb-2 font-display font-semibold">
          On this page
        </p>
        {list}
      </nav>
    </>
  );
}
