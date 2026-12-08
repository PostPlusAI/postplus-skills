# Similarity Matching, Carousel Slots & Single-Ad Detail

Use this reference when running `find_similar_ads`, `get_ad_detail`, `postplus ads similar`, or `postplus ads show`.

## 1. Visual Similarity Modes (`find_similar_ads`)

`find_similar_ads` computes multimodal similarity (`$0` LLM cost) from an existing library creative. Supply `archive_id` (numeric string) and/or `asset_version_id` (UUID).

| Mode | Behavior | Best Used For |
| --- | --- | --- |
| `hybrid` (default) | Balances visual execution and product/category fit | Direct creative variations for the same offer or category |
| `style` | Matches cinematography, framing, pacing, and hook grammar across categories | Borrowing proven visual storytelling from adjacent categories (e.g. SaaS/beauty -> supplements) |
| `product` | Anchors tightly on product type, subject appearance, and commercial context | Auditing direct product competitors and adjacent SKUs |

## 2. Carousel Single-Slot Targeting

A carousel ad often mixes distinct creative roles across its cards (`hook_cover`, `problem_agitation`, `step_or_list_item`, `solution_product_reveal`, `proof_or_result`, `offer_cta_endcard`).

1. From `search_ads`, inspect `slot_count` and `matched_slot_order` to see which card matched the query.
2. Call `get_ad_detail` (`postplus ads show <archive_id>`) to read the ordered `slots[]` array (`id` / `asset_version_id`, `sort_order`, `media_kind`, `headline`, `body`, `preview_url`).
3. Pass both `archive_id` and that specific slot's `asset_version_id` to `find_similar_ads` to find creatives matching **that individual card** rather than averaging the whole carousel.

## 3. Single-Ad 145-Field Anatomy (`get_ad_detail`)

`get_ad_detail` combines creative classifications, multi-slot/variant media, transcript, and L1 landing-page data:

- **Delivery & copy**: `brand_names`, `delivery_status` (`active` | `inactive`), `active_days`, `publisher_platforms`, `headline`, `body`, `cta_text`, `source_url`, `destination_url`.
- **Hook & opening (`0-5s`)**: `hook.mechanism`, `hook.visual_cue`, `hook.message_channels`, opening predicates (`opening_has_question`, `opening_has_product_closeup`), and `matched_segment_start_sec` on timeline hits.
- **Persuasion & offer**: `pain_point_types`, `benefit_types`, `proof_types`, `offer_types`, `cta_types`, `message_angles`, `emotional_drivers`, `audience_types`, `market_target`.
- **Production & format**: `visual_elements`, `content_elements`, `camera_perspective`, `setting`, `lighting_quality`, `edit_traits`, `detected_languages`, `basic_transcript`, and `emotion_radar`.
- **L1 Landing Pages (`landing_pages[]`)**: `source_url`, `final_url`, `final_domain`, `destination_kind`, `title`, and `headings[]`—use these to verify whether the ad's hook and offer match the destination page promise.

## 4. Archival & Availability Rules

- **Temporary preview links**: `preview_url` values expire in `2-4` hours. Download required assets locally via `stage_media_file` or `postplus media download` before referencing them in long-lived workflows.
- **Withdrawn vs. paused**: Ads removed via DMCA return `404 ad_not_found`; Meta ads paused by the advertiser remain accessible with `delivery_status: "inactive"`.
