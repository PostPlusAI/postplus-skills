---
name: brand-context
description: Maintain shared team Brand Kits from official websites or supplied materials, and reuse verified brand facts, voice, visual identity, and audience context across PostPlus.
metadata:
  postplus:
    familyId: workspace-publishing
    familyName: Workspace, Publishing, and Meta
---

# Brand Context

Establish, update, and retrieve the workspace's shared Team Brand Kit using `brand_context` (MCP) or `postplus brand` (CLI). Team workspaces share read and write access across workspace members. The conversational AI performs brand synthesis directly from extracted evidence (`0` generation credits).

## Core Contract

1. **Read before updating**: Resolve the existing Brand Kit first so updates merge cleanly without dropping stable IDs, custom `sections[]`, or unrelated manual edits.
2. **Separate truth tiers**: Distinguish confirmed official facts, reasoned analysis (qualify inferences naturally), product claims (require proof and limits), unknowns (leave empty or omit—never fill literal `UNKNOWN`), and forbidden boundaries.
3. **Authorize ordinary saves**: A request to create, organize, or update a Brand Kit authorizes saving valid in-scope content without per-field confirmation. A preview-only request stops after presenting proposed updates without saving.
4. **Ask narrowly on conflicts**: Only stop and ask when missing or conflicting official evidence would alter product identity, SKU specs, pricing, or approved claims.
5. **Keep brand facts and ad research separate**: Never invent competitor ad performance from a homepage; use `ad-creative-search` or `ad-pattern-analyst` when real ad evidence is requested.

## Workflow

### 1. Resolve Existing Brand Context
- MCP: call `brand_context` with `action: "list"` (optional `query`), then `action: "get"` with `brand_id` (and optional `version_id`).
- CLI: run `postplus brand list --json` and `postplus brand show <brand-id> --json`.
- For a brand-new record, generate a fresh UUID for `brand_id` and start at `expected_revision: 0`.

### 2. Gather Official Evidence
- **Official HTTPS website**:
  - MCP: call `brand_context` with `action: "preview_website"` and `url`.
  - CLI: run `postplus brand preview --url <official-https-url> --json`.
  - Synthesize from both `preview.content` and readable `website_context` pages (About, product, pricing, support). Note unread pages or fetch limits honestly; never present a partial crawl as complete.
- **Pasted text or supplied documents**:
  - Read supplied materials directly with host tools and apply [brand-schema.md](references/brand-schema.md). Never fabricate `https://` URLs for local files.

### 3. Synthesize & Merge into Schema
- Read [brand-schema.md](references/brand-schema.md) for the exact `brandContentSchema` fields, types, UUID rules, and `128 KiB` serialized JSON cap.
- Preserve existing `products[].id`, `personas[].id`, `competitors[].id`, `sections[].id`, and owned `asset_id` references. Never put expiring preview links into `asset_id` fields.

### 4. Save & Reopen
- MCP: call `brand_context` with `action: "save"` (`brand_id`, `expected_revision`, `content`), then call `brand_context` with `action: "get"` (`brand_id`) so the `Brand Context Card` refreshes with the persisted revision.
- CLI: run `postplus brand save <brand-id> --revision <n> --file <content.json> --json`, then verify with `postplus brand show <brand-id> --json`.
- **Conflict & retry safety**: On an uncertain save outcome, retry the exact same `brand_id`, `expected_revision`, and `content`. On a confirmed revision conflict, re-read the latest brand, replay edits only to unchanged passages, and preserve both versions if the same passage was edited concurrently.

## References

- Full JSON schema, field mapping, and evidence rules: [brand-schema.md](references/brand-schema.md)
