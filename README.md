# PostPlus

Describe the creative research, brand context, or media production result you want. Your agent selects from 4 focused skills, uses your brand facts and PostPlus Ad Library evidence, and returns a usable result.

## Install and start

Ask your agent to follow the [official installation guide](https://postplus.io/postplus-agent-install.md).
The installer prepares PostPlus and its dedicated runtime automatically.
You do not need to install or upgrade Node.js or npm, and your system Node is not changed.

After installation, the agent uses the command path returned by the installer
for the current session, then continues your original task. New shells use the
registered `postplus` command.

The CLI includes its matching skills and verifies actual installed content.
After a change, your agent reads the updated instructions needed for your task
and continues in the current conversation. You do not need to open a new chat.
Correct installations are reused; do not run a separate skills installer.
Use `postplus install --current-directory` for a project-only installation.

Ask your agent for a concrete result, with relevant links or files and the
output you want. For example: “Find active skincare video ads running 30+ days with a question hook.”
Explore current capabilities and examples with `postplus list`; use
`postplus install --help` for installation options. The CLI derives available
skills from its bundled catalog, so this page does not maintain another list.
If you are unsure where to start, tell your agent the result you want; it can
ask one useful question and select the relevant skill. After an update, continue
your original task rather than repeating this introduction.

Cloud tasks require a connected account. Run `postplus auth login` when the CLI
requests it, and approve the real browser connection yourself. Never share
credentials with the agent. Ad search, ad analytics, and Brand Kit organization
cost `0` generation credits (governed by workspace daily quotas). Image and video
generation deduct standalone permanent Top-Up credits within your authorization.
Estimate-only requests do not execute. Recharging credits or buying subscriptions
requires explicit user authorization.

## Core workflows

- **Shared Team Brand Kit**: `postplus brand preview|list|show|save` (MCP `brand_context`) maintains shared team brand facts, voice, products, and visual assets.
- **Ad Library Visual Search & Pattern Analytics**: `postplus ads search|similar|show|taxonomy|stats` (MCP `search_ads`, `find_similar_ads`, `get_ad_detail`, `list_ad_taxonomy`, `get_ad_analytics`) searches winning creatives, inspects 145-field classifications and landing pages, and quantifies category/brand winner lift.
- **Image & Seedance 2.5 Video Generation**: `postplus media generate-image|generate-video|estimate|upload|download` (MCP `generate_image`, `generate_video`, `preview_media`, `stage_media_file`) creates ad images and batched videos from approved briefs and role-bound references.
- **Account & Quotas**: `postplus account` (MCP `get_account_status`) inspects workspace plan access and Top-Up credit balances.

## Saved results

Generated media uses the shared PostPlus media backend. `--wait` waits for
saving as well as the final charge. An interrupted save or uncertain operation
resumes on the original run (`postplus media poll` / `get_job`) without
submitting duplicate paid work. Permanent source failures are reported instead of
waiting forever.

Preview links from Ad Library search expire after `2-4` hours; download files
with `postplus media download` (or `stage_media_file`) when permanent local
retention is required. Keep `postplus-media://` references and operation records
for durable retrieval.

## Maintenance

Your agent continues the task while the CLI handles a required compatible update.
You can also run `postplus update` to update the CLI and its matching skills.
Official skill names are managed by PostPlus: local changes are overwritten and
retired skills are removed without prompts or backups. Keep custom skills under
separate names. Correct installations are reused.
After a successful update, continue the original task in the current conversation.
If the update fails, follow its reported action; do not repeat maintenance blindly.

```bash
postplus status
postplus skills verify
```

`status` reports installation and account state; `skills verify` verifies skill
content. `postplus doctor --help` explains readiness checks and their limits.
Hosted diagnostics check configuration, not live provider access or whether a
specific source can be downloaded. Those are verified when the request runs.
No disk check proves a running agent has loaded newly installed instructions.

## Repository navigation

- Each concrete `SKILL.md` is the entry for its task.
- Read local references only when the task enters their documented branch.
- `skills/catalog.json` is generated release metadata, not a second authoring source.
- CLI help/schema owns executable fields, typed actions, and command discovery.

## Product direction

<!-- BEGIN POSTPLUS PRODUCT BRIEF -->
PostPlus helps your AI agent research winning Meta ads, organize shared team Brand Kits, and generate high-converting images and videos.

Search and analyze winning ads: run natural-language hybrid visual searches across the PostPlus Ad Library, inspect 145-field creative classifications and L1 landing pages, match visually similar creatives, and quantify category or brand survival and winner lift.

Maintain shared team Brand Kits: extract official website evidence, separate confirmed facts from reasoned analysis, and keep voice, visual identity, and product context synchronized across Web, CLI, and MCP.

Generate ad images and Seedance 2.5 video batches: turn validated creative insights and role-bound references into new image variants and multi-hook video batches using standalone Top-Up credits.

Tell your agent what you want to research or produce, and it will select the matching skill and guide the workflow.
<!-- END POSTPLUS PRODUCT BRIEF -->

## License

PostPlus CLI and PostPlus Skills are source-available under the PolyForm Shield
License 1.0.0.

You may use PostPlus, including for commercial work, to create your own
marketing research, strategy, media, reports, outreach lists, and other
deliverables.

You may not sell, host, distribute, repackage, rename, or provide PostPlus or a
competing product or service as a substitute for PostPlus.

Every copy or distribution must include the license terms and the Required
Notice lines provided with this repository. Contact RealProductStudio for a
separate commercial license if you need rights outside the public license.

## CLI development

In the `postplus-cli` repository, `pnpm test` builds once and runs the full source-level and compiled-command test suite with at most two test files in parallel. Existing offline, account-state, recovery and installer assertions remain.

For an individual command test file, run `pnpm build` first, then `pnpm exec tsx --test src/<name>.test.ts`. Rebuild after source changes so command tests exercise the current code.
