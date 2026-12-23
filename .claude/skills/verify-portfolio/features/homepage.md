# Homepage

The homepage is one plain document: the introduction, contact links and the projects as
linked headings with one paragraph each, in browser-default styling.

## Sub-features

- `homepage-content` shows the introduction, the contact links and the projects in order.
- `homepage-links` keeps project anchors and the skip link working.

## How to get to it (user POV)

- Open `/`.
- Open a project anchor such as `/#human-api`.

## Driving it with playwright-cli

Preconditions:

- None beyond the baseline.

- **Load.** Run `playwright-cli open http://127.0.0.1:5011/`. The introduction names Ada Health
  and AI agents, followed by the four contact links.
- **Order.** Run
  `playwright-cli eval "[...document.querySelectorAll('article.project')].map(a => a.id).join(',')"`.
  The order is keep-mcp, human-api, llm-autobattler, ui-verify-bench, kryptisch, split-keyboards,
  yt-sponsor-detect, big-pond, heron-deterrent, agent-box, feuer-io, swift-raytracer.
- **Anchor.** Run `playwright-cli open http://127.0.0.1:5011/#human-api`. The human-api project is at
  the top of the viewport.
- **Proof.** Screenshot the page at desktop and at `resize 390 844`.

## Gotchas

- The homepage loads no images, video or external fonts. Project links to the Scylla photos, the
  heron clip and the agent-box screenshot open those files directly.
