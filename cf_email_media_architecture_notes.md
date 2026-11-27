# Cloudflare Email-to-Media Integration Notes

## Official sources reviewed

- Cloudflare, “Route emails”: https://developers.cloudflare.com/email-service/get-started/route-emails/
  - Email Service requires Cloudflare DNS onboarding. Routing rules can send inbound mail to a Worker. A Worker must be selected in the routing rule; the email handler is added to the deployed Worker.
- Cloudflare, “Email handler”: https://developers.cloudflare.com/email-service/api/route-emails/email-handler/
  - The incoming `message` provides `from` and `to` (envelope addresses), headers, `raw` as a `ReadableStream`, and `rawSize`. Cloudflare documentation demonstrates rejecting inbound messages over 25 MiB. It recommends `postal-mime` for MIME parsing.
- Cloudflare, “Upload objects”: https://developers.cloudflare.com/r2/objects/upload-objects/
  - R2 Workers bindings support `put()` for a single upload and multipart upload APIs for large/resumable assets. R2 multipart parts must be at least 5 MiB, except the final part. Existing story Worker reads from `env.PORCH_ASSETS`.
- Cloudflare, “Validate JSON Web Tokens”: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
  - Access-protected requests can carry a signed `Cf-Access-Jwt-Assertion` header; if adding a browser-facing media-admin API, authentication must be verified rather than relying on a hidden path.

## Account-specific read-only observations (Nov. 27, 2026)

- Existing Workers include `rmhh-house-story-porch-live` and `rmhh-house-email`.
- The story Worker serves static pages/assets from `env.PORCH_ASSETS` under `public/story-porch/` and only accepts GET/HEAD. Its listed media files include `assets/signature.png`, `assets/forge.jpg`, `assets/watcher-dog.jpg`, and `assets/willow-wind-loop.mp3`.
- The email Worker currently accepts only `house@rmhh1129.org` addressed messages from `weareseen99@gmail.com`; it generates a text reply and may attach a rendered Sonata WAV. It parses message body text itself and has no evident R2-media attachment handling.
- R2 buckets listed: `rmhh-archive` and `rmhh-house-private-archive`.
- No Worker source, bindings, routes, email rules, R2 objects, or deployment has been modified.

## Design implications

- A media swap can be a subject-driven command (e.g., `SWAP PHOTO-01`) with exactly one accepted attachment, then a validated manifest update. Keep previous objects rather than deleting them.
- Treat the 25 MiB inbound email size as a hard total-message cap; constrain attachment bytes below that. Provide a separate authenticated multipart upload path for larger MP4s/audio.
- Keep the current sender allowlist unless the owner explicitly requests another address. Email sender strings alone may be spoofable; enforce an additional trusted control (verified email authentication or signed confirmation) before changing public assets.
- Archive-source photographs are personal and not cleared for public use; do not upload them to the public site without explicit consent. Start with slots/controls and the existing public asset set only, unless the owner chooses specific images.
