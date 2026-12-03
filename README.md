# 🚀 Learnify

**Code Prodigy + Lanka Market in one free game.** Learn in-demand skills, then practise earning with them: buy and sell goods, freelance, and build your wealth, all with one shared rank, league and reward loop.

**▶ Play:** https://akmalnimaladasa.github.io/learnify/

## Install on your phone
- **Android (Chrome):** open the link → ⋮ → *Install app*
- **iPhone (Safari):** open the link → Share → *Add to Home Screen*

## What's inside
| | |
|---|---|
| ⚡ **Code Prodigy world** (`/code/`) | 13 tracks, 51 lessons, 279 exercises: Python, JS, TS, Web, Java, Git, SQL, algorithms, ML, AI engineering, FDE, system design. Real code runs in the browser. |
| 🏝️ **Lanka Market world** (`/market/`) | Marketplace for Sri Lankans: buy local goods (tea, spices, handloom, gems…), hire or offer freelance services, escrow checkout, orders, ratings, a wallet and a wealth-builder path. See `market/ROADMAP.md`. |
| 🏠 **Learnify hub** (`/`) | Ties the worlds together: one rank, leagues, Brain Blitz, daily quests, chests and cards. |

## Develop
- `python3 build.py` regenerates `qbank.js` and `cards.js` from Code Prodigy and stamps `sw.js`.
- Code Prodigy has no build step. Edit `code/js/course-*.js`, then run `node code/tools/validate.js`.
- Lanka Market is a single file, `market/index.html`. Its state is in localStorage key `lankamarket.v1`; the hub reads its `xp`.
- Progress keys: `learnify.v1` (hub), `codeprodigy.v1`, `lankamarket.v1`.
