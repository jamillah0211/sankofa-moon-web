// The line to the community server (Supabase). With an empty config.js both apps run on sample data on this device.
// Where the care team's sign in is kept: until the app closes, or for a day once the authenticator's code was right
const Daily = (() => { const P = "sankofamoon.staff.", E = P + "ends", q = f => { try { return f(); } catch { return null; } }, on = () => +(q(() => localStorage.getItem(E)) ?? 0) > Date.now(); return {
  getItem: k => on() ? q(() => localStorage.getItem(P + k)) : (q(() => { localStorage.removeItem(P + k); localStorage.removeItem(E); }), q(() => sessionStorage.getItem(k))),
  setItem(k, v) { q(() => on() ? localStorage.setItem(P + k, v) : sessionStorage.setItem(k, v)); }, removeItem(k) { q(() => { sessionStorage.removeItem(k); localStorage.removeItem(P + k); localStorage.removeItem(E); localStorage.removeItem(P + "who"); }); },
  keep(k, ms, who) { q(() => { const v = sessionStorage.getItem(k); if (!v) return; localStorage.setItem(P + k, v); localStorage.setItem(P + "who", who); localStorage.setItem(E, Date.now() + ms); sessionStorage.removeItem(k); }); }, get who() { return on() ? q(() => localStorage.getItem(P + "who")) ?? "" : ""; } }; })();
