---
name: media-generation
description: Generate and edit marketing images across 19 endpoints and produce single or batched Seedance 2.5 videos across 6 modes with role-bound references, Top-Up credit checks, and preview recovery.
metadata:
  postplus:
    familyId: media-production
    familyName: Media and Creative Production
---

# Media Generation

Unified PostPlus production skill for image generation/editing (`generate_image` / `postplus media generate-image`) and Seedance 2.5 video generation (`generate_video` / `postplus media generate-video`).

## Credit & Authorization Rules

1. **Standalone Top-Up credits**: Image and video generation consume non-expiring **Top-Up credits** (`0` credits are included in Free, Pro, or Team subscriptions). Seedance 2.5 checks a minimum pre-submit Top-Up balance (such as `>= 100 Credits`) before execution.
2. **Estimate without spending**: Estimate-only requests (`postplus media estimate`) calculate cost without reserving or executing. Never recharge credits or buy subscriptions without explicit user authorization.
3. **Stop on missing identity/intent**: Stop and clarify when product appearance, persona identity, offer, or CTA ambiguity would materially change the render.

## Workflow

1. **Ground context**: Load Brand Kit visuals/constraints (`brand-context`) or winning creative angles (`ad-creative-search` / `ad-pattern-analyst`) when relevant.
2. **Select branch & load schema**:
   - **Image tasks**: Read [image-models-and-roles.md](references/image-models-and-roles.md) to classify the task, pick from the 19 endpoints (default Nano Banana 2.1), and assign `binding` / `inspiration` / `omitted` roles.
   - **Video tasks**: Read [seedance-video-batch.md](references/seedance-video-batch.md) to pick from the 6 Seedance 2.5 modes, segment `>30s` scripts, or batch independent `clips[]` hook variants.
   - Inspect live endpoint fields and enums with `postplus media schema --json` or `postplus media schema --endpoint <endpoint> --json` whenever needed.
3. **Pass role media cleanly**: Pass each local path, HTTPS URL, or `postplus-media://` reference directly to its matching role flag (`--reference-image`, `--first-frame`, `--last-frame`, `--reference-video`, `--reference-audio`) or stage host attachments first via `import_chatgpt_file` / `stage_media_file` / `postplus media upload`.
4. **Submit & preview**: Run `generate_image` / `generate_video` (MCP) or the CLI command below, then present results with `preview_media` (`Media Preview Card`). Submit independent variants concurrently; keep request/result records under `.postplus/`.
5. **Resume & download**: On pending/uncertain outcomes, resume the SAME `operation_id` via `get_job`, `preview_media`, or `postplus media poll --handle <output.data.id> --output <result.json>`—never resubmit duplicate paid work. Save finished files locally via `stage_media_file` or `postplus media download --reference <output.data.artifacts[0].mediaReference> --output-file <path>`.

## Public Command Boundary

- Diagnostics: `postplus doctor --skill media-generation`
- Discover endpoints & fields: `postplus media schema --json` / `postplus media schema --endpoint <endpoint> --json`
- Estimate / poll / download: `postplus media estimate`, `postplus media poll`, `postplus media download`

<!-- BEGIN GENERATED EXECUTION EXAMPLE -->
```bash
postplus media generate-image image-nano-banana-2-1-text \
  --prompt "Describe the result you need" \
  --wait \
  --output ./result.json
```

```bash
postplus media generate-video video-seedance-2-5-text \
  --prompt "Describe the result you need" \
  --wait \
  --output ./result.json
```

Follow the CLI's structured result and reported next action; do not infer recovery from free-text messages.
Use existing PostPlus credits for requested work within existing authorization; estimate-only requests do not execute. Do not recharge, buy subscriptions, publish or change external advertising spend without applicable authorization. An initial reservation is not a final price or a hard cost cap. If a required hard final-cost limit cannot be enforced, do not execute; explain that limit.
Correct definite pre-submission field or format errors without changing the requested intent, mode or output constraints. After submission or an unknown outcome, resume the same operation through its returned checkpoint or action; never resubmit uncertain work, repeat exhausted recovery, or switch providers to bypass failure.
Keep raw results, operation identifiers and recovery commands in execution records. In ordinary chat, give the result, meaningful limitations, known cost and any necessary user decision; do not narrate uploads, polling, internal identifiers or JSON. When asked how media was made, provide the actual model, submitted prompt in the user language and references actually submitted with their roles.
<!-- END GENERATED EXECUTION EXAMPLE -->
