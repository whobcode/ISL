# Interactive Script Launcher (ISL)

Browse the [`Python-Scripts`](https://github.com/whobcode/Python-Scripts) catalog and launch any
script through the [PSRA](https://github.com/whobcode/PSRA) runner — on Cloudflare Workers
(TypeScript + Hono). Originally specced as a terminal TUI; rebuilt as a web launcher on Cloudflare.

## Features
- Live, filterable list of scripts (GitHub trees API)
- Select a script, pass args, and launch via your PSRA instance
- Runner status indicator; clean JSON result panel

## Run
```bash
npm install
cp .dev.vars.example .dev.vars   # set PSRA_URL + PSRA_KEY (deploy PSRA first)
npm run dev
```

## Deploy
```bash
wrangler secret put PSRA_URL
wrangler secret put PSRA_KEY
npm run deploy
```

## API
- `GET  /api/scripts` → `{ repo, runner, scripts[] }`
- `POST /api/launch` `{ url, args? }` → dispatches to PSRA

## Config
- `SCRIPTS_REPO` var (default `whobcode/Python-Scripts`), `GITHUB_TOKEN` secret (optional)
- `PSRA_URL`, `PSRA_KEY` secrets (the runner)

## Stack
Cloudflare Workers · Hono · GitHub API · PSRA
