// THE BIRTH CHART, worked out on the phone: nothing about a birth is sent anywhere.
// Planets: mean elements with the main disturbances (P. Schlyter's method, 1 to 2 minutes of arc for 1900 to 2100). Moon: the largest terms of Meeus, chapter 47. Houses: whole sign. Zodiac: tropical
const Astro = (() => {
  const R = Math.PI / 180, s = d => Math.sin(d * R), c = d => Math.cos(d * R), at = (y, x) => Math.atan2(y, x) / R, n = d => (d % 360 + 360) % 360;
  // Seconds between dynamical time and the clock (Espenak and Meeus, simplified): a minute at most in this span
  const dT = y => { const t = y - 2000; return y < 1920 ? -2.79 + 1.494119 * (y - 1900) - 0.0598939 * (y - 1900) ** 2 + 0.0061966 * (y - 1900) ** 3 - 0.000197 * (y - 1900) ** 4 : y < 1941 ? 21.2 + 0.84493 * (y - 1920) - 0.0761 * (y - 1920) ** 2 + 0.0020936 * (y - 1920) ** 3 : y < 1961 ? 29.07 + 0.407 * (y - 1950) - (y - 1950) ** 2 / 233 + (y - 1950) ** 3 / 2547 : y < 1986 ? 45.45 + 1.067 * (y - 1975) - (y - 1975) ** 2 / 260 - (y - 1975) ** 3 / 718 : y < 2005 ? 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5 : y < 2016 ? 64.7 + .35 * (t - 5) : 69.2; };
  const jd = ms => ms / 864e5 + 2440587.5, days = ms => { const y = 2000 + (jd(ms) - 2451545) / 365.25; return jd(ms) + dT(y) / 86400 - 2451543.5; };
  const kepler = (M, e) => { let E = M + e / R * s(M) * (1 + e * c(M)); for (let i = 0; i < 9; i++) E -= (E - e / R * s(E) - M) / (1 - e * c(E)); return E; };
  // N node, i tilt, w perihelion, a size, e shape, M place on the path, each at the start and per day
  const EL = {
    mercury: [48.3313, 3.24587e-5, 7.0047, 5e-8, 29.1241, 1.01444e-5, .387098, .205635, 5.59e-10, 168.6562, 4.0923344368],
    venus: [76.6799, 2.4659e-5, 3.3946, 2.75e-8, 54.891, 1.38374e-5, .72333, .006773, -1.302e-9, 48.0052, 1.6021302244],
    mars: [49.5574, 2.11081e-5, 1.8497, -1.78e-8, 286.5016, 2.92961e-5, 1.523688, .093405, 2.516e-9, 18.6021, .5240207766],
    jupiter: [100.4542, 2.76854e-5, 1.303, -1.557e-7, 273.8777, 1.64505e-5, 5.20256, .048498, 4.469e-9, 19.895, .0830853001],
    saturn: [113.6634, 2.3898e-5, 2.4886, -1.081e-7, 339.3939, 2.97661e-5, 9.55475, .055546, -9.499e-9, 316.967, .0334442282],
    uranus: [74.0005, 1.3978e-5, .7733, 1.9e-8, 96.6612, 3.0565e-5, 19.18171, .047318, 7.45e-9, 142.5905, .011725806],
    neptune: [131.7806, 3.0173e-5, 1.77, -2.55e-7, 272.8461, -6.027e-6, 30.05826, .008606, 2.15e-9, 260.2471, .005995147],
  };
  const sun = d => { const w = 282.9404 + 4.70935e-5 * d, e = .016709 - 1.151e-9 * d, M = n(356.047 + .9856002585 * d), E = kepler(M, e), x = c(E) - e, y = s(E) * Math.sqrt(1 - e * e), v = at(y, x); return { lon: n(v + w), r: Math.hypot(x, y) }; };
  const helio = (k, d) => {
    if (k === "pluto") { const S = 50.03 + .033459652 * d, P = 238.95 + .003968789 * d, lon = 238.9508 + .00400703 * d - 19.799 * s(P) + 19.848 * c(P) + .897 * s(2 * P) - 4.956 * c(2 * P) + .61 * s(3 * P) + 1.211 * c(3 * P) - .341 * s(4 * P) - .19 * c(4 * P) + .128 * s(5 * P) - .034 * c(5 * P) - .038 * s(6 * P) + .031 * c(6 * P) + .02 * s(S - P) - .01 * c(S - P), lat = -3.9082 - 5.453 * s(P) - 14.975 * c(P) + 3.527 * s(2 * P) + 1.673 * c(2 * P) - 1.051 * s(3 * P) + .328 * c(3 * P) + .179 * s(4 * P) - .292 * c(4 * P) + .019 * s(5 * P) + .1 * c(5 * P) - .031 * s(6 * P) - .026 * c(6 * P) + .011 * c(S - P), r = 40.72 + 6.68 * s(P) + 6.9 * c(P) - 1.18 * s(2 * P) - .03 * c(2 * P) + .15 * s(3 * P) - .14 * c(3 * P); return [lon, lat, r]; }
    const q = EL[k], N = q[0] + q[1] * d, i = q[2] + q[3] * d, w = q[4] + q[5] * d, a = q[6], e = q[7] + q[8] * d, E = kepler(n(q[9] + q[10] * d), e), x = a * (c(E) - e), y = a * Math.sqrt(1 - e * e) * s(E), v = at(y, x), r = Math.hypot(x, y);
    const X = r * (c(N) * c(v + w) - s(N) * s(v + w) * c(i)), Y = r * (s(N) * c(v + w) + c(N) * s(v + w) * c(i)), Z = r * s(v + w) * s(i); let lon = at(Y, X), lat = at(Z, Math.hypot(X, Y));
    const J = 19.895 + .0830853001 * d, S = 316.967 + .0334442282 * d, U = 142.5905 + .011725806 * d;
    if (k === "jupiter") lon += -.332 * s(2 * J - 5 * S - 67.6) - .056 * s(2 * J - 2 * S + 21) + .042 * s(3 * J - 5 * S + 21) - .036 * s(J - 2 * S) + .022 * c(J - S) + .023 * s(2 * J - 3 * S + 52) - .016 * s(J - 5 * S - 69);
    if (k === "saturn") { lon += .812 * s(2 * J - 5 * S - 67.6) - .229 * c(2 * J - 4 * S - 2) + .119 * s(J - 2 * S - 3) + .046 * s(2 * J - 6 * S - 69) + .014 * s(J - 3 * S + 32); lat += -.02 * c(2 * J - 4 * S - 2) + .018 * s(2 * J - 6 * S - 49); }
    if (k === "uranus") lon += .04 * s(S - 2 * U + 6) + .035 * s(S - 3 * U + 33) - .015 * s(J - U + 20);
    return [lon, lat, r];
  };
  const planet = (k, d) => { const go = q => { const [l, b, r] = helio(k, q), u = sun(d); return [r * c(l) * c(b) + u.r * c(u.lon), r * s(l) * c(b) + u.r * s(u.lon), r * s(b)]; }; let g = go(d); g = go(d - Math.hypot(...g) * .0057755); return n(at(g[1], g[0])); };
  const LR = "0 0 1 0 6288774|2 0 -1 0 1274027|2 0 0 0 658314|0 0 2 0 213618|0 1 0 0 -185116|0 0 0 2 -114332|2 0 -2 0 58793|2 -1 -1 0 57066|2 0 1 0 53322|2 -1 0 0 45758|0 1 -1 0 -40923|1 0 0 0 -34720|0 1 1 0 -30383|2 0 0 -2 15327|0 0 1 2 -12528|0 0 1 -2 10980|4 0 -1 0 10675|0 0 3 0 10034|4 0 -2 0 8548|2 1 -1 0 -7888|2 1 0 0 -6766|1 0 -1 0 -5163|1 1 0 0 4987|2 -1 1 0 4036|2 0 2 0 3994|4 0 0 0 3861|2 0 -3 0 3665|0 1 -2 0 -2689|2 0 -1 2 -2602|2 -1 -2 0 2390|1 0 1 0 -2348|2 -2 0 0 2236|0 1 2 0 -2120|0 2 0 0 -2069|2 -2 -1 0 2048|2 0 1 -2 -1773|2 0 0 2 -1595|4 -1 -1 0 1215|0 0 2 2 -1110".split("|").map(x => x.split(" ").map(Number));
  const moon = d => { const T = (d - 1.5) / 36525, L = 218.3164477 + 481267.88123421 * T - .0015786 * T * T, D = 297.8501921 + 445267.1114034 * T - .0018819 * T * T, M = 357.5291092 + 35999.0502909 * T, Q = 134.9633964 + 477198.8675055 * T + .0087414 * T * T, F = 93.272095 + 483202.0175233 * T - .0036539 * T * T, E = 1 - .002516 * T; let z = 3958 * s(119.75 + 131.849 * T) + 1962 * s(L - F) + 318 * s(53.09 + 479264.29 * T); for (const [a, b, e, f, k] of LR) z += k * (Math.abs(b) === 1 ? E : b ? E * E : 1) * s(a * D + b * M + e * Q + f * F); return n(L + z / 1e6); };
  const node = d => { const T = (d - 1.5) / 36525; return n(125.0445479 - 1934.1362891 * T + .0020754 * T * T); };
  // Chiron and the points between are left out: they need tables this small a file can't hold
  const tilt = d => 23.4393 - 3.563e-7 * d, lst = (ms, lon) => { const j = jd(ms) - 2451545; return n(280.46061837 + 360.98564736629 * j + lon); };
  const angles = (ms, lat, lon) => { const q = lst(ms, lon), e = tilt(days(ms)), mc = n(at(s(q), c(q) * c(e))), asc = n(at(c(q), -(s(q) * c(e) + Math.tan(lat * R) * s(e)))); return { asc, mc }; };
  const BODIES = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "node"];
  const place = (k, d) => k === "sun" ? n(sun(d).lon - .0057) : k === "moon" ? moon(d) : k === "node" ? node(d) : planet(k, d);
  const sky = ms => { const d = days(ms); return Object.fromEntries(BODIES.map(k => { const l = place(k, d), m = place(k, d + .5) - place(k, d - .5), v = (m + 540) % 360 - 180; return [k, { lon: l, sign: Math.floor(l / 30), deg: l % 30, back: v < 0 && !["sun", "moon", "node"].includes(k) }]; })); };
  // A clock time in a zone, as it was that year (summer time too), from the phone's own table
  const offset = (zone, ms) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", era: "short" }).formatToParts(ms).map(x => [x.type, x.value])); return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000; };
  const instant = (date, time, zone) => { const [y, m, d] = date.split("-").map(Number), [h, i] = time.split(":").map(Number), w = Date.UTC(y, m - 1, d, h, i); let t = w - offset(zone, w); t = w - offset(zone, t); return t; };
  // Aspects between 2 points: the distance and how far off it may be
  const ASP = { conj: [0, 8], sext: [60, 4], square: [90, 6], trine: [120, 6], opp: [180, 8] };
  const aspect = (a, b, tight = 1) => { const x = Math.abs((a - b + 540) % 360 - 180); for (const k in ASP) { const o = Math.abs(x - ASP[k][0]); if (o <= ASP[k][1] * tight) return { k, off: o }; } return null; };
  // birth: { date: "1990-05-01", time: "14:30" or "", lat, lon, zone }. With no time there is no rising sign and no houses, and the moon is given for noon
  const chart = b => {
    const known = !!b.time, ms = instant(b.date, b.time || "12:00", b.zone), p = sky(ms), ang = known && Math.abs(b.lat) < 66 ? angles(ms, b.lat, b.lon) : null, rise = ang ? Math.floor(ang.asc / 30) : null;
    if (ang) for (const k in p) p[k].house = (p[k].sign - rise + 12) % 12 + 1;
    let sure = true; if (!known) { const a = Math.floor(moon(days(instant(b.date, "00:00", b.zone))) / 30), z = Math.floor(moon(days(instant(b.date, "23:59", b.zone))) / 30); sure = a === z; }
    const ks = BODIES.filter(k => k !== "node"), asp = []; ks.forEach((x, i) => ks.slice(i + 1).forEach(y => { const q = aspect(p[x].lon, p[y].lon); if (q) asp.push({ a: x, b: y, ...q }); })); asp.sort((x, y) => x.off - y.off);
    const el = [0, 0, 0, 0], mo = [0, 0, 0]; ks.forEach(k => { const w = k === "sun" || k === "moon" ? 2 : 1; el[p[k].sign % 4] += w; mo[p[k].sign % 3] += w; }); if (ang) { el[rise % 4] += 2; mo[rise % 3] += 2; }
    return { ms, p, asc: ang?.asc ?? null, mc: ang?.mc ?? null, rise, known, sure, asp, el, mo };
  };
  return { BODIES, sky, chart, instant, aspect, angles, sign: l => Math.floor(n(l) / 30), dT };
})();
if (typeof module !== "undefined") module.exports = Astro; else globalThis.Astro = Astro;
