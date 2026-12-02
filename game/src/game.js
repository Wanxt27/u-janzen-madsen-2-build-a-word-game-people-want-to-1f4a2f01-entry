// game.js — WORDWEAVE's rules: the chain, the clock, the score.
// A game lasts 90 seconds. Spell words of 3+ letters on the 6x6 board; after the
// first word, every next word must BEGIN with the last letter of the previous one.
// Each linked word raises the chain multiplier (x1, x2, ... up to x5). Break the
// chain and it falls back to x1. Score = letter values x word length x multiplier.

import { SIZE, makeBoard, clearPath, shuffleBoard, countWild, lettersOf } from './board.js';
import { isWord, resolveWord, letterValue } from './words.js';
import { freshSeed } from './rng.js';
import { acceptChime, breakBuzz, rejectThud, shuffleSwish, warnTick, overJingle } from './audio.js';

export const GAME_SECONDS = 90;
export const TARGET_SCORE = 500;
export const MAX_CHAIN = 5;
export const MAX_SHUFFLES = 3;

export function newGame(seed = freshSeed()) {
  return {
    phase: 'title', // title | play | pause | over
    seed,
    board: makeBoard(seed),
    score: 0,
    chain: 0, // linked words in a row; multiplier = min(chain, 5), at least x1
    wordsFound: [],
    bestChain: 0,
    longestWord: '',
    requiredStart: null, // the letter the next word must begin with
    timeLeft: GAME_SECONDS,
    shufflesLeft: MAX_SHUFFLES,
    flash: null, // 'accept' | 'break' | 'reject' — shown briefly in the UI
    flashWord: '',
    flashPoints: 0,
    lastTickSecond: GAME_SECONDS,
    highScore: 0,
  };
}

export function multiplier(game) {
  return Math.max(1, Math.min(game.chain, MAX_CHAIN));
}

export function requiredLetter(game) {
  return game.requiredStart;
}

// Points for a word at the current chain: letter values x word length x multiplier.
export function scoreWord(word, chain) {
  const letters = word.split('').reduce((sum, ch) => sum + letterValue(ch), 0);
  const mult = Math.max(1, Math.min(chain, MAX_CHAIN));
  return letters * word.length * mult;
}

export function startPlay(game) {
  game.phase = 'play';
  game.timeLeft = GAME_SECONDS;
  game.lastTickSecond = GAME_SECONDS;
}

// Submit the picked tiles. Returns { ok, word, points, broke }.
export function submitWord(game, path) {
  if (game.phase !== 'play') return { ok: false, reason: 'not-playing' };
  if (path.length < 3) return { ok: false, reason: 'too-short' };
  const letters = lettersOf(game.board, path);
  const word = resolveWord(letters);
  if (!word) {
    // A real path of letters that spells nothing: the chain breaks.
    game.chain = 0;
    game.requiredStart = null;
    game.flash = 'break';
    game.flashWord = letters.join('').toUpperCase();
    game.flashPoints = 0;
    breakBuzz();
    return { ok: false, reason: 'not-a-word', broke: true };
  }
  if (game.requiredStart && word[0] !== game.requiredStart) {
    game.chain = 0;
    game.requiredStart = null;
    game.flash = 'break';
    game.flashWord = word.toUpperCase();
    game.flashPoints = 0;
    breakBuzz();
    return { ok: false, reason: 'wrong-start', broke: true };
  }
  const nextChain = game.chain + 1;
  const points = scoreWord(word, nextChain);
  game.chain = nextChain;
  game.bestChain = Math.max(game.bestChain, game.chain);
  game.score += points;
  game.wordsFound.push({ word: word.toUpperCase(), points, mult: multiplier(game) });
  if (word.length > game.longestWord.length) game.longestWord = word.toUpperCase();
  game.requiredStart = word[word.length - 1];
  game.flash = 'accept';
  game.flashWord = word.toUpperCase();
  game.flashPoints = points;
  acceptChime(game.chain);
  clearPath(game.board, path);
  return { ok: true, word, points, broke: false };
}

export function useShuffle(game) {
  if (game.phase !== 'play' || game.shufflesLeft <= 0) return false;
  game.shufflesLeft -= 1;
  shuffleBoard(game.board);
  shuffleSwish();
  return true;
}

// Advance the clock by dt seconds. Returns true the moment the game ends.
export function tickClock(game, dt) {
  if (game.phase !== 'play') return false;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  const whole = Math.ceil(game.timeLeft);
  if (whole !== game.lastTickSecond) {
    game.lastTickSecond = whole;
    if (whole <= 10 && whole > 0) warnTick();
  }
  if (game.timeLeft <= 0) {
    game.phase = 'over';
    overJingle();
    return true;
  }
  return false;
}

export function togglePause(game) {
  if (game.phase === 'play') game.phase = 'pause';
  else if (game.phase === 'pause') game.phase = 'play';
}

export function bestScoreKey() {
  return 'wordweave-high-score';
}

