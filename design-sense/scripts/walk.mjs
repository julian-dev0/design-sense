#!/usr/bin/env node
// design-sense walk: visits every page of a running site, opens its menus, dialogs, tabs and forms,
// fills in forms up to the state after sending, photographs each state, runs audit.js in it and
// writes a coverage ledger.
//
//   node walk.mjs http://localhost:3000 --out .design-review/1
//   node walk.mjs http://localhost:3000 --out .design-review/2 --baseline .design-review/1
//   node walk.mjs --compare a.html b.html c.html --out .design-review/sketches
//
// Needs Playwright (`npm i -D playwright && npx playwright install chromium`), looked up from the
// current folder, then from --playwright <dir>. Requests that write (POST, PUT, PATCH, DELETE) are
// blocked unless --allow-writes is given, so opening a "Delete" dialog cannot delete anything over
// HTTP. WebSocket messages are not blocked. Only local hosts are accepted without --allow-remote.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { cpus } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HELP = `Usage: walk.mjs <url> [options]
       walk.mjs --compare <file or url> ... --out <dir>   first views side by side, 1440 and 390 px, in compare.png
  --out <dir>          where report, ledger and screenshots go (default .design-review/run)
  --baseline <dir>     compare with an earlier run: fixed, still open, new
  --accept <file>      lines "<finding id> <reason>": consciously accepted findings
  --routes </a,/b>     extra or unlinked routes; with --no-crawl only these
  --no-crawl           do not follow links
  --max-routes <n>     default 30        --max-triggers <n>  per page and width, default 40
  --depth <n>          nested opening (menu in dialog), default 2
  --widths <390,1440>  full pass; 320, 768 and 1920 are always checked for overflow
  --parallel <n>       pages open at once, default half the CPU cores, 2 to 6
  --storage <file>     Playwright storage state for signed-in pages
  --now <2027-06-15>   walk as if it were this day: season, deadline, turn of the year
  --click-all          also press buttons named like delete, pay, send (still no HTTP writes)
  --allow-writes       let POST, PUT, PATCH and DELETE through; only with throwaway data
  --allow-remote       accept a host that is not local
  --playwright <dir>   folder whose node_modules contains playwright`;

const argv = process.argv.slice(2);
const flag = (n) => argv.includes("--" + n);
const opt = (n, d) => { const i = argv.indexOf("--" + n); return i < 0 ? d : argv[i + 1]; };
const comparing = argv[0] === "--compare";
if (!argv[0] || (argv[0].startsWith("--") && !comparing)) { console.log(HELP); process.exit(argv[0] === "--help" ? 0 : 2); }
const serialOf = (file, width) => +file.match(new RegExp(`-${width}-(\\d{3,})-`))[1];
const die = (m) => { console.error(m); process.exit(2); };

const LOCAL = /^(localhost|127\.|0\.0\.0\.0|\[::1\]|10\.|192\.168\.)|\.(local|localhost|test)$/;
if (comparing) { await compare(); process.exit(0); }
const start = new URL(argv[0]);
if (start.protocol !== "file:" && !LOCAL.test(start.hostname) && !flag("allow-remote"))
  die(`${start.hostname} is not a local host. Walk a local or staging copy, or pass --allow-remote if you may click through this one.`);
const out = resolve(opt("out", ".design-review/run"));
const num = (n, d) => { const v = +opt(n, d); return Number.isFinite(v) && v >= 0 ? v : die(`--${n} needs a number`); };
const maxRoutes = num("max-routes", 30), maxTriggers = num("max-triggers", 40), depth = num("depth", 2), parallel = Math.max(1, num("parallel", Math.max(2, Math.min(6, cpus().length >> 1))));
const widths = opt("widths", "390,1440").split(",").map(Number);
if (widths.some((w) => !(w >= 200))) die("--widths needs numbers such as 390,1440");
const now = opt("now") && new Date(opt("now").length === 10 ? opt("now") + "T10:00" : opt("now"));
if (now && isNaN(now)) die("--now needs a day such as 2027-06-15");
const RISKY = /\b(delete|remove|destroy|erase|pay|buy|purchase|place order|send|publish|transfer|unsubscribe|deactivate|l[öo]schen|entfernen|bezahlen|kaufen|bestellen|senden|absenden|ver[öo]ffentlichen|k[üu]ndigen)\b/i;
// Forms are filled in and sent only while writes are blocked; these names are never pressed without --click-all.
const FINAL = /\b(delete|remove|destroy|erase|pay|transfer|publish|deactivate|l[öo]schen|entfernen|bezahlen|[üu]berweisen|ver[öo]ffentlichen|k[üu]ndigen)\b/i;
const SESSION = /\b(log ?out|sign ?out|abmelden|ausloggen)\b/i;

async function compare() {
  const end = argv.findIndex((a, i) => i > 0 && a.startsWith("--")), items = argv.slice(1, end < 0 ? undefined : end);
  if (!items.length) die("--compare needs at least one file or url");
  const dir = resolve(opt("out", ".design-review/compare")); mkdirSync(dir, { recursive: true });
  const urls = items.map((i) => (/^https?:/.test(i) ? i : pathToFileURL(resolve(i)).href));
  for (const u of urls) if (u.startsWith("http") && !LOCAL.test(new URL(u).hostname) && !flag("allow-remote")) die(`${u} is not local, pass --allow-remote`);
  const browser = await (await loadPlaywright()).launch();
  const shot = async (url, width, height) => {
    const page = await browser.newPage({ viewport: { width, height } }), missing = [];
    page.on("requestfailed", (r) => missing.push(r.url().slice(0, 90)));
    await page.goto(url, { waitUntil: "load", timeout: 20000 }); await page.waitForTimeout(1200);
    const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "error").map((f) => f.family));
    const png = (await page.screenshot({ animations: "disabled" })).toString("base64"); await page.close();
    return { png, missing, fonts };
  };
  const cols = await Promise.all(urls.map((u) => Promise.all([shot(u, 1440, 1300), shot(u, 390, 844)])));
  const page = await browser.newPage({ viewport: { width: 40 + urls.length * 640, height: 900 } });
  await page.setContent(`<body style="margin:20px;display:grid;gap:20px;grid-template-columns:repeat(${urls.length},1fr);font:600 16px system-ui;background:#fff">` + cols.map((c, i) => `<div>${String.fromCharCode(65 + i)}<img style="display:block;width:100%;margin:8px 0 14px;outline:1px solid #999" src="data:image/png;base64,${c[0].png}"><img style="width:44%;outline:1px solid #999" src="data:image/png;base64,${c[1].png}"></div>`).join(""));
  await page.screenshot({ path: join(dir, "compare.png"), fullPage: true }); await browser.close();
  cols.forEach((c, i) => console.log(`${String.fromCharCode(65 + i)}  ${items[i]}${c[0].fonts.length ? "  font not loaded: " + [...new Set(c[0].fonts)].join(", ") : ""}${c[0].missing.length ? "  failed: " + c[0].missing.join(", ") : ""}`));
  console.log(`Look at: ${join(dir, "compare.png")}`);
}

async function loadPlaywright() {
  for (const base of [opt("playwright"), process.cwd(), dirname(fileURLToPath(import.meta.url))].filter(Boolean)) {
    const req = createRequire(pathToFileURL(join(resolve(base), "x.js")));
    for (const name of ["playwright", "@playwright/test", "playwright-core"]) {
      try { const m = await import(pathToFileURL(req.resolve(name)).href); return m.chromium || m.default.chromium; } catch {}
    }
  }
  if (opt("playwright") && !existsSync(join(resolve(opt("playwright")), "node_modules"))) console.error(`--playwright ${resolve(opt("playwright"))} has no node_modules folder; name the folder that contains it.`);
  die("Playwright not found. Run `npm i -D playwright && npx playwright install chromium` here, or point --playwright at a folder that has it.\nWithout it, work through the inventory by hand as references/workflow.md describes.");
}

const AUDIT = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "audit.js"), "utf8");
let serial = 0;
const rows = [], findings = new Map(), dropped = [], routes = [], seenRoutes = new Set(), patterns = new Map(), sheets = {};
const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40) || "home";
const hash = (s) => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };

// One finding per check, element and message (numbers ignored), however many states show it.
function record(route, width, state, f) {
  const where = f.where || "";
  const siteWide = /^(focus|motion|color-scheme|tell-font|css|fonts|zoom|viewport)$/.test(f.check);
  const id = hash([f.check, where || (siteWide ? "site" : route), f.message.replace(/[\d.]+/g, "#")].join("|"));
  const hit = findings.get(id);
  if (hit) { hit.count++; hit.widths.add(width); hit.routes.add(route); return; }
  findings.set(id, { id, ...f, where, route, state, count: 1, widths: new Set([width]), routes: new Set([route]) });
}

// #/orders is a view of its own in a single page app, #prices is only a place on the page.
const viewOf = (url) => { const u = new URL(url); return u.pathname.replace(/\/(index\.html)?$/, "/") + u.search + (/^#!?\//.test(u.hash) ? u.hash : ""); };

function addRoute(href, from) {
  if (flag("no-crawl") && queued) return; // only what was named, not what a click opens
  let u; try { u = new URL(href, from); } catch { return; }
  if (u.protocol !== start.protocol || u.host !== start.host || /\.(pdf|zip|png|jpe?g|svg|webp|csv|xml|json|txt|ics|dmg)$/i.test(u.pathname)) return;
  if (SESSION.test(decodeURIComponent(u.pathname).replace(/[-_/]/g, " "))) return;
  const key = viewOf(u.href);
  if (seenRoutes.has(key)) return;
  seenRoutes.add(key);
  // /orders/1 and /orders/2 are one template: two samples are enough.
  const pattern = key.replace(/\/(\d+|[0-9a-f-]{16,})(?=\/|\?|$)/gi, "/:id").replace(/=[^&]*/g, "=*");
  const n = (patterns.get(pattern) || 0) + 1; patterns.set(pattern, n);
  if (pattern !== key && n > 2) { dropped.push(`route ${key}: same template as ${pattern}, two samples already walked`); return; }
  if (routes.length >= maxRoutes) { dropped.push(`route ${key}: over --max-routes ${maxRoutes}`); return; }
  routes.push({ key, url: u.href });
}

// ---- helpers that run inside the page ----
const PAGE_LIB = () => {
  const visible = (el) => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.01 && r.width > 0 && r.height > 0 && (el.checkVisibility?.() ?? true); };
  const OVER = "dialog[open], [role=dialog], [role=alertdialog], [role=menu], [role=listbox], [role=tooltip], [popover]:popover-open, [data-state=open][data-side]";
  const path = (el) => { const p = []; for (let n = el; n && n !== document.documentElement; n = n.parentElement) { if (n.id && document.querySelectorAll("#" + CSS.escape(n.id)).length === 1 && !/[:«»]|\d{3,}/.test(n.id)) { p.unshift("#" + CSS.escape(n.id)); break; } p.unshift(`${n.tagName.toLowerCase()}:nth-child(${[...n.parentElement.children].indexOf(n) + 1})`); } return p.join(" > "); };
  const name = (el) => (el.getAttribute("aria-label") || el.innerText || el.textContent || el.title || el.tagName).replace(/\s+/g, " ").trim().slice(0, 50);
  const top = () => [...document.querySelectorAll(OVER)].filter(visible).pop() || null;
  // A list row built from li or div: five or more siblings with the same controls, each with text of its own.
  const CTRL = "button, a, summary, input, select, [role=button]";
  const build = (r) => r.tagName + r.className + [...r.querySelectorAll(CTRL)].map((c) => c.tagName).join();
  const listRow = (el) => {
    if (el.closest("nav, [role=menu], [role=tablist], [role=toolbar], [role=radiogroup]")) return null;
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const like = [...n.parentElement.children].filter((c) => build(c) === build(n));
      if (like.length >= 5 && n.innerText.trim().length > [...n.querySelectorAll("button, [role=button]")].reduce((s, c) => s + c.innerText.trim().length, 0)) return n;
      if (like.length >= 5 && el.matches("button, [role=button]") && n.innerText.trim() && n.querySelectorAll(CTRL).length > 1) return n;
    }
    return null;
  };
  window.__ds = {
    visible, path, name, top,
    triggers(known) {
      const modal = [...document.querySelectorAll("dialog[open], [role=dialog], [role=alertdialog]")].filter(visible).pop();
      const list = [...(modal || document).querySelectorAll("button, summary, [role=button], [role=tab], [role=menuitem], [role=combobox], [aria-haspopup], [aria-expanded], [popovertarget], [onclick], a[href^='#'], a:not([href])")];
      const out = [], seen = new Set(known), like = new Map(), many = new Map();
      // Cards of one kind across several columns, and one action repeated per column, are one state as well.
      const loose = (el) => typeof el.className === "string" && el.className && !el.closest("nav, [role=menu], [role=tablist], [role=toolbar], [role=radiogroup]");
      const kinds = (el) => (loose(el) ? [[`${el.tagName}|${el.className}`, el.children.length > 1 ? 8 : Infinity], [`${name(el)}|${el.tagName}|${el.className}`, 5]] : []);
      for (const el of list) if (visible(el)) for (const [k] of kinds(el)) many.set(k, (many.get(k) || 0) + 1);
      for (const el of list) {
        if (!visible(el) || el.disabled || el.getAttribute("aria-disabled") === "true" || el.getAttribute("aria-selected") === "true") continue;
        if (el.type === "submit" && el.form) continue; // forms get their own pass
        const box = el.getBoundingClientRect();
        if (el.matches("a[href^='#']") && (box.bottom + scrollY <= 0 || box.right + scrollX <= 0 || box.width < 3 || box.height < 3)) continue; // skip link: hidden until focused
        const p = path(el); if (seen.has(p)) continue; seen.add(p);
        // The same row action in 50 rows is one state, not fifty: same place in the row, or same name in a list.
        const row = el.closest("tr, [role=row], article") || listRow(el);
        const spot = row && (() => { const q = []; for (let n = el; n !== row; n = n.parentElement) q.unshift([...n.parentElement.children].indexOf(n)); return q.join() + path(row.parentElement); })();
        const kind = kinds(el).find(([k, min]) => many.get(k) >= min);
        const alike = kind ? kind[0] : row ? spot + "|" + el.className : el.closest("li") ? name(el).replace(/\d+/g, "#") + "|" + el.tagName + "|" + el.className : p;
        const n = (like.get(alike) || 0) + 1; like.set(alike, n);
        out.push({ path: p, name: name(el), repeat: n > 1, hover: false, active: el.matches("[aria-pressed=true], [aria-checked=true], [aria-current]:not([aria-current=false])") || (el.tagName === "A" && el.getAttribute("href") !== "#" && el.href === location.href) });
      }
      // Submenus and tooltips that only appear on hover
      for (const el of (modal || document).querySelectorAll("nav li, [aria-haspopup], [aria-describedby], [class*=tooltip], [class*=dropdown]")) {
        const hidden = [...el.querySelectorAll("ul, [role=menu], [role=tooltip], [class*=menu], [class*=tip]")].some((c) => !visible(c));
        const p = path(el); if (hidden && visible(el) && !seen.has("hover " + p)) out.push({ path: p, name: name(el.querySelector("a, button") || el), hover: true });
      }
      return out;
    },
    // Fills the visible step of a form with plausible data and names the button that leads on.
    fill(scope) {
      const root = scope ? document.querySelector(scope) : top();
      if (!root || !visible(root)) return null;
      const label = (f) => [f.name, f.id, f.autocomplete, f.placeholder, f.getAttribute("aria-label"), ...[...(f.labels || [])].map((l) => l.innerText)].join(" ").toLowerCase();
      const seen = (f) => visible(f) || [...(f.labels || [])].some(visible);
      const fields = [...root.querySelectorAll("input, select, textarea")].filter((f) => seen(f) && !f.disabled && !f.readOnly && !/^(hidden|submit|button|reset|image|search)$/.test(f.type) && !/such|search|filter/i.test([f.name, f.id, f.placeholder, f.labels?.[0]?.innerText].join(" ")));
      if (fields.some((f) => f.type === "password" || /\bcc-|iban|kreditkarte|card ?number|cvc|cvv/.test(label(f)))) return { stop: "asks for a password or payment data; fill it by hand" };
      const set = (f, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(f), "value").set.call(f, v); for (const e of ["input", "change", "blur"]) f.dispatchEvent(new Event(e, { bubbles: e !== "blur" })); };
      const day = (f) => { const d = new Date(Date.now() + 14 * 864e5), iso = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); return f.min && f.min.slice(0, 10) > iso ? f.min.slice(0, 10) : f.max && f.max.slice(0, 10) < iso ? f.max.slice(0, 10) : iso; };
      const text = [[/e-?mail/, "mira.beispiel@example.com"], [/\btel|phone|mobil|handy/, "+49 30 5550123"], [/zip|postal|plz|postleit/, "10115"], [/street|address|stra(ß|ss)e|adresse/, "Musterstraße 12"], [/city|town|\bort\b|stadt/, "Berlin"], [/url|website/, "https://example.com"], [/given|first|vorname/, "Mira"], [/family|last|nachname/, "Beispiel"], [/compan|organi[sz]ation|firma/, "Beispiel GmbH"]];
      for (const f of fields) {
        if (f.type === "radio") { if (![...root.querySelectorAll("input[type=radio]")].some((r) => r.name === f.name && r.checked)) f.click(); }
        else if (f.type === "checkbox") { if ((f.required || f.getAttribute("aria-required") === "true" || f.getAttribute("aria-invalid") === "true") && !f.checked) f.click(); }
        else if (f.type === "file" || f.value) continue;
        else if (f.tagName === "SELECT") { const o = [...f.options].find((o) => o.value && !o.disabled); if (o) set(f, o.value); }
        else if (f.tagName === "TEXTAREA") set(f, "Test message from the design walk.");
        else if (f.type === "date") set(f, day(f));
        else if (f.type === "datetime-local") set(f, day(f) + "T10:00");
        else if (f.type === "month") set(f, day(f).slice(0, 7));
        else if (f.type === "time") set(f, "10:00");
        else if (f.type === "number") set(f, f.min || "1");
        else set(f, f.type === "email" ? text[0][1] : f.type === "tel" ? text[1][1] : f.type === "url" ? text[5][1] : (text.find(([re]) => re.test(label(f))) || [0, "Mira Beispiel"])[1]);
      }
      for (const g of root.querySelectorAll("[role=radiogroup]")) if (visible(g) && !g.querySelector("input, [aria-checked=true]")) [...g.querySelectorAll("[role=radio]")].find(visible)?.click();
      const back = /^(zur[üu]ck|back|previous|abbrechen|cancel|schlie(ß|ss)en|close|verwerfen|discard|reset|×|x)\b|^[^\p{L}]*$/iu;
      const go = [...root.querySelectorAll("button, input[type=submit], [role=button]")].filter((b) => visible(b) && !b.disabled && b.getAttribute("aria-disabled") !== "true" && !b.matches("[role=radio], [role=tab], [role=switch], [aria-pressed], [aria-haspopup]") && !back.test(b.value || name(b)));
      const next = go.filter((b) => b.type === "submit").pop() || go.pop();
      return { next: next && path(next), name: next && (next.value || name(next)), step: fields.map((f) => f.name || f.id || path(f)).join() };
    },
    // What a form is showing after its button was pressed.
    formNow(scope, was) {
      const root = scope && document.querySelector(scope), open = !!root && visible(root);
      const fields = open ? [...root.querySelectorAll("input, select, textarea")].filter((f) => (visible(f) || [...(f.labels || [])].some(visible)) && !f.disabled && !f.readOnly && !/^(hidden|submit|button|reset|image|search)$/.test(f.type) && !/such|search|filter/i.test([f.name, f.id, f.placeholder, f.labels?.[0]?.innerText].join(" "))) : [];
      const bad = open ? [...root.querySelectorAll("[aria-invalid=true], :user-invalid")].filter((f) => f.tagName !== "FORM" && f.tagName !== "FIELDSET") : [];
      return { open, same: open && fields.map((f) => f.name || f.id || path(f)).join() === was, bad: bad.map((f) => f.labels?.[0]?.innerText.trim() || f.name || f.id).slice(0, 4), store: JSON.stringify({ ...localStorage }) };
    },
    state() {
      const o = top(), s = [];
      for (const el of document.body.querySelectorAll("*")) {
        const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data.trim()).join(" ");
        if ((el.children.length && !own) || !visible(el)) continue;
        const r = el.getBoundingClientRect(); s.push(el.tagName + own.slice(0, 30) + Math.round(r.left + scrollX) + "," + Math.round(r.top + scrollY));
      }
      for (const f of document.querySelectorAll("input, select, textarea, output")) s.push(f.type === "password" ? f.value.length : f.value, f.checked);
      return { url: location.href, focus: document.activeElement === document.body ? "" : path(document.activeElement), over: o && path(o), text: s.join("|"), aria: [...document.querySelectorAll("[aria-expanded], [aria-selected], [aria-pressed], [aria-checked], [aria-current], [open]")].map((e) => ["aria-expanded", "aria-selected", "aria-pressed", "aria-checked", "aria-current", "open"].map((a) => e.getAttribute(a)).join()).join("|"), look: document.documentElement.className + document.body.className + (document.documentElement.dataset.theme || "") };
    },
  };
};

async function open(browser, url, width, extra = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, hasTouch: width < 700, isMobile: width < 700, storageState: opt("storage"), ...extra });
  if (now) await ctx.clock.install({ time: now });
  const page = await ctx.newPage();
  const log = [], inflight = (page.__inflight = new Set());
  page.on("request", (q) => !/^(websocket|eventsource|media)$/.test(q.resourceType()) && inflight.add(q));
  for (const e of ["requestfinished", "requestfailed"]) page.on(e, (q) => inflight.delete(q));
  page.on("console", (m) => m.type() === "error" && !/ERR_FAILED|ERR_BLOCKED|Failed to load resource/.test(m.text()) && log.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => log.push("uncaught " + e.message.slice(0, 160)));
  page.on("response", (r) => r.status() >= 400 && !r.url().endsWith("favicon.ico") && log.push(`${r.status()} ${new URL(r.url()).pathname}`));
  page.on("dialog", (d) => { log.push(`native ${d.type()}(): "${d.message().slice(0, 80)}" instead of a designed dialog`); d.dismiss().catch(() => {}); });
  if (!flag("allow-writes")) await page.route("**/*", (r) => (/^(GET|HEAD|OPTIONS)$/.test(r.request().method()) ? r.continue() : ((page.__writes = (page.__writes || 0) + 1), r.abort())));
  await page.addInitScript(PAGE_LIB);
  const res = await page.goto(url, { waitUntil: "load", timeout: 30000 });
  await settle(page);
  return { ctx, page, log, status: res?.status() ?? 0 };
}
async function settle(page) {
  // Quiet for 150 ms with nothing in flight. Playwright's networkidle always costs 500 ms per state.
  for (let quiet = 0, t = 0; quiet < 3 && t < 50; t++) { await page.waitForTimeout(50); quiet = page.__inflight?.size ? 0 : quiet + 1; }
  await page.evaluate(async () => {
    await document.fonts.ready;
    const finite = document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime < 3000);
    await Promise.race([Promise.allSettled(finite.map((a) => a.finished)), new Promise((r) => setTimeout(r, 1500))]);
  }).catch(() => {});
}

async function capture(page, route, width, state, how, { full = false, audit = true } = {}) {
  const file = `${slug(route)}-${width}-${String(++serial).padStart(3, "0")}-${slug(state)}.png`;
  await page.screenshot({ path: join(out, file), fullPage: full, animations: "disabled" }).catch(() => {});
  if (audit) {
    const rep = await page.evaluate(AUDIT).catch((e) => ({ findings: [{ severity: "error", check: "audit", message: "audit.js could not run: " + e.message.slice(0, 120) }] }));
    for (const f of rep.findings) record(route, width, state, f);
    if (rep.system && state === "base") rows.system = { ...(rows.system || {}), [`${route} ${width}`]: Object.fromEntries(Object.entries(rep.system).map(([k, v]) => [k, v.length])) };
  }
  rows.push({ route, width, state, how, file });
  // A long page becomes several tiles, so what is below the fold gets seen too.
  const tile = width < 700 ? 800 : 960, png = full && existsSync(join(out, file)) ? readFileSync(join(out, file)) : null;
  const tiles = png ? Math.max(1, Math.ceil((png.readUInt32BE(20) - 120) / tile)) : 1;
  for (let i = 0; i < Math.min(tiles, 8); i++) (sheets[`${slug(route)}-${width}`] ||= []).push({ file, part: i, label: `${serialOf(file, width)}. ${state}${tiles > 1 ? ` ${i + 1}/${tiles}` : ""}${i === 7 && tiles > 8 ? " (rest: open the file)" : ""}` });
}

async function overlayChecks(page, route, width, state, trigger) {
  const info = await page.evaluate((t) => {
    const o = __ds.top(); if (!o) return null;
    const r = o.getBoundingClientRect(), modal = o.matches("dialog, [role=dialog], [role=alertdialog]");
    let n = o.parentElement, cut = false;
    if (!o.matches("dialog[open], [popover]")) for (; n && n !== document.body; n = n.parentElement) { const s = getComputedStyle(n), b = n.getBoundingClientRect(); if (/hidden|clip|auto|scroll/.test(s.overflowX + s.overflowY) && getComputedStyle(o).position !== "fixed" && (r.bottom > b.bottom + 2 || r.right > b.right + 2)) { cut = true; break; } }
    return { path: __ds.path(o), modal, name: `${o.tagName.toLowerCase()}${o.id ? "#" + o.id : ""}[${o.getAttribute("role") || "popover"}]`, out: r.left < -1 || r.right > innerWidth + 1 || (r.top < -1) || (r.bottom > innerHeight + 1 && getComputedStyle(o).overflowY === "visible"), cut, focusIn: o.contains(document.activeElement), bodyScroll: modal && document.documentElement.scrollHeight > innerHeight && getComputedStyle(document.body).overflow === "visible" && getComputedStyle(document.documentElement).overflow === "visible" && !o.matches("dialog:modal") };
  }, trigger);
  if (!info) return;
  const add = (severity, check, message) => record(route, width, state, { severity, check, message, where: info.name });
  if (info.out) add("error", "overlay-fit", "Opened layer reaches outside the screen and cannot be scrolled into view");
  if (info.cut) add("error", "overlay-fit", "Opened layer is cut off by a container with overflow");
  if (info.modal && !info.focusIn) add("error", "overlay-focus", "Focus does not move into the open dialog");
  if (info.modal) {
    for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
    if (!(await page.evaluate((p) => { const o = document.querySelector(p); return !o || !__ds.visible(o) || o.contains(document.activeElement) || document.activeElement === document.body; }, info.path)))
      add("error", "overlay-focus", "Tab leaves the open dialog and reaches the page behind it");
  }
  await page.keyboard.press("Escape"); await settle(page);
  const after = await page.evaluate(([p, t]) => { const o = document.querySelector(p), b = document.querySelector(t); return { open: !!o && __ds.visible(o), back: !b || !__ds.visible(b) || b.contains(document.activeElement) }; }, [info.path, trigger]);
  if (after.open) add("error", "overlay-escape", "Escape does not close it");
  else if (!after.back && info.modal) add("warning", "overlay-focus", "Focus does not return to the control that opened it");
}

async function keyboardPass(page, route, width) {
  const silent = [], reached = new Set();
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press("Tab");
    const r = await page.evaluate(() => {
      const el = document.activeElement; if (!el || el === document.body) return null;
      const look = (n) => { const s = getComputedStyle(n); return [s.outlineStyle === "none" || !parseFloat(s.outlineWidth) ? "" : s.outline, s.boxShadow, s.borderColor, s.borderWidth, s.backgroundColor, s.color, s.textDecorationLine].join("|"); };
      const chain = [el, el.parentElement, el.closest("label"), el.nextElementSibling].filter(Boolean);
      const box = el.getBoundingClientRect(), on = chain.map(look);
      el.style.setProperty("transition", "none", "important"); el.blur(); const off = chain.map(look); el.focus({ preventScroll: true }); el.style.removeProperty("transition");
      const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      const bar = hit && !el.contains(hit) && !hit.contains(el) && [hit, hit.parentElement, hit.closest("header, nav, footer")].find((n) => n && /fixed|sticky/.test(getComputedStyle(n).position));
      return { p: __ds.path(el), name: `${el.tagName.toLowerCase()} "${__ds.name(el)}"`, same: on.join() === off.join(), hidden: !!bar };
    });
    if (!r || reached.has(r.p)) break;
    reached.add(r.p);
    if (r.same) silent.push(r.name);
    if (r.hidden) record(route, width, "keyboard", { severity: "error", check: "focus-hidden", message: "Focused control is hidden behind a sticky bar", where: r.name });
  }
  if (silent.length) record(route, width, "keyboard", { severity: "error", check: "focus-visible", message: `${silent.length} controls look the same with and without keyboard focus: ${silent.slice(0, 4).join(", ")}` });
}

// Replays a chain of clicks from a fresh load, so one state never leaks into the next.
async function reach(browser, url, width, chain, extra) {
  const s = await open(browser, url, width, extra);
  for (const step of chain) {
    const loc = s.page.locator(step.path).first();
    if (!(await loc.count())) { await s.ctx.close(); return null; }
    s.before = await s.page.evaluate(() => ({ ...__ds.state(), store: JSON.stringify({ ...localStorage }) }));
    s.logBefore = s.log.length;
    try { if (step.hover) await loc.hover({ timeout: 2500 }); else await loc.click({ timeout: 2500 }); }
    catch { s.blocked = true; break; }
    await settle(s.page);
  }
  return s;
}

// Fills a form step by step up to the state after sending. Returns the browser storage if that changed.
async function completeForm(s, route, width, label, scope) {
  const { page } = s, skip = (skipped) => { rows.push({ route: route.key, width, state: label, how: "fill in", skipped }); return null; };
  scope ||= await page.evaluate(() => { const o = __ds.top(); return o && __ds.path(o); });
  const store = scope && (await page.evaluate((p) => __ds.formNow(p).store, scope)), url = page.url();
  if (!scope) return null;
  let retried = 0;
  for (let step = 1; step <= 8; step++) {
    const f = await page.evaluate((p) => __ds.fill(p), scope);
    if (!f) break;
    if (f.stop) return skip(f.stop);
    if (!f.next) return skip(`step ${step} has no enabled button that leads on; fill it by hand`);
    if (!flag("click-all") && (FINAL.test(f.name) || (flag("allow-writes") && RISKY.test(f.name)))) return skip(`stopped before "${f.name}"; press it by hand or use --click-all`);
    await settle(page);
    const before = await page.evaluate(() => __ds.state()), logged = s.log.length, wrote = page.__writes || 0;
    try { await page.locator(f.next).first().click({ timeout: 2500 }); } catch { return skip(`step ${step}: "${f.name}" cannot be clicked`); }
    await settle(page);
    const state = `${label} > filled in, "${f.name}"`, failed = (page.__writes || 0) > wrote;
    const thrown = s.log.slice(logged);
    for (const l of thrown) record(route.key, width, state, failed ? { severity: "warning", check: "form-errors", message: "The page throws when its request fails: " + l } : { severity: "error", check: "console", message: l });
    const now = await page.evaluate(([p, w]) => ({ ...__ds.formNow(p, w), text: __ds.state().text }), [scope, f.step]);
    if (now.text === before.text) {
      if (!failed) return skip(`step ${step}: "${f.name}" changes nothing with plausible data; fill it by hand`);
      record(route.key, width, state, { severity: "warning", check: "form-errors", message: "The request failed (the walk blocks writes) and the page says nothing about it", where: `"${f.name}"` });
      return skip("the state after sending needs the server; check it by hand");
    }
    await capture(page, route.key, width, state, "fill in");
    if (viewOf(page.url()) !== viewOf(url)) { addRoute(page.url(), url); break; }
    if (now.same && now.bad.length && retried !== step - 1) { retried = step; continue; } // e.g. a consent box only marked after the first try
    if (now.same && now.bad.length) return skip(`step ${step} rejects plausible data in: ${now.bad.join(", ")}; fill it by hand`);
    if (!now.open || now.same) break;
  }
  const after = await page.evaluate(() => JSON.stringify({ ...localStorage })).catch(() => store);
  return after === store ? null : s.ctx.storageState();
}

// What a finished form leaves behind (a list entry, a full cart) has controls the empty page did not have.
async function afterForm(browser, route, width, label, storageState, names, budget) {
  const s = await open(browser, route.url, width, { storageState });
  await capture(s.page, route.key, width, `after ${label}`, "reload", { full: true });
  await s.ctx.close();
  await explore(browser, route, width, [], [], budget, { extra: { storageState }, label: `after ${label} > `, names });
}

// A program that starts empty and offers sample data: keep that storage, and walk every page again filled at the end.
const SAMPLE = /beispiel|sample|demo|example/i, sampled = new Map();
async function walkFilled(browser, route, width) {
  const after = { extra: { storageState: sampled.get(width) }, label: "with sample data > " };
  const empty = await open(browser, route.url, width);
  after.names = new Set(await empty.page.evaluate(() => __ds.triggers([]).map((t) => t.name)).catch(() => []));
  await empty.ctx.close();
  const s = await open(browser, route.url, width, after.extra);
  await capture(s.page, route.key, width, "with sample data", "load", { full: true });
  for (const l of s.log) record(route.key, width, "with sample data", { severity: "error", check: "console", message: l });
  await s.ctx.close();
  const budget = { left: maxTriggers };
  await explore(browser, route, width, [], [], budget, after);
  await forms(browser, route, width, { left: 10 }, after);
}

async function explore(browser, route, width, chain, known, budget, after = null) {
  const extra = after?.extra, base = await reach(browser, route.url, width, chain, extra);
  if (!base) return;
  let found = await base.page.evaluate((k) => __ds.triggers(k), known).catch(() => []);
  if (after && !chain.length) found = found.filter((t) => !after.names.has(t.name));
  await base.ctx.close();
  const repeats = [];
  const nowKnown = known.concat(found.map((t) => (t.hover ? "hover " : "") + t.path));
  for (const t of found) {
    const state = (after?.label || "") + [...chain, t].map((c) => c.name).join(" > ");
    const how = t.hover ? "hover" : "click";
    if (t.repeat) { repeats.push(state); continue; }
    if (t.hover && width < 700) continue;
    if (SESSION.test(t.name) || (RISKY.test(t.name) && !flag("click-all"))) { rows.push({ route: route.key, width, state, how, skipped: "named like a risky action; open by hand or use --click-all" }); continue; }
    if (budget.left-- <= 0) { dropped.push(`${route.key} ${width}: "${state}" over --max-triggers ${maxTriggers}`); continue; }
    const s = await reach(browser, route.url, width, [...chain, t], extra);
    if (!s) { rows.push({ route: route.key, width, state, how, skipped: "control not found again after reload; check by hand" }); continue; }
    try {
      if (s.blocked) { record(route.key, width, state, { severity: "error", check: "dead-control", message: `Cannot be ${t.hover ? "hovered" : "clicked"}: covered, moving or off screen`, where: `"${t.name}"` }); continue; }
      const now = await s.page.evaluate(() => __ds.state()).catch(() => null);
      for (const l of s.log.slice(s.logBefore)) record(route.key, width, state, { severity: "error", check: "console", message: l });
      if (!now) continue;
      if (viewOf(now.url) !== viewOf(s.before.url)) { addRoute(now.url, now.url); continue; }
      const same = now.text === s.before.text && now.over === s.before.over && now.aria === s.before.aria && now.look === s.before.look;
      if (same) {
        const moved = now.focus && now.focus !== t.path && now.focus !== s.before.focus; // a link in an error summary
        if (!t.hover && !t.active && !moved && now.url === s.before.url && !s.log.slice(s.logBefore).length) record(route.key, width, state, { severity: "warning", check: "dead-control", message: "Pressing it changes nothing visible", where: `"${t.name}"` });
        continue;
      }
      await capture(s.page, route.key, width, state, how);
      if (!sampled.has(width) && SAMPLE.test(t.name) && (await s.page.evaluate(() => JSON.stringify({ ...localStorage }))) !== s.before.store) sampled.set(width, await s.ctx.storageState());
      if (t.hover) {
        const byKey = await s.page.evaluate((p) => { const li = document.querySelector(p), a = li.matches("a, button") ? li : li.querySelector("a, button"); return a && (a.hasAttribute("aria-expanded") || a.hasAttribute("aria-haspopup") || [...document.styleSheets].some((x) => { try { return [...x.cssRules].some((r) => /:focus-within/.test(r.cssText)); } catch { return false; } })); }, t.path).catch(() => true);
        if (!byKey) record(route.key, width, state, { severity: "error", check: "hover-only", message: "Opens on hover only; unreachable by keyboard and touch", where: `"${t.name}"` });
      }
      const nested = now.over && now.over !== s.before.over;
      const form = nested && !t.hover && (await s.page.evaluate(() => { const f = [...__ds.top().querySelectorAll("input, select, textarea")].filter((f) => f.type !== "hidden" && f.type !== "search"); return f.map((x) => x.name || x.id || x.type).join(); }));
      if (nested && !t.hover) await overlayChecks(s.page, route.key, width, state, t.path);
      if (form && !(budget.forms ||= new Set()).has(form)) {
        budget.forms.add(form);
        const again = await reach(browser, route.url, width, [...chain, t], extra);
        if (again) {
          const left = await completeForm(again, route, width, state).catch((e) => rows.push({ route: route.key, width, state, how: "fill in", skipped: "walk failed: " + e.message.split("\n")[0].slice(0, 100) }) && null);
          await again.ctx.close();
          if (left && !after) await afterForm(browser, route, width, state, left, new Set(chain.length ? found.concat(chain).map((x) => x.name) : found.map((x) => x.name)), budget);
        }
      }
      if (!t.hover && chain.length + 1 < depth) { await s.ctx.close(); await explore(browser, route, width, [...chain, t], nowKnown, budget, after); }
    } catch (e) { rows.push({ route: route.key, width, state, how, skipped: "walk failed: " + e.message.split("\n")[0].slice(0, 100) }); }
    finally { await s.ctx.close().catch(() => {}); }
  }
  if (repeats.length) rows.push({ route: route.key, width, state: repeats.slice(0, 3).join(", ") + (repeats.length > 3 ? " …" : ""), how: "click", skipped: `${repeats.length} controls like one already opened in another row; open one by hand if rows differ in status or rights` });
}

async function forms(browser, route, width, budget, after = null) {
  const extra = after?.extra, pre = after?.label || "", probe = await open(browser, route.url, width, extra);
  const names = new Set(await probe.page.evaluate(() => __ds.triggers([]).map((t) => t.name)).catch(() => []));
  const whole = await probe.page.evaluate(() => [...document.forms].filter((f) => __ds.visible(f) && f.querySelector("input:not([type=hidden], [type=search]), select, textarea")).map((f) => ({ path: __ds.path(f), name: f.getAttribute("aria-label") || f.id || "form" }))).catch(() => []);
  const list = await probe.page.evaluate(() => [...document.forms].filter(__ds.visible).map((f) => { const b = f.querySelector("[type=submit], button:not([type])"); return b && { path: __ds.path(b), name: __ds.name(b), required: f.querySelectorAll("[required], [aria-required=true]").length }; }).filter(Boolean)).catch(() => []);
  await probe.ctx.close();
  for (const f of list) {
    const state = `${pre}submit empty: ${f.name}`;
    const s = await reach(browser, route.url, width, [{ path: f.path }], extra);
    if (!s) continue;
    if (!s.blocked) {
      const url = await s.page.evaluate(() => location.href).catch(() => "");
      if (url.split(/[?#]/)[0] === route.url.split(/[?#]/)[0]) {
        await capture(s.page, route.key, width, state, "submit");
        const r = await s.page.evaluate(() => { const bad = [...document.querySelectorAll("[aria-invalid=true], form:not([novalidate]) :user-invalid")]; return { bad: bad.length, unlinked: bad.filter((e) => e.matches("[aria-invalid=true]") && !e.getAttribute("aria-describedby") && !e.getAttribute("aria-errormessage")).length }; });
        if (f.required && !r.bad) record(route.key, width, state, { severity: "warning", check: "form-errors", message: "Submitting empty required fields marks no field as invalid", where: `"${f.name}"` });
        if (r.unlinked) record(route.key, width, state, { severity: "warning", check: "form-errors", message: "Error text is not linked to its field (aria-describedby)", where: `"${f.name}"` });
      } else addRoute(url, route.url);
    }
    await s.ctx.close();
  }
  for (const f of whole) {
    const s = await open(browser, route.url, width, extra);
    const left = await completeForm(s, route, width, pre + f.name, f.path).catch((e) => rows.push({ route: route.key, width, state: pre + f.name, how: "fill in", skipped: "walk failed: " + e.message.split("\n")[0].slice(0, 100) }) && null);
    await s.ctx.close();
    if (left) await afterForm(browser, route, width, pre + f.name, left, names, budget);
  }
}

async function walkPage(browser, route, width) {
  const s = await open(browser, route.url, width);
  if (s.status >= 400) record(route.key, width, "base", { severity: "error", check: "http", message: `Page answers with ${s.status}` });
  for (const h of await s.page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href))) addRoute(h, route.url);
  // Scroll once so lazy images and reveals run, then look for text that never appeared.
  await s.page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await settle(s.page);
  const ghosts = await s.page.evaluate(() => [...document.querySelectorAll("main *, section *")].filter((e) => !e.children.length && e.textContent.trim().length > 20 && getComputedStyle(e).display !== "none" && e.getClientRects().length && !e.closest("dialog, [popover], [role=tooltip], [role=menu], [aria-hidden=true]") && (() => { for (let n = e; n; n = n.parentElement) if (+getComputedStyle(n).opacity < 0.05) return true; })()).length);
  if (ghosts) record(route.key, width, "base", { severity: "error", check: "invisible", message: `${ghosts} text elements stay at opacity 0 after scrolling through the page` });
  await capture(s.page, route.key, width, "base", "load", { full: true });
  const dark = await s.page.evaluate(() => [...document.styleSheets].some((x) => { try { return [...x.cssRules].some((r) => /prefers-color-scheme:\s*dark/.test(r.cssText)); } catch { return false; } }));
  await keyboardPass(s.page, route.key, width);
  for (const l of s.log) record(route.key, width, "base", { severity: "error", check: "console", message: l });
  await s.ctx.close();
  if (dark) { const d = await open(browser, route.url, width, { colorScheme: "dark" }); await capture(d.page, route.key, width, "dark", "color scheme", { full: true }); await d.ctx.close(); }
  const budget = { left: maxTriggers };
  await explore(browser, route, width, [], [], budget);
  await forms(browser, route, width, { left: Math.max(10, budget.left) });
}

async function sweepWidths(browser, route) {
  for (const width of [320, 768, 1920].filter((w) => !widths.includes(w))) {
    const s = await open(browser, route.url, width);
    const over = await s.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 1) { record(route.key, width, "base", { severity: "error", check: "overflow", message: `Page scrolls sideways by ${over}px at ${width}px` }); await capture(s.page, route.key, width, "overflow", "load", { audit: false }); }
    await s.ctx.close();
  }
}

// Thumbnails on one image: look at the sheet first, open single files only where something is off.
async function contactSheets(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 900 } }), page = await ctx.newPage(), made = [];
  for (const [key, shots] of Object.entries(sheets)) for (let i = 0; i < shots.length; i += 12) {
    const narrow = +key.split("-").pop() < 700, part = shots.slice(i, i + 12);
    const html = `<body style="margin:16px;font:600 14px system-ui;background:#fff;display:grid;gap:14px;grid-template-columns:repeat(${narrow ? 6 : 3},1fr)">` +
      part.map((s) => `<figure style="margin:0"><figcaption style="margin-bottom:6px;overflow-wrap:anywhere">${s.label.replace(/[<&]/g, (c) => (c === "<" ? "&lt;" : "&amp;"))}</figcaption><div style="height:${narrow ? 480 : 320}px;overflow:hidden;border:1px solid #999"><img style="width:100%;margin-top:-${(s.part || 0) * (narrow ? 480 : 320)}px" src="data:image/png;base64,${existsSync(join(out, s.file)) ? readFileSync(join(out, s.file)).toString("base64") : ""}"></div></figure>`).join("");
    await page.setContent(html); const file = `sheet-${key}${i ? "-" + (i / 12 + 1) : ""}.png`;
    await page.screenshot({ path: join(out, file), fullPage: true }); made.push(file);
  }
  await ctx.close(); return made;
}

const chromium = await loadPlaywright();
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const t0 = Date.now();
let queued = 0, running = 0, filled = 0;
const named = (opt("routes") || "").split(",").filter(Boolean);
if (!flag("no-crawl") || !named.length) addRoute(start.href, start.href);
for (const r of named) addRoute(r, start.href);
// Every page and width is its own job; new routes found on the way join the queue.
const jobs = [];
await new Promise((done) => {
  const next = () => {
    for (; queued < routes.length; queued++) { const r = routes[queued]; for (const w of widths) jobs.push([r, w, () => walkPage(browser, r, w)]); jobs.push([r, "sweep", () => sweepWidths(browser, r)]); }
    if (!jobs.length && !running && sampled.size) for (; filled < routes.length; filled++) { const r = routes[filled]; for (const w of sampled.keys()) jobs.push([r, w, () => walkFilled(browser, r, w)]); }
    if (!jobs.length && !running) return done();
    while (running < parallel && jobs.length) {
      const [r, w, run] = jobs.shift(); running++;
      run().catch((e) => rows.push({ route: r.key, width: w, state: "page", how: "load", skipped: "walk failed: " + e.message.split("\n")[0].slice(0, 120) }))
        .finally(() => { running--; next(); });
    }
  };
  next();
});
rows.sort((a, b) => routes.findIndex((r) => r.key === a.route) - routes.findIndex((r) => r.key === b.route) || a.width - b.width).forEach((r, i) => { r.n = r.file ? serialOf(r.file, r.width) : `s${i + 1}`; });
const sheetFiles = await contactSheets(browser);
await browser.close();

const accepted = new Map((opt("accept") && existsSync(opt("accept")) ? readFileSync(opt("accept"), "utf8") : "").split("\n").map((l) => l.trim().match(/^(\w+)\s+(\S.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]));
const rank = { error: 0, warning: 1, info: 2 };
const list = [...findings.values()].map((f) => ({ ...f, widths: [...f.widths], routes: [...f.routes], accepted: accepted.get(f.id) })).sort((a, b) => rank[a.severity] - rank[b.severity] || b.count - a.count);
const open_ = list.filter((f) => !f.accepted && f.severity !== "info");
const errors = open_.filter((f) => f.severity === "error").length, skipped = rows.filter((r) => r.skipped);
let diff = null;
if (opt("baseline")) {
  const file = join(resolve(opt("baseline")), "report.json");
  if (!existsSync(file)) die(`No report.json in ${opt("baseline")}`);
  const old = JSON.parse(readFileSync(file, "utf8")).findings.filter((f) => f.severity !== "info"), ids = new Set(list.map((f) => f.id)), was = new Set(old.map((f) => f.id));
  diff = { fixed: old.filter((f) => !ids.has(f.id)).length, still: open_.filter((f) => was.has(f.id)).length, new: open_.filter((f) => !was.has(f.id)).map((f) => f.id) };
}
writeFileSync(join(out, "report.json"), JSON.stringify({ url: start.href, date: new Date().toISOString(), widths, routes: routes.map((r) => r.key), rows, dropped, system: rows.system, diff, findings: list }, null, 1));
const line = (f) => `- \`${f.id}\` **${f.severity}** ${f.check}: ${f.message}${f.where ? ` · ${f.where}` : ""} · ${f.route} @${f.widths.join("/")} in "${f.state}"${f.count > 1 ? ` (${f.count} states)` : ""}${f.accepted ? ` · accepted: ${f.accepted}` : ""}`;
const cell = (s) => String(s).replace(/\|/g, "\\|");
writeFileSync(join(out, "ledger.md"), `# Coverage ledger\n\n${start.href} · ${new Date().toISOString().slice(0, 16)} · ${routes.length} routes · ${rows.length - skipped.length} states captured\n\nFill in the last column after looking: \`ok\`, or the finding. An empty cell means nobody looked.\n\n| # | Route | Width | State | Reached by | Screenshot | Seen |\n|---|---|---|---|---|---|---|\n${rows.map((r) => `| ${r.n} | ${cell(r.route)} | ${r.width} | ${cell(r.state)} | ${r.how} | ${r.file || "none"} | ${r.skipped ? "NOT WALKED: " + r.skipped : ""} |`).join("\n")}\n\n## Not covered\n\n${dropped.map((d) => "- " + d).join("\n") || "Nothing was dropped by a limit."}\n\n## Findings\n\n${list.map(line).join("\n") || "None."}\n`);

