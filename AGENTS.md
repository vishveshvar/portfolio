<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Agent Implementation Rules

All coding and design agents working in this repository MUST follow these permanent rules:

1. **Inspect before editing**: Inspect relevant existing files before modifying them.
2. **Follow the design system**: Adhere strictly to `DESIGN_SYSTEM.md` once visual specifications are approved.
3. **Preserve approved work**: Do not regress or alter previously approved sections without explicit instruction.
4. **Scoped changes**: Make focused, minimal, well-scoped changes per task.
5. **Avoid bloat**: Do not introduce unnecessary dependencies, abstractions, or speculative refactoring.
6. **No generic templates**: Do not introduce generic portfolio templates or boilerplate layouts.
7. **Factual accuracy only**: Never invent personal achievements, client results, metrics, or professional experience.
8. **Verify in browser**: Verify actual browser behavior (layout, responsiveness, interactions, console errors) before claiming visual completion.
9. **Accessibility & performance**: Respect semantic HTML, keyboard navigation, ARIA, `prefers-reduced-motion`, and mobile performance budgets.
10. **Track progress**: Update `SECTION_TRACKER.md` after completing each approved phase.
