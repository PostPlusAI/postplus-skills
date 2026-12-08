# Brand Kit Schema & Evidence Mapping

Use this reference when constructing or updating `content` for `brand_context` (`action: "save"`) or `postplus brand save`.

## Hard Validation Rules (`brandContentSchema`)

- **Strict object**: Unknown top-level or nested keys are rejected. Only emit documented keys.
- **Payload cap**: Serialized `content` JSON must not exceed `131,072` bytes (`128 KiB`).
- **Array caps**: Maximum `32` items per array (`slogans`, `logos`, `colors`, `fonts`, `claims`, `forbidden`, `personas`, `glossary`, `competitors`, `avatars`, `voices`, `sources`, `products`, `facts`, `assets`), except `sections` (maximum `64`).
- **Unique UUIDs**: `products[].id`, `personas[].id`, `competitors[].id`, and `sections[].id` must each be valid UUIDs and unique within their array.
- **Unique glossary terms**: `glossary[].term` must be unique case-insensitively.
- **Public HTTPS URLs**: `website`, `claims[].evidence_url`, `competitors[].website`, `sources[].url`, and `products[].website` must be `https://` URLs (`<= 2048` chars) without embedded username/password or credential query parameters (`token`, `secret`, `signature`, `credential`, `api_key`).
- **Colors**: `colors[].hex` must match `^#[0-9a-fA-F]{6}$`.

## Complete Field Reference

### Core Identity & Voice
- `name` (required, string `1..200`): Official brand name.
- `website` (string, HTTPS or `""`): Canonical brand homepage.
- `summary` (string `<= 8000`): Concrete explanation of what the brand offers, for whom, and what makes it recognizable.
- `category` (optional, string `<= 1000`), `positioning` (optional, string `<= 8000`), `contact` (optional, string `<= 8000`).
- `language` (string `<= 200`): Supported brand communication language (not a guessed target market).
- `pronunciation` (string `<= 1000`): Only when explicitly provided or sourced.
- `slogans` (`string[]`, each `1..500`): Preserve genuine slogans; do not overwrite with unrequested taglines.
- `tone` (string `<= 8000`): Practical voice direction (direct/formal, technical/plain, warm/restrained) with brief do/don't copy examples grounded in brand language.
- `disclaimers` (optional, string `<= 8000`), `forbidden` (`string[]`, each `1..2000`).
- `glossary` (optional, `{ term: string (1..200), definition: string (1..2000) }[]`).

### Visual & Owned Media Assets (`brandAssetSchema`)
Each item in `logos[]`, `avatars[]`, `voices[]`, and `products[].assets[]` requires `{ asset_id: UUID, label: string (<= 200), usage: string (<= 1000) }`.
- Reuse verified owned `asset_id` UUIDs only. Never place an expiring preview link or invented UUID into `asset_id`.
- `colors[]`: `{ name (1..100), hex (#RRGGBB), usage (<= 1000) }`. Distinguish primary/accent/background/text roles from incidental page colors.
- `fonts[]`: `{ name (1..200), usage (<= 1000), size? (<= 100) }`.

### Products, Audience, Claims & Competitors
- `products[]`: `{ id: UUID, name (1..200), summary (<= 8000), website (HTTPS or ""), how_used? (<= 8000), pricing? (<= 8000), audience? (<= 8000), proof? (<= 8000), facts: string[] (<= 2000 each), assets: brandAssetSchema[] }`. Connect mechanism -> correct use -> practical outcome -> audience/situation -> proof -> limits.
- `product_lineup` / `product_lead_with` (optional, `<= 8000`).
- `audience` (string `<= 8000`) & `personas[]`: `{ id: UUID, name (1..200), description? (<= 8000) }`. Describe real trigger, job to be done, existing alternative, objection, trusted proof, and customer vocabulary inside `.description` prose rather than inventing extra keys.
- `claims[]`: `{ text (1..2000), evidence_url (HTTPS or "") }`. State the supported benefit and reason to believe without inflating into unproven superlatives.
- `competitor_landscape` / `competitor_comparison` (optional, `<= 8000`) & `competitors[]`: `{ id: UUID, name (1..200), website?, summary?, positioning?, pricing?, strengths?, weaknesses?, ads?, ad_angles? }`. Treat competitor copy as attributed claims; label proposed angles clearly as ideas unless observed via ad search.

### Provenance & Custom Chapters
- `sources[]`: `{ url (required HTTPS), title (<= 300), retrieved_at (ISO-8601 datetime), fields (string[] 1..200), excerpt (<= 8000) }`. Use real retrieval timestamps and real public HTTPS URLs.
- `sections[]`: `{ id: UUID, title (<= 200), body (<= 16000) }`. Use a `Sources` section for local documents or pasted materials that lack a public HTTPS URL, and preserve custom workspace chapters across updates.
