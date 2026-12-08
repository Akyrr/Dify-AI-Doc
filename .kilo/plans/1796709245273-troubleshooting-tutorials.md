# Plan: Add Troubleshooting Sections to Key Tutorials

## Goal
Add a concise troubleshooting section near the end of three tutorials: `mulai-cepat.mdx`, `menyambungkan-model-provider.mdx`, and `membuat-knowledge-base.mdx`.

## Scope
- Content edits only in the three MDX files.
- No code or component changes.
- Use `<Accordions>` + `<Accordion title="...">` blocks, matching existing pattern in Mulai Cepat.

## Heading
- Section heading: `## Troubleshooting`
- Format: `<Accordions>` + `<Accordion title="...">` blocks.
- `mulai-cepat.mdx`: after the accordion "Catatan: Menghubungkan Model Provider..." and before "## Langkah Belajar Selanjutnya".
- `menyambungkan-model-provider.mdx`: after the final "---" / before end of file.
- `membuat-knowledge-base.mdx`: before "## Langkah Selanjutnya".

## Troubleshooting content

### Mulai Cepat
- Login/email verification email not received: check spam, use Google/GitHub login, wait a few minutes.
- Preview not responding: ensure an LLM model is selected in the LLM node; free 200 credits may be exhausted.
- "Model not available": account region/provider restrictions; try another model.
- Published web app not opening: app must be published; check browser pop-up blockers.

### Menyambungkan Model Provider
- "Invalid API key": key copied with extra spaces, expired/revoked, or wrong provider.
- Model not appearing after save: refresh page, re-open Model Provider, ensure status Configured.
- Quota/billing errors: free tier limits reached; check provider dashboard/credit limit.
- OpenRouter: selected model may require credits; choose a `:free` model.
- Gemini: API key created in wrong Google project or API not enabled.

### Membuat Knowledge Base
- Upload fails: unsupported format or file too large; split/compress document.
- Indexing stuck/failed: password-protected or scanned PDF; use text-based PDF; retry.
- No search results in chatbot: Knowledge Base not attached to app context; select it in LLM/Retrieval settings.
- Poor answers: adjust chunk size, use Hybrid Search, improve document structure.
- High Quality indexing requires an embedding model; configure one in Model Provider if missing.

## Validation
- Run `npm run types:check` and `npm run build`.
- Visually check MDX renders without broken components.
