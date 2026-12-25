// The bridge to the phone. In a browser every call falls back, so the same code runs as a preview.
// In a store build an age signal that is missing or unclear keeps the 18+ section shut.
const Native = (() => {
  const cap = window.Capacitor, phone = !!cap?.isNativePlatform?.(), real = phone && !TOOLS, plug = cap?.Plugins ?? {};
  const RC_KEYS = { ios: "REVENUECAT_IOS_KEY", android: "REVENUECAT_ANDROID_KEY" };
  let ready;
  const shop = () => (ready ??= plug.Purchases?.configure({ apiKey: RC_KEYS[cap.getPlatform()] }) ?? Promise.reject(new Error("no store")));
  // Passes end by themselves. On Android they are prepaid plans that open `plus`. On iPhone they are non-renewing subscriptions, and Apple gives those no end date, so it is worked out here
  const ID = { teen_month: "sankofamoon_teen_month", teen_year: "sankofamoon_teen_year", adult_year: "sankofamoon_adult_year", trial: "sankofamoon_trial_7day" };
  // adult_month_trial is a monthly plan whose first 7 days are free. It is only sold after someone ticks automatic billing
  const later = (ms, months) => { const d = new Date(ms), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + months); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d.getTime(); };
  const statusOf = r => {
    const info = r?.customerInfo ?? {}, e = info.entitlements?.active?.plus, month = !!e && /adult_month/.test(e.productIdentifier), inTrial = month && e.periodType === "TRIAL", plus = month && !inTrial, buys = (info.nonSubscriptionTransactions ?? []).map(x => ({ id: x.productIdentifier, at: Date.parse(x.purchaseDate) })).sort((a, b) => a.at - b.at);
    let until = e && !month ? Date.parse(e.expirationDate) || 0 : 0;
    for (const x of buys) { const months = x.id === ID.teen_month ? 1 : x.id === ID.teen_year || x.id === ID.adult_year ? 12 : 0; if (months) until = later(Math.max(until, x.at), months); }
    const tried = inTrial ? Date.parse(e.latestPurchaseDate) : buys.find(x => x.id === ID.trial)?.at ?? null;
    return { plus, until, trial: tried, auto: inTrial && !!e.willRenew };
  };
  return {
    real, phone,
    // "under13" | "13-15" | "16-17" | "18+" | null. AgeSignal is the small plugin described in README.md
    async ageRange() { if (!real) return null; try { return (await plug.AgeSignal.get()).range ?? null; } catch { return null; } },
    // { plus: a monthly plan that renews, until: the end of a pass, trial: when a trial began }, or null with no answer
    async status() { if (!real) return null; try { await shop(); return statusOf(await plug.Purchases.getCustomerInfo()); } catch { return null; } },
    later,
    // 5 packages in the current offering, with adult_month_trial: teen_month, teen_year (ages 16 and 17), adult_month, adult_year. If the right one is missing nothing is sold
    async pack(teen, term) { await shop(); const { current } = await plug.Purchases.getOfferings(), p = current?.availablePackages.find(x => x.identifier === (teen ? "teen_" : "adult_") + term); if (!p) throw new Error("no package"); return p; },
    async prices(teen) { if (!real) return null; try { const [m, y] = await Promise.all(["month", "year"].map(t => this.pack(teen, t))); return { month: m.product.priceString, year: y.product.priceString, m: m.product.price, y: y.product.price }; } catch { return null; } },
    async buy(teen, term) { return statusOf(await plug.Purchases.purchasePackage({ aPackage: await this.pack(teen, term) })); },
    // Apple keeps a trial as a free purchase, so it is used once for each Apple account. Google has no such item: there the phone remembers it
    async trial() { if (!real || cap.getPlatform() !== "ios") return Date.now(); await shop(); const { current } = await plug.Purchases.getOfferings(), p = current?.availablePackages.find(x => x.identifier === "trial"); if (!p) throw new Error("no trial"); return statusOf(await plug.Purchases.purchasePackage({ aPackage: p })).trial; },
    // The trial that turns into the monthly plan. The store shows its own sheet with the price and the date
    async autoTrial() { return statusOf(await plug.Purchases.purchasePackage({ aPackage: await this.pack(false, "month_trial") })); },
    manage() { window.open(cap.getPlatform() === "ios" ? "https://apps.apple.com/account/subscriptions" : "https://play.google.com/store/account/subscriptions", "_blank"); },
    // Apple allows no codes of our own in an iPhone app, so there Apple's sheet takes the code. Percent codes on Android go to Google Play
    apple: real && cap.getPlatform() === "ios", appleCode: () => plug.Purchases.presentCodeRedemptionSheet(), playCode: c => window.open("https://play.google.com/redeem?code=" + encodeURIComponent(c), "_blank"),
    // Opt in only. The phone joins the topics for its age group and plan, so no list of people exists on our server
    async push(on, topic) { const M = plug.FirebaseMessaging; if (!phone || !M) return on; try { if (on && (await M.requestPermissions()).receive !== "granted") return false; for (const t of ["adult_paid", "adult_free", "teen_paid", "teen_free"]) await M[on && t === topic ? "subscribeToTopic" : "unsubscribeFromTopic"]({ topic: t }); return on; } catch { return false; } },
    // Phone notices before a pass ends. Asks for permission only when there is one to send. The old ones are always taken back first
    async remind(times, body) { const L = plug.LocalNotifications; if (!phone || !L) return; try { await L.cancel({ notifications: [{ id: 1 }, { id: 2 }] }); if (!times.length || (await L.requestPermissions()).display !== "granted") return; await L.schedule({ notifications: times.map((t, i) => ({ id: i + 1, title: "", body, schedule: { at: new Date(t) } })) }); } catch {} },
    async restore() { await shop(); return statusOf(await plug.Purchases.restorePurchases()); },
  };
})();
