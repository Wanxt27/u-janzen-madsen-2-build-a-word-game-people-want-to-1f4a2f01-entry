// main.js — WORDWEAVE's front end: renders the board, reads mouse and keyboard,
// drives the clock, and stages the ?shot= views and the ?selftest=1 checks.

import { SIZE, tileAt, isAdjacent } from './board.js';
import { WORDS, letterValue } from './words.js';
import {
  newGame, startPlay, submitWord, useShuffle, tickClock, togglePause,
  multiplier, stageGame, runSelfTest, GAME_SECONDS, TARGET_SCORE, bestScoreKey,
} from './game.js';
import { unlockAudio, toggleMute, tick } from './audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const selftest = params.get('selftest') === '1';
const seedRaw = params.get('seed');
const seedParam = seedRaw === null ? NaN : Number(seedRaw);

let game = shot ? stageGame(shot, Number.isFinite(seedParam) ? seedParam : 424242) : newGame();
let selection = []; // [{r, c}]
let cursor = { r: 0, c: 0 };
let dragging = false;
let lastFrame = performance.now();

// ---------- rendering ----------

function tileCenter(r, c) {
  // Grid: 64px tiles, 8px gaps, inside a 432px board.
  return { x: c * 72 + 32, y: r * 72 + 32 };
}

function renderBoard() {
  const grid = $('grid');
  grid.innerHTML = '';
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const t = tileAt(game.board, r, c);
      const el = document.createElement('div');
      el.className = 'tile' + (t.wild ? ' wild' : '');
      el.dataset.r = r;
      el.dataset.c = c;
      if (t.wild) {
        el.innerHTML = '<span class="star">&#9733;</span><span class="wletter">?</span><span class="sub">WILD</span>';
      } else {
        el.textContent = t.letter.toUpperCase();
        const sub = document.createElement('span');
        sub.className = 'sub';
        sub.textContent = letterValue(t.letter);
        el.appendChild(sub);
      }
      if (selection.some((p) => p.r === r && p.c === c)) el.classList.add('selected');
      if (cursor.r === r && cursor.c === c) el.classList.add('cursor');
      grid.appendChild(el);
    }
  }
  // Gold chain links between the selected tiles, in pick order.
  const svg = $('links');
  svg.innerHTML = '';
  for (let i = 1; i < selection.length; i++) {
    const a = tileCenter(selection[i - 1].r, selection[i - 1].c);
    const b = tileCenter(selection[i].r, selection[i].c);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', a.x);
    line.setAttribute('y1', a.y);
    line.setAttribute('x2', b.x);
    line.setAttribute('y2', b.y);
    svg.appendChild(line);
  }
}

