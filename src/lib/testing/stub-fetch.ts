import { vi } from "vitest";

/** Answers each request with the first route whose key is part of the URL; any other URL fails. */
export function stubFetch(routes: Record<string, () => Response>) {
  vi.stubGlobal("fetch", async (input: string | URL) => {
    const url = String(input);
    const route = Object.keys(routes).find((key) => url.includes(key));
    if (!route) throw new Error(`Unexpected request: ${url}`);
    return routes[route]();
  });
}
