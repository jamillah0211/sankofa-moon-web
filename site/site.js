// The website: 4 languages and the waiting list. No cookies, no trackers
(() => {
  const URL0 = "https://rjpbvtzgvcxojkugcifr.supabase.co/rest/v1/rpc/", KEY = "sb_publishable_BC7XZELUbFlGXjXUr3Sbjw_qossXfA0";
  const L = ["en", "es", "zh", "ko"], TAG = { en: "en", es: "es", zh: "zh-Hans", ko: "ko" }, $ = s => document.querySelector(s), form = $("#wait"), leave = $("#leave"), said = $("#said"), pick = $("#lang");
  let l = new URLSearchParams(location.search).get("l"); if (!L.includes(l)) l = L.find(x => (navigator.language || "").toLowerCase().startsWith(x)) ?? "en";
  const T = k => WORDS[k]?.[L.indexOf(l)] ?? "";
  const draw = () => { document.documentElement.lang = TAG[l]; for (const e of document.querySelectorAll("[data-t]")) e.textContent = T(e.dataset.t); for (const e of document.querySelectorAll("[data-alt]")) e.alt = T(e.dataset.alt); for (const a of document.querySelectorAll('a[href^="./"],a[href^="privacy.html"]')) a.href = a.getAttribute("href").split("?")[0] + "?l=" + l; pick.value = l; };
  pick.onchange = () => { l = pick.value; if (form) form.elements.lang.value = l; tell(""); draw(); }; if (form) form.elements.lang.value = l; draw();
  function tell(k, good) { said.textContent = k ? T(k) : ""; said.className = good ? "good" : "bad"; }
  const call = async (name, args) => { const r = await fetch(URL0 + name, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify(args) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).code ?? r.status); };
  const send = (f, go, done) => f?.addEventListener("submit", async e => { e.preventDefault(); const b = f.querySelector("button"); b.disabled = true; tell(""); try { await go(f.elements); f.reset(); if (f === form) f.elements.lang.value = l; tell(done, 1); } catch (x) { tell(x.message === "23514" ? "badmail" : "fail"); } b.disabled = false; });
  send(form, x => x.site.value ? Promise.resolve() : call("join_waitlist", { email: x.email.value, lang: x.lang.value, phone: x.phone.value }), "joined");
  send(leave, x => call("leave_waitlist", { email: x.email.value }), "left");
})();
