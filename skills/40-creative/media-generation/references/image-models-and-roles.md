# Image Models, Task Classes & Reference Roles

Use this reference when running `generate_image` or `postplus media generate-image`. Run `postplus media schema --endpoint <endpoint> --json` whenever exact live flags or enums are needed.

## 1. Image Task Classification & Reference Roles

| Task Class | Typical Input | Required Rule |
| --- | --- | --- |
| `text_to_image` | Prompt only | Use a `-text` endpoint (`0` reference images) |
| `image_edit` | Source image + edit instruction | Use an `-edit` endpoint; state what stays fixed vs. changes |
| `reference_image` | Style board or benchmark frame | Bind style/composition only; never copy competitor logos/identities |
| `product_image` | Product photo / Brand Kit asset | Bind product identity; forbid invented claims or label text |
| `banner_thumbnail` | Offer, hook, target placement | Lock exact `aspect_ratio` and legible text hierarchy |
| `storyboard_image` | Panel sequence | Keep consistent character/product descriptors across panels |
| `batch_variant` | Multiple hooks or personas | Vary only declared fields across concurrent requests |

- **Binding**: Preserves product, persona, or brand identity; submit via `--reference-image` on an `-edit` endpoint.
- **Inspiration**: Transfers framing, lighting, or mood; describe transferable visual qualities without copying source identity.
- **Omitted**: Off-scope, unsafe, or competitor-owned identity; do not submit.

## 2. All 19 Image Endpoints & Parameter Rules

Never silently switch an explicitly requested model, never pass `--reference-image` to `-text` endpoints (rejected as unsupported), and never pass `enable_web_search` (unsupported across all endpoints).

| Family | Endpoints | Aspect Ratios | Resolution / Size | Formats / Extra |
| --- | --- | --- | --- | --- |
| **Nano Banana 2.1 (Default)** | `image-nano-banana-2-1-text`, `image-nano-banana-2-1-edit` (`1-14` refs) | `9:16`, `16:9`, `1:1`, `4:5` | `1k` (default), `2k`, `4k` | `png`, `jpeg` |
| **Nano Banana 2** | `image-nano-banana-2-text`, `image-nano-banana-2-edit` (`1-14` refs) | `9:16`, `16:9`, `1:1`, `4:5` | `0.5k`, `1k` (default), `2k`, `4k` | `png`, `jpeg` |
| **Nano Banana 2 Lite** | `image-nano-banana-2-lite-text`, `image-nano-banana-2-lite-edit` (`1-14` refs) | `9:16`, `16:9`, `1:1`, `4:5` | Fixed `1k` | `png`, `jpeg` |
| **Nano Banana Pro (Text)** | `image-nano-banana-pro-text-{1k,2k,4k}` | `9:16`, `16:9`, `1:1`, `4:5` | Fixed by endpoint (`1k`/`2k`/`4k`) | `png`, `jpeg` |
| **Nano Banana Pro (Edit)** | `image-nano-banana-pro-edit-{1k,2k,4k}` | `9:16`, `16:9`, `4:5` (**no `1:1`**) | Fixed by endpoint (`1k`/`2k`/`4k`) | `png`, `jpeg` |
| **GPT Image 2** | `image-gpt-image-2-text`, `image-gpt-image-2-edit` | `1:1`, `9:16`, `16:9`, `4:5`, `5:4`, `3:4`, `4:3`, `2:3`, `3:2` | `1k` (default), `2k`, `4k` | `--quality`: `low`, `medium` (default), `high` |
| **Seedream v5.0 Lite** | `image-seedream-v5-lite-{text,edit,sequential,edit-sequential}` | Uses `--size` instead of `--aspect-ratio` | `--size <width>*<height>` (`3,686,400..16,777,216` px, default `1440*2560`) | `png`, `jpeg`; `--max-images` (`1..15`) on `-sequential` only |
| **Higgsfield Soul 2.0** | `image-higgsfield-soul-text` (text-only) | `9:16`, `16:9`, `4:3`, `3:4`, `1:1`, `2:3`, `3:2` | Fixed by ratio (no `--resolution` or `--quality`) | Optional `--style-id`, `--style-strength`, `--seed`, `--enhance-prompt` |
