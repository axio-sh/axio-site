# Axio Website

Marketing website for `axio-sh/axio` built with Next.js 16 and TypeScript.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Custom CSS (no UI framework)
- Small client-side interaction layer for reveal and command-rotation effects

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run build
```

## Deployment (PM2 + Nginx)

This repo is set up to mirror the existing `kian.pw` deployment pattern.

- Production app process: `app-axio-sh` on port `3310`
- Development app process: `dev-axio-sh` on port `3311`
- PM2 files:
  - `ecosystem.config.js` (production)
  - `ecosystem.dev.config.js` (development)
- Deploy helper: `./deploy.sh` (production)

Server paths used by this setup:

- `/var/www/axio_sh` -> production working tree (symlink)
- `/var/www/axio_sh_dev` -> development working tree
- `/etc/nginx/sites-available/axio_sh.conf` -> Nginx virtual hosts (`axio.sh`, `www.axio.sh`, `dev.axio.sh`)
- `/etc/ssl/umbra/axio.sh/` -> Cloudflare Origin certificate and key

After DNS is in place for `dev.axio.sh`, verify end-to-end:

```bash
curl -I https://axio.sh
curl -I https://www.axio.sh
curl -I https://dev.axio.sh
```

## Content scope

The current copy is grounded in the Axio codebase and docs:

- Core commands (`run`, `chat`, `connect`, `auth`)
- Agent system (primary agents, subagents, `task` delegation)
- Tooling and policy defaults
- Provider/auth support (OpenAI Codex + Anthropic)
- Model selection behavior and settings persistence
- Current implementation status and roadmap items

Avoid overclaiming unsupported features (for example: treating `replay`, `runs`, or `index` as production-ready today).
