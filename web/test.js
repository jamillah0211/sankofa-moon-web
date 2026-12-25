// TEST MODE, while config.js is empty or says beta. Loaded first, because it can move the app's calendar forward
const TRY = (() => { if (CONFIG.url && !CONFIG.beta) return ""; try { return localStorage.getItem("sankofamoon.try") ?? ""; } catch { return ""; } })();   // the name of the sample person the app is tried as
const TEST = !CONFIG.url || !!TRY, TOOLS = TEST || !!CONFIG.beta;   // beta: a real shared server, but payments are pretend and the test tools stay
const Clock = (() => {
  const KEY = "sankofamoon.clock", Real = Date; let off = 0; if (!TOOLS) return { get days() { return 0; } };
  try { off = +localStorage.getItem(KEY) || 0; } catch {}
  class Shifted extends Real { constructor(...a) { a.length ? super(...a) : super(Real.now() + off * 864e5); } static now() { return Real.now() + off * 864e5; } }
  globalThis.Date = Shifted;
  return { get days() { return off; }, set days(n) { off = n; try { localStorage.setItem(KEY, off); } catch {} } };
})();
// What to try, in an order that follows one post and one idea from a user to the owner and back
const CHECKS = [
  ["Add a profile and accept the waiver", "The app stays closed until the box is ticked."], ["Tap Log today and mark a period, mood and symptoms", "The day count, range and practices change."], ["Fill 4 months of sample days, then open Calendar", "Past periods, the next range and moon phases show."],
  ["Switch the language in You", "Every screen and practice changes, care team tools too."], ["Change the stage: trying to conceive, pregnant, after birth, menopause", "Unsafe practices leave the list. Guides and warnings change."],
  ["Fill 4 months with ovulation signs, then read the calendar and chart", "Each day has its phase. Ovulation has a ring, and the chart shows the temperature rise."], ["Change the stage to Preventing pregnancy, then log unprotected sex today", "It never calls a day safe. It tells you about emergency contraception."],
  ["Set the plan to Free, then Trial, then Paid", "Free keeps tracking only. The Circle opens only with Paid."], ["Set the age to 17, birthday tomorrow. Buy a month, then move 40 days ahead", "The plan ends by itself and the new price is $9.99."], ["Set a pass that ends in 5 days", "A reminder shows on Today."],
  ["As Member: send a post in the Circle", "It says Waiting for review."], ["As Admin: open Care team tools, Posts, and approve it", "It is now live in the Circle."], ["As Member: send an idea from one of your own rituals", "It needs a place of origin."], ["As Admin: accept the idea", "It shows under Rituals, From the community, and in Credits."],
  ["In a trial: tick automatic billing first, then move 7 days ahead", "Today warns you before the charge. The monthly plan starts by itself. Without the tick, the trial just ends."],
  ["As Admin: Care team tools, Coupons, make a code. Then use it in You, Plan", "Free days open everything. A percent code lowers the next payment."], ["As Admin: Messages, send one with your code", "It shows on Today and under You, Messages."],
  ["As New person: ask to join. As Admin: admit them", "They can post after that."], ["As Admin: make Imani a moderator", "Her role shows in People and in Credits."], ["Set the age to 14 and open the Circle", "It stays closed until the owner opens the Teen Circle in Settings. Teen posts show only to staff cleared for teens."], ["As Reviewer and as Moderator: open Care team tools", "A reviewer sees ideas only. A moderator can't change settings."],
];