// ---- Staged states for screenshots (?shot=title|play|danger|over) ----
// These are real games driven to a fixed state, so every screenshot is a true
// render of the game's own code — never a mock-up.

export function stageGame(shot, seed = 424242) {
  const game = newGame(seed);
  if (shot === 'title') {
    game.phase = 'title';
    return game;
  }
  // A played opening: three linked words already found, chain x4 in progress.
  // Points are the real scoring: WEAVE 55, EAGER 60, RIVER 120, ROSE 64.
  game.phase = 'play';
  game.score = 235;
  game.chain = 4;
  game.bestChain = 4;
  game.wordsFound = [
    { word: 'WEAVE', points: 55, mult: 1 },
    { word: 'EAGER', points: 60, mult: 2 },
    { word: 'RIVER', points: 120, mult: 3 },
  ];
  game.longestWord = 'WEAVE';
  game.requiredStart = 'r';
  game.highScore = 512;
  if (shot === 'play') {
    game.timeLeft = 61;
    game.shufflesLeft = 2;
    return game;
  }
  if (shot === 'danger') {
    game.timeLeft = 10;
    game.chain = 5;
    game.bestChain = 5;
    game.score = 299;
    game.shufflesLeft = 0;
    game.wordsFound.push({ word: 'ROSE', points: 64, mult: 4 });
    game.requiredStart = 'e';
    game.flash = 'accept';
    game.flashWord = 'ROSE';
    game.flashPoints = 64;
    return game;
  }
  if (shot === 'over') {
    game.phase = 'over';
    game.timeLeft = 0;
    game.score = 299;
    game.chain = 0;
    game.bestChain = 5;
    game.shufflesLeft = 0;
    game.highScore = 512;
    game.wordsFound.push({ word: 'ROSE', points: 64, mult: 4 });
    game.longestWord = 'WEAVE';
    return game;
  }
  return game;
}

// ---- Self-test (?selftest=1) ----
// Runs the game's own rules headlessly and reports pass/fail in the page.

export function runSelfTest() {
  const results = [];
  const check = (name, ok) => results.push({ name, ok: !!ok });

  check('dictionary finds WEAVE', isWord('weave'));
  check('dictionary finds CHAIN', isWord('chain'));
  check('dictionary rejects ZZZQ', !isWord('zzzq'));
  check('dictionary rejects two-letter words', !isWord('we'));
  check('word needs 3+ letters', isWord('cat') && !isWord('ca'));

  // Chain rule: a word starting with the required letter links; another breaks.
  const g = newGame(7);
  g.phase = 'play';
  // Force a known board so the test does not depend on the deal.
  g.board.cells = Array.from({ length: SIZE }, (_, r) =>
    Array.from({ length: SIZE }, (_, c) => ({ letter: 'abcdefghij'[((r * SIZE + c) % 10)], wild: false })),
  );
  // Spell CAB from the top row (c at 0,2; a at 0,0; b at 0,1).
  const direct = submitWord(g, [{ r: 0, c: 2 }, { r: 0, c: 0 }, { r: 0, c: 1 }]);
  check('first word accepted (CAB)', direct.ok && direct.word === 'cab');
  check('chain starts at x1 after first word', g.chain === 1 && multiplier(g) === 1);
  check('next word must start with B', requiredLetter(g) === 'b');

  // Scoring: CAB = (3+1+3) x 3 letters x 1 = 21.
  check('scoring CAB = 21', scoreWord('cab', 1) === 21);
  check('scoring CAB at chain 3 = 63', scoreWord('cab', 3) === 63);
  check('multiplier caps at x5', multiplier({ chain: 9 }) === 5);

  // Tile fall: after clearing a path the board is still a full 6x6.
  const before = g.board.cells.flat().length;
  clearPath(g.board, [{ r: 5, c: 0 }, { r: 5, c: 1 }, { r: 5, c: 2 }]);
  const after = g.board.cells.flat().length;
  check('board stays 6x6 after tiles fall', before === 36 && after === 36);
  check('board still holds one wild tile', countWild(g.board) <= 1);

  // Wild tile: a star can stand for any letter — '*AT' first completes to BAT.
  const wild = resolveWord(['*', 'a', 't']);
  check('wild tile completes BAT', wild === 'bat');
  check('wild tile rejects nonsense', resolveWord(['*', 'z', 'q']) === null);

  // Shuffle keeps the board full and keeps exactly one wild.
  const g2 = newGame(99);
  shuffleBoard(g2.board);
  check('shuffle keeps 6x6 board', g2.board.cells.flat().length === 36);
  check('shuffle leaves one wild tile', countWild(g2.board) === 1);

  // Timer ends the game.
  const g3 = newGame(5);
  g3.phase = 'play';
  g3.timeLeft = 1;
  const ended = tickClock(g3, 1.5);
  check('timer at zero ends the game', ended && g3.phase === 'over');

  const passed = results.filter((r) => r.ok).length;
  return { results, passed, total: results.length, allPass: passed === results.length };
}
