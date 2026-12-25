// Days as whole numbers, the moon (Meeus, chapter 49) and the woven patterns
const DAY = 86400000;
const localDay = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY; };
const moonPhase = k => {
  const T = k / 1236.85, E = 1 - 0.002516 * T, r = Math.PI / 180, q = Math.round((k % 1 + 1) % 1 * 4);
  const M = (2.5534 + 29.1053567 * k) * r, A = (201.5643 + 385.81693528 * k + 0.0107582 * T * T) * r, F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T) * r, O = (124.7746 - 1.56375588 * k) * r, s = Math.sin, c = Math.cos;
  const fix = q % 2 === 0
    ? (q ? -0.40614 : -0.4072) * s(A) + (q ? 0.17302 : 0.17241) * E * s(M) + (q ? 0.01614 : 0.01608) * s(2 * A) + (q ? 0.01043 : 0.01039) * s(2 * F) + (q ? 0.00734 : 0.00739) * E * s(A - M) - (q ? 0.00515 : 0.00514) * E * s(A + M) + (q ? 0.00209 : 0.00208) * E * E * s(2 * M)
      - 0.00111 * s(A - 2 * F) - 0.00057 * s(A + 2 * F) + 0.00056 * E * s(2 * A + M) - 0.00042 * s(3 * A) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * A - M) - 0.00017 * s(O)
    : -0.62801 * s(A) + 0.17172 * E * s(M) - 0.01183 * E * s(A + M) + 0.00862 * s(2 * A) + 0.00804 * s(2 * F) + 0.00454 * E * s(A - M) + 0.00204 * E * E * s(2 * M) - 0.0018 * s(A - 2 * F) - 0.0007 * s(A + 2 * F) - 0.0004 * s(3 * A)
      - 0.00034 * E * s(2 * A - M) + 0.00032 * E * s(M + 2 * F) + 0.00032 * E * s(M - 2 * F) - 0.00028 * E * E * s(A + 2 * M) + 0.00027 * E * s(2 * A + M) - 0.00017 * s(O)
      + (q === 1 ? 1 : -1) * (0.00306 - 0.00038 * E * c(M) + 0.00026 * c(A));
  return (2451550.09766 + 29.530588861 * k + 0.00015437 * T * T + fix - 2440587.5) * DAY - 70000;
};
const MOON_0 = 10962.76, MOON_MONTH = 29.530588861;
const MOON_NAMES = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
const nextMoonPhases = (now, n = 4) => { let k = Math.floor((now / DAY - MOON_0) / MOON_MONTH * 4) / 4 - 0.5; while (moonPhase(k) <= now) k += 0.25; return Array.from({ length: n }, (_, i) => ({ at: moonPhase(k + i / 4), name: MOON_NAMES[Math.round(((k + i / 4) % 1 + 1) % 1 * 4) % 4 * 2] })); };
const moonAt = (now, zone) => {
  const next = nextMoonPhases(now, 1)[0], q = MOON_NAMES.indexOf(next.name) / 2, k = Math.round((next.at / DAY - MOON_0) / MOON_MONTH * 4) / 4, before = moonPhase(k - 0.25);
  const turn = (((q - 1 + (now - before) / (next.at - before)) / 4) % 1 + 1) % 1, today = localDay(now);
  const name = localDay(next.at) === today ? next.name : localDay(before) === today ? MOON_NAMES[(q + 3) % 4 * 2] : MOON_NAMES[Math.floor(turn * 4) * 2 + 1];
  return { turn, lit: (1 - Math.cos(turn * 2 * Math.PI)) / 2, waxing: turn < 0.5, name };
};

