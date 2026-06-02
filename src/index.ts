import { Hono } from "hono";

type Bindings = { ASSETS: Fetcher; GITHUB_TOKEN?: string; SCRIPTS_REPO?: string; PSRA_URL?: string; PSRA_KEY?: string };
const app = new Hono<{ Bindings: Bindings }>();

const DEFAULT_REPO = "whobcode/Python-Scripts";
function ghHeaders(env: Bindings): HeadersInit {
  const h: any = { "User-Agent": "isl-launcher", Accept: "application/vnd.github+json" };
  if (env.GITHUB_TOKEN) h.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  return h;
}

app.get("/api/scripts", async (c) => {
  const repo = c.env.SCRIPTS_REPO || DEFAULT_REPO;
  try {
    const info = (await (await fetch(`https://api.github.com/repos/${repo}`, { headers: ghHeaders(c.env) })).json()) as any;
    const branch = info.default_branch || "main";
    const tree = (await (await fetch(`https://api.github.com/repos/${repo}/git/trees/${branch}?recursive=1`, { headers: ghHeaders(c.env) })).json()) as any;
    const scripts = (tree.tree || [])
      .filter((n: any) => n.type === "blob" && n.path.endsWith(".py"))
      .map((n: any) => ({ path: n.path, name: n.path.split("/").pop(), url: `https://raw.githubusercontent.com/${repo}/${branch}/${n.path}` }));
    return c.json({ repo, runner: c.env.PSRA_URL ? "configured" : "not-configured", scripts });
  } catch (e: any) { return c.json({ error: e.message ?? "failed" }, 502); }
});

// POST /api/launch { url, args? } -> dispatch to PSRA
app.post("/api/launch", async (c) => {
  const { url, args } = (await c.req.json().catch(() => ({}))) as { url?: string; args?: string[] };
  if (!url || !/^https:\/\//.test(url)) return c.json({ error: "https script url required" }, 400);
  if (!c.env.PSRA_URL) return c.json({ error: "runner not configured", detail: "Set PSRA_URL and PSRA_KEY to a deployed PSRA instance." }, 501);
  try {
    const res = await fetch(c.env.PSRA_URL, {
      method: "POST",
      headers: { "content-type": "application/json", Authorization: `Bearer ${c.env.PSRA_KEY ?? ""}` },
      body: JSON.stringify({ url, args: args ?? [] }),
    });
    return c.json({ launched: true, runnerStatus: res.status, result: await res.json().catch(() => ({})) });
  } catch (e: any) { return c.json({ error: "launch failed", detail: e.message }, 502); }
});

export default app;
