# vercel-certification-swag-store

A storefront built with **Next.js 16** (App Router, Cache Components) and **IBM Carbon** for the Vercel Partner Certification. It has a homepage, product detail pages, server-side search with URL state, and a session cart backed by the Swag Store API.

Live: https://vercel-certification-swag-store.vercel.app/

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in SWAG_API_BYPASS_TOKEN
pnpm dev
```

| Variable                | Purpose                                                                        |
| ----------------------- | ------------------------------------------------------------------------------ |
| `SWAG_API_URL`          | Base URL of the Swag Store API                                                 |
| `SWAG_API_BYPASS_TOKEN` | Sent as `x-vercel-protection-bypass`. Server-only, never exposed to the client |

Scripts: `pnpm build`, `pnpm lint`, `pnpm typecheck`.
