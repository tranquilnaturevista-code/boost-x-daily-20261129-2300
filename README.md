# Boost make.fun's newest posts on X — 29 November 2026

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/tranquilnaturevista-code/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/tranquilnaturevista-code/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261129-2300) ($121, closes 1 December 2026 11:00 WIB): four posts of our own on X, all from the one public account [@TNaturevista](https://x.com/TNaturevista), each quoting a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each carrying @makefunai, the referral link https://make.fun/r/8g0ywcsg and the play code `makefun-ripple-drizzle-coin` in its own words.

## The posts

| # | Our post | Quotes @makefunai's post |
|---|----------|--------------------------|
| 1 | https://x.com/TNaturevista/status/2127373624072081854 | Suika Watermelon Game built with ChatGPT — https://x.com/makefunai/status/2127164702958498053 |
| 2 | https://x.com/TNaturevista/status/2127373759296557189 | Fastlane built with Claude Code — https://x.com/makefunai/status/2127104047454748981 |
| 3 | https://x.com/TNaturevista/status/2127373843056701827 | Kolbo.AI built with Lovable, Cursor and Claude Code — https://x.com/makefunai/status/2127044154693984262 |
| 4 | https://x.com/TNaturevista/status/2127373907766419567 | "Build the best real Black Friday deal finder" results — https://x.com/makefunai/status/2126921423385944263 |

## How it is scored

Score = 2 × reposts + 2 × quotes + likes, summed over the four posts; replies and views move nothing (views break exact ties). The posts stay up and the account stays public until the results are out.

## How it works

`main.ts` copies `POSTS.json` from the repository root to `/output/POSTS.json` and exits 0, which is all the program has to do. Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
