# Content sources

Reviewed 6 September 2026. This records evidence for the portfolio copy and the origins of its linked media.

## Project selection

The project order is keep-mcp, human-api, llm-autobattler, ui-verify-bench, kryptisch, split-keyboards, yt-sponsor-detect, big-pond, heron-deterrent, agent-box, feuer-io and swift-raytracer. Each entry has one short paragraph. On 6 November 2026, Jannik chose lowercase slugs for every heading: repository or component names for AI-era work and descriptive slugs for older projects. Paragraphs name Human API, Two Generals, feuer.io, Swift and Big Pond where the slug differs. On 2 December 2026, Jannik chose to describe Kryptisch as Minute Cryptic in German, linking Minute Cryptic. Vorsorge is deferred. Wilo, Twitch Rerun Filter, the Tarkov calculator, the website itself and the tire testing contract entry were removed from the list.

The introduction combines the name, about text, AI sentence and contact links. Keep the wording concise and factual. Jannik supplied the Scylla build photos and confirmed that he assembled it and learned Colemak-DH. Do not imply that he designed the upstream hardware or firmware.

On 6 September 2026, Jannik chose to mention his current work at Ada Health in one sentence: "I'm a software engineer currently building regulated medical software at Ada Health." No separate Ada achievements or project entry are planned. He supplied the LinkedIn profile link and chose "I became proficient at software engineering before LLMs" for the AI sentence.

## feuer.io history

The current description treats the game as a continuing project, with the following evidence from its Git history. Dates use author dates where history was rewritten.

