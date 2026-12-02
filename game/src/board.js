// board.js — the 6x6 letter board: fill, adjacency, word removal, gravity, refill.
// A tile is { letter, wild } — a wild tile shows a star and may stand for any letter.

import { drawLetter, mulberry32 } from './rng.js';

export const SIZE = 6;

export function makeBoard(seed) {
  const rand = mulberry32(seed);
  const cells = [];
  for (let r = 0; r < SIZE; r++) {
    const row = [];
    for (let c = 0; c < SIZE; c++) row.push({ letter: drawLetter(rand), wild: false });
    cells.push(row);
  }
  // One golden wild tile per board, placed at a random spot.
  const wr = Math.floor(rand() * SIZE);
  const wc = Math.floor(rand() * SIZE);
  cells[wr][wc] = { letter: '*', wild: true };
  return { seed, rand, cells };
}

export function inBounds(r, c) {
  return r >= 0 && r < SIZE && c >= 0 && c < SIZE;
}

export function isAdjacent(a, b) {
  const dr = Math.abs(a.r - b.r);
  const dc = Math.abs(a.c - b.c);
  return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
}

export function tileAt(board, r, c) {
  return board.cells[r][c];
}

export function lettersOf(board, path) {
  return path.map(({ r, c }) => board.cells[r][c].letter);
}

// Remove the picked tiles, let the letters above fall down, and drop fresh
// letters in from the top. The board always stays a full 6x6.
export function clearPath(board, path) {
  const taken = new Set(path.map(({ r, c }) => `${r},${c}`));
  for (let c = 0; c < SIZE; c++) {
    const kept = [];
    for (let r = SIZE - 1; r >= 0; r--) {
      if (!taken.has(`${r},${c}`)) kept.push(board.cells[r][c]);
    }
    const fresh = [];
    while (kept.length + fresh.length < SIZE) {
      fresh.push({ letter: drawLetter(board.rand), wild: false });
    }
    // Fresh letters enter at the top, kept letters sink to the bottom.
    const column = [...fresh.reverse(), ...kept.reverse()];
    for (let r = 0; r < SIZE; r++) board.cells[r][c] = column[r];
  }
}

// Re-roll every letter (keeps the same seed stream going, so it stays fair).
// Returns how many wild tiles the new board holds (always exactly one).
export function shuffleBoard(board) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      board.cells[r][c] = { letter: drawLetter(board.rand), wild: false };
    }
  }
  const wr = Math.floor(board.rand() * SIZE);
  const wc = Math.floor(board.rand() * SIZE);
  board.cells[wr][wc] = { letter: '*', wild: true };
  return 1;
}

export function countWild(board) {
  let n = 0;
  for (const row of board.cells) for (const t of row) if (t.wild) n++;
  return n;
}