function renderHud() {
  $('score').textContent = game.score;
  $('chain').textContent = `CHAIN ×${multiplier(game)}`;
  $('target-line').textContent =
    `TARGET ${TARGET_SCORE} · BEST CHAIN ×${Math.max(1, game.bestChain)} · HIGH SCORE ${game.highScore}`;
  const secs = Math.ceil(game.timeLeft);
  $('clock-text').textContent = `${secs}s`;
  $('timer-fill').style.width = `${(game.timeLeft / GAME_SECONDS) * 100}%`;
  $('timer-bar').classList.toggle('low', game.timeLeft <= 10);
  $('next-letter').textContent = game.requiredStart ? game.requiredStart.toUpperCase() : '—';
  $('next-hint').textContent = game.requiredStart
    ? `your next word must start with ${game.requiredStart.toUpperCase()}`
    : 'any letter — first word is free';
  $('stat-words').textContent = game.wordsFound.length;
  $('stat-longest').textContent = game.longestWord || '—';
  $('stat-best-chain').textContent = `×${Math.max(1, game.bestChain)}`;
  $('stat-shuffles').textContent = game.shufflesLeft;
  $('btn-shuffle').textContent = `SHUFFLE (${game.shufflesLeft})`;
  $('btn-shuffle').disabled = game.shufflesLeft <= 0 || game.phase !== 'play';
  $('btn-submit').disabled = game.phase !== 'play';
  $('seed-line').textContent = `Seed: ${game.seed} · board ${SIZE}×${SIZE} · dictionary ${WORDS.length} words`;
  const ul = $('words-ul');
  ul.innerHTML = '';
  for (const w of game.wordsFound.slice(-8).reverse()) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${w.word}</span><span><span class="mult">×${w.mult}</span> <span class="pts">+${w.points}</span></span>`;
    ul.appendChild(li);
  }
  const word = currentWord();
  $('current-word').innerHTML = word
    ? word
    : '<span class="dim">DRAG LETTERS TO SPELL A WORD</span>';
  const flash = $('flash');
  if (game.flash === 'accept') {
    flash.className = 'accept';
    flash.textContent = `+${game.flashPoints}  ${game.flashWord}  ×${multiplier(game)}`;
  } else if (game.flash === 'break') {
    flash.className = 'break';
    flash.textContent = `CHAIN BROKEN — ${game.flashWord || 'NO WORD'}`;
  } else {
    flash.className = '';
    flash.textContent = '';
  }
}

function currentWord() {
  if (!selection.length) return '';
  return selection
    .map(({ r, c }) => {
      const t = tileAt(game.board, r, c);
      return t.wild ? '?' : t.letter.toUpperCase();
    })
    .join('');
}

function renderOverlays() {
  $('overlay-title').classList.toggle('hidden', game.phase !== 'title');
  $('overlay-pause').classList.toggle('hidden', game.phase !== 'pause');
  const over = $('overlay-over');
  over.classList.toggle('hidden', game.phase !== 'over');
  if (game.phase === 'over') {
    $('final-score').textContent = game.score;
    $('final-line').textContent =
      `You wove ${game.wordsFound.length} word${game.wordsFound.length === 1 ? '' : 's'} in 90 seconds.`;
    $('final-words').textContent = game.wordsFound.length;
    $('final-chain').textContent = `×${Math.max(1, game.bestChain)}`;
    $('final-longest').textContent = game.longestWord || '—';
    $('final-best').textContent = Math.max(game.highScore, game.score);
  }
}

function render() {
  renderBoard();
  renderHud();
  renderOverlays();
}

// ---------- selection ----------

function canPick(r, c) {
  if (game.phase !== 'play') return false;
  if (selection.some((p) => p.r === r && p.c === c)) return false;
  if (!selection.length) return true;
  const last = selection[selection.length - 1];
  return isAdjacent(last, { r, c });
}

function pick(r, c) {
  if (!canPick(r, c)) return;
  selection.push({ r, c });
  tick();
  render();
}

function clearSelection() {
  selection = [];
  render();
}

function doSubmit() {
  if (game.phase !== 'play' || selection.length < 3) return;
  const res = submitWord(game, selection);
  selection = [];
  if (res.ok) {
    game.flash = 'accept';
  }
  render();
  // The flash fades after a beat so the next word reads clean.
  setTimeout(() => {
    if (game.flash) {
      game.flash = null;
      renderHud();
    }
  }, 1400);
}

// ---------- input ----------

$('grid').addEventListener('pointerdown', (e) => {
  unlockAudio();
  const t = e.target.closest('.tile');
  if (!t) return;
  dragging = true;
  const r = Number(t.dataset.r);
  const c = Number(t.dataset.c);
  const already = selection.findIndex((p) => p.r === r && p.c === c);
  if (already >= 0) {
    // Clicking a tile already in the pick trims the pick back to it.
    selection = selection.slice(0, already);
    render();
    return;
  }
  if (selection.length) {
    // A fresh drag starts over unless the tile continues the current pick.
    const last = selection[selection.length - 1];
    if (!isAdjacent(last, { r, c })) selection = [];
  }
  pick(r, c);
  e.preventDefault();
});
$('grid').addEventListener('pointerover', (e) => {
  if (!dragging) return;
  const t = e.target.closest('.tile');
  if (!t) return;
  pick(Number(t.dataset.r), Number(t.dataset.c));
});
window.addEventListener('pointerup', () => {
  dragging = false;
});
// Clicks are already handled by pointerdown (drag start / click-click pick /
// trim-back); there is nothing left for the click event to do, and handling
// it again would undo the pick the pointerdown just made.
$('grid').addEventListener('click', (e) => {
  e.preventDefault();
});

document.addEventListener('keydown', (e) => {
  unlockAudio();
  if (e.key === 'Enter') {
    if (game.phase === 'title') beginGame();
    else if (game.phase === 'over') restart();
    else doSubmit();
    e.preventDefault();
    return;
  }
  if (game.phase === 'title' && (e.key === ' ' || e.key.toLowerCase() === 'r')) {
    beginGame();
    return;
  }
  if (game.phase === 'over' && e.key.toLowerCase() === 'r') {
    restart();
    return;
  }
  if (e.key.toLowerCase() === 'p' && (game.phase === 'play' || game.phase === 'pause')) {
    togglePause(game);
    render();
    return;
  }
  if (e.key.toLowerCase() === 'm') {
    $('btn-mute').textContent = toggleMute() ? 'SOUND OFF' : 'SOUND ON';
    return;
  }
  if (game.phase !== 'play') return;
  if (e.key === 'Backspace' || e.key === 'Escape') {
    clearSelection();
    return;
  }
  if (e.key.toLowerCase() === 's') {
    if (useShuffle(game)) {
      selection = [];
      render();
    }
    return;
  }
  if (e.key === ' ') {
    pick(cursor.r, cursor.c);
    e.preventDefault();
    return;
  }
  const moves = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
  if (moves[e.key]) {
    const [dr, dc] = moves[e.key];
    cursor = {
      r: Math.max(0, Math.min(SIZE - 1, cursor.r + dr)),
      c: Math.max(0, Math.min(SIZE - 1, cursor.c + dc)),
    };
    render();
    e.preventDefault();
  }
});

$('btn-start').addEventListener('click', () => {
  unlockAudio();
  beginGame();
});
$('btn-resume').addEventListener('click', () => {
  togglePause(game);
  render();
});
$('btn-again').addEventListener('click', restart);
$('btn-submit').addEventListener('click', () => {
  unlockAudio();
  doSubmit();
});
$('btn-clear').addEventListener('click', clearSelection);
$('btn-shuffle').addEventListener('click', () => {
  if (useShuffle(game)) {
    selection = [];
    render();
  }
});
$('btn-pause').addEventListener('click', () => {
  if (game.phase === 'play' || game.phase === 'pause') {
    togglePause(game);
    render();
  }
});
$('btn-mute').addEventListener('click', () => {
  $('btn-mute').textContent = toggleMute() ? 'SOUND OFF' : 'SOUND ON';
});

function beginGame() {
  const keepSeed = game.seed;
  const high = Number(localStorage.getItem(bestScoreKey()) || 0);
  game = newGame(keepSeed);
  game.highScore = high;
  startPlay(game);
  selection = [];
  render();
}

function restart() {
  const high = Math.max(
    game.highScore,
    game.score,
    Number(localStorage.getItem(bestScoreKey()) || 0),
  );
  localStorage.setItem(bestScoreKey(), String(high));
  game = newGame();
  game.highScore = high;
  startPlay(game);
  selection = [];
  render();
}

// ---------- staged screenshots ----------

// Find an adjacent path on the board spelling a dictionary word that starts
// with `first` and is at least `minLen` long — used to stage real selections.
function findWordPath(first, minLen) {
  const used = new Set();
  const path = [];
  let steps = 0;
  const MAX_STEPS = 20000;
  function dfs(r, c, word) {
    if (++steps > MAX_STEPS || word.length >= 6) return null;
    const t = tileAt(game.board, r, c);
    if (t.wild) return null;
    const cand = word + t.letter;
    path.push({ r, c });
    if (cand.length >= minLen && WORDS.includes(cand) && cand[0] === first) return cand;
    used.add(`${r},${c}`);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue;
        if (used.has(`${nr},${nc}`)) continue;
        const got = dfs(nr, nc, cand);
        if (got) return got;
      }
    }
    used.delete(`${r},${c}`);
    path.pop();
    return null;
  }
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const t = tileAt(game.board, r, c);
      if (t.wild) continue;
      if (t.letter !== first) continue;
      used.clear();
      path.length = 0;
      steps = 0;
      const got = dfs(r, c, '');
      if (got) return { word: got, path: [...path] };
    }
  }
  return null;
}

function stageSelection() {
  if (!shot) return;
  const first = game.requiredStart;
  if (!first) return;
  // Prefer a long word for the danger shot, but fall back to whatever the
  // board actually holds so the staged pick is always a real word.
  const minLen = shot === 'danger' ? 5 : 3;
  for (let len = minLen; len >= 3; len--) {
    const found = findWordPath(first, len);
    if (found) {
      selection = found.path;
      return;
    }
  }
}

// ---------- clock ----------

function frame(now) {
  const dt = Math.min(0.25, (now - lastFrame) / 1000);
  lastFrame = now;
  if (game.phase === 'play') {
    if (tickClock(game, dt)) {
      const high = Math.max(
        game.highScore,
        game.score,
        Number(localStorage.getItem(bestScoreKey()) || 0),
      );
      localStorage.setItem(bestScoreKey(), String(high));
      game.highScore = high;
    }
    renderHud();
    renderOverlays();
  }
  requestAnimationFrame(frame);
}

// ---------- boot ----------

// A staged game may carry its own high score (512); keep the higher of it
// and the browser's stored best.
game.highScore = Math.max(game.highScore, Number(localStorage.getItem(bestScoreKey()) || 0));
if (shot === 'play' || shot === 'danger') stageSelection();
render();

if (selftest) {
  const { results, passed, total, allPass } = runSelfTest();
  const lines = results.map((r) => `${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`);
  lines.push(`${passed}/${total} checks passed — ${allPass ? 'SELFTEST OK' : 'SELFTEST FAILED'}`);
  const el = $('selftest');
  el.innerHTML = lines
    .map((l) => {
      const ok = l.startsWith('PASS') || l.includes('SELFTEST OK');
      return `<span class="${ok ? 'pass' : 'fail'}">${l}</span>`;
    })
    .join('\n');
  document.title = allPass ? 'WORDWEAVE selftest OK' : 'WORDWEAVE selftest FAILED';
  console.log(lines.join('\n'));
} else if (shot) {
  document.title = `WORDWEAVE — shot ${shot}`;
}

requestAnimationFrame(frame);
