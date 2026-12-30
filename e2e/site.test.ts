// Builds and starts the real site on the data in fixtures/. It replaces the build in .next, so run
// `npm run build` again before `npm start`. Articles still come from the network; nothing here needs them.
import { type ChildProcess, spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const NEXT = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));

const CLOCK = new URL("./clock.mjs", import.meta.url).href;

const HOUR = 3_600_000;
const WAIT = { timeout: 20_000, interval: 200 };

let data: Server;
let env: Record<string, string>;
let siteUrl: string;
const running = new Set<ChildProcess>();

// What the data server answers with, instead of the fixture file. A number is an error status.
const overrides = new Map<string, string | number>();

const fixture = (path: string) => readFile(new URL(`./fixtures${path}`, import.meta.url), "utf8");

const listen = (server: Server) =>
  new Promise<number>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve((server.address() as AddressInfo).port))
  );

function next(args: string[], extraEnv: Record<string, string> = {}) {
  const child = spawn(process.execPath, [NEXT, ...args], {
    cwd: ROOT,
    env: { ...process.env, NODE_ENV: "production", ...env, ...extraEnv },
  });
  running.add(child);
  const closed = new Promise<number | null>((resolve) =>
    child.on("close", (code) => {
      running.delete(child);
      resolve(code);
    })
  );
  let output = "";
  child.stdout.on("data", (chunk) => (output += chunk));
  child.stderr.on("data", (chunk) => (output += chunk));
  return { closed, output: () => output };
}

async function stopAll() {
  const children = [...running];
  await Promise.all(
    children.map((child) => {
      const closed = new Promise((resolve) => child.on("close", resolve));
      child.kill();
      return closed;
    })
  );
}

/** Restarts the built site with its clock moved forward, so pages older than an hour count as stale. */
async function startSite(clockAhead = 0) {
  await stopAll();
  const probe = createServer();
  const port = await listen(probe);
  await new Promise((resolve) => probe.close(resolve));
  const site = next(["start", "-H", "127.0.0.1", "-p", String(port)], {
    NODE_OPTIONS: `--import ${CLOCK}`,
    CLOCK_AHEAD_MS: String(clockAhead),
  });
  siteUrl = `http://127.0.0.1:${port}`;
  // Not a page: a page request would already start a refresh.
  await vi.waitFor(
    async () => {
      const { status } = await open("/images/white-logo.svg").catch(() => ({ status: 0 }));
      if (status !== 200) throw new Error(`the site doesn't answer:\n${site.output()}`);
    },
    WAIT
  );
  return site;
}

const open = async (path: string) => {
  const response = await fetch(siteUrl + path);
  const cache = response.headers.get("x-nextjs-cache");
  return { status: response.status, cache, body: await response.text() };
};

beforeAll(async () => {
  data = createServer(async (request, response) => {
    const path = request.url ?? "/";
    const override = overrides.get(path);
    if (typeof override === "number") return response.writeHead(override).end();
    try {
      response.end(override ?? (await fixture(path)));
    } catch {
      response.writeHead(404).end();
    }
  });
  const dataUrl = `http://127.0.0.1:${await listen(data)}`;
  env = { RESOURCES_DATA_URL: `${dataUrl}/resources.json`, GUIDES_BASE_URL: `${dataUrl}/guides` };

  const build = next(["build"]);
  if ((await build.closed) !== 0) throw new Error(`next build failed:\n${build.output()}`);
  await startSite();
}, 180_000);

afterAll(async () => {
  await stopAll();
  data?.close();
});

it("shows the featured resource on the home page", async () => {
  const { status, body } = await open("/");
  expect(status).toBe(200);
  expect(body).toContain("Fixture Course");
});

it("links the guide and the repo of each tool on the home page", async () => {
  const { body } = await open("/");
  for (const tool of ["agent-skills-kit", "harness-bootstrap"]) {
    expect(body).toContain(`href="/resources/guides/${tool}"`);
    expect(body).toContain(`href="https://github.com/nimatrazmjo/${tool}"`);
  }
});

