# 🚀 Learnify

**Code Prodigy + Shukr Quest + Husband Quest in one free game.** Learn to code from zero, learn how a real app (Shukr) is built, and become a better husband the Sunnah way, with one shared rank, league and reward loop.

**▶ Play:** https://akmalnimaladasa.github.io/learnify/

## Install on your phone
- **Android (Chrome):** open the link → ⋮ → *Install app*
- **iPhone (Safari):** open the link → Share → *Add to Home Screen*

## What's inside
| | |
|---|---|
| ⚡ **Code Prodigy world** (`/code/`) | 13 tracks, 51 lessons, 279 exercises: Python, JS, TS, Web, Java, Git, SQL, algorithms, ML, AI engineering, FDE, system design. Real code runs in the browser. |
| 🌙 **Shukr Quest world** (`/shukr/`) | 9 levels on how the Shukr app is built. Pets that hatch and evolve, monster battles, Arena, shop, spin wheel. |
| 💞 **Husband Quest world** (`/husband/`) | 9 worlds, 32 lessons, 115 questions with referenced hadith/Qur'an cards. Also includes Love Bank deeds, Anger SOS, Cook any dish and free audiobooks. |
| 🏠 **Learnify hub** (`/`) | Ties all three worlds together. |

### Hub features
- **One rank from every world.** XP from Code Prodigy, Shukr Quest, Husband Quest and the hub adds up to one Learnify level and title (Curious Cub → Legend).
- **Weekly leagues:** 10 tiers (Bronze → Diamond), 15 players, top 3 promote and bottom 3 drop. Rivals are simulated practice opponents and are labelled as such in the app.
- **Brain Blitz:** a 60-second rapid-fire mode with combos (x2/x3/x4) and +2 s for streaks. **Survival** gives you 3 hearts and gets faster every 5 questions. Questions come from all three worlds (249), filterable by world.
- **Daily cross-world quests** (one always needs XP in 2 worlds), plus a bonus chest when you complete all 3.
- **Chests → 130 collectible cards** (Common/Rare/Epic/Legendary, with a shiny legendary effect). Duplicates convert to gems.
- **Streaks:** at-risk banner after 5 pm, streak freezes, 7-day strip, and level-up celebrations.
- A 🏠 button in each world returns to the hub. It's one installable PWA that works offline.
- No ads, and no real money anywhere.

## Develop
- `python3 build.py` rebuilds Shukr Quest (`shukr/template.html` + json), regenerates `qbank.js` and `cards.js` from both courses, and stamps `sw.js`.
- `python3 tools/make_icons.py` regenerates icons.
- Code Prodigy has no build step. Edit `code/js/course-*.js`, then run `node code/tools/validate.js`.
- Progress keys in localStorage: `learnify.v1` (hub), `codeprodigy.v1`, `shukrQuest.v1`, `hq-state-v1`.
- Husband Quest is copied from the `husband-quest` repo into `husband/` (its own `sw.js`/manifest dropped; it uses the root ones). Copy over future fixes, then run `python3 build.py`. Code Prodigy's cloud sign-in (Supabase) still works inside its world.
