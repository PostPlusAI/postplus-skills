---
name: ad-pattern-analyst
description: Quantify ad-market patterns using aggregated PostPlus analytics (media mix, survival, launch velocity, and winner lift), then validate every insight with concrete ad samples.
metadata:
  postplus:
    familyId: ad-library
    familyName: Ad Library
---

# Ad Pattern Analyst

Turn PostPlus Ad Library data into grounded creative strategy using macro SQL aggregation (`get_ad_analytics` / `postplus ads stats`) paired with concrete creative evidence (`search_ads` / `postplus ads search`). Both analytics and search cost `0` generation credits and follow workspace daily quotas.

## Strict 2-Phase Workflow

Never run `search_ads` blindly to guess market statistics, and never report quantitative patterns without real ad examples.

### Phase 1: Quantify Macro Patterns First (`get_ad_analytics` / `postplus ads stats`)
1. If category or tag slugs are uncertain, call `list_ad_taxonomy` (`postplus ads taxonomy --json`).
2. Call `get_ad_analytics` (`postplus ads stats`) on the target `SearchFiltersSchema` scope with `include_winner_lift: true` (defaults to 6 core dimensions, up to `20` items per dimension).
3. Read [metric-definitions.md](references/metric-definitions.md) before interpreting `unique_creatives`, `tagged_ads` denominators, `launch_velocity`, `winner_lift`, or small-sample locks (`<5` total ads / `<3` tag counts).

### Phase 2: Ground Patterns with `6-12` Sample Ads (`search_ads` / `postplus ads search`)
1. Select the analytical playbook from [playbooks.md](references/playbooks.md) (Category Winner Lift, Brand Creative DNA Audit, Blue-Ocean Gap Detection, or Ad-to-Landing-Page Funnel Alignment).
2. Run `search_ads` (`postplus ads search`) with matching filters (`sort: "active_days"` for evergreen winners or `sort: "recent"` for fresh launches) to retrieve `6-12` concrete representative ads (`archive_id`, brand, active days, copy, visual hook).
3. Call `get_ad_detail` (`postplus ads show`) when multi-slot carousel cards or L1 landing-page alignment are part of the playbook.

## Reporting & Handoff Discipline

- **Always cite observed denominators**: Report `total_ads`, `tagged_ads`, `unique_creatives`, `winner_lift`, and `data_observed_at`.
- **Separate Observed vs. Hypothesis**: `winner_lift > 1.0` measures over-representation among `30d+` surviving ads, not proven ROAS causality.
- **Respect small-sample locks**: When `total_ads < 5`, `get_ad_analytics` suppresses percentages and `winner_lift`—pivot to `search_ads` to inspect the individual ads directly rather than fabricating rates.
- **Production handoff**: When the user wants new creative variants built from validated findings, hand off the winning hook, proof, format, and offer angle to `media-generation`.

## References

- 4 analytical playbooks: [playbooks.md](references/playbooks.md)
- SQL metric definitions and guardrails: [metric-definitions.md](references/metric-definitions.md)