const Api = (cfg, store) => {
  const base = (cfg?.url ?? "").replace(/\/$/, ""), live = !!(base && cfg.key), KEY = "sankofamoon.session";
  let session = null; try { session = JSON.parse(store.getItem(KEY)); } catch {}
  const keep = s => { session = s; try { s ? store.setItem(KEY, JSON.stringify(s)) : store.removeItem(KEY); } catch {} return s; };
  async function call(path, body, auth = true, method = "POST") {
    const r = await fetch(base + path, { method, headers: { apikey: cfg.key, "Content-Type": "application/json", ...(auth && session ? { Authorization: "Bearer " + session.access_token } : {}) }, body: method === "GET" ? undefined : JSON.stringify(body ?? {}) });
    const text = await r.text(), data = text ? JSON.parse(text) : null;
    if (!r.ok) throw Object.assign(new Error(data?.message ?? data?.msg ?? data?.error_description ?? "HTTP " + r.status), { status: r.status });
    return data;
  }
  const take = d => keep({ access_token: d.access_token, refresh_token: d.refresh_token, until: Date.now() + (d.expires_in ?? 3600) * 1000 - 60000 });
  let renewing = null, joining = null;
  const fresh = async () => { if (session && Date.now() > session.until) await (renewing ??= call("/auth/v1/token?grant_type=refresh_token", { refresh_token: session.refresh_token }, false).then(take, e => { if (e.status) keep(null); throw e; }).finally(() => { renewing = null; })); };
  // PASSKEYS: the phone's face, fingerprint or code. Only a public key ever leaves the phone
  const un64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)), to64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), hasKeys = () => !!globalThis.PublicKeyCredential && !!navigator.credentials;
  const ids = l => (l ?? []).map(x => ({ ...x, id: un64(x.id) })), base64 = c => ({ id: c.id, rawId: to64(c.rawId), type: c.type, clientExtensionResults: (({ prf, ...x }) => x)(c.getClientExtensionResults?.() ?? {}), ...(c.authenticatorAttachment ? { authenticatorAttachment: c.authenticatorAttachment } : {}) });
  // PRF: the passkey also gives 32 secret bytes that open the backup. They stay in "face", on this phone, and are cut out of all that goes to the server (above)
  let face = null; const PRF = { prf: { eval: { first: new TextEncoder().encode("sankofamoon backup 1") } } }, bits = c => { const f = c.getClientExtensionResults?.().prf?.results?.first; face = f ? { id: c.id, bits: new Uint8Array(f) } : null; };
  let halt = null; const stoppable = () => { halt?.abort(); halt = new AbortController(); return halt.signal; };
  const RAND = n => to64(crypto.getRandomValues(new Uint8Array(n)));
  // MANY CALLS, 1 REQUEST. What is asked for in the same moment travels together. A dozen requests at once made the database wait for itself, up to 4 seconds
  const READS = /^(active_now|admin_(applications|cases|classes|events|ideas|ideas_past|live|log|online|owner|people|plans|queue|reviews|shared|trans|users|waitlist|found)|bg_sweep|community_library|credits_list|events_list|feed|guards_mine|has_recovery|herb_library|instructor_list|links_mine|my_(classes|ideas|keys|label|plan|reasons|shared|state|tags)|names_here|news|recipe_library|site_events|staff_state|team_chat)$/;
  let line = [], alone = false; const one = (name, args) => call("/rest/v1/rpc/" + name, args);
  const go = () => { const l = line; line = []; const each = () => l.forEach(x => one(x.name, x.args).then(x.ok, x.no)); if (l.length === 1 || alone) return each();
    call("/rest/v1/rpc/many", { calls: l.map(x => ({ n: x.name, a: x.args ?? {} })) }).then(r => l.forEach((x, i) => "e" in r[i] ? x.no(Object.assign(new Error(r[i].e), { status: r[i].s })) : x.ok(r[i].r)), e => { if (e.status === 404) { alone = true; each(); } else l.forEach(x => x.no(e)); }); };
  // After these someone may be waiting to hear of it
  const KNOCK = /^(send_post|staff_reply|decide_post|ask_to_join|ask_shared|ask_trans|apply_send|send_idea|ask_class|decide_class|note_plan|save_review|send_message|save_event|cancel_event|peer_say|hide_post|ban_answer|ask_team|team_say|guard_answer|event_refund)$/;
  return {
    // Which other ways to sign in are switched on in Supabase. Asked once; a way that is off shows no button
    ways: () => Api.ways ??= Promise.all([call("/auth/v1/settings", null, false, "GET").catch(() => ({})), hasKeys() ? call("/auth/v1/passkeys/authentication/options", {}, false).then(() => true, () => false) : false]).then(([s, k]) => ({ apple: !!s.external?.apple, google: !!s.external?.google, passkey: k })),
    async addKey() { await fresh(); const o = await call("/auth/v1/passkeys/registration/options"), q = o.options.publicKey ?? o.options, c = await navigator.credentials.create({ publicKey: { ...q, extensions: { ...q.extensions, ...PRF }, challenge: un64(q.challenge), user: { ...q.user, id: un64(q.user.id) }, excludeCredentials: ids(q.excludeCredentials) } }); bits(c);
      await call("/auth/v1/passkeys/registration/verify", { challenge_id: o.challenge_id, credential: { ...base64(c), response: { clientDataJSON: to64(c.response.clientDataJSON), attestationObject: to64(c.response.attestationObject), transports: c.response.getTransports?.() ?? [] } } }); return { id: c.id, user: to64(un64(q.user.id)) }; },
    // Only the phone answers: is this the right face or finger? Works with no connection. The passkeys belong to sankofamoon.com, not to app.sankofamoon.com, so that has to be said
    faceStop: () => halt?.abort(),
    async faceCheck(id) { const home = "sankofamoon.com", at = location.hostname, c = await navigator.credentials.get({ signal: stoppable(), publicKey: { ...(at === home || at.endsWith("." + home) ? { rpId: home } : {}), challenge: crypto.getRandomValues(new Uint8Array(32)), userVerification: "required", timeout: 60000, allowCredentials: id ? [{ type: "public-key", id: un64(id) }] : [], extensions: PRF } }); bits(c); return { id: c.id, user: c.response.userHandle ? to64(c.response.userHandle) : "" }; },
    async useKey() { const o = await call("/auth/v1/passkeys/authentication/options", {}, false), q = o.options.publicKey ?? o.options, c = await navigator.credentials.get({ signal: stoppable(), publicKey: { ...q, extensions: { ...q.extensions, ...PRF }, challenge: un64(q.challenge), allowCredentials: ids(q.allowCredentials) } }), r = c.response; bits(c);
      const d = await call("/auth/v1/passkeys/authentication/verify", { challenge_id: o.challenge_id, credential: { ...base64(c), response: { clientDataJSON: to64(r.clientDataJSON), authenticatorData: to64(r.authenticatorData), signature: to64(r.signature), ...(r.userHandle ? { userHandle: to64(r.userHandle) } : {}) } } }, false), s = d.session ?? d; take(s); return d.user?.email ?? s.user?.email ?? ""; },
    // Apple and Google, with PKCE: the answer works only on the phone that asked
    async goto(who) { const v = RAND(48), h = to64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v))); localStorage.setItem("sankofamoon.pkce", v); location.href = `${base}/auth/v1/authorize?provider=${who}&redirect_to=${encodeURIComponent(location.origin + location.pathname)}&code_challenge=${h}&code_challenge_method=s256`; },
    async back(code) { const v = localStorage.getItem("sankofamoon.pkce"); localStorage.removeItem("sankofamoon.pkce"); if (!v) throw new Error("not asked here"); const d = await call("/auth/v1/token?grant_type=pkce", { auth_code: code, code_verifier: v }, false); take(d); return d.user?.email ?? ""; },
    async fn(name, args) { await fresh(); return call("/functions/v1/" + name, args); },
    alive: () => fresh().then(() => !!session, () => !!session),   // is the sign-in still good? Offline it stays as it is
    remember: (ms, who) => store.keep?.(KEY, ms, who),
    live, get signedIn() { return !!session; }, get face() { return face; }, signOut: () => { face = null; return keep(null); },
    async rpc(name, args) { await fresh(); if (session && READS.test(name)) return new Promise((ok, no) => { if (line.push({ name, args, ok, no }) === 1) setTimeout(go); }); const x = await one(name, args); if (KNOCK.test(name)) call("/functions/v1/alert", {}).catch(() => {}); return x; },
    // A file of the shop, put in place or replaced. The database lets only the owner do it, with the second step
    async putFile(path, file) { await fresh(); const r = await fetch(`${base}/storage/v1/object/${path}`, { method: "POST", headers: { apikey: cfg.key, Authorization: "Bearer " + session?.access_token, "x-upsert": "true", "Content-Type": file.type || "application/octet-stream" }, body: file }); if (!r.ok) throw Object.assign(new Error("the file could not be added"), { status: r.status }); },
    // A phone notice for a message. backend/push checks again that the owner asks
    async push(id) { await fresh(); return call("/functions/v1/push", { id }); },
    update: fields => fresh().then(() => call("/auth/v1/user", fields, true, "PUT")),   // a new moderator adds an email, then a password, to the account that the app made
    async anonymous() { if (!session) await (joining ??= call("/auth/v1/signup", {}, false).then(take).finally(() => { joining = null; })); },
    // The code below ends every session of this person that has no second step, the phone's own too. So after it the phone gets a new one, without the second step.
    // It also brings a care team member back on a new phone or after a reinstall
    async check(email, password) { await call("/auth/v1/token?grant_type=password", { email, password }, false); },   // is it right? The phone keeps its own account until it is
    async adopt(email, password) { take(await call("/auth/v1/token?grant_type=password", { email, password }, false)); },
    // Staff: a password, then a code from an authenticator app. Returns what the second step needs
    async password(email, password) { const d = await call("/auth/v1/token?grant_type=password", { email, password }, false); take(d); const f = (d.user?.factors ?? []).find(x => x.status === "verified"); if (f) return { factor: f.id };
      const e = await call("/auth/v1/factors", { factor_type: "totp", friendly_name: "Sankofa Moon " + Date.now() }); return { factor: e.id, qr: e.totp.qr_code, secret: e.totp.secret }; },
    async code(factor, code) { const c = await call(`/auth/v1/factors/${factor}/challenge`); take(await call(`/auth/v1/factors/${factor}/verify`, { challenge_id: c.id, code })); },
  };
};
