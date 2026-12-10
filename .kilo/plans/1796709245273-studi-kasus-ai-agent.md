# Plan: Fill Studi Kasus AI Agent (Bluder Cokro CS)

## Goal
Populate the existing empty `content/docs/studi-kasus-ai-agent.mdx` with a full tutorial for building a Bluder Cokro customer-service AI Agent in Dify, following repo conventions and the source flow already in the project.

## Existing state (already done)
- `content/docs/studi-kasus-ai-agent.mdx` exists with frontmatter only (`title`, `description`, `icon: Bot`).
- `content/docs/meta.json` already lists `studi-kasus-ai-agent` in the "Tutorial Praktik" group after `studi-kasus-malang-strudel`.
- KB: `public/documents/bluder-cokro/v6_bluder_knowladgebase.txt` (note: filename typo "knowladgebase", missing "w" — reference exactly as-is).
- System prompt: `public/documents/bluder-cokro/sistem_prompt_bluder_cokro.txt` (persona: Belva).
- Tutorial flow: `public/documents/bluder-cokro/alur_tutorial.txt`.
- Model: `Gemini 3.5 Flash` (per alur_tutorial.txt, user's explicit choice).
- No image assets yet in `public/images/bluder-cokro/` (placeholders will render dashed boxes until assets are added).

## Decisions
- Slug: `studi-kasus-ai-agent` (unchanged, already in sidebar).
- Agent name: `Bluder Cokro CS` (from alur_tutorial.txt).
- Persona: `Belva` (from sistem_prompt_bluder_cokro.txt).
- Model: `Gemini 3.5 Flash` (user's explicit choice, matches alur_tutorial.txt).
- KB file reference: `v6_bluder_knowladgebase.txt` exactly as on disk (including typo).
- KB link: `public/documents/bluder-cokro/v6_bluder_knowladgebase.txt`.
- System prompt link: `public/documents/bluder-cokro/sistem_prompt_bluder_cokro.txt`.
- Image placeholders: sensible filenames under `public/images/bluder-cokro/` (e.g. `01-knowledgebase.png`, `02-buat-ai.png`, `03-nama-ai.png`, `04-model.png`, `05-sistem-prompt.png`, `06-tambah-knowledge.png`, `07-publish-preview.png`, `08-fitur-chat.png`), matching alur_tutorial.txt `<screenshoot>` markers. User to drop actual files later.
- Complaint/escalation handling: covered in system prompt section 6 (PENANGANAN KHUSUS) — include in troubleshooting or as a note.

## Affected Files
- Edit `content/docs/studi-kasus-ai-agent.mdx`: fill body with tutorial.
- (Optional) `content/docs/membuat-knowledge-base.mdx`: add link to this tutorial in "Langkah Selanjutnya" (consistent with Malang Strudel).
- (Optional) `content/docs/studi-kasus-malang-strudel.mdx`: cross-link to AI Agent tutorial.
- Assets to add later: `public/images/bluder-cokro/*.png`, `public/documents/bluder-cokro/` already present.

## Tutorial structure (from alur_tutorial.txt + repo conventions)
1. Frontmatter: title, description, `icon: Bot`.
2. Intro: konsep Dify Agent, bedanya dari Chatflow (Malang Strudel).
3. Mermaid diagram: Agent flow (Start → Knowledge → LLM → Tools → Answer), left-to-right.
4. `## Langkah 1: Upload Knowledge Base Bluder Cokro` — Buka Knowledge → Upload `v6_bluder_knowladgebase.txt` → Hybrid Search → Save → pastikan status aktif. `<ScreenshotPlaceholder>`.
5. `## Langkah 2: Membuat AI` — Buka Agents → Create from blank → Nama "Bluder Cokro CS" → Role "Customer Service" → Create. `<ScreenshotPlaceholder>`.
6. `## Langkah 3: Membangun AI` — Model `Gemini 3.5 Flash` → Masukan sistem prompt (link/quote from `sistem_prompt_bluder_cokro.txt`) → Tambahkan knowledge `v6_bluder_knowledgebase` → Publish Update → tes Preview. `<ScreenshotCarousel>` or multiple `<ScreenshotPlaceholder>`.
7. `## Langkah 4: Fitur Opsional` — Chat Features: Conversation Opener, Follow-up, File Upload, Citations and Attributions, Show Thinking (penjelasan singkat tiap fitur). `<ScreenshotPlaceholder>`.
8. `<Accordions>` Troubleshooting: knowledge tidak aktif, jawaban dari asumsi (dilarang), tool/API tools nantinya di tutorial Nobox, kuota model, bahasa campur.
9. `## Langkah Selanjutnya` — link ke [Menyambungkan AI ke Nobox.ai](/docs/menyambungkan-ke-nobox) (referensi sistem prompt section 2 API Tools), [Publikasi dan API](/docs/publikasi-dan-api).

## Conventions to follow
- Bahasa Indonesia, gaya "Anda".
- `## Langkah N:` headings, `<Steps>/<Step>`.
- `<ScreenshotPlaceholder>` tanpa caption (consistent with rapikan file terakhir).
- `<Mermaid>` diagram left-to-right (`flowchart LR`).
- Use the zoom-capable `Mermaid` component (default zoom behavior now applies).
- Placeholder image filenames must match actual files when user adds them.

## Implementation Steps
1. Write full MDX body into `content/docs/studi-kasus-ai-agent.mdx` (keep existing frontmatter, add `icon: Bot` already present).
2. Reference KB/system prompt documents via relative links under `/documents/bluder-cokro/`.
3. Optional: add cross-link in `membuat-knowledge-base.mdx` "Langkah Selanjutnya".
4. Run `npm run types:check` and `npm run build`.

## Validation
- Page appears in sidebar in correct order (already registered in meta.json).
- Placeholder images render dashed boxes, not broken.
- Mermaid diagram renders.
- `types:check` and `build` pass.

## Open Questions
- None blocked. Model resolved to `Gemini 3.5 Flash` per user. Image assets to be supplied by user separately.