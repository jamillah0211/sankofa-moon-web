// The line to the community server (Supabase). With an empty config.js both apps run on sample data on this device.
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
  return {
    live, get signedIn() { return !!session; }, signOut: () => keep(null),
    async rpc(name, args) { await fresh(); return call("/rest/v1/rpc/" + name, args); },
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
