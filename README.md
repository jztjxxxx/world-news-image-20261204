# The World in One Day — Friday 4 December 2026

An entry for the [make.fun](https://make.fun/bounty/news-image-20261204) bounty **news-image-20261204**: sum up 4 December 2026's world news in a single 1024×1024 image.

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/jztjxxxx/world-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/jztjxxxx/world-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

## What's in the image

One newspaper-style front page carrying **48 stories from 9 regions**, all happened or first reported on Friday 4 December 2026:

- 16 illustrated, numbered story cards — Kyiv holds a Day of Mourning for 13 killed; Tehran claims more tankers hit sea mines in Hormuz (labelled CLAIM, unverified); Kim Jong Un returns home at dawn after his first state visit to China; India surprises with a half-point rate hike to 6.00%
- a stat strip (13 killed, 6.00% repo, 5–3 chess, 40–41°C Sydney, ~$52K Bitcoin, 90K US jobs forecast), a UTC timeline of the day, a world map whose numbered pins match the story cards, and 32 numbered one-line briefs
- a DATE CHECK box listing the older stories deliberately left out (WMO El Niño warning on Thu; Huang Senate hearing Thu; Glasgow tanker struck Wed; Buffett died 1 Dec), and the day's not-yet-happened events named as such (US jobs report due 13:30 UTC, Bolton sentencing 14:30 GMT, NROL-132 launch 20:02 UTC)
- the page was drawn in the day's morning, with wires read up to 08:10 UTC

Every illustration is an original flat drawing written as inline SVG in `poster.html` — no photographs and no AI-generated imagery.

## How it works

`poster.html` is the front page. `render.mjs` opens it in headless Chromium (Playwright) and screenshots it at 1024×1024 into `entry.png`. `main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`; it uses no network and writes identical bytes on every run.

## Files

- `poster.html` — the front page (HTML + CSS + hand-drawn inline SVG)
- `render.mjs` — build-time renderer (Playwright)
- `main.ts` — the graded entry program
- `entry.png` — the rendered image (1024×1024, ≤1 MiB)
- `LICENSE` — MIT
