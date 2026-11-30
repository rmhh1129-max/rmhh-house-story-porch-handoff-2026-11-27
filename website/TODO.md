# RMHH deterministic webpage TODO

## Deterministic source workspace
- [x] The webpage provides a text workspace that accepts pasted or loaded transcript text without sending it to an AI service.
- [x] The raw source remains visibly separate from all derived outputs and is never silently rewritten.
- [x] The interface displays source character count, paragraph count, and SHA-256 hash.

## Historical room analysis surface
- [x] Reading analysis runs deterministically in-browser and reports paragraph/topic-shift flags and recurring anchors.
- [x] Session analysis runs deterministically in-browser, reports bounded symbolic signals, and defers astrology components when date/place/time data is incomplete.
- [x] Deconstruction analysis runs deterministically in-browser and keeps explicit speaker labels and attribution rows separate from source text.
- [x] Each analysis result can be downloaded as JSON without modifying the source.

## Provenance and AI boundary
- [x] The interface states that no LLM, external model, AI router, or automatic Drive write is used by the runtime.
- [x] Each result shows its input hash and a derived-output status.
- [x] Drive remains a documented archive/source lane rather than the live runtime.

## Delivery surface
- [x] The declared route manifest is served at `/manus-routes.json`.
- [x] The webpage is responsive and readable on mobile and desktop.
- [x] TypeScript diagnostics and the project check pass before checkpointing.

## Public memoir and archive front line
- [x] The root website presents I Am Legend / the original Prolific Pontificating Pontiff as the front-line feature, using the supplied Cleopatra image and the RMHH deep-ink, warm-paper, copper-and-cobalt visual language.
- [x] The public site provides Books, Engines, Archive, Sessions, About, and Contact routes, with responsive navigation and a clear link to the deterministic `/workbench`.
- [x] The Books page presents the memoir and framework map as drafts or working manuscripts rather than implying that every book is completed or published.
- [x] The Engines page explains the seven core rooms and I Am Legend without claiming that RMHH21/RMHH29 are currently required to run or that the House is fully deployed.
- [x] The Archive page displays corpus scale and evidence classes while keeping Matthew's own voice, manuscript prose, AI/engine output, document records, and unresolved material visibly distinct.
- [x] The site states the real project status: Wayfinder is retired; R.A.V.E.N. and PAWS are concepts or developing proposals; the House has bounded tests/design material; and the public site is being built.
- [x] The Sessions page labels clarity and Maders Matrix work as proposed, non-clinical reflection and does not claim validated efficacy or automatic booking.
