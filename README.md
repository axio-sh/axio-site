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

## Content scope

The current copy is grounded in the Axio codebase and docs:

- Core commands (`run`, `chat`, `connect`, `auth`)
- Agent system (primary agents, subagents, `task` delegation)
- Tooling and policy defaults
- Provider/auth support (OpenAI Codex + Anthropic)
- Model selection behavior and settings persistence
- Current implementation status and roadmap items

Avoid overclaiming unsupported features (for example: treating `replay`, `runs`, or `index` as production-ready today).
