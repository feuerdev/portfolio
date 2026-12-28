# Portfolio analytics

The HTTPS homepage at `feuer.dev` loads
[PostHog](https://posthog.com/docs/libraries/js) asynchronously from
`https://eu-assets.i.posthog.com/static/array.js`. It sends events to
`https://eu.i.posthog.com`. The project key in the source can only send events. Local
previews, Pages mirrors and policy pages do not load analytics. Do Not Track and Global
Privacy Control prevent loading and counting.

## Events

`$pageview` is a homepage visit. `link_click` is an activated link, named by its `link`
property:

| Link | Meaning |
| --- | --- |
| `project-keep-mcp` | keep-mcp links |
| `project-human-api` | human-api links |
| `project-llm-autobattler` | llm-autobattler links |
| `project-ui-verify-bench` | ui-verify-bench links |
| `project-kryptisch` | kryptisch and Minute Cryptic links |
| `project-split-keyboards` | split-keyboards photos, QMK and ZMK links |
| `project-yt-sponsor-detect` | yt-sponsor-detect links |
| `project-heron-deterrent` | heron-deterrent links |
| `project-agent-box` | agent-box links |
| `project-feuer-io` | feuer-io links |
| `project-swift-raytracer` | swift-raytracer links |
| `project-big-pond` | big-pond links |
| `contact-email` | Introduction email link |
| `contact-github` | Introduction GitHub profile link |
| `contact-linkedin` | Introduction LinkedIn link |
| `contact-resume` | Introduction résumé link |

Navigation remains native, including middle-clicks. Clicks are sent as beacons, because the
page is usually gone before PostHog's queue is sent. Early clicks, disabled JavaScript and
blocked analytics leave gaps. No events are replayed.

The page address is always `https://feuer.dev/`. Referrers contain only HTTP(S) origins.
Queries, fragments and campaign parameters are excluded before transmission.

## PostHog project

The project is shared with the other sites on `feuer.dev`, separated by `$host`. It runs in
[cookieless mode](https://posthog.com/docs/privacy/cookieless-tracking), so a returning
visitor counts as new each day. IP addresses are not stored. Keep the website privacy notice
aligned with the project's settings and data retention.

## Verification

Run `npm run build`, `npm test` and `git diff --check`. The unit tests exercise loading
preferences, payload sanitization, native link events and tracker errors. Browser
verification also needs to cover the real hosted script, CSP, native navigation and the
production-only guard. Intercept event requests during verification to avoid adding
artificial visits, and use a regular user agent, because PostHog drops events from headless
browsers.