it("lists resources by topic, easiest first, and the guides", async () => {
  const { status, body } = await open("/resources");
  expect(status).toBe(200);
  expect(body).toContain("DevOps Fixture");
  expect(body).toContain("The fixture scope.");
  expect(body).toContain("The fixture reason.");
  expect(body.indexOf("Fixture Course")).toBeLessThan(body.indexOf("Fixture Hard Book"));
  expect(body).toContain('href="https://example.com/course"');
  expect(body).toContain('href="/resources/guides/demo-guide"');
  expect(body).toContain('href="https://github.com/nimatrazmjo/learning-resources"');
  expect(body).not.toContain("Topic Without Resources");
});

it("renders a guide's Markdown", async () => {
  const { status, body } = await open("/resources/guides/demo-guide");
  expect(status).toBe(200);
  expect(body).toMatch(/<title>Demo Guide\b/);
  expect(body).toContain('name="description" content="A guide for the e2e test."');
  expect(body).toContain('rel="canonical" href="https://nimat.dev/resources/guides/demo-guide"');
  expect(body).toMatch(/src="[^"]*demo-guide(\/|%2F)images(\/|%2F)demo\.png/);
  expect(body).toContain('href="/resources/guides/other-guide"');
  expect(body).not.toContain('<b class="raw">');
  expect(body).not.toContain('href="javascript:');
});

it("answers 404 for an unknown guide", async () => {
  expect((await open("/resources/guides/nope")).status).toBe(404);
});

it("lists the guide in the sitemap", async () => {
  const { status, body } = await open("/sitemap.xml");
  expect(status).toBe(200);
  expect(body).toContain("https://nimat.dev/resources/guides/demo-guide");
});

// The next two tests run in this order: each moves the clock further than the one before.
it("shows new content after an hour without a new build, also with no resources", async () => {
  const index = JSON.parse(await fixture("/guides/index.json"));
  const added = { ...index.guides[0], slug: "new-guide", title: "New Guide" };
  overrides.set("/guides/index.json", JSON.stringify({ guides: [...index.guides, added] }));
  overrides.set("/guides/new-guide/README.md", "# New Guide\n\nAdded later.");
  const resources = JSON.parse(await fixture("/resources.json"));
  overrides.set("/resources.json", JSON.stringify({ ...resources, resources: [] }));
  await startSite(2 * HOUR);

  await vi.waitFor(async () => {
    const { body } = await open("/resources");
    expect(body).toContain('href="/resources/guides/new-guide"');
    expect(body).toContain("Suggest a resource");
    expect(body).not.toContain("Fixture Course");
  }, WAIT);
  await vi.waitFor(async () => {
    expect((await open("/sitemap.xml")).body).toContain("/resources/guides/new-guide");
  }, WAIT);
  const { status, body } = await open("/resources/guides/new-guide");
  expect(status).toBe(200);
  expect(body).toContain("Added later.");
}, 60_000);

it("keeps the last good pages while the guides are down", async () => {
  overrides.set("/guides/index.json", 503);
  const site = await startSite(4 * HOUR);
  const failures = () => site.output().split("guides/index.json: 503").length - 1;

  for (const page of ["/resources", "/resources/guides/demo-guide", "/sitemap.xml"]) {
    const before = failures();
    await open(page);
    await vi.waitFor(() => expect(failures(), `${page} tried to refresh`).toBeGreaterThan(before), WAIT);
    // Next answers STALE until the refresh is over. Only then does the page show what a refresh left behind.
    await vi.waitFor(async () => {
      const { status, cache, body } = await open(page);
      expect(cache, page).toBe("HIT");
      expect(status, page).toBe(200);
      expect(body, page).toContain("demo-guide");
    }, WAIT);
  }
}, 60_000);
