// THE DREAM ROOM. Dreaming rituals for adults with Plus, on the phone and on the computer. It lies over the whole app, in a tree of its own, so its night never mixes with the looks.
// Trauma informed: a check-in before, "This is too much" on every page, closing, then aftercare. A dream proves no memory and tells no future. Only healed ancestors are invited, never ask for forgiveness, and there's always a way without ancestors
// What is written stays in me().dr (the journey that is open) and then in me().diary, so on the phone and in the locked backup, never in a link or on the server in readable form
const DreamRoom = X => {
  const { me, cur, age, paid, T, esc, save, today, toast, draw, app, $, backBtn, b, lock, TRY } = X;
  const PROPS = `@property --s1{syntax:'<color>';inherits:true;initial-value:#0c0f2e}@property --s2{syntax:'<color>';inherits:true;initial-value:#2a2f6e}@property --s3{syntax:'<color>';inherits:true;initial-value:#a0637c}
@property --h1{syntax:'<color>';inherits:true;initial-value:#2b2a5c}@property --h2{syntax:'<color>';inherits:true;initial-value:#171a43}@property --h3{syntax:'<color>';inherits:true;initial-value:#0b0d29}`;
  const CSS = `:host{all:initial;position:fixed;inset:0;z-index:60;display:block;overflow:hidden;color-scheme:dark;--ink:#fbf4e6;--soft:#d9d2e2;--gold:#f0c879;--serif:ui-serif,"New York","Iowan Old Style",Palatino,Georgia,serif}
*{box-sizing:border-box;min-width:0}
#b{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#0b0d29;color:var(--ink);font:17px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip}
#b{transition:--s1 2.4s,--s2 2.4s,--s3 2.4s,--h1 2.4s,--h2 2.4s,--h3 2.4s}
#b.dusk{--s1:#1d1c4f;--s2:#6b3f74;--s3:#e79a78;--h1:#5a3562;--h2:#2f2250;--h3:#14123a}
#b.dawn{--s1:#33406f;--s2:#a4708d;--s3:#ffd3a1;--h1:#7d5674;--h2:#43315c;--h3:#1a183f}
#b.way{--s1:#10233f;--s2:#2c5a63;--s3:#e2b277;--h1:#2f5a5b;--h2:#18393f;--h3:#0a1e27}
#b.high{--s1:#070922;--s2:#1b2158;--s3:#4a4688;--h1:#242759;--h2:#13163d;--h3:#080a22}
#scene{position:fixed;inset:0;width:100%;height:100%;z-index:0}#shade{position:fixed;inset:0;z-index:0;background:linear-gradient(#060820b8,#06082080 45%,#060820d0);opacity:0;transition:opacity 1.2s}
#b.in #shade{opacity:1}#moon{transition:transform 2.6s cubic-bezier(.3,.7,.2,1),opacity 1.5s}
.star{animation:tw 5s ease-in-out infinite alternate}@keyframes tw{from{opacity:.25}to{opacity:1}}
main{position:relative;z-index:1;padding:calc(env(safe-area-inset-top) + 16px) max(20px,6vw) calc(env(safe-area-inset-bottom) + 90px);outline:0}
h1,h2,h3{font-family:var(--serif);font-weight:500;line-height:1.08;letter-spacing:-.01em;margin:0;text-wrap:balance}
h1{font-size:clamp(38px,6.2vw,68px)}h2{font-size:clamp(31px,4.4vw,50px)}h3{font-size:22px;line-height:1.2}p{margin:0;max-width:62ch}small,.soft{color:var(--soft);font-size:15px}
.doors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px;max-width:1000px;margin-top:8px}
button{font:inherit;color:inherit;cursor:pointer;min-height:46px;border-radius:14px;border:1px solid #ffffff80;background:#141741cc;padding:10px 18px;text-align:start}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
button.go{background:var(--gold);color:#1b1531;border-color:var(--gold);font-weight:650;text-align:center}button.bare{background:none;border-color:transparent;text-decoration:underline;text-underline-offset:4px;padding-inline:6px}
.door{padding:22px 24px;border-radius:22px;background:#0d1036d9;display:grid;gap:8px;align-content:start;transition:transform .3s}.door:hover{transform:translateY(-3px)}.door span{color:var(--soft)}
.rail{display:flex;gap:4px;overflow-x:auto;padding:4px 0 16px}.rail button{border:0;background:none;padding:6px;min-width:44px;flex:none;display:grid;place-items:center}.rail svg{width:25px;height:25px}.rail [aria-current] svg{width:34px;height:34px}
.step{display:grid;gap:22px;max-width:1120px;animation:rise .8s both}@keyframes rise{from{opacity:0;transform:translateY(14px)}}
.two{display:grid;gap:24px 44px;grid-template-columns:minmax(0,1fr)}@media(min-width:900px){.two{grid-template-columns:minmax(0,5fr) minmax(0,6fr)}}
.stack{display:grid;gap:14px;align-content:start}.chips{display:flex;flex-wrap:wrap;gap:10px}.chips button{padding:8px 16px;border-radius:99px}
[aria-pressed=true]{background:var(--ink);color:#1b1a3c;border-color:var(--ink)}[aria-pressed=true] small,[aria-pressed=true] span{color:#3a3658}
.words{font:italic 400 clamp(23px,2.7vw,32px)/1.38 var(--serif);max-width:26em}.care{border-top:1px solid #ffffff4d;padding-top:14px;color:var(--soft);font-size:15px}
label{display:grid;gap:6px;font-weight:600}label small{font-weight:400}input,textarea{font:inherit;font-weight:400;font-size:17px;width:100%;color:#1b1a2c;background:#fdf8ee;border:1px solid #fff;border-radius:13px;padding:12px 14px}textarea{min-height:92px;resize:vertical}
.nav{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:6px}.breath{width:min(58vw,250px);aspect-ratio:1;border-radius:50%;margin:20px auto;background:radial-gradient(circle at 40% 35%,#fff6dc,#f0c879 55%,#c98a5a);animation:br 10s ease-in-out infinite;display:grid;place-items:center;color:#2b1f3d;font:500 24px var(--serif)}@keyframes br{0%,100%{transform:scale(.66)}40%{transform:scale(1)}}
.pick{display:grid;gap:10px}.pick button{display:grid;gap:2px}.roots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:26px;margin-top:34px;padding-top:26px;border-top:1px solid #ffffff4d}
@media(max-width:899px){#shade{opacity:.6}.star{opacity:.5!important;animation:none}.lg{display:none}.rail{gap:0;justify-content:space-between}.rail button{min-width:0;padding:6px 1px;flex:1}.rail svg{width:20px;height:20px}.rail [aria-current] svg{width:28px;height:28px}#fig{opacity:.9}.home{padding-top:1vh}}
@media(prefers-reduced-motion:reduce){*,#b{animation:none!important;transition:none!important}.breath{transform:scale(.85)}}
.q{animation:none!important}:host(.q) *{animation:none!important;transition:none!important}:host(.q) .breath{transform:scale(.85)}.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:46px}.list p+p{margin-top:12px}.rail>span{display:grid;place-items:center;padding:6px 3px}.rail{justify-content:flex-start;padding:0}`;
  const SCENE = `<svg id="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset=".48" stop-color="var(--s2)"/><stop offset=".78" stop-color="var(--s3)"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#fff0cc" stop-opacity=".55"/><stop offset="1" stop-color="#fff0cc" stop-opacity="0"/></radialGradient><radialGradient id="mo" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#fffaea"/><stop offset=".7" stop-color="#f6dfae"/><stop offset="1" stop-color="#d9ae76"/></radialGradient>
<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s3)"/><stop offset="1" stop-color="var(--h3)"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#sk)"/><g id="stars" fill="#fff"></g>
<g id="moon"><circle cx="1130" cy="330" r="300" fill="url(#gl)"/><circle cx="1130" cy="330" r="112" fill="url(#mo)"/><g fill="#c99a63" opacity=".28"><circle cx="1096" cy="300" r="20"/><circle cx="1160" cy="352" r="28"/><circle cx="1122" cy="386" r="12"/><circle cx="1166" cy="286" r="11"/></g></g>
<path d="M0 720C160 660 300 690 470 672S820 610 1010 664s380-50 590 6v330H0Z" fill="var(--h1)"/>
<g id="fig" fill="var(--h2)"><path d="M0 800C120 792 200 806 300 800C352 796 366 784 372 764C352 700 392 640 462 640C524 640 566 684 562 742C572 754 590 758 606 748C650 706 716 690 780 716C850 742 900 772 966 752C1040 722 1090 664 1168 664C1254 664 1304 726 1372 758C1450 794 1520 796 1600 800V1000H0Z"/><path d="M430 764c18 10 40 8 54-6M470 724c10 7 22 7 32 0" fill="none" stroke="var(--h1)" stroke-width="5" stroke-linecap="round"/></g>
<path d="M0 846C300 822 620 862 860 842S1360 822 1600 850V1000H0Z" fill="url(#wt)"/><g stroke="#fff3d2" stroke-linecap="round" opacity=".55" stroke-width="5"><path d="M1040 872h190M1086 894h110M1010 918h150M1100 942h120"/></g>
<path d="M0 930c180-46 330-20 470 8s300 34 420 20 470-52 710-8v50H0Z" fill="var(--h3)"/><g stroke="var(--h3)" stroke-width="7" fill="none" stroke-linecap="round"><path d="M96 940C92 870 104 820 84 762M132 944c4-60-4-110 22-164M60 944c0-44-10-78-30-112M1486 934c6-62-6-108 16-168M1530 938c0-46 12-78 34-108"/></g><g fill="var(--h3)"><path d="M84 762c-14-26-10-48 2-66 12 18 14 42-2 66ZM154 780c-6-26 4-46 18-60 8 20 4 44-18 60ZM30 832c-14-16-16-34-10-50 14 12 20 30 10 50ZM1502 766c-10-26-2-46 10-62 10 20 10 42-10 62ZM1564 830c-4-20 4-36 18-48 6 18 0 36-18 48Z"/></g></svg>`;
  const FLOW = { night: ["before", "space", "arrive", "guard", "ask", "open", "sleep", "receive", "listen", "close", "after", "carry"], awake: ["before", "space", "arrive", "guard", "ask", "open", "sit", "receive", "close", "after", "carry"], rest: ["space", "arrive", "guard", "rest", "close", "after"] };
  const MOOD = { before: "dusk", space: "dusk", arrive: "dusk", guard: "high", ask: "high", open: "high", sleep: "high", sit: "high", rest: "high", receive: "dawn", listen: "dawn", close: "dawn", after: "dawn", carry: "dawn" };
  const NAME = { before: "dr_bf", space: "dr_sp", arrive: "dr_ar", guard: "dr_gu", ask: "dr_as", open: "dr_op", sleep: "dr_sl", sit: "dr_si", rest: "dr_rest", receive: "dr_re", listen: "dr_li", close: "dr_cl", after: "dr_af", carry: "dr_ca" };
  const NEXT = { before: "dr_choose", sleep: "dr_morn", rest: "dr_morn", sit: "dr_write" };
  const empty = () => ({ q: "", on: [], g: 0, feel: [], img: "", who: "", mine: "", act: "", kin: "" });
  let host = null, root = null, D = empty(), J = "", i = 0, calm = false, timer = 0, wanted = false, back = null;
  const ok = () => !!me() && cur() === me() && age(me()) >= 18 && !TRY, $d = s => root.querySelector(s);
  const para = (k, c = "") => T(k).split("^").map(x => `<p${c ? ` class="${c}"` : ""}>${esc(x)}</p>`).join(""), list = (k, c) => `<div class="list">${para(k, c)}</div>`, words = t => `<p class="words">${esc(t)}</p>`;
  const act = (a, l, c = "", v = "") => `<button data-a="${a}" data-v="${v}" class="${c}">${esc(l)}</button>`, pick = k => `<button data-a="on" data-v="${k}" aria-pressed="${D.on.includes(k)}">${esc(T(k))}</button>`;
  const field = (k, l, big = 1, hint = "") => `<label>${esc(T(l))}${big ? `<textarea data-d="${k}" maxlength="2000">${esc(D[k])}</textarea>` : `<input data-d="${k}" maxlength="300" value="${esc(D[k])}" ${hint ? `placeholder="${esc(T(hint))}"` : ""}>`}</label>`;
  const help = () => `<p class="care"><b>${esc(T("dr_help"))}</b></p>`, two = (a, z) => `<div class="two"><div class="stack">${a}</div><div class="stack">${z}</div></div>`;
  const phase = (f, on) => { const rx = Math.abs(1 - 2 * f) * 9; return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="${on ? "#3a3f7c" : "#ffffff1f"}" stroke="${on ? "#f0c879" : "#ffffff99"}" stroke-width="1.2"/><path fill="${on ? "#ffe9b8" : "#e9dfc9"}" d="M12 3a9 9 0 0 1 0 18a${rx} 9 0 0 ${f > .5 ? 1 : 0} 0-18Z"/></svg>`; };
  const hard = () => D.feel.some(x => [2, 5, 7].includes(x));
  const PAGE = {
    before: () => two(words(T("dr_bf1")) + list("dr_bf2"), `<h3>${T("dr_bfh")}</h3><div class="pick">${["dr_b1", "dr_b2", "dr_b3"].map(pick).join("")}</div>${para("dr_bf3")}<div class="nav">${act("go", T("dr_torest"), "", "rest")}</div>`) + para("dr_bf4", "care"),
    space: () => two(para("dr_sp1"), `<div class="pick">${[1, 2, 3, 4, 5, 6].map(n => pick("dr_s" + n)).join("")}</div>`) + para("dr_sp2", "care"),
    arrive: () => two(list("dr_ar1"), `<div class="breath">${T("dr_br")}</div>`),
    guard: () => two(`${para("dr_gu1")}<div class="pick">${[1, 2, 3, 4, 5].map(n => `<button data-a="guard" data-v="${n}" aria-pressed="${D.g === n}">${esc(T("dr_g" + n))}</button>`).join("")}</div>`, `<div aria-live="polite" class="stack">${D.g ? words(T(`dr_g${D.g}w`)) + para(`dr_g${D.g}t`, "soft") : para("dr_gu2", "soft")}</div>`),
    ask: () => two(para("dr_as1") + field("q", "dr_asq"), `<h3>${T("dr_ash")}</h3><div class="pick">${[1, 2, 3, 4, 5].filter(n => n !== 3 || D.g === 1).map(n => `<button data-a="ask" data-v="${n}" aria-pressed="${D.q === T("dr_q" + n)}">${esc(T("dr_q" + n))}</button>`).join("")}</div>`) + para("dr_as2", "care"),
    open: () => two(words(T(D.g === 1 ? "dr_op0" : "dr_op1") + " " + T("dr_op2")) + para("dr_op3"), `<h3>${T("dr_oph")}</h3>${list("dr_op4")}`),
    sleep: () => `<div class="stack">${words(D.q || T("dr_sl0"))}${para("dr_sl1")}</div>`,
    sit: () => two((D.q ? words(D.q) : "") + list("dr_si1"), `<p class="words" id="clock" role="timer">${T("dr_min").replace("{n}", 10)}</p><div class="chips">${[5, 10, 20].map(n => act("time", T("dr_min").replace("{n}", n), "", n)).join("")}</div>`),
    receive: () => two(para("dr_re1") + field("img", "dr_img") + field("who", "dr_who", 0), `<h3>${T("dr_feel")}</h3><div class="chips">${T("dr_feels").split("^").map((x, n) => `<button data-a="feel" data-v="${n}" aria-pressed="${D.feel.includes(n)}">${esc(x)}</button>`).join("")}</div>${para("dr_re2", "soft")}`) + (hard() ? `<p class="care"><b>${esc(T("dr_slow"))}</b></p>` : "") + para("dr_re3", "care"),
    listen: () => two(para("dr_li1") + field("mine", "dr_mine"), `<h3>${T("dr_lih")}</h3>${list("dr_li2")}${para("dr_li3", "soft")}`),
    close: () => two(words((D.g === 1 ? T("dr_cl0") + " " : "") + T("dr_cl1")), `<div class="pick">${[1, 2, 3, 4, 5].map(n => pick("dr_c" + n)).join("")}</div>`) + para("dr_cl2", "care"),
    after: () => para("dr_af0") + two([1, 2, 3].map(n => `<h3>${T("dr_ah" + n)}</h3>${para("dr_af" + n)}`).join(""), `${field("kin", "dr_kin", 0)}<h3>${T("dr_ah4")}</h3>${list("dr_af4")}${help()}`),
    carry: () => two(para("dr_ca1") + field("act", "dr_act", 0, "dr_actt"), para("dr_priv")),
    rest: () => `<div class="stack">${words(T("dr_rs1"))}${para("dr_rs2")}</div>`,
  };
  const room = () => `<div class="step"><div class="bar"><small>${T("dr_age")}</small>${act("leave", T("dr_out"), "bare")}</div><h1>${T("dr_h")}</h1>${para("dr_in")}${para("dr_care", "care")}${me().dr ? `<div class="doors"><button class="door" data-a="on2"><h3>${T("dr_on")}</h3><span>${T(me().dr.j === "night" || me().dr.j === "awake" ? "dr_ont" : "dr_rest")}</span></button></div>` : ""}<div class="doors">${["night", "awake", "rest"].map(k => `<button class="door" data-a="go" data-v="${k}"><h3>${T("dr_" + k)}</h3><span>${T(`dr_${k}t`)}</span></button>`).join("")}</div>${para("dr_priv", "soft")}<div class="roots">${[1, 2, 3].map(n => `<div><h3>${T("dr_r" + n)}</h3>${para(`dr_r${n}t`, "soft")}</div>`).join("")}</div>${para("dr_hon", "soft")}</div>`;
  const stop = () => `<div class="step"><h2 tabindex="-1">${T("dr_ok")}</h2>${words(T("dr_ok1"))}${two(list("dr_ok2"), `${para("dr_ok3")}${help()}<div class="nav">${act("to", T("dr_toaf"), "go", "after")}${act("to", T("dr_cl"), "", "close")}${act("leave", T("dr_out"))}${act("stay", T("dr_stay"), "bare")}</div>`)}</div>`;
  const moon = f => { const w = innerWidth < 900, e = $d("#moon").style; e.transform = w ? (J ? `translate(${-90 + f * 20}px,${-110 - Math.sin(f * 3.14) * 50}px)` : "translate(-335px,195px)") : `translate(${230 - f * 120}px,${10 - Math.sin(f * 3.14) * 120}px)`; e.opacity = J || w ? .34 : 1; $d("#fig").setAttribute("transform", w ? "translate(388 448) scale(.44)" : ""); };
  // The journey that is open is kept, because a night lies in the middle of it, and the phone may close the app
  const keep = () => { if (J) { me().dr = { j: J, i, d: D, at: me().dr?.at ?? Date.now() }; save(); } };
  const line = (k, t) => t ? `${T(k)}: ${t}` : "";
  const store = () => { const t = [line("dr_asq", D.q), D.img, line("dr_who", D.who), line("dr_feel", D.feel.map(n => T("dr_feels").split("^")[n]).join(", ")), line("dr_mine", D.mine), line("dr_act", D.act)].map(x => x.replace(/([?？]): /, "$1 ")).filter(Boolean); const wrote = D.img.trim() || D.who.trim() || D.mine.trim() || D.act.trim() || D.feel.length; if (wrote) { (me().diary ??= []).unshift({ id: Date.now().toString(36), d: today(), w: [T("dr_h"), ...t].join("\n").slice(0, 4000) }); toast(T("dr_kept")); } delete me().dr; D = empty(); J = ""; i = 0; save(); };
  function paint(stay) {
    clearInterval(timer); const box = $d("#b"), y = box.scrollTop, m = $d("main"), fl = FLOW[J], s = fl?.[i];
    box.className = calm ? "dawn in" : s ? MOOD[s] + " in" : "high"; moon(s ? i / (fl.length - 1) : .6); host.classList.toggle("q", !!X.S.still || !!X.S.see);
    m.innerHTML = calm ? stop() : !s ? room() : `<div class="rail" role="img" aria-label="${T("dr_step").replace("{a}", i + 1).replace("{b}", fl.length)}">${fl.map((_, n) => `<span${n === i ? ' aria-current="step"' : ""}>${phase(Math.min(1, (n + 1) / fl.length), n <= i)}</span>`).join("")}</div><div class="step${stay ? " q" : ""}"><h2>${T(NAME[s])}</h2>${PAGE[s]()}<div class="nav">${i ? act("prev", T("back")) : ""}${act("next", T(NEXT[s] ?? (i === fl.length - 1 ? "dr_done" : "dr_next")), "go")}${act("much", T("dr_much"), "bare")}</div></div>`;
    if (stay) box.scrollTop = y; else { box.scrollTop = 0; m.focus({ preventScroll: true }); }
  }
  const clock = n => { clearInterval(timer); const end = Date.now() + n * 6e4, tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)), e = $d("#clock"); if (!e) return clearInterval(timer); e.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : T("dr_bell"); if (!s) clearInterval(timer); }; tick(); timer = setInterval(tick, 1000); };
  const flip = (l, v) => { const n = l.indexOf(v); n < 0 ? l.push(v) : l.splice(n, 1); };
  const press = e => { const x = e.target.closest("[data-a]"); if (!x) return; const a = x.dataset.a, v = x.dataset.v, fl = FLOW[J];
    if (a === "leave") { if (calm || !J) { if (J) store(); calm = false; return close(); } }
    else if (a === "go") { if (me().dr && !J) { J = me().dr.j; D = { ...empty(), ...me().dr.d }; store(); } const kin = D.kin; D = { ...empty(), kin }; J = v; i = 0; delete me().dr; keep(); }
    else if (a === "on2") { const r = me().dr; J = r.j; i = Math.min(r.i, FLOW[J].length - 1); D = { ...empty(), ...r.d }; }
    else if (a === "on") { flip(D.on, v); keep(); return paint(1); } else if (a === "feel") { flip(D.feel, +v); keep(); return paint(1); }
    else if (a === "guard") { D.g = +v; keep(); return paint(1); } else if (a === "ask") { D.q = T("dr_q" + v); keep(); return paint(1); }
    else if (a === "time") return clock(+v); else if (a === "prev") { i--; keep(); }
    else if (a === "next") { if (i < fl.length - 1) { i++; keep(); } else { store(); } }
    else if (a === "much") calm = true; else if (a === "stay") calm = false; else if (a === "to") { calm = false; i = fl.indexOf(v); keep(); }
    paint(); };
  function show() {
    if (!ok() || !paid() || host) return; if (!document.getElementById("dreamprops")) { const s = document.createElement("style"); s.id = "dreamprops"; s.textContent = PROPS; document.head.append(s); }
    host = document.createElement("div"); host.id = "dream"; host.setAttribute("role", "dialog"); host.setAttribute("aria-modal", "true"); host.setAttribute("aria-label", T("dr_h")); host.lang = document.documentElement.lang; root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${CSS}</style><div id="b" class="high">${SCENE}<div id="shade"></div><main tabindex="-1"></main></div>`;
    let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; $d("#stars").innerHTML = Array.from({ length: 110 }, () => `<circle class="star" style="animation-delay:-${(rnd() * 6).toFixed(1)}s" cx="${rnd() * 1600 | 0}" cy="${rnd() ** 1.4 * 600 | 0}" r="${(.8 + rnd() * 2).toFixed(1)}"/>`).join("");
    root.addEventListener("click", press); root.addEventListener("input", e => { const k = e.target.dataset.d; if (k) { D[k] = e.target.value; keep(); } });
    back = document.activeElement; document.body.append(host); document.documentElement.style.overflow = "hidden"; for (const e of [app, $("nav")]) if (e) e.inert = true; wanted = true; paint();
  }
  const hide = () => { if (!host) return; clearInterval(timer); host.remove(); host = root = null; document.documentElement.style.overflow = ""; for (const e of [app, $("nav")]) if (e) e.inert = false; };
  const close = () => { wanted = false; hide(); draw(1); back?.isConnected && back.focus?.({ preventScroll: true }); };
  const open = () => { J = ""; i = 0; calm = false; D = { ...empty() }; show(); };
  // Called at every draw: the lock of the app hides the room too, and it comes back after Face ID
  const sync = () => { if (X.shut || !ok()) { const w = wanted; hide(); wanted = w && !!me(); } else if (wanted && !host) show(); else if (host) for (const e of [app, $("nav")]) if (e) e.inert = true; };
  addEventListener("resize", () => { if (host) moon(J ? i / (FLOW[J].length - 1) : .6); });
  addEventListener("keydown", e => { if (host && e.key === "Escape") { if (J && !calm) { calm = true; paint(); } else if (!J) close(); } });
  const mine = p => p === me() && ok(), inside = () => me()?.dr, moonIcon = `<svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true" style="clip-path:circle(48.3%)"><path d="M0 0H60V60H0Z" fill="#1b2158"/><circle cx="37" cy="21" r="10" fill="#f6dfae"/><path d="M0 38.5C10 33 14 27 20 27s9 7 13 9 7-3 12-3 10 4 15 6.5V60H0Z" fill="#5a3562"/><path d="M0 44c16-4 44-4 60 0V60H0Z" fill="#c98a5a"/></svg>`;
  // The way in: on Rituals. In the morning also on Today, only for who began a night
  const door = () => mine(cur()) ? `<button class="drdoor" data-a="${paid() ? "dream" : "page"}" data-v="${paid() ? "" : "dream"}">${moonIcon}<span><b>${T("dr_h")}</b><br><small>${T(inside() ? "dr_on" : "dr_nightt")}</small></span></button>` : "";
  const today1 = () => { const r = me()?.dr; return mine(cur()) && paid() && r?.j === "night" && r.i >= 6 && Date.now() - r.at < 36 * 36e5 ? `<button class="drdoor" data-a="dream" data-v="on">${moonIcon}<span><b>${T("dr_h")}</b><br><small>${T("dr_ont")}</small></span></button>` : ""; };
  const page1 = () => mine(cur()) ? `${backBtn()}<h1>${T("dr_h")}</h1><p>${T("dr_in")}</p><p class="soft">${T("dr_care")}</p>${paid() ? b("dream", T("dr_go"), "main") : lock()}` : "";
  const acts = { dream: v => { open(); if (v === "on" && me().dr && root) { const r = me().dr; J = r.j; i = r.i; D = { ...empty(), ...r.d }; paint(); } return "stay"; } };
  return { open, sync, door, today: today1, page: page1, acts, get on() { return !!host; } };
};
