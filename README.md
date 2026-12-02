# WORDWEAVE — Weave Words, Chain Them, Beat the Clock

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Wanxt27/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Wanxt27/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete, original word game for the make.fun bounty
**"Build a Word Game People Want to Play"** ($100, top 10 paid).
It runs in desktop Chrome from static files — no network, no install.

## The game

A 6×6 letter grid. Drag across touching letters (diagonals count) to spell a
word of 3+ letters, then submit it. Used tiles vanish, letters fall, fresh
ones drop in. You have 90 seconds; reach the target of 500 points.

## The twist — THE CHAIN

After your first word, every next word must **begin with the last letter of
the previous word**. Each linked word raises the score multiplier
(×1 → ×2 → ×3 → ×4 → ×5). Break the chain — wrong first letter, or a word
that is not in the dictionary — and the multiplier snaps back to ×1 with a
**CHAIN BROKEN** flash.

Score = letter values × word length × chain multiplier. Rare letters
J, Q, X, Z pay 8–10 points each. One gold ★ WILD tile per board stands for
any letter. **S** shuffles the board (3 per game).

## Controls

- Mouse: drag or click tiles to pick them · Enter: submit · Backspace / Esc: clear pick
- Keyboard: arrow keys move the cursor, Space picks a tile, Enter submits
- S: shuffle · P: pause · R: play again after game over · M: mute

Sound is synthesized with WebAudio only — no audio files.

## Play it

Serve `game/` with any static server and open `index.html`, for example:

```sh
python3 -m http.server 8080 --directory game   # then open http://localhost:8080
```

Staged views for screenshots: `?shot=title`, `?shot=play`, `?shot=danger`,
`?shot=over` (with optional `&seed=N`). `?selftest=1` runs the game's own
rule checks (dictionary, chain rule, scoring, tile fall, wild tile, timer)
and reports pass/fail in the page.

## Structure

- `game/index.html` — page, HUD, title / pause / game-over panels, styles
- `game/src/main.js` — rendering, mouse + keyboard input, clock, staged shots
- `game/src/game.js` — rules: chain, scoring, timer, shuffle, self-test
- `game/src/board.js` — the 6×6 board: fill, gravity, refill, wild tile
- `game/src/words.js` — the built-in dictionary and letter values
- `game/src/rng.js` — seeded random source (the seed is shown on screen)
- `game/src/audio.js` — synthesized WebAudio effects
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `/output/dossier.json` with `buildDossier`
- `vendor/makefun-game.ts` — the dossier library, copied unchanged from the kit