console.log(`${routes.length} routes, ${rows.length - skipped.length} states captured, ${skipped.length} not walked, ${dropped.length} left out, ${Math.round((Date.now() - t0) / 1000)} s
${errors} errors, ${open_.length - errors} warnings open, ${list.filter((f) => f.accepted).length} accepted${diff ? `\nagainst baseline: ${diff.fixed} fixed, ${diff.still} still open, ${diff.new.length} new` : ""}
In ${out}
Look at: ${sheetFiles.join(", ")}
Ledger:  ledger.md\n`);
for (const d of dropped.slice(0, 5)) console.log(`- not covered: ${d}`);
if (dropped.length > 5) console.log(`... ${dropped.length - 5} more under "Not covered" in ledger.md`);
// The same mistake on 60 images is one job: print the first few of each check, the ledger has all.
const shown = {}, most = { error: 6, warning: 3 };
const printed = open_.filter((f) => (shown[f.severity + f.check] = (shown[f.severity + f.check] || 0) + 1) <= most[f.severity]).slice(0, 40);
for (const f of printed) console.log(line(f));
if (open_.length > printed.length) console.log(`... ${open_.length - printed.length} more in ledger.md: ${Object.entries(open_.filter((f) => !printed.includes(f)).reduce((o, f) => ({ ...o, [f.check]: (o[f.check] || 0) + 1 }), {})).map(([k, n]) => `${n} ${k}`).join(", ")}`);
console.log(`\nNEXT: 1. open every sheet above and look  2. fix the causes  3. run again with --out <new dir> --baseline ${out}\nThe work is an unverified draft until a run after the last edit shows 0 errors. Quote its first two lines in the handover.`);
process.exit(errors ? 1 : 0);
