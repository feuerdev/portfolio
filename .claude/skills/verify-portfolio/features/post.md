# Post

The UI verification benchmark post is a plain document with charts. A script swaps each chart image for
its inline SVG and shows a mark's details.

## Sub-features

- `post-content` shows the text, tables and charts.
- `post-charts` shows details on hover, tap and arrow keys. The cost chart also fades every other model.

## How to get to it (user POV)

- Open `/` and click ui-verify-bench.
- Open `/ui-verify-bench.html`.

## Driving it with playwright-cli

Preconditions:

- None beyond the baseline.

- **Load.** Run `playwright-cli open http://127.0.0.1:5011/ui-verify-bench.html`, then
  `playwright-cli eval "document.querySelectorAll('.wide svg').length"`. It equals the number of charts.
- **Hover.** Run `playwright-cli hover ".wide [data-tip^='Sonnet 5.6 low, Playwright'][data-group]"`. A box
  names the setup with its recall, time and cost, and only Sonnet 5.6 dots keep their colour.
- **Keyboard.** Tab to a chart and press `ArrowRight`, then `Escape`. The box moves from mark to mark and closes.
- **Phone.** At `resize 390 844` the charts scroll sideways, the page does not.
- **Proof.** Screenshot a chart with its box open at both widths.

## Gotchas

- Opened as a file, the page keeps the plain images because `fetch` needs a server.
