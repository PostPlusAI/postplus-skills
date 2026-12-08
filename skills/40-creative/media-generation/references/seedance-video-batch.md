# Seedance 2.5 Video Modes, Segmentation & Batch Matrix

Use this reference when running `generate_video` or `postplus media generate-video`. Run `postplus media schema --endpoint <endpoint> --json` whenever exact live flags or enums are needed.

## 1. All 6 Seedance 2.5 Endpoints & Contracts

All Seedance 2.5 endpoints support `--resolution` (`480p` | `720p`, default `720p`), `--generate-audio` (boolean, default `true`), and `--output-format` (`mp4` | `mov`, default `mp4`). Never pass structured camera-motion fields (`camera_fixed`).

| Endpoint | Driving Inputs | `duration` | `aspect_ratio` |
| --- | --- | --- | --- |
| `video-seedance-2-5-text` | `prompt` only (no media) | `4..30` or `-1` (default `5`) | `adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| `video-seedance-2-5-first-frame` | Required `--first-frame` (image) | `4..30` or `-1` (default `5`) | Server-fixed `adaptive` (**omit `--aspect-ratio`**) |
| `video-seedance-2-5-first-last-frame` | Required `--first-frame` + `--last-frame` | Server-fixed `-1` | Server-fixed `adaptive` |
| `video-seedance-2-5-reference` | Optional `--reference-image` (`1-30`), `--reference-video` (`1-10`), `--reference-audio` (`1-10`) | `4..30` or `-1` (default `5`) | `adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| `video-seedance-2-5-edit` | Required `--reference-video` (`>=1`, max `10`), optional image/audio refs | Server-fixed `-1` | Server-fixed `adaptive` |
| `video-seedance-2-5-extend` | Required `--reference-video` (`>=1`, max `10`), optional image/audio refs | Server-fixed `-1` | Server-fixed `adaptive` |

- **Prompt bindings**: In `reference`, `edit`, and `extend`, bind assets explicitly in `prompt` using `[image N]`, `[video N]`, and `[audio N]` tags alongside exact visual subject, action, camera, timing, and dialogue.
- **Reference caps & formats**: Combined reference count max `50` (`images <= 30`, `videos <= 10`, `audios <= 10`). Accepted extensions: images `jpeg/jpg/png/webp/bmp/tiff/gif/heic`; videos `mp4/mov`; audios `wav/mp3`.

## 2. Multi-Clip Segmentation (`>30s` Scripts) & Batch Matrix

- **`>30s` explicit-duration videos**: Allocate the approved script across the fewest supported clips (`4-30s`), preferring `30s` clips with a shorter final clip (`>=4s`). Set each clip's duration explicitly and preserve total duration, complete dialogue, speaker assignments, reference roles, and cross-clip continuity.
- **Source-derived modes (`first-last-frame`, `edit`, `extend`)**: Retain server-derived duration and aspect ratio; do not invent duration overrides.
- **"Single Hypothesis × Multiple Hooks" Matrix**: When testing multiple creative hooks against one body/proof/CTA concept, keep each hook variant as a separate `clips[]` entry (or separate concurrent CLI request) rather than concatenating alternatives into one video.
- **Concurrency & Balance Gate**: Verify Top-Up credit balance (`get_account_status` / `postplus account`) before submitting Seedance batches (minimum pre-submit Top-Up threshold applies, e.g. `>= 100 Credits`). Submit independent clips concurrently, track all returned `operation_id`s in `preview_media`, and resume any pending clip via its original `operation_id`.
