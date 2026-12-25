# THE SALT LEDGER — every road dissolves behind you

[![make.fun competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/fouroneadoa/lowtide-post-20261224/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/fouroneadoa/lowtide-post-20261224/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Mara Venn, 17, is the post rider of the Low Tide Post. On one morning
after rain she must deliver **six sealed letters** across the salt
flats before the flood covers the Post House step at 12:40 — and
**every road she rides dissolves behind her wheels**. There is no way
back. Every crossing is a priced decision: pay salt for the safe
causeway, stamina for the fast mudcut (and risk the letter wetting
for −60), or salt for the reed boat that keeps letters dry.

## The world (counted from the data, printed in the game)

- **12 districts** — Brinewick, Saltgate, Bellmarsh, Ochre Flats,
  Reedhaven, Kilnshore, Gullmarket, Tidemill, Amber Pan, Cinderford,
  Lowchapel, Postmere
- **48 named landmarks** — four per district, from the Post House and
  the Saltgate Arch to Bell Causeway and the Last Post Box
- **144 priced routes** — a deterministic graph over the landmarks;
  riding one dissolves it, and the rising tide dissolves low mudcuts
  on its own
- **36 tasks** — 6 sealed letters to named keepers, in order, plus
  30 parcels
- **24 named keepers** — two per district, each with a true line and
  a flood warning
- **17.3 km²** of dissolving salt

Scoring: a dry letter pays 150, a wet letter 90 (−60), a parcel 40,
a sighted landmark 35, plus route bonuses and a tide bonus for
finishing early. Salt and stamina are spent on roads; the tide is
the second clock.

## How to play

Open `game/index.html` in a desktop browser. No network, no build.

| Key | Action |
| --- | --- |
| WASD / arrows | Ride the salt cart across the flats |
| 1 · 2 · 3 or click | Choose a priced route at a landmark — no choice, no road |
| Shift | Run (spends stamina) |
| M | Full map with every name |
| R | Restart the morning |
| P | Pause |

Sound is generated with WebAudio (district bells, dissolving crust,
tide wash) — no audio files. Everything is drawn in Canvas 2D:
morning sun low on the left, long shadows to the right, saturated
salt, turquoise shallows, rose mud, brick-red roofs, turmeric flags.

Screenshot scenes render from the same engine:
`game/index.html?scene=cover|climax|gate|trophy`.

## Layout

- `game/` — the playable game (classic scripts, global namespace,
  works from `file://`)
  - `src/world-data.js` — 12 districts, 48 landmarks, 24 keepers
  - `src/tasks-data.js` — 36 tasks and the ledger arithmetic
  - `src/route-pricing.js` — the 144-route priced graph and dissolving
  - `src/tide-system.js` — the tide clock and route-eating flood
  - `src/perspective.js` — one-point perspective flats, dawn light
    from the left, cracked salt, the melting road behind her wheels
  - `src/actors.js` — Mara pedalling in motion, keepers, towers,
    the Saltgate, the reed boat
  - `src/panels.js` — live HUD, saturated minimap, price panel,
    ledger panels, the law banner
  - `src/scenes-v3.js` — cover / climax / gate / trophy frames
  - `src/cover-v339-world.js` / `cover-v339-figures.js` /
    `cover-v339-scenes.js` — v3.39 overlay: the three priced routes
    drawn as perspective ribbons ON the ground converging on the
    landmark (chevrons flat on the road, price badges pinned into
    the road edge), foreground salt/reed mass in both corners,
    continuous terrain with no patch behind Mara, cart in four
    lived states, keepers in profile with one shared eye
  - `src/play.js` — playable loop: ride, choose a priced route,
    beat the tide, deliver the letters; generated WebAudio bells
- `screenshots/` — four 1280×720 renders from the game
- `main.ts` — copies `game/` + `screenshots/` to `MAKEFUN_OUTPUT_DIR`
  (fallback `OUT_DIR`) and writes `dossier.json` via
  `vendor/makefun-game.ts`

## License

MIT — see `LICENSE`.
