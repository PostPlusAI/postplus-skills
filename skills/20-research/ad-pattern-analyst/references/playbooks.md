# Ad Pattern Analysis Playbooks

Always execute Phase 1 (`get_ad_analytics` / `postplus ads stats`) before Phase 2 (`search_ads` / `postplus ads search`, pulling `6-12` concrete sample ads). If `total_ads < 5`, skip aggregate percentages and inspect the matching ads directly with `search_ads`.

## Playbook 1: Category Winner Lift Decomposition

**Goal**: Identify which hooks, angles, proof types, offers, and visual formats survive `30+` days in a category or vertical.

1. **Aggregate**: Call `get_ad_analytics` with `category` / `subcategory` / `vertical_pack` / `product_type` and `include_winner_lift: true` across `hook.mechanism`, `hook.visual_cue`, `persuasion.message_angles`, `persuasion.offer_types`, `persuasion.proof_types`, and `creative.visual_elements`.
2. **Rank levers**: Isolate tags with high `winner_lift` (for example `>= 1.2`) and meaningful `winner_30d_pct` share, separating genuinely outperforming patterns from high-volume saturated tropes (`winner_lift <= 0.9`).
3. **Sample**: Run `search_ads` with `min_active_days: 30` and `sort: "active_days"` to pull `6-12` evergreen examples demonstrating the top-lift combinations.

## Playbook 2: Brand Creative DNA Audit

**Goal**: Reverse-engineer a single brand's or competitor set's creative engine (`brand` or `brands[]` up to `20`).

1. **Aggregate**: Call `get_ad_analytics` filtered to `brand` (or run per-brand comparisons).
2. **Audit 4 signals**:
   - **Media mix**: `video` vs `image` vs `carousel` share.
   - **Creative recycling**: `total_ads` vs `unique_creatives` (deduplication rate reveals localization, copy testing, or multi-ad reuse of the same asset).
   - **Test cadence vs retention**: Compare `launch_velocity` (`48h`, `7d`, `30d`) against `survival_buckets` (`<7d` churn vs `30-59d` / `60-89d` / `90d+` keepers).
   - **Core tag profile**: Dominant hooks, pain points, proof types, and CTAs.
3. **Sample**: Pull `6-12` ads splitting top `sort: "active_days"` evergreen anchors and `sort: "recent"` newest tests.

## Playbook 3: Contrarian / Blue-Ocean Gap Detection

**Goal**: Spot crowded consensus vs. under-tested, high-survival whitespace.

1. **Aggregate**: Call `get_ad_analytics` on the category/vertical and compare `all_pct` (market volume) against `winner_30d_pct` and `winner_lift`.
2. **Spot divergence**: Flag saturated low-lift angles (`high all_pct`, `winner_lift <= 0.9`) vs. underrepresented high-lift angles (`low all_pct`, `winner_lift >= 1.5`), and missing audience/pain-point pairings.
3. **Sample & cross-pollinate**: Pull `6-12` outlier winners via `search_ads`, optionally calling `find_similar_ads` (`mode: "style"`) to borrow fresh visual grammar from adjacent categories. Frame outputs explicitly as testable hypotheses.

## Playbook 4: Ad-to-Landing-Page Funnel Alignment

**Goal**: Verify how winning ads bridge their hook and offer onto destination pages.

1. **Aggregate**: Filter `get_ad_analytics` by `offer_type`, `cta_type`, or `message_angle` to see which persuasion mechanics carry `winner_lift > 1.0`.
2. **Sample & inspect**: Pull `6-12` winners via `search_ads`, then call `get_ad_detail` (`postplus ads show`) on each to inspect `headline`, `body`, `cta_text`, and `landing_pages[]` (`destination_kind`, `final_domain`, `title`, `headings[]`).
3. **Evaluate congruence**: Check whether the landing page headline and offer continue the ad's `0-5s` promise or introduce funnel friction.
