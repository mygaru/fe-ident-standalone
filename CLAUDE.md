# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

Browser-side identity SDK for the MyGaru ad-tech platform. Fetches a user token, registers it as a Google Secure Signal, and injects it into Prebid.js instances. Ships as two IIFE bundles.

## Commands

```bash
bun install          # install deps
bun run build        # production build → dist/ (version banner from package.json)
bun run watch        # dev build with sourcemaps + watcher
bun run dev-server   # static server on :3000
bun run release      # release-it bump → auto-builds via after:bump hook
bun run deploy       # release → scp to CDN → Cloudflare cache purge
```

No test framework configured.

## Key Constraints

- **ES5 target** — `target: es5`, `downlevelIteration: true`. Must run on legacy browsers.
- **Zero runtime dependencies** — bundle is self-contained IIFE.
- **Cookie-based identity** — `fetch` uses `credentials: 'include'`.
- **Version banner** — `build.ts` reads version from `package.json`, no hardcoding.
