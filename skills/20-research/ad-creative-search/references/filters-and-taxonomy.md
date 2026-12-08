# Search Filters, Taxonomy & MUST-Chip Relaxation

Use this reference to construct exact `filters` for `search_ads`, `get_ad_analytics`, `postplus ads search`, and `postplus ads stats`, and to relax inferred constraints safely.

## `SearchFiltersSchema` Reference

### Brand, Category & Vertical
- `brand` (string) / `brands` (`string[]`, max `20`): Filter by canonical brand name or slug.
- `category` / `subcategory` (canonical `ad_library_product_categories` slugs from `list_ad_taxonomy`).
- `product_type`: `"software"` | `"hardware"` | `"physical_goods"`.
- `benchmark_tier`: `"ai_native"` | `"adjacent_best_in_class"`.
- `vertical_pack`: `"ai_saas"` | `"supplements_fb"` | `"beauty_dtc"`.

### Delivery, Longevity & Geography
- `status`: `"active"` | `"inactive"` | `"unknown"`. Note: `"inactive"` remains searchable; DMCA-withdrawn ads are never returned.
- `min_active_days` (`0..3650`): Use `30` or higher to isolate evergreen winners (`winner_30d`).
- `country`: Uppercase ISO-2 code (e.g. `"US"`, `"GB"`) or `"ALL"`.
- `platform`: Ad platform identifier (e.g. `"meta"`).

### Media Specs & Opening Predicates
- `media_type`: `"video"` | `"image"`. To isolate multi-card carousels, use `classifications` / `tags` with `asset.media_kind=carousel`.
- `aspect_ratio`: `"vertical"` | `"horizontal"` | `"square"`.
- `duration_ms_min` (`0..3600000`) / `duration_ms_max` (`1..3600000`, `duration_ms_min <= duration_ms_max`).
- `language`: Spoken/detected language code (e.g. `"en"`, `"zh"`).
- `people_count`: Bucket value from `list_ad_taxonomy`.
- `opening_predicate` (`0-5000ms` video opening): `"opening_has_question"` | `"opening_has_product_closeup"`.

### 12 G4 Creative Shortcuts
Map directly to canonical taxonomy fields (retrieve allowed option IDs from `list_ad_taxonomy`):

| Shortcut Param | Canonical Taxonomy Field |
| --- | --- |
| `visual_format` | `creative.visual_elements` |
| `content_element` | `creative.content_elements` |
| `hook_mechanism` | `hook.mechanism` |
| `hook_visual_cue` | `hook.visual_cue` |
| `pain_point` | `persuasion.pain_point_types` |
| `benefit` | `persuasion.benefit_types` |
| `proof_type` | `persuasion.proof_types` |
| `cta_type` | `persuasion.cta_types` |
| `offer_type` | `persuasion.offer_types` |
| `message_angle` | `persuasion.message_angles` |
| `market_target` | `persuasion.market_target` (`b2b` \| `b2c`) |
| `slide_role` | `slide.narrative_role` |

### Generic Classification & Exclusions
- `classifications` (`string[]`, max `12`): Expressions formatted as `field=option` (or `field:field=option` with the `field:` prefix) or `predicate:id=true`.
- `tags` (`string[]`, max `50`): Canonical `field=option` strings. Exclude noise IDs (`other`, `none`, `unknown`, `not_applicable`, `insufficient_evidence`, `no_product`, `not_in_catalog`).
- `exclude`: `{ brands?, categories?, media_types?, product_types?, countries?, tags? }`.

## `MUST` Chip Inspection & `relaxed_must_keys`

When `search_ads` parses a natural-language `query`, it derives structured `MUST` constraints returned in `active_chips`.
1. If `strict_count` is `0` or too small, inspect `active_chips` to identify which inferred chip is overly restrictive (for example, an overly specific setting, country, or secondary hook tag).
2. Re-call `search_ads` with those chip keys in `relaxed_must_keys` while keeping `strict_only: true` first.
3. Only set `strict_only: false` when the user asks for loose visual inspiration or when relaxing `MUST` chips still yields too few results (`match_tier: "expanded"`).
4. **Never** place relaxed keys into `filters.exclude`—relaxing removes a hard requirement; it does not negate it.
