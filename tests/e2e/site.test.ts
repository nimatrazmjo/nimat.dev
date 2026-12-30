// Builds and starts the real site on the data in fixtures/. It replaces the build in .next, so run
// `npm run build` again before `npm start`. Articles still come from the network; nothing here needs them.
import { type ChildProcess, spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const NEXT = fileURLToPath(new URL("../../node_modules/next/dist/bin/next", import.meta.url));

let data: Server;
let site: ChildProcess | undefined;
let siteUrl: string;

const listen = (server: Server) =>
  new Promise<number>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve((server.address() as AddressInfo).port))
  );

function next(args: string[], env: Record<string, string>) {
  const child = spawn(process.execPath, [NEXT, ...args], {
    cwd: ROOT,
    env: { ...process.env, NODE_ENV: "production", ...env },
  });
  let output = "";
  child.stdout.on("data", (chunk) => (output += chunk));
  child.stderr.on("data", (chunk) => (output += chunk));
  return { child, output: () => output };
}

const open = async (path: string) => {
  const response = await fetch(siteUrl + path);
  return { status: response.status, body: await response.text() };
};

beforeAll(async () => {
  data = createServer(async (request, response) => {
    try {
      response.end(await readFile(new URL(`./fixtures${request.url}`, import.meta.url)));
    } catch {
      response.writeHead(404).end();
    }
  });
  const dataUrl = `http://127.0.0.1:${await listen(data)}`;
  const env = { RESOURCES_DATA_URL: `${dataUrl}/resources.json`, GUIDES_BASE_URL: `${dataUrl}/guides` };

  const build = next(["build"], env);
  const code = await new Promise((resolve) => build.child.on("close", resolve));
  if (code !== 0) throw new Error(`next build failed:\n${build.output()}`);

  const probe = createServer();
  const port = await listen(probe);
  await new Promise((resolve) => probe.close(resolve));
  const start = next(["start", "-H", "127.0.0.1", "-p", String(port)], env);
  site = start.child;
  siteUrl = `http://127.0.0.1:${port}`;
  await vi.waitFor(
    async () => {
      const { status } = await open("/");
      if (status !== 200) throw new Error(`/ answers ${status}:\n${start.output()}`);
    },
    { timeout: 20_000, interval: 200 }
  );
}, 180_000);

afterAll(() => {
  site?.kill();
  data?.close();
});

it("shows the featured resource on the home page", async () => {
  const { status, body } = await open("/");
  expect(status).toBe(200);
  expect(body).toContain("Fixture Course");
});

it("lists resources by topic, and the guides", async () => {
  const { status, body } = await open("/resources");
  expect(status).toBe(200);
  expect(body).toContain("DevOps Fixture");
  expect(body).toContain("The fixture reason.");
  expect(body).toContain('href="https://example.com/course"');
  expect(body).toContain('href="/resources/guides/demo-guide"');
  expect(body).not.toContain("Topic Without Resources");
});

it("renders a guide's Markdown", async () => {
  const { status, body } = await open("/resources/guides/demo-guide");
  expect(status).toBe(200);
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
