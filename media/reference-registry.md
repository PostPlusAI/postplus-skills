# Media Reference Guidance

Reference roles are reasoning guidance, not an intermediate contract artifact.
The executing agent decides the role of each supplied asset from user intent and
approved upstream context, then expresses that decision directly in the final
prompt and request.

| Role | Use when | Action |
| --- | --- | --- |
| Binding | The render must preserve identity, product appearance, first/last state, timing, motion, voice, or approved continuity. | Submit it in the endpoint slot that controls that property and name its role in the prompt. |
| Inspiration | The task should learn structure, pacing, composition, camera grammar, tone, or mood without copying identity. | Use only if the selected endpoint can benefit from it; describe the transferable quality, not the source identity. |
| Omitted | The asset is rejected, unsafe, off-scope, a competitor identity, or has no clear job in this render. | Do not upload or submit it. |

Typical routes:

| Task | Optional preparation | Skill |
| --- | --- | --- |
| Image generation/edit | `brand-context` or `ad-creative-search` when useful | `media-generation` |
| Video from prompt, frames, references, audio, or motion | `brand-context`, `ad-creative-search`, or `ad-pattern-analyst` when useful | `media-generation` |

Use current PostPlus schema for endpoint availability, media cardinality, field
names, enums, and defaults. Omit a reference whose intended influence is unclear;
ask the user only when the ambiguity would materially change the render.
