# Hearing and Tinnitus Solutions

This is the existing Dr. Robert Melton website. Continue it rather than rebuilding it.

Before editing, read:

1. `AGENTS.md` for project and installed Next.js instructions.
2. The imported handoff below for conversation context, current behavior, local setup, deployment, validation and pending clinic decisions.
3. `PRODUCT.md` and the latest sections of `DESIGN.md` for product boundaries and approved design refinements.

Inspect Git status and preserve unrelated work. Follow Diego's latest request over historical notes. Some older README/launch-note statements about private hosting and broader animation are superseded by the handoff and shipped source.

Critical boundaries:

- Static Next.js export, live at https://htsaudiology.com/; review copy at https://diegocaputo9.github.io/hts-audiology/.
- No backend or patient records here. Booking embeds the clinic’s own CounselEAR request page; never submit test requests. Contact prepares a visitor email-app draft.
- The questionnaire is an original browser-only reflection, not the validated TFI.
- English defaults; Spanish covers the whole site. Preserve input/answer state on language changes.
- Preserve stationary photos, immediate hero text, selective heading masks, coordinated fades and navigation memory. The phone portrait scrolls normally; do not pin it.
- Do not invent clinical services, certifications, staff identities, reviews or patient outcomes.
- `main` pushes change the live clinic website and the review site. Documentation handoff alone does not require publication.

The next task must come from Diego; do not treat pending clinic decisions as authorization to implement them.

Detailed handoff: @docs/claude-code-handoff.md