const box4 = (x, y, w, h) => [["M", x, y], ["L", x + w, y], ["L", x + w, y + h], ["L", x, y + h], ["Z"]];
const gem = (x, y, a, b) => [["M", x, y - b], ["L", x + a, y], ["L", x, y + b], ["L", x - a, y], ["Z"]];
const grain = (x, y, w, h) => [["M", x, y + h / 2], ["Q", x, y, x + w / 2, y], ["Q", x + w, y, x + w, y + h / 2], ["Q", x + w, y + h, x + w / 2, y + h], ["Q", x, y + h, x, y + h / 2], ["Z"]];
const RED = "#C8202B", GOLD = "#EDB02F", LEAF = "#F9CDD6", SKY = "#E8798C", ROSE = "#F28BA0", PALE = "#FFE3A1";
const BANDS = [
  [[GOLD, () => box4(0, 0, 0.5, 1)], [RED, () => box4(0.5, 0, 0.18, 1)], [LEAF, () => box4(0.82, 0, 0.18, 1)]],                                                   // strip weaving
  [[RED, () => [["M", 0, 0], ["L", 1, 0.5], ["L", 0, 1], ["Z"]]], [GOLD, () => [["M", 0.1, 0], ["L", 1, 0], ["L", 1, 0.45], ["Z"], ["M", 0.1, 1], ["L", 1, 1], ["L", 1, 0.55], ["Z"]]]],   // a quilt's flying geese
  [GOLD, RED, SKY].map((c, k) => [c, i => [0, 1, 2, 3].filter(j => (i * 4 + j) % 3 === k).flatMap(j => grain((j % 2) / 2 + 0.03, j < 2 ? 0 : 0.52, 0.44, 0.46))]),   // kernels of corn
  [ROSE, LEAF, GOLD].map((c, k) => [c, i => (i % 3 === k ? [["M", 0, 0], ["L", 1, 0], ["L", 1, 0.4], ["Q", 0.75, 1.2, 0.5, 0.75], ["Q", 0.25, 1.2, 0, 0.4], ["Z"]] : [])]),   // paper banners
  [[GOLD, () => gem(0.5, 0.5, 0.36, 0.5)], [PALE, () => gem(0, 0.5, 0.09, 0.2)], [RED, () => gem(0.5, 0.5, 0.14, 0.2)]],                                                   // floor drawing in dots and diamonds
  [ROSE, LEAF, PALE].map((c, k) => [c, i => [...((i * 2) % 3 === k ? box4(0, 0, 0.62, 0.55) : []), ...((i + 1) % 3 === k ? box4(0.62, 0, 0.38, 1) : []), ...((i * 2 + 1) % 3 === k ? box4(0, 0.55, 0.62, 0.45) : [])]]),   // patchwork wrapping cloth
  [[SKY, () => [["M", 0, 1], ["C", 0.12, 0, 0.88, 0, 1, 1], ["Z"]]], ["#28388F", () => [["M", 0.16, 1], ["C", 0.26, 0.28, 0.74, 0.28, 0.84, 1], ["Z"]]], [PALE, () => [["M", 0.32, 1], ["C", 0.38, 0.5, 0.62, 0.5, 0.68, 1], ["Z"]]]],   // waves
  [[RED, () => box4(0, 0, 1, 0.16)], [GOLD, () => [["M", 0.1, 1], ["L", 0.1, 0.27], ["L", 0.9, 0.27], ["L", 0.9, 0.92], ["L", 0.38, 0.92], ["L", 0.38, 0.75], ["L", 0.8, 0.75], ["L", 0.8, 0.44], ["L", 0.2, 0.44], ["L", 0.2, 1], ["Z"]]]],   // window lattice
  [[LEAF, () => box4(0, 0.84, 1, 0.16)], [GOLD, () => [["M", 0, 0.8], ["L", 0.25, 0.1], ["L", 0.5, 0.8], ["Z"], ["M", 0.5, 0.8], ["L", 0.75, 0.1], ["L", 1, 0.8], ["Z"]]], [ROSE, () => [["M", 0.3, 0], ["L", 0.7, 0], ["L", 0.5, 0.6], ["Z"]]]],   // rising points, as on a Thai skirt hem
  [[RED, () => [["M", 0, 0.38], ["L", 0.2, 0.38], ["L", 0.2, 0.12], ["L", 0.4, 0.12], ["L", 0.4, 0], ["L", 0.6, 0], ["L", 0.6, 0.12], ["L", 0.8, 0.12], ["L", 0.8, 0.38], ["L", 1, 0.38], ["L", 1, 0.62], ["L", 0.8, 0.62], ["L", 0.8, 0.88], ["L", 0.6, 0.88], ["L", 0.6, 1], ["L", 0.4, 1], ["L", 0.4, 0.88], ["L", 0.2, 0.88], ["L", 0.2, 0.62], ["L", 0, 0.62], ["Z"]]], [GOLD, () => gem(0.5, 0.5, 0.18, 0.28)]],   // stepped diamonds, as on a huipil
];
