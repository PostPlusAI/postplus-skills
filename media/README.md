# Media Skill View

The public tree keeps category directories for discovery. Runtime ownership for media generation is unified under `media-generation`:

- Discover `media-generation` directly for image generation/edits and Seedance 2.5 video generation.
- Use `ad-creative-search` and `ad-pattern-analyst` when creative direction or benchmark evidence is needed before generation.
- `media-generation` interprets the approved context, chooses from the current PostPlus schema (`postplus media schema --json`), and executes via `generate_image` / `generate_video` (`postplus media generate-image` / `generate-video`).
- Do not insert architecture JSON, prompt-preflight reports, reference-contract files, or service-specific submitters between approved creative context and execution. They duplicate reasoning the agent can perform directly and can be mistaken for evidence that a hosted run occurred.

See [`reference-registry.md`](reference-registry.md) for compact reference-role guidance. Endpoint fields, media roles, enums, and defaults come from `postplus media schema --json`, not this documentation.
