# Analytics Metric Definitions & Guardrails

Use this reference to interpret `get_ad_analytics` (`postplus ads stats`) outputs accurately without denominator mistakes or privacy-guard surprises.

## Metric Definitions

### 1. `scope_summary`
- `total_ads`: Total non-withdrawn ads matching `filters` (includes Meta `inactive` ads unless filtered by `status`).
- `tagged_ads`: Subset of matching ads with completed creative taxonomy tags. **Important**: `tagged_ads` is the denominator for `tag_distributions` percentages (`all_pct`, `winner_30d_pct`), not `total_ads`.
- `active_brands`: Distinct brands present in the filtered scope.
- `unique_creatives`: Distinct media creatives (computed server-side from unique creative media content hashes).
- **Deduplication rate**: Compares `unique_creatives` to `total_ads` (`1 - unique_creatives / total_ads`), showing how heavily advertisers reuse the same visual across ad IDs, copy variants, or markets.
- `data_observed_at`: Latest observation timestamp (`MAX(observed_at)`) in the matched scope.

### 2. `media_mix`
- Counts and shares across `video`, `image`, and `carousel`.
- Carousel ads are identified via the `asset.media_kind=carousel` taxonomy tag rather than raw single-slot media kind, so multi-card ads are counted accurately as `carousel`.

### 3. `survival_buckets`
- Distribution of `active_days` across 5 buckets: `<7d`, `7-29d`, `30-59d`, `60-89d`, and `90d+`.
- Ads reaching `30+` days (`30-59d`, `60-89d`, `90d+`) define the `winner_30d` cohort.

### 4. `launch_velocity`
- Recent launch volume in `48h`, `7d`, and `30d` windows computed from `COALESCE(delivery_started_at, first_seen_at)` (true delivery start when available, never pure crawl time).

### 5. `tag_distributions` & `winner_lift`
- Returns Top-N (`<= 20` per dimension; defaults to 6 core dimensions) with machine `tag` code, human `label`, `all_pct` (share of `tagged_ads`), `winner_30d_pct` (share among `active_days >= 30` tagged ads), and `winner_lift` (`winner_30d_pct / all_pct`).
- `winner_lift > 1.0` means the tag appears more often in `30d+` surviving ads than in the broader scope. Treat this as survival correlation, not proof of ROAS causality.

### 6. `top_brands`
- Up to the Top 20 brands ranked by volume within the filtered scope.

## Engineering Guardrails & Privacy Locks

1. **No raw leakage**: `get_ad_analytics` never outputs raw `archive_id`s or ad copy; always use `search_ads` (`6-12` ads) for creative inspection.
2. **Small-sample lock (`total_ads < 5`)**: When a scope has fewer than `5` ads, `get_ad_analytics` returns counts only and suppresses percentages and `winner_lift`. Pivot to `search_ads` directly.
3. **Minimum tag threshold (`count < 3`)**: Individual tag buckets with fewer than `3` ads are automatically collapsed to prevent cross-filter differencing.
4. **Noise exclusion**: Generic noise values (`other`, `none`, `unknown`, `not_applicable`, `insufficient_evidence`, `no_product`, `not_in_catalog`) are stripped server-side.
5. **Latency & cache**: Bounded by an `1800ms` execution timeout and a 15-minute `ad_search_snapshots` pre-cache for unfiltered macro summaries. DMCA `withdrawn` ads are always excluded.
