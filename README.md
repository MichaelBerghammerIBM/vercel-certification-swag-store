# vercel-certification-swag-store

Swag store for the Vercel Partner Certification. Next.js 16 (App Router, Cache Components), IBM Carbon, Swag Store API.

**Live:** https://vercel-certification-swag-store.vercel.app/

## Setup

```bash
pnpm install
cp .env.example .env.local   # add SWAG_API_BYPASS_TOKEN
pnpm dev
```

| Variable                | Purpose                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| `SWAG_API_URL`          | API base URL                                                                              |
| `SWAG_API_BYPASS_TOKEN` | Sent as `x-vercel-protection-bypass`. Server only, validated with zod in `src/lib/env.ts` |

`pnpm build` · `pnpm lint` · `pnpm typecheck`

**Stack:** Next 16.5 · React 19.3 · `@carbon/react` · Tailwind 4 (layout only, colours via Carbon tokens) · zod · pnpm

## Structure

```
src/
  app/            routes, metadata, actions/cart.ts (Server Actions)
  lib/api/        server-only API client: products, cart, promotions
  lib/cart.ts     cart cookie + current cart
  components/     home, product, search, cart, header/footer, ui (Carbon wrappers)
```

All API access goes through `src/lib/api`. Caching is decided there, pages don't know whether a call is cached or not.

## Rendering model

Every route has a prerendered static shell. Shared data → `use cache`. Request data (cookies, searchParams, pathname) and live data (stock) → own `<Suspense>`, streamed.

| Part                            | Strategy                                                         | Why                                                                                   |
| ------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Header (logo, nav links, icons) | Static shell                                                     | Server Component, no data                                                             |
| Active nav link                 | `<Suspense>`, fallback = same links unhighlighted                | `usePathname()` is runtime data. Only the highlight waits, the links are in the shell |
| Footer year                     | `use cache` + `cacheLife('days')`                                | `new Date()` in an uncached component would make the root layout dynamic              |
| Promo banner                    | `use cache` + `cacheLife('minutes')`, tag `promotions`           | See D4                                                                                |
| Featured products               | `use cache`, profile `products`, tag `products`                  | Same for everyone, `?featured=true&limit=6`                                           |
| Product info                    | `use cache` per slug, tags `products` + `product:<slug>`         | Same for everyone. `generateMetadata` hits the same cache entry                       |
| Product slugs                   | `use cache`, feeds `generateStaticParams`                        | Known products prerendered at build, unknown slugs render on demand                   |
| Stock + quantity + Add to Cart  | **not cached**, one `<Suspense>`                                 | Spec says real-time. One fetch feeds all three                                        |
| Cart badge + cart panel         | **not cached**, `<Suspense>`                                     | Per user, reads the cookie                                                            |
| Search results                  | `searchParams` read in `<Suspense>`, calls cached `listProducts` | URL is request data, catalog behind it is cacheable per query                         |
| Search title + filters          | Static shell                                                     | Categories are cached                                                                 |

## Decisions

| #   | Decision                                           | Notes                                                                                                                                                                                                                                                 |
| --- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | `cacheComponents: true` is the only caching switch | No `dynamic` / `revalidate` / `fetchCache` segment configs. Custom profile `products`: stale 5 min, revalidate 15 min, expire 1 h                                                                                                                     |
| D2  | Catalog reads are cached and tagged                | `products` for everything, `product:<slug>` per product. Allows `updateTag` (Server Action) or `revalidateTag(…, 'max')` (webhook) later, not needed for the assignment                                                                               |
| D3  | Stock is never cached                              | `Purchase` fetches stock once and passes it to the indicator (`lowStock` → "Only n left"), the `NumberInput` max and the disabled button                                                                                                              |
| D4  | Promo is cached for minutes                        | `/promotions` returns a random active promo per call. Uncached = new banner on every request. A few minutes of the same promo is fine and saves an API call per page view. If the API fails the banner is just hidden                                 |
| D5  | Cart lives on the API, app only keeps the token    | httpOnly cookie `cart_token`, `sameSite=lax`, `secure` in prod, 30 days. API drops carts after 24 h inactivity → stale token = empty cart, next add creates a new one and retries once                                                                |
| D6  | Cart mutations are Server Actions                  | zod validation (actions are public POST endpoints), stock re-checked on the server incl. what's already in the cart (3 + 3 must not pass with 5 in stock). The API doesn't check stock on update, so the action does                                  |
| D7  | `refresh()` after every cart action                | Only creating a cart sets a cookie (which re-renders anyway). Update/remove only call the API, without `refresh()` badge and panel would be stale. No `updateTag` / `revalidatePath`, nothing cart-related is cached                                  |
| D8  | `getCurrentCart` wrapped in React `cache()`        | Badge and panel need the cart in the same request → one API call                                                                                                                                                                                      |
| D9  | Cart = header overlay, no `/cart` route            | Client component only owns open/closed. Count and contents are server-rendered slots                                                                                                                                                                  |
| D10 | Search state lives in the URL                      | `?q=&category=&page=`. Refresh, share, back/forward just work. Unknown categories are ignored                                                                                                                                                         |
| D11 | Search input behaviour                             | Debounce 300 ms (reset on each keystroke), auto-search from 3 chars, empty field clears `q` and shows the default listing, Enter/submit searches immediately. Typing uses `router.replace`, submit uses `push`. Plain GET form as fallback without JS |
| D12 | 5 results per page + pagination                    | Spec asks for up to 5. Pagination is an addition, real links so pages are prefetched and shareable                                                                                                                                                    |
| D13 | Metadata                                           | Root: `metadataBase`, title template `%s \| Swag Store`, OG defaults. Home: absolute title. Search: static. PDP: `generateMetadata` + product image for OG/Twitter. `openGraph` is replaced, not merged, so `siteName` is repeated per page           |
| D14 | Carbon behind thin client wrappers                 | Pages and data stay Server Components, Carbon interactive parts in `components/ui`. Theme via `cds--white` class, footer `g100`                                                                                                                       |

## Known gaps

- Search has no pending indicator on client-side navigation yet (old results stay until the new ones arrive)
- No `error.tsx` around stock / cart, an API outage there breaks the page
- Categories are derived from `/products?limit=100` instead of `/categories`

## How I built this

I work AI-assisted day to day and used AI coding tools here too, as reference and for drafting code. I reviewed and reworked the output, the architecture and the decisions above are mine. Happy to walk through any part of it.
