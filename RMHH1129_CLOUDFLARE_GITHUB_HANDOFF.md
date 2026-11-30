# RMHH1129 Cloudflare / GitHub website handoff

This repository preserves the prior House/story handoff files and adds the complete public website in [`website/`](website/). The website package is the source to wire into the `rmhh1129.org` Cloudflare deployment.

## Intended launch shape

- `rmhh1129.org/` is the main public landing page and serves `website/client/src/pages/PublicHome.tsx`.
- The supplied colorful artwork remains the landing visual: `website/client/public/rmhh-front-page.png`.
- The translucent RMHH business-card layer is `website/client/public/rmhh-business-card-backdrop.png`.
- The road/cart/walking-silhouette runner is a permanent transparent hotspot in `PublicHome.tsx`; clicking it opens the primary story video modal rather than navigating away.
- The primary staged story video is `website/client/public/rmhh-cart-story.mp4`. It is not labeled as CapCut in source because its provenance was not independently confirmed.
- Credits appear after the primary video ends. They include Maders Matrix, RMHH services, Cleo's Promise, the preserved original front line at `/original`, and the separate House destination.
- The previous beige front line is preserved at `website/client/src/pages/OriginalHome.tsx` and routed at `/original`.
- Existing pages remain routed at `/books`, `/engines`, `/archive`, `/sessions`, `/about`, `/contact`, and `/workbench`.
- `house.rmhh1129.org` is separate and must not be replaced by this package.
- The contact form uses the server-side `contact.send` tRPC procedure and the existing owner-notification channel. No direct phone number or owner email address is included.

## Build and run

```bash
cd website
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
pnpm run start
```

The existing `website/Dockerfile` builds the frontend and server and starts `dist/index.js` on port 3000. It is the container deployment recipe for a server-capable Cloudflare path. The health endpoint is `/api/health`; the route manifest is `/manus-routes.json`.

## Runtime values

Use [`website/.env.example`](website/.env.example) as the names-only template. Real values must be supplied as deployment secrets or runtime variables; none are stored in this repository. In particular, do not put `MANUS_API_KEY`, `MANUS_JWT_SECRET`, database credentials, or notification credentials in browser code or Git history.

## Domain wiring boundary

The managed Manus preview/public deployment was verified separately at the temporary managed URL. This GitHub package is the source handoff for connecting the Cloudflare deployment to the root hostname `rmhh1129.org`. Do not point the House subdomain at this package. Preserve the root `/` as the colorful landing page and keep `/original` available as the prior-page link.

## Verification record

The source package was taken from managed checkpoint `8b3847e` after successful TypeScript checking and production building. The last managed public deployment was verified for `/`, `/original`, `/manus-routes.json`, `/api/health`, the artwork, the business-card backdrop, and the story video.

### Supplied media hashes

```text
rmhh-front-page.png              7ab0d2697e63c511a7de8ff919a3594e52dbab6258408a3fe7ba56380e0be41
rmhh-business-card-backdrop.png  74f443d15ffd7d00b47bc7a062b780da4e764dc9d2bf9d4491d2dde07bb96e88
rmhh-cart-story.mp4              f381b0e04962178187b758bb6f30d077900aaa651320d17ebfc0bdfd96dee423
```

## Scope boundary

This handoff contains website source and supplied website media only. It does not contain the protected RMHH corpus, private Drive material, House Python runtime, or technical House files beyond the separate documents already present in the parent handoff repository.
