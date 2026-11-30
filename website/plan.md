# RMHH Deterministic Web Runtime Plan

## Direction
The webpage is the clean runtime boundary for RMHH. Google Drive remains source/archive storage and is not treated as the live execution environment. The initial web runtime must not call an LLM, AI router, AI-generated dispatcher, or opaque wrapper chain.

## Product behavior
- Provide a local-first transcript workspace where a user can paste or load text.
- Preserve the raw source in memory and display a SHA-256 hash for provenance.
- Run deterministic Reading, Session, and Deconstruction analyses in the browser using explicit TypeScript implementations that mirror the inspected historical room contracts.
- Keep source text, derived analysis, and metadata visibly separate.
- Show topic-shift flags, recurring anchors, symbolic session signals, astrology missing-data status, and speaker-attribution rows.
- Never rewrite the source silently; derived outputs are separate and downloadable as JSON.
- Make the AI boundary explicit: no LLM, no external model, no AI routing, and no automatic upload to Drive.

## Project structure
- `client/src/pages/Home.tsx`: deterministic workspace UI and analysis controls.
- `client/src/index.css`: RMHH visual system.
- `client/public/manus-routes.json`: declared page route set.
- `plan.md` / `TODO.md`: implementation contract and acceptance state.

## Design

### Candidate styles
- **Archive-laboratory editorial** (0.07): dark ink, paper panels, evidence stamps, and calm tool-like affordances.
- **Desert signal station** (0.13): warm sand, cobalt, copper accents, and restrained instrumentation.
- **Minimal SaaS dashboard** (0.80): pale cards, generic metrics, and conventional navigation.

### Chosen style: Archive-laboratory editorial

**Design movement:** archival reading room meets a field laboratory notebook.

**Core principles:** source before interpretation; visible provenance; low-drama precision; warmth without gloss.

**Color philosophy:** deep ink and warm paper make long text comfortable; cobalt marks active computation; copper marks human authorship and unresolved edges.

**Layout paradigm:** an asymmetrical workbench: a narrow source rail, a broad analysis canvas, and a persistent evidence strip rather than centered dashboard cards.

**Signature elements:** cobalt rule-lines, copper provenance stamps, and monospaced evidence chips.

**Interaction philosophy:** every action states what it reads, what it derives, and what it does not change.

**Animation:** short opacity/translate transitions only for result arrival; no decorative looping motion.

**Typography system:** serif display for editorial headings, neutral sans for controls, monospace for hashes and engine receipts.

**Brand essence:** RMHH turns a living archive into inspectable, reproducible work without hiding the seams. Personality: exacting, humane, grounded.

**Brand voice:** direct, plain, source-conscious. Example lines: “Read the whole thing before deciding what it is.” and “Derived output is not the source.”

**Wordmark & logo:** an RMHH monogram framed by a small open bracket, suggesting an archive record that can be entered and inspected.

**Signature brand color:** cobalt signal blue `#1d4ed8`.

## Public front-line expansion (2026-11-14)
The public website now sits above the deterministic workbench. The root route is the I Am Legend / Prolific Pontificating Pontiff front line, with Books, Engines, Archive, Sessions, About, and Contact routes. The original deterministic browser workbench remains available at `/workbench`; it is not treated as the public memoir itself.

The site uses a source-aware editorial voice: it may describe Matthew's reported 1,537-day period, Cleopatra, the memoir map, the seven core rooms, and the archive scale, but it must not present AI-generated aspiration as launch status. Wayfinder is retired; R.A.V.E.N. and PAWS are concepts; the House has bounded tests and design material; the books remain drafts and working manuscripts. The supplied Cleopatra field image is reused rather than generating a lookalike.

The public UI is implemented in `client/src/components/SiteLayout.tsx` and the page modules under `client/src/pages/`; the deterministic workbench remains in `client/src/pages/Home.tsx`. The route manifest is kept in `client/public/manus-routes.json`.
