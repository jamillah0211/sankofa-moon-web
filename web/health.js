// GRAPHS AND THE REPORT. Pure drawing: it gets numbers and words, and gives SVG or a PDF. Nothing here talks to a server
const Health = (() => {
  const INK = "#1a1210", SOFT = "#5c4a45", GRID = "#e6dcd8", RED = "#c8202b", TEAL = "#1f6f63", WINE = "#7d1230", ROSE = "#fbd9e0", GOLD = "#edb02f", FONT = "system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans','Noto Sans CJK SC','Noto Sans CJK KR','PingFang SC','Apple SD Gothic Neo',sans-serif";
  const x = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";"), n1 = v => (Math.round(v * 10) / 10).toString();
  const txt = (X, Y, s, o = {}) => `<text x="${X}" y="${Y}" font-size="${o.s ?? 11}" font-weight="${o.w ?? 400}" fill="${o.c ?? INK}" text-anchor="${o.a ?? "start"}">${x(s)}</text>`;
  // The time picture: 1 panel for each measure, all on the same days, so that things that happen together stand together
  // o: W, from, to, step, periods: [[a, b]], rows: [{ label, note, hi, color, ends, pts: [{ d, v }] }], marks: [{ label, color, days }], ticks: [{ d, label }]
  function timeline(o) {
    const L = 34, R = o.W - 12, N = o.to - o.from + 1, X = d => L + (d - o.from + .5) * (R - L) / N, fs = o.W > 500 ? 12 : 11; let y = 4, body = "";
    const top = y, bandY = [];
    for (const r of o.rows) {
      const H = r.hi > 3 ? (o.W > 500 ? 78 : 84) : o.W > 500 ? 32 : 44; y += 16; body += txt(0, y, r.label, { s: fs + 1, w: 650 }) + (r.note ? txt(R, y, r.note, { s: fs, c: SOFT, a: "end" }) : ""); y += 10; const t = y, Y = v => t + H - v / r.hi * H, lo = r.hi > 3 ? 0 : 1; bandY.push([t, H]);
      const YY = r.hi > 3 ? Y : v => t + H - 4 - (v - 1) / 2 * (H - 8);
      for (const v of r.hi > 3 ? [0, 5, 10] : [1, 3]) body += `<path d="M${L} ${YY(v)}H${R}" stroke="${GRID}"/>` + txt(L - 6, YY(v) + 4, r.ends ? r.ends[v === 1 ? 0 : 1] : v, { s: r.ends ? 9 : fs - 1, c: SOFT, a: "end" });
      const p = r.pts, gap = o.step > 1 ? o.step * 1.5 : 3; body += `<path d="${p.map((q, i) => (i && q.d - p[i - 1].d <= gap ? "L" : "M") + X(q.d).toFixed(1) + " " + YY(q.v).toFixed(1)).join("")}" fill="none" stroke="${r.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      const dot = p.length > 60 ? 0 : p.length > 34 ? 2.4 : 3.6; if (dot) body += p.map(q => `<circle cx="${X(q.d).toFixed(1)}" cy="${YY(q.v).toFixed(1)}" r="${dot}" fill="${r.color}" stroke="#fff" stroke-width="1.4"><title>${x(q.t)}</title></circle>`).join("");
      if (r.hi > 3 && p.length) { const m = p.reduce((a, q) => q.v > a.v ? q : a), mx = Math.min(R - 10, Math.max(L + 10, X(m.d))); if (m.v > 0) body += txt(mx, Math.max(t - 1, YY(m.v) - 7), n1(m.v), { s: fs, w: 700, a: "middle" }); }
      y = t + H + 8;
    }
    const bands = bandY.map(([t, H]) => o.periods.map(([a, b]) => `<rect x="${(X(a) - (R - L) / N / 2).toFixed(1)}" y="${t}" width="${Math.max(2, (b - a + 1) * (R - L) / N).toFixed(1)}" height="${H}" fill="${ROSE}"/>`).join("")).join("");
    for (const m of o.marks) { if (!m.days.length) continue; y += 14; body += txt(0, y, m.label, { s: fs + 1, w: 650 }) + txt(R, y, m.note ?? "", { s: fs, c: SOFT, a: "end" }); y += 6; const w = Math.max(3, Math.min(9, (R - L) / N - 1)); body += `<path d="M${L} ${y + 11}H${R}" stroke="${GRID}"/>` + m.days.map(d => `<rect x="${(X(d) - w / 2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="11" rx="2" fill="${m.color}"/>`).join(""); y += 20; }
    y += 10; body += o.ticks.map((t, i) => txt(i === 0 ? L : i === o.ticks.length - 1 ? R : X(t.d), y, t.label, { s: fs, c: SOFT, a: i === 0 ? "start" : i === o.ticks.length - 1 ? "end" : "middle" })).join("");
    if (o.periods.length) { y += 20; body += `<rect x="${L}" y="${y - 10}" width="16" height="12" rx="2" fill="${ROSE}" stroke="${GOLD}" stroke-width="0"/>` + txt(L + 22, y, o.periodWord, { s: fs, c: SOFT }); }
    return { h: y + 8, svg: bands + body };
  }
  // Bars with the name above and 1 number at the end
  function bars(o) { const R = o.W - 44, fs = o.W > 300 ? 12 : 11, step = 34; return { h: o.list.length * step + 4, svg: o.list.map((b, i) => { const y = i * step, w = Math.max(3, b.v / o.max * R); return txt(0, y + 12, b.label, { s: fs }) + `<rect x="0" y="${y + 17}" width="${R}" height="9" rx="4" fill="#f4ecea"/><rect x="0" y="${y + 17}" width="${w.toFixed(1)}" height="9" rx="4" fill="${b.color ?? WINE}"/>` + txt(w + 7, y + 26, b.show ?? b.v, { s: fs, w: 700 }); }).join("") }; }
  const frame = (g, W, label) => `<svg viewBox="0 0 ${W} ${Math.ceil(g.h)}" role="img" aria-label="${x(label)}" style="width:100%;height:auto;display:block" font-family="${x(FONT)}">${g.svg}</svg>`;

  // THE REPORT. US Letter pages, drawn as SVG, turned into pictures, and put into a PDF. So every language looks right on every phone
  const PW = 816, PH = 1056, M = 56, CW = PW - 2 * M;
  let pen; const width = (s, size, weight = 400) => { pen ??= document.createElement("canvas").getContext("2d"); pen.font = `${weight} ${size}px ${FONT}`; return pen.measureText(s).width; };
  function wrap(s, size, max, weight) { const out = []; for (const para of String(s).split("\n")) { let line = ""; for (const w of para.match(/[\u3000-\u9fff\uac00-\ud7a3\uff00-\uffef]|[^\s\u3000-\u9fff\uac00-\ud7a3\uff00-\uffef]+\s*|\s+/g) ?? [""]) { if (line && width(line + w, size, weight) > max) { out.push(line.trimEnd()); line = ""; } if (width(w, size, weight) > max) { for (const c of w) { if (width(line + c, size, weight) > max) { out.push(line); line = ""; } line += c; } } else line += w; } out.push(line.trimEnd()); } return out; }
  // parts: { kind: head|lines|tiles|chart|cols|table|title }. A part that does not fit starts a new page
  function layout(r) {
    const pages = [], fresh = () => { pages.push([]); y = M; }; let y; fresh(); const bottom = PH - 62, put = s => pages.at(-1).push(s), need = h => { if (y + h > bottom && y > M) fresh(); };
    const para = (s, size, o = {}) => { for (const l of wrap(s, size, o.w ?? CW, o.weight)) { need(size * 1.4); y += size * 1.4; put(txt(o.x ?? M, y, l, { s: size, w: o.weight, c: o.c })); } };
    const head = s => { need(60); y += 18; para(s, 17, { weight: 700 }); y += 8; };
    put(`<rect width="${PW}" height="10" fill="${WINE}"/>`); y = 44; para(r.title, 27, { weight: 750 }); y += 4; for (const l of r.under) para(l, 14); y += 4; para(r.self, 12, { c: SOFT }); for (const l of r.lines) { y += 6; para(l, 14); }
    y += 18; { const n = 4, gap = 12, w = (CW - gap * (n - 1)) / n; r.tiles.forEach((t, i) => { if (i % n === 0) need(84); const X = M + (i % n) * (w + gap); put(`<rect x="${X}" y="${y}" width="${w}" height="72" rx="12" fill="#fdf1f3"/>` + txt(X + 12, y + 32, t.v, { s: 23, w: 750 }) + wrap(t.k + (t.n ? ", " + t.n : ""), 11.5, w - 20).slice(0, 2).map((l, k) => txt(X + 12, y + 50 + k * 14, l, { s: 11.5, c: SOFT })).join("")); if (i % n === n - 1 || i === r.tiles.length - 1) y += 84; }); }
    if (r.time) { need(r.time.h + 56); head(r.timeTitle); put(`<g transform="translate(${M} ${y})">${r.time.svg}</g>`); y += r.time.h; if (r.timeNote) para(r.timeNote, 12, { c: SOFT }); }
    for (const c of r.charts) { need(c.g.h + 64); head(c.title); if (c.note) { para(c.note, 12, { c: SOFT }); y += 6; } put(`<g transform="translate(${M} ${y})">${c.g.svg}</g>`); y += c.g.h; }
    if (r.periods.length) { head(r.periodTitle); const col = [0, 230, 430]; need(26); y += 14; r.periodHead.forEach((h, i) => put(txt(M + col[i], y, h, { s: 12, c: SOFT, w: 650 }))); y += 6; for (const p of r.periods) { need(24); y += 20; p.forEach((v, i) => put(txt(M + col[i], y, v, { s: 14 }))); put(`<path d="M${M} ${y + 7}H${PW - M}" stroke="${GRID}"/>`); } y += 12; }
    if (r.notes.length) { head(r.noteTitle); for (const [d, s] of r.notes) { need(22); para(d, 12, { weight: 700 }); para(s, 13); y += 7; } }
    return pages.map((p, i) => `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}" font-family="${x(FONT)}"><rect width="100%" height="100%" fill="#fff"/>${p.join("")}${txt(M, PH - 30, r.foot, { s: 11, c: SOFT })}${txt(PW - M, PH - 30, r.of(i + 1, pages.length), { s: 11, c: SOFT, a: "end" })}</svg>`);
  }
  async function picture(svg) { const im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); await im.decode(); const c = document.createElement("canvas"); c.width = PW * 2; c.height = PH * 2; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    const b = await new Promise((ok, no) => c.toBlob(q => q ? ok(q) : no(new Error("no picture")), "image/jpeg", .88)), out = { w: c.width, h: c.height, data: new Uint8Array(await b.arrayBuffer()) }; c.width = c.height = 0; return out; }
  function pdf(pics, title) {
    const enc = new TextEncoder(), parts = [], at = []; let size = 0; const add = d => { const b = typeof d === "string" ? enc.encode(d) : d; parts.push(b); size += b.length; }, obj = (n, f) => { at[n] = size; add(`${n} 0 obj\n`); f(); add("\nendobj\n"); }, hex = "FEFF" + [...title].flatMap(c => c.length > 1 ? [c.charCodeAt(0), c.charCodeAt(1)] : [c.charCodeAt(0)]).map(c => c.toString(16).padStart(4, "0")).join("").toUpperCase();
    add("%PDF-1.4\n%\u00e2\u00e3\n"); obj(1, () => add("<</Type/Catalog/Pages 2 0 R>>")); obj(2, () => add(`<</Type/Pages/Count ${pics.length}/Kids[${pics.map((_, i) => `${4 + i * 3} 0 R`).join(" ")}]>>`)); obj(3, () => add(`<</Title<${hex}>/Producer(Sankofa Moon)>>`));
    pics.forEach((p, i) => { const n = 4 + i * 3, s = "q 612 0 0 792 0 0 cm /I Do Q"; obj(n, () => add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</XObject<</I ${n + 2} 0 R>>>>/Contents ${n + 1} 0 R>>`)); obj(n + 1, () => add(`<</Length ${s.length}>>stream\n${s}\nendstream`)); obj(n + 2, () => { add(`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.data.length}>>stream\n`); add(p.data); add("\nendstream"); }); });
    const start = size, N = at.length; add(`xref\n0 ${N}\n0000000000 65535 f \n${Array.from({ length: N - 1 }, (_, i) => String(at[i + 1]).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<</Size ${N}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${start}\n%%EOF`); return new Blob(parts, { type: "application/pdf" });
  }
  async function make(r) { const pages = layout(r), pics = []; for (const p of pages) pics.push(await picture(p)); return { blob: pdf(pics, r.title), shown: pics.map(p => URL.createObjectURL(new Blob([p.data], { type: "image/jpeg" }))) }; }
  return { timeline, bars, frame, make, n1, RED, TEAL, WINE };
})();
