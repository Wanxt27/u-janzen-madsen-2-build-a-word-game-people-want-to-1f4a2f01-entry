// rng.js — a tiny seeded random source so every game is reproducible from its seed.
// The seed is shown on screen; the same seed always deals the same opening board.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Weighted letter bag: vowels and common consonants turn up often, rare letters
// (J, Q, X, Z) are scarce — and worth more when you use them.
const BAG = (
  'aaaaaaaaaaaa' + 'eeeeeeeeeeee' + 'iiiiiiiiii' + 'oooooooooo' + 'uuuuuu' +
  'nnnnnnnn' + 'rrrrrrrr' + 'tttttttt' + 'llllllll' + 'ssssssss' + 'dddd' +
  'gggg' + 'bbbb' + 'cccc' + 'mmmm' + 'pppp' + 'ffff' + 'hhhh' + 'vvvv' +
  'wwww' + 'yyyy' + 'kk' + 'jj' + 'xx' + 'qq' + 'zz'
).split('');

export function drawLetter(rand) {
  return BAG[Math.floor(rand() * BAG.length)];
}

// A fresh random seed (1..999999) for a new game.
export function freshSeed() {
  return 1 + Math.floor(Math.random() * 999999);
}