| Theme | Evidence |
| --- | --- |
| Started in 2018 | [Initial commit, July 2018](https://github.com/feuerdev/feuer/commit/d84faa6) |
| Docker and Jenkins | [Docker support, October 2021](https://github.com/feuerdev/feuer/commit/26e28be), [Jenkins pipeline](https://github.com/feuerdev/feuer/commit/140a878) |
| Browser code to React | [First React component, October 2022](https://github.com/feuerdev/feuer/commit/a8ad815) |
| Redux and sagas | [Auth refactor, July 2023](https://github.com/feuerdev/feuer/commit/54eb50f) |
| Next.js and shared-code monorepo | [Next boilerplate, November 2024](https://github.com/feuerdev/feuer/commit/1a44f63), [Monorepo setup](https://github.com/feuerdev/feuer/commit/6a7da21) |
| Vercel and Render deployment work | [Vercel build work](https://github.com/feuerdev/feuer/commit/8309c27), [Render preparation](https://github.com/feuerdev/feuer/commit/becb934) |
| Jotai | [Selection-state experiment, November 2024](https://github.com/feuerdev/feuer/commit/3e099f5) |
| Next.js back to Vite | [Replace Next with Vite, April 2025](https://github.com/feuerdev/feuer/commit/072a647) |
| Clerk and Zustand | [Clerk integration, May 2025](https://github.com/feuerdev/feuer/commit/0c4af2a), [dev state store](https://github.com/feuerdev/feuer/blob/dev/client/src/lib/state.ts) |

The README describes the hosting move from a VPS to Vercel and Render. This is a history of the project, not a claim that its old demo URLs are currently live. A separate microservices phase was not established in this review. Do not equate monorepo organisation with service architecture.

## Other copy

- [keep-mcp](https://github.com/feuerdev/keep-mcp): README and `src/server/keep_api.py`. On 6 September 2026, GitHub API searches for `"google keep" mcp in:name,description,readme` and `keep mcp in:name,description`, sorted by stars, found this to be the highest-starred dedicated Google Keep MCP server, with 94 stars. The next dedicated result, [davenicoll/google-keep-mcp](https://github.com/davenicoll/google-keep-mcp), had 10. Larger results were directories or unrelated products. The homepage qualifies popularity by GitHub stars, not downloads or users. Recheck this claim when updating the page.
- [Human API](https://human.feuer.dev): landing page and llms.txt reviewed on 5 November 2026. The repository is private, so the heading links to the live service. The question names the goal the service tests: agents finding, paying for and using a human answer on their own.
- [Two Generals](https://twogenerals.feuer.dev): the [llm-autobattler](https://github.com/feuerdev/llm-autobattler) README and PRD reviewed on 5 November 2026. Players buy an army within a points budget and describe tactics in free text. An LLM compiles them into a restricted program that runs the battle without further model calls. Two players can duel in a private room. The repository is private, so the heading links to the live game.
- [ui-verify-bench](https://github.com/feuerdev/ui-verify-bench): the README, answer keys, reports and grades in the public repository. The post's numbers and charts come from the `results/runs.json` that `lib/analyze.mjs` builds there.
- heron-deterrent: the Home Assistant automation "Garden Bird: AI Heron Deterrent", reviewed on 6 November 2026. A Reolink animal event triggers a snapshot that the Google AI Task entity classifies as bird, raccoon or no threat. A bird or raccoon opens the pond water valve, a Zigbee switch on Zigbee2MQTT, for 20 seconds and sends a high-priority notification. The paragraph names birds only, at Jannik's request.
- agent-box: `proxmox/agent-box` in Jannik's private `setup` repository, reviewed on 6 November 2026. One unprivileged Proxmox container runs Claude Code and Codex as separate users. Jannik steers them from the Claude and ChatGPT apps. A 20-minute timer resumes one usage-limited Codex goal or turn once included usage is available again.
- [Sponsor detector](https://github.com/feuerdev/yt-sponsor-detect): README and classifier implementation reviewed. Local MobileBERT classification through Transformers.js, with remote model loading disabled. The README records unfinished segment boundaries and caption handling. Describe it as a prototype. Jannik made the repository public on 6 September 2026. GitHub's API reported public visibility and an anonymous HTTP request returned 200.
- [Scylla keymap](https://github.com/feuerdev/qmk_userspace/blob/main/keyboards/bastardkb/scylla/keymaps/feuerdev/keymap.c) and [Totem configuration](https://github.com/feuerdev/zmk-config-totem): personal configuration on top of upstream QMK and ZMK.
- [Raytracer](https://github.com/feuerdev/Raytracer) and [renderer code](https://github.com/feuerdev/feuerlib/tree/main/feuerlib/Raytracer): Swift pixel-buffer rendering, sphere intersections, shadows and recursive reflections, plus an iOS scene editor.
- [Big Pond](https://bigpond.feuer.dev): the [bigpond](https://github.com/feuerdev/bigpond) README, reviewed on 6 December 2026. The website shows which sea animals live at 30 holiday coasts and which ones to watch out for, from iNaturalist, OBIS and WoRMS data. It replaced the iOS app in the archived [fish](https://github.com/feuerdev/fish) repository, which Jannik started in 2020.

## Media

The page loads no images. These files are link targets and the link preview.

- `heron-deterrent.mp4` is Jannik's cropped Reolink recording from 26 May 2026, showing a magpie at the pond and the sprinkler firing. Encoded with ffmpeg-static 5 from the 1304 by 1240 pixel original: `-an -vf scale=652:620:flags=lanczos,setsar=1 -c:v libx264 -preset veryslow -crf 30 -pix_fmt yuv420p -profile:v high -movflags +faststart -map_metadata -1 -fflags +bitexact`. 10.9 seconds, 20 fps, no audio, 764,012 bytes.
- `agent-box-session.webp` is Jannik's Claude app screenshot from 6 November 2026, showing the agent-box device sheet with this portfolio session connected. Cropped to the sheet, excluding the status bar, the device list and the session list. Lossless WebP, 1080 by 900 pixels, 21,794 bytes, with metadata disabled.
- `scylla-built.webp` and `scylla-build.webp` are Jannik's photos of his finished Scylla and its assembly. Exported from the March 2025 originals at 904 by 1200 and 1200 by 904 pixels using cwebp quality 80 with metadata disabled. Their sizes are 50,922 and 97,738 bytes. The full-resolution JPEGs are not included.
- `og-image.png` is the link-preview image named by `og:image`. It is a 1200 by 630 pixel Chromium render of the name and "Senior software engineer" in black on white, in the browser's default sans-serif. PNG, 24,753 bytes. Regenerate it when the name or title changes.

## Plain-document review

The September 2026 review looked at [Fabrice Bellard](https://bellard.org/), [Brian Kernighan](https://www.cs.princeton.edu/~bwk/), [Simon Tatham](https://www.chiark.greenend.org.uk/~sgtatham/), [Donald Knuth](https://www-cs-faculty.stanford.edu/~knuth/), [Ron Rivest](https://people.csail.mit.edu/rivest/) and [Peter Norvig](https://www.norvig.com/).

Bellard's inline project links and short descriptions are the closest match. Tatham shows how native lists and direct descriptions can carry a substantial homepage. Knuth and Kernighan use horizontal rules to separate document sections. These references informed the content structure, not a copied visual theme.

The homepage now starts with the name, a short bio and contact links. Each project is a visible paragraph with links in context. The expandable notes, role eyebrow, repeated technology lines, numbered labels and generic source-link labels were removed. The detailed feuer.io history above is background evidence, with only a short summary on the homepage. The footer date is maintained manually.
