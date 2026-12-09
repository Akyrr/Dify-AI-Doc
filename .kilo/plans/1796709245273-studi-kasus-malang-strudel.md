# Plan: Add Malang Strudel Chatflow Tutorial

## Goal
Create a new practical tutorial `content/docs/studi-kasus-malang-strudel.mdx` following existing repo conventions, plus minimal sidebar/cross-link updates.

## Decisions
- Slug: `studi-kasus-malang-strudel`
- Example model: `gemini-2.5-flash`
- Chatbot persona: `Stella`
- Complaint branch: Answer node with CS contact details (no HTTP Request)
- Knowledge Base document: user will provide; tutorial only links/downloads placeholder
- Complaint branch contact details: use placeholders (`08xx-xxxx-xxxx`, `@malangstrudel`, `Senin–Minggu 08.00–17.00`) until user supplies real CS details

## Affected Files
- Create `content/docs/studi-kasus-malang-strudel.mdx`
- Edit `content/docs/meta.json`: add `studi-kasus-malang-strudel` after `studi-kasus-rag` in Tutorial Praktik group
- Edit `content/docs/membuat-knowledge-base.mdx`: add link to new tutorial in "Langkah Selanjutnya"
- Optional edit `content/docs/studi-kasus-rag.mdx`: add cross-link to new tutorial
- Optional assets: `public/images/malang-strudel/NN-nama.png`, `public/documents/malang-strudel/faq-malang-strudel.md`

## Implementation Steps
1. Add new MDX page with frontmatter (`title`, `description`, `icon: MessageCircleQuestionMark`).
2. Use `## Langkah N:` headings, `<Steps>/<Step>`, `<Mermaid>`, `ScreenshotPlaceholder`, `ScreenshotCarousel`, and `<Accordions>` as planned.
3. Teach the 3-branch Chatflow: FAQ, Small Talk, Complaint/Admin.
4. Use `gemini-2.5-flash` in examples and `Stella` persona.
5. Keep complaint branch as Answer node containing WhatsApp/Instagram/operating hours.
6. Add troubleshooting accordion and next-steps links.
7. Update sidebar order in `meta.json`.
8. Add cross-link in `membuat-knowledge-base.mdx` (and optionally `studi-kasus-rag.mdx`).
9. Run `npm run types:check` and `npm run build`.

## Validation
- Page appears in sidebar in correct order.
- Placeholder images render as dashed boxes, not broken images.
- Mermaid diagram renders.
- Type check and production build pass.

## Open Questions
- None. User will supply KB image/document assets.