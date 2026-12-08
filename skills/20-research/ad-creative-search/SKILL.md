---
name: ad-creative-search
description: Search PostPlus Ad Library with natural-language visual queries, inspect and relax MUST chips, find visually or product-similar ads, and read 145-field creative insights and landing pages.
metadata:
  postplus:
    familyId: ad-library
    familyName: Ad Library
---

# Ad Creative Search

Find real competitor and category ads using PostPlus hybrid visual search, similarity matching, and single-ad deep inspection. All ad search, similarity, detail, and taxonomy calls cost `0` generation credits and follow workspace daily quotas.

## Core Rules

1. **Preserve natural language in `query`**: Pass natural-language visual, hook, scene, or copy descriptions (English or Chinese, `<= 300` chars) directly to `query`, paired with structured `filters`. Do not over-stuff `query` with redundant keywords.
2. **Default to precision (`strict_only: true`)**: Start with `strict_only: true` so results stay on-target. Only inspect/relax specific constraints via `relaxed_must_keys` or switch to `strict_only: false` when strict results are empty or broader visual inspiration is requested.
3. **Ground every claim in returned fields**: Never invent `archive_id`s, `asset_version_id`s, taxonomy slugs, active days, or landing-page claims. Preview URLs expire after `2-4` hours; download files locally via `stage_media_file` or `postplus media download` when permanent retention is needed.

## Workflow

### 1. Discover Taxonomy Slugs (When Needed)
- MCP: call `list_ad_taxonomy` when exact `category`, `subcategory`, G4 creative shortcut values, or `opening_predicate` keys are unknown.
- CLI: run `postplus ads taxonomy --json`.

### 2. Search Ads (`search_ads` / `postplus ads search`)
- MCP: call `search_ads` with `query`, `filters`, `sort` (`relevance` | `recent` | `active_days`), `strict_only: true`, `limit` (`1..50`, default `12`), and optional `cursor` or `relaxed_must_keys`.
- CLI: run `postplus ads search --query "..." --sort active_days --json` (pass filter flags as needed).
- Inspect `active_chips` and result `match_tier` (`strict` vs `expanded`), `matched_segment_start_sec` (video hook timestamps), and `matched_slot_order` / `slot_count` (carousel hits).
- **Chip relaxation**: To broaden an overly narrow query, pass specific chip keys in `relaxed_must_keys` (see [filters-and-taxonomy.md](references/filters-and-taxonomy.md)). Never treat `relaxed_must_keys` as exclusions.
- **Pagination**: Pass `next_cursor` along with the exact original `query`, `filters`, `sort`, and `strict_only` until `next_cursor` is `null`.

### 3. Find Similar Ads (`find_similar_ads` / `postplus ads similar`)
- MCP: call `find_similar_ads` with `archive_id` (digits) and/or `asset_version_id` (UUID for a specific carousel slot) and `mode`:
  - `hybrid` (default): balances product category and visual execution.
  - `style`: cross-category cinematography, framing, pacing, and visual grammar.
  - `product`: same-category product subject and offer alignment.
- CLI: run `postplus ads similar <archive-id> --mode style --json`.

### 4. Inspect Single-Ad Anatomy (`get_ad_detail` / `postplus ads show`)
- MCP: call `get_ad_detail` with `archive_id`.
- CLI: run `postplus ads show <archive-id> --json`.
- Read 145-field creative classifications, ordered carousel `slots[]`, `basic_transcript`, copy/CTA, and L1 `landing_pages[]` (see [similarity-and-carousel.md](references/similarity-and-carousel.md)).

## Quotas & Availability Boundaries

- DMCA-withdrawn ads are hard-filtered (`404 ad_not_found`); Meta advertiser-paused ads (`status: "inactive"`) remain archived and viewable.
- Workspace daily quota limits (`429 postplus_cli_daily_quota_exceeded`) or plan eligibility errors (`402 postplus_cli_subscription_required` on `Team+` in GA) stop further paging and surface the returned action link verbatim.

## References

- Structured filter schema, 12 G4 shortcuts, and MUST-chip relaxation: [filters-and-taxonomy.md](references/filters-and-taxonomy.md)
- Similarity modes, carousel slot targeting, and 145-field detail anatomy: [similarity-and-carousel.md](references/similarity-and-carousel.md)
