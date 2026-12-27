// design-sense audit: measurable design and accessibility checks for a rendered page.
//
// Run it in the page you are checking:
//   - Browser: paste the whole file into the DevTools console.
//   - Playwright: await page.evaluate(fs.readFileSync("audit.js", "utf8"))
//
// It only reads the page (it scrolls once to the end and back). It sends nothing anywhere.
// It returns a report object and logs it as one JSON line prefixed with
// "[design-sense audit]". Automated checks cover only part of good design and
// accessibility: always look at the page as well.
(() => {
  const findings = [];
  const add = (severity, check, message, el) =>
    findings.push({ severity, check, message, where: el ? describe(el) : undefined });

  function describe(el) {
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).filter(Boolean) : [];
    if (cls.length) s += "." + cls.slice(0, 2).join(".");
    const text = ((el.innerText || "").trim() || (el.textContent || "").trim() || el.getAttribute("aria-label") ||
      el.getAttribute("placeholder") || "").replace(/\s+/g, " ").slice(0, 40);
    if (text) return `${s} "${text}"`;
    const href = el.getAttribute("href");
    return href ? `${s}[href="${href.slice(0, 60)}"]` : `${s} ${el.outerHTML.slice(0, 80)}`;
  }

  const visible = (el) => {
    const st = getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    if (el.checkVisibility && !el.checkVisibility()) return false; // content of a closed <details> still has a box
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  // Color parsing through a canvas, so every CSS color syntax (oklch, color(), hsl) works.
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  function parse(color) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "rgba(0,0,0,0)";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  }
  const blend = (top, bottom) => {
    const a = top[3];
    return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1);
  };
  const lum = ([r, g, b]) => {
    const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };

  // Effective background: walk up and composite translucent layers.
  // Returns null when an image or gradient sits behind the text (cannot be measured).
  function background(el) {
    const layers = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const st = getComputedStyle(n);
      if (st.backgroundImage && st.backgroundImage !== "none") return null;
      const c = parse(st.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    const rootBg = parse(getComputedStyle(document.documentElement).backgroundColor);
    let result = rootBg[3] > 0 ? blend(rootBg, [255, 255, 255, 1]) : [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) result = blend(layers[i], result);
    return result;
  }

  // 1. Document basics
  if (!document.documentElement.getAttribute("lang")) add("error", "lang", "<html> has no lang attribute");
  if (!document.querySelector('meta[name="viewport"]')) add("error", "viewport", "No <meta name=viewport>; mobile layout will be zoomed out");
  if (!document.title.trim()) add("warning", "title", "Document has no <title>");

  // 2. Horizontal overflow
  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1) {
    add("error", "overflow", `Page scrolls horizontally: content ${document.documentElement.scrollWidth}px wide, viewport ${vw}px`);
    let shown = 0;
    for (const el of document.body.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && r.width > 0 && visible(el) && shown < 5) {
        const parentOver = el.parentElement && el.parentElement.getBoundingClientRect().right > vw + 1;
        if (!parentOver) { add("error", "overflow", `Element extends ${Math.round(r.right - vw)}px past the viewport`, el); shown++; }
      }
    }
  }

  // 3. Text contrast
  let contrastFails = 0, contrastUnknown = 0;
  const seen = new Set();
  for (const el of document.body.querySelectorAll("*")) {
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!ownText || !visible(el) || ["SCRIPT", "STYLE", "NOSCRIPT", "OPTION"].includes(el.tagName)) continue;
    if (el.closest(":disabled, [aria-disabled=true]")) continue; // WCAG exempts disabled controls
    const st = getComputedStyle(el);
    const bg = background(el);
    if (!bg) { contrastUnknown++; continue; }
    const fg = blend(parse(st.color), bg);
    const size = parseFloat(st.fontSize), bold = parseInt(st.fontWeight, 10) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const need = large ? 3 : 4.5;
    const r = ratio(fg, bg);
    const key = st.color + "|" + bg.join(",") + "|" + need;
    if (r < need && !seen.has(key)) {
      seen.add(key);
      contrastFails++;
      if (contrastFails <= 15) add("error", "contrast", `Text contrast ${r.toFixed(2)}:1, needs ${need}:1 (${Math.round(size)}px${bold ? " bold" : ""})`, el);
    }
  }
  if (contrastFails > 15) add("error", "contrast", `${contrastFails - 15} more low-contrast color combinations`);
  if (contrastUnknown) add("info", "contrast", `${contrastUnknown} text elements sit on images or gradients; check their contrast by eye`);

  // 4. Form fields: labels and font size
  const fields = document.querySelectorAll(
    'input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea'
  );
  for (const f of fields) {
    if (!visible(f) && !["checkbox", "radio"].includes(f.type)) continue;
    const labelled = f.getAttribute("aria-label") || f.getAttribute("aria-labelledby") || f.closest("label") ||
      (f.id && document.querySelector(`label[for="${CSS.escape(f.id)}"]`)) || f.getAttribute("title");
    if (!labelled) add("error", "label", f.placeholder ? "Field has only a placeholder, no label" : "Field has no label", f);
    if (f.placeholder && !f.value) {
      const bg = background(f);
      const r = bg && ratio(blend(parse(getComputedStyle(f, "::placeholder").color), bg), bg);
      if (r && r < 4.5) add("error", "contrast", `Placeholder contrast ${r.toFixed(2)}:1, needs 4.5:1`, f);
    }
    const textLike = !["checkbox", "radio", "range", "color", "file"].includes(f.type);
    if (textLike && parseFloat(getComputedStyle(f).fontSize) < 16)
      add("warning", "input-size", `Field text is ${getComputedStyle(f).fontSize}; under 16px makes iOS zoom on focus`, f);
  }

  // 5. Images and accessible names
  for (const img of document.querySelectorAll("img")) {
    if (!img.hasAttribute("alt")) add("error", "alt", "Image has no alt attribute (use alt=\"\" if decorative)", img);
    if (!img.getAttribute("width") && !img.getAttribute("height") && getComputedStyle(img).aspectRatio === "auto" && img.getAttribute("src") && !/absolute|fixed/.test(getComputedStyle(img).position))
      add("warning", "layout-shift", "Image has no width/height or aspect-ratio; it can shift the layout while loading", img);
  }
  for (const el of document.querySelectorAll('button, a[href], [role="button"], [role="link"]')) {
    if (!visible(el)) continue;
    const name = (el.innerText || "").trim() || (el.textContent || "").trim() || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") ||
      el.getAttribute("title") || [...el.querySelectorAll("img[alt]")].map((i) => i.alt).join("").trim() ||
      [...el.querySelectorAll("svg title")].map((t) => t.textContent).join("").trim();
    if (!name) add("error", "name", "Button or link has no accessible name", el);
  }

  // 6. Touch targets
  let smallTargets = 0;
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, summary, [role="button"], [tabindex]:not([tabindex="-1"])')) {
    if (!visible(el) || el.type === "hidden") continue;
    const st = getComputedStyle(el);
    const inText = el.tagName === "A" && st.display === "inline" && el.closest("p, li, td, dd, figcaption, blockquote");
    if (inText) continue;
    // A label that contains or names the control is part of its target.
    const r = [el, ...(el.labels || [])].map((n) => n.getBoundingClientRect()).reduce((a, b) => (b.width * b.height > a.width * a.height ? b : a));
    if (r.width < 24 || r.height < 24) {
      smallTargets++;
      if (smallTargets <= 8) add("warning", "target", `Target is ${Math.round(r.width)}x${Math.round(r.height)}px; minimum 24x24, aim for 44x44`, el);
    }
  }

  // 7. Headings
  const hs = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].filter(visible);
  const h1 = hs.filter((h) => h.tagName === "H1").length;
  if (h1 !== 1) add("warning", "headings", `Page has ${h1} visible <h1> elements; expected exactly one`);
  for (let i = 1; i < hs.length; i++) {
    const a = +hs[i - 1].tagName[1], b = +hs[i].tagName[1];
    if (b > a + 1) { add("warning", "headings", `Heading level jumps from h${a} to h${b}`, hs[i]); break; }
  }
  if (!document.querySelector("main, [role=main]")) add("warning", "landmarks", "No <main> landmark");

  // Tight display lines: do letters of one line touch the next (g over ü)? Draw both lines and look for shared pixels.
  const cap = (s, how) => (how === "uppercase" ? s.toUpperCase() : how === "lowercase" ? s.toLowerCase() : s);
  for (const h of hs) {
    const st = getComputedStyle(h), size = parseFloat(st.fontSize), box = h.getBoundingClientRect();
    if (size < 28 || box.height < size * 1.5 || st.writingMode !== "horizontal-tb") continue;
    const lines = new Map(), walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let n; (n = walker.nextNode()); ) {
      const own = getComputedStyle(n.parentElement);
      for (let i = 0; i < n.length && i < 200; i++) {
        range.setStart(n, i); range.setEnd(n, i + 1);
        const r = range.getBoundingClientRect();
        if (!r.width || !n.data[i].trim()) continue;
        const key = Math.round(r.top);
        lines.set(key, (lines.get(key) || []).concat({ s: cap(n.data[i], own.textTransform), r, font: `${own.fontStyle} ${own.fontWeight} ${own.fontSize} ${own.fontFamily}` }));
      }
    }
    const rows = [...lines.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]);
    const ink = (row, y0) => {
      const c = Object.assign(document.createElement("canvas"), { width: Math.ceil(box.width) + 40, height: Math.ceil(size * 3) });
      const g = c.getContext("2d", { willReadFrequently: true });
      for (const { s, r, font } of row) { g.font = font; g.fillText(s, r.left - box.left + 20, r.top - y0 + g.measureText(s).fontBoundingBoxAscent); }
      return g.getImageData(0, 0, c.width, c.height).data;
    };
    for (let i = 1; i < rows.length; i++) {
      const y0 = rows[i - 1][0].r.top, a = ink(rows[i - 1], y0), b = ink(rows[i], y0);
      let shared = 0;
      for (let p = 3; p < a.length; p += 4) if (a[p] > 128 && b[p] > 128) shared++;
      if (shared > 4) { add("warning", "line-collision", "Letters of one heading line touch the next line; raise line-height or break the line elsewhere", h); break; }
    }
  }

  // 8. Stylesheet checks: focus styles, reduced motion, motion present
  let css = "", unreadable = 0;
  for (const sheet of document.styleSheets) {
    try { for (const rule of sheet.cssRules) css += rule.cssText + "\n"; } catch { unreadable++; }
  }
  if (!/:focus-visible|:focus\b/.test(css)) add("error", "focus", "No :focus-visible or :focus styles found; keyboard focus may be invisible or default");
  const hasMotion = /@keyframes|transition\s*:|animation\s*:|animation-name/.test(css);
  if (hasMotion && !/prefers-reduced-motion/.test(css)) add("warning", "motion", "Animations or transitions exist but there is no prefers-reduced-motion rule");
  if (unreadable) add("info", "css", `${unreadable} cross-origin stylesheets could not be inspected`);

  // 9. Reading comfort
  let longLines = 0, smallBody = 0;
  for (const p of document.querySelectorAll("p")) {
    if (!visible(p) || (p.innerText || "").length < 120) continue;
    const st = getComputedStyle(p), size = parseFloat(st.fontSize);
    const chars = p.clientWidth / (size * 0.5);
    if (chars > 95) longLines++;
    if (size < 15) smallBody++;
  }
  if (longLines) add("warning", "measure", `${longLines} paragraphs run longer than about 95 characters per line; aim for 60-75`);
  if (smallBody) add("warning", "body-size", `${smallBody} paragraphs use text under 15px`);

  // 10. Sticky or fixed bars covering the end of the page
  const bars = [...document.body.querySelectorAll("*")].filter((el) => {
    const st = getComputedStyle(el);
    // a sticky table header further down the page is not a bottom bar
    if (st.position !== "fixed" && !(st.position === "sticky" && st.bottom !== "auto")) return false;
    if (el.closest("dialog:modal, [aria-modal=true], [popover]")) return false; // a bottom sheet is meant to cover the page
    const r = el.getBoundingClientRect();
    return visible(el) && r.bottom >= innerHeight - 2 && r.top > innerHeight * 0.5 && r.width > innerWidth * 0.5;
  });
  if (bars.length) {
    const barTop = Math.min(...bars.map((b) => b.getBoundingClientRect().top));
    const barShare = (innerHeight - barTop) / innerHeight;
    if (barShare > 0.2) add("warning", "sticky", `Bottom bar covers ${Math.round(barShare * 100)}% of the screen height; keep it compact`, bars[0]);
    const prev = scrollY;
    // instant: with scroll-behavior: smooth the page would still be on its way when it is measured
    scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    const content = [...document.body.querySelectorAll("p, li, a, button, input, textarea, select, h2, h3, h4, label, td")]
      .filter((el) => visible(el) && !bars.some((b) => b.contains(el)));
    const last = content.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)[0];
    const top2 = Math.min(...bars.map((b) => b.getBoundingClientRect().top));
    if (last && last.getBoundingClientRect().bottom > top2 + 1)
      add("warning", "sticky", "At the end of the page, content is hidden under a fixed bottom bar; add bottom padding", last);
    scrollTo({ top: prev, behavior: "instant" });
  }

  // 11. Zoom, theme, motion and markup habits
  const viewportMeta = document.querySelector('meta[name="viewport"]')?.getAttribute("content") || "";
  const maxScale = viewportMeta.match(/maximum-scale\s*=\s*([\d.]+)/i);
  if (/user-scalable\s*=\s*(no|0)\b/i.test(viewportMeta) || (maxScale && parseFloat(maxScale[1]) < 2))
    add("error", "zoom", "Viewport meta blocks pinch zoom; remove user-scalable=no and maximum-scale");

  const pageBg = background(document.body);
  const scheme = getComputedStyle(document.documentElement).colorScheme;
  if (pageBg && lum(pageBg) < 0.1 && !/dark/.test(scheme) && !document.querySelector('meta[name="color-scheme"][content*="dark"]'))
    add("warning", "color-scheme", "Dark page without color-scheme: dark; scrollbars and native controls stay light");

  const transitionAll = [...document.body.querySelectorAll("*")].filter((el) => {
    const st = getComputedStyle(el);
    const durations = st.transitionDuration.split(",").map(parseFloat);
    return st.transitionProperty.split(",").some((p, i) => p.trim() === "all" && durations[i % durations.length] >= 0.05);
  });
  if (transitionAll.length)
    add("warning", "transition-all", `${transitionAll.length} elements use "transition: all"; name the properties`, transitionAll[0]);

  const fakeButtons = [...document.querySelectorAll("div[onclick], span[onclick], li[onclick]")]
    .filter((el) => visible(el) && !el.getAttribute("role") && !el.hasAttribute("tabindex"));
  if (fakeButtons.length)
    add("error", "semantics", `${fakeButtons.length} clickable elements are not buttons or links and cannot be used by keyboard`, fakeButtons[0]);

  // 12. Stock phrases that make copy read as generated
  const pageText = document.body.innerText || "";
  const stock = pageText.match(/\b(unlock your|elevate your|empower(s|ing)?|seamless(ly)?|streamline[ds]?|cutting-edge|next-generation|revolutioni[sz]e[ds]?|supercharge[ds]?|game-chang(er|ing)|in today's fast-paced|ready to get started)\b/gi);
  if (stock)
    add("warning", "copy", `Stock phrases: ${[...new Set(stock.map((s) => s.toLowerCase()))].slice(0, 6).join(", ")}; say something specific`);
  const words = pageText.split(/\s+/).filter(Boolean).length;
  const emDashes = (pageText.match(/\S ?— ?(?=\S)/g) || []).length;
  if (emDashes >= 4 && emDashes / words > 0.01)
    add("warning", "copy", `${emDashes} em dashes in ${words} words; vary the punctuation`);

  // 13. Fonts
  const faces = new Set();
  document.fonts.forEach((f) => { if (f.status === "loaded") faces.add(`${f.family} ${f.weight} ${f.style}`); });
  if (faces.size > 6) add("info", "fonts", `${faces.size} font faces loaded; fewer files load faster`);

  // 14. Dialogs, clipped text and covered controls: the failures that only show in opened states
  const modal = [...document.querySelectorAll("dialog[open], [role=dialog], [role=alertdialog]")].filter(visible).pop();
  if (modal) {
    const ref = (modal.getAttribute("aria-labelledby") || "").split(/\s+/).map((id) => id && document.getElementById(id)).filter(Boolean);
    if (!modal.getAttribute("aria-label") && !ref.length) add("error", "dialog", "Open dialog has no accessible name (aria-labelledby or aria-label)", modal);
    const vague = [...modal.querySelectorAll("button, [role=button]")].filter((b) => visible(b) && /^(ok|okay|yes|no|ja|nein|submit|confirm|bestätigen)$/i.test(b.textContent.trim()));
    if (vague.length) add("warning", "vague-action", `Dialog button says "${vague[0].textContent.trim()}"; name what it does, and name the thing it affects in the question`, vague[0]);
  }
  const all = [...document.body.querySelectorAll("*")].filter(visible);
  let clipped = 0;
  for (const el of all) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const st = getComputedStyle(el), r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8 || st.clipPath !== "none") continue; // visually-hidden helpers
    const cutX = el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(st.overflowX);
    const cutY = el.scrollHeight > el.clientHeight + 3 && /hidden|clip/.test(st.overflowY);
    if ((cutX || cutY) && !el.title && clipped++ < 5) add("warning", "clipped", "Text is cut off and the full value is not offered", el);
  }
  for (const el of all) {
    const hidden = el.scrollWidth - el.clientWidth;
    if (innerWidth < 700 && hidden > 24 && el.clientWidth > 200 && /auto|scroll/.test(getComputedStyle(el).overflowX) && !el.closest("nav, pre, [role=tablist]") && getComputedStyle(el).scrollSnapType === "none")
      add("warning", "side-scroll", `${Math.round(hidden)} px of content are hidden to the right on a phone; reflow it, or make the cut visible and keep the key column in view`, el);
  }
  // A notice bar or header with its own ground that stops short of the right edge: usually a text max-width on a full-width bar.
  for (const el of all) {
    const r = el.getBoundingClientRect(), st = getComputedStyle(el);
    if (r.left > 1 || r.top + scrollY > 160 || r.height > 160 || r.width < innerWidth * 0.3 || r.width > innerWidth - 24 || innerWidth < 700) continue;
    if (/fixed|absolute/.test(st.position) || /flex|grid/.test(getComputedStyle(el.parentElement).display) || /rgba\(.*, 0\)|transparent/.test(st.backgroundColor)) continue;
    add("warning", "short-bar", `Bar with its own background ends at ${Math.round(r.right)} of ${innerWidth} px; let it span the width and limit the text inside`, el);
  }
  let covered = 0;
  for (const el of document.querySelectorAll("a[href], button, input, select, textarea, summary")) {
    if (!visible(el) || (modal && !modal.contains(el)) || el.closest("[inert], [aria-hidden=true]")) continue;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
    let box = el.parentElement;
    for (; box && box !== document.body; box = box.parentElement) {
      const b = box.getBoundingClientRect();
      if (/auto|scroll/.test(getComputedStyle(box).overflow) && (x < b.left || x > b.right || y < b.top || y > b.bottom)) break;
    }
    if (box && box !== document.body) continue; // scrolled out of its own list; the visitor can scroll back (not so with overflow hidden)
    const hit = document.elementFromPoint(x, y);
    if (!hit || el.contains(hit) || hit.contains(el) || hit.closest("label")?.contains(el)) continue;
    if ([...(el.labels || [])].some((l) => l.contains(hit))) continue;
    // A menu, popover or sticky bar lying over the page is normal; a control hidden by ordinary content is not.
    let n = hit, floating = false;
    for (; n && n !== document.body; n = n.parentElement) if (/fixed|sticky/.test(getComputedStyle(n).position) || (getComputedStyle(n).position === "absolute" && getComputedStyle(n).zIndex !== "auto") || n.matches("[popover], [role=menu], [role=listbox], dialog, [role=dialog]")) { floating = true; break; }
    if (!floating && covered++ < 5) add("warning", "covered", `Control is covered by ${describe(hit)} and cannot be clicked at its center`, el);
  }

  // 15. Patterns that read as generated. Each is a prompt to decide, not a verdict.
  const tell = (name, els, message, min = 1) => { if (els.length >= min) add("warning", "tell-" + name, `${message} (${els.length}x)`, els[0]); };
  const chroma = ([r, g, b]) => Math.max(r, g, b) - Math.min(r, g, b);
  const px = (v) => parseFloat(v) || 0;
  const styled = all.map((el) => [el, getComputedStyle(el)]);
  const boxed = (el, st) => px(st.borderTopLeftRadius) >= 4 && el.offsetWidth > 140 && el.offsetHeight > 60 &&
    !/^(BUTTON|A|INPUT|TEXTAREA|SELECT|IMG|DIALOG|TABLE)$/.test(el.tagName) && (st.boxShadow !== "none" || (px(st.borderTopWidth) > 0 && px(st.borderBottomWidth) > 0));
  tell("eyebrow", hs.filter((h) => {
    const p = h.previousElementSibling;
    if (!p || !visible(p) || /^H\d|IMG|SVG|BUTTON|NAV$/i.test(p.tagName) || (p.textContent || "").trim().length > 40) return false;
    const st = getComputedStyle(p.children.length === 1 ? p.firstElementChild : p), size = px(st.fontSize);
    const head = px(getComputedStyle(h).fontSize);
    return (size <= 15 ? head >= size * 1.3 : size <= 20 && head >= size * 1.8) && ((!p.matches("a, time, ol, ul") && !p.querySelector("a, time") && chroma(parse(st.color) || [0, 0, 0]) > 40) || (st.textTransform === "uppercase" || /^[^a-z]*[A-Z][^a-z]*$/.test(p.textContent)) && px(st.letterSpacing) >= size * 0.03);
  }), "Small capitals or a small colored line above a heading; let the heading carry the section");
  const twoDigit = new Set(all.filter((el) => !el.children.length && /^[1-9]\d$/.test(el.textContent.trim())).map((el) => el.tagName + el.className)); // 07 next to 14 and 52 is an item number
  tell("numbering", all.filter((el) => !twoDigit.has(el.tagName + el.className) && !el.children.length && /^0\d[.\/]?$/.test(el.textContent.trim()) && !el.closest("time, table, ol, input")), "01/02/03 markers; keep them only for a real sequence", 3);
  tell("gradient-text", styled.filter(([, st]) => /text/.test(st.webkitBackgroundClip || st.backgroundClip) && /gradient/.test(st.backgroundImage)).map((x) => x[0]), "Gradient text");
  tell("violet-gradient", styled.filter(([, st]) => /gradient/.test(st.backgroundImage) && (st.backgroundImage.match(/(rgba?|oklch|color)\([^)]*\)/g) || []).some((c) => {
    const [r, g, b, a] = parse(c); return a > 0.2 && b > 150 && b > g + 60 && r > g + 10;
  })).map((x) => x[0]), "Violet or indigo gradient, the best-known generated look");
  tell("stripe", styled.filter(([el, st]) => px(st.borderLeftWidth) >= 3 && px(st.borderTopWidth) <= 1 && px(st.borderTopLeftRadius) >= 4 && el.offsetHeight > 30 && chroma(parse(st.borderLeftColor)) > 40).map((x) => x[0]), "Colored side bar on a rounded box");
  const shadowOf = (st) => { const m = st.boxShadow.match(/^(rgba?\([^)]*\)|oklch\([^)]*\)|color\([^)]*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/); return m && { c: parse(m[1]), x: +m[2], y: +m[3], blur: +m[4] }; };
  const shadows = styled.map(([el, st]) => [el, st.boxShadow !== "none" && !/inset/.test(st.boxShadow) && shadowOf(st)]).filter((x) => x[1] && x[1].c[3] > 0.05);
  tell("glow", shadows.filter(([, s]) => !s.x && !s.y && s.blur >= 12 && chroma(s.c) > 60).map((x) => x[0]), "Colored glow with no light direction");
  tell("hard-shadow", shadows.filter(([, s]) => s.x >= 3 && s.y >= 3 && !s.blur).map((x) => x[0]), "Hard offset shadow; only right in a chosen neobrutalist look");
  const boxes = styled.filter(([el, st]) => boxed(el, st)).map((x) => x[0]);
  tell("nested-cards", boxes.filter((b) => boxes.some((o) => o !== b && o.contains(b) && !o.matches("[role=dialog]")) && getComputedStyle(b).position === "static"), "Card inside a card; separate with space or a line");
  tell("icon-cards", all.filter((g) => {
    const kids = [...g.children].filter(visible);
    return kids.length >= 3 && kids.length <= 9 && new Set(kids.map((k) => Math.round(k.offsetWidth / 4))).size === 1 && kids[0].offsetWidth < g.offsetWidth / 2 &&
      kids.every((k) => k.querySelector("h2, h3, h4") && k.querySelector("p") && (k.querySelector("svg, i") || /^\p{Extended_Pictographic}/u.test(k.innerText.trim())) && k.innerText.length < 260);
  }), "Row of identical icon, heading, text cards");
  tell("emoji", all.filter((el) => el.matches("h1, h2, h3, h4, button, nav a, li, span, div") && !el.children.length && /^\p{Extended_Pictographic}/u.test(el.textContent.trim())), "Emoji used as an icon", 2);
  tell("tracking", hs.filter((h) => px(getComputedStyle(h).letterSpacing) < -0.045 * px(getComputedStyle(h).fontSize)), "Heading tracking tighter than -0.045em; letters collide");
  const face = (el) => el && getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim();
  const reflex = [...new Set([face(hs[0]), face(document.body)])].filter((f) => /^(Inter|Roboto|Poppins|DM Sans|DM Serif Display|Geist|Space Grotesk|Space Mono|Fraunces|Playfair Display|Instrument Serif|Instrument Sans|Cormorant|Cormorant Garamond|Lora|Newsreader|Syne|Outfit|Plus Jakarta Sans|Bricolage Grotesque|Figtree|IBM Plex \w+)$/i.test(f || ""));
  if (reflex.length) add("info", "tell-font", `${reflex.join(", ")}: often picked on autopilot; keep it only with a reason from the brief`);

  // 16. System drift: how many different values the page really uses
  const tally = (get) => { const m = new Map(); for (const [el, st] of styled) { const v = get(st, el); if (v) m.set(v, (m.get(v) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]).map(([v, n]) => `${v} (${n})`); };
  const hasText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const system = {
    fontSizes: tally((st, el) => hasText(el) && Math.round(px(st.fontSize) * 10) / 10 + "px"),
    fontFamilies: tally((st, el) => hasText(el) && st.fontFamily.split(",")[0]),
    textColors: tally((st, el) => hasText(el) && st.color),
    radii: tally((st) => px(st.borderTopLeftRadius) > 0 && px(st.borderTopLeftRadius) < 100 && !/%/.test(st.borderTopLeftRadius) && st.borderTopLeftRadius),
    shadows: tally((st) => st.boxShadow !== "none" && st.boxShadow),
  };
  for (const [key, max] of [["fontSizes", 10], ["fontFamilies", 3], ["textColors", 12], ["radii", 5], ["shadows", 5]])
    if (system[key].length > max) add("warning", "drift", `${system[key].length} different ${key} on one page (more than ${max}); consolidate into tokens. Rarest: ${system[key].slice(-4).join(", ")}`);

  // 17. A long page whose sections all look alike. Tools, articles and docs are meant to be even.
  const secs = [...document.querySelectorAll("section, main > *")].filter((e) => visible(e) && e.offsetHeight > 240 && !e.parentElement.closest("section") && !(e.tagName !== "SECTION" && e.querySelector("section")));
  if (innerWidth >= 1200 && document.documentElement.scrollHeight > innerHeight * 3 && secs.length >= 4 && !document.querySelector("aside, main > article, [role=grid], [role=tabpanel]")) {
    const ground = (e) => { for (let n = e; n; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c[3] > 0.5) return c; } return [255, 255, 255, 1]; };
    const first = ground(secs[0]), body = px(getComputedStyle(document.body).fontSize) || 16;
    const heads = hs.filter((h) => h.tagName === "H2").map((h) => Math.round(h.getBoundingClientRect().left / 16));
    const shown = [...document.querySelectorAll("img, svg, canvas, video, picture")].concat(all.filter((e) => /url\(/.test(getComputedStyle(e).backgroundImage))).filter(visible).map((e) => { const r = e.getBoundingClientRect(); return (Math.min(r.width, innerWidth) * Math.min(r.height, innerHeight)) / (innerWidth * innerHeight); });
    const same = [
      secs.every((e) => ground(e).slice(0, 3).every((v, i) => Math.abs(v - first[i]) < 16)) && "every section on the same ground",
      heads.length > 2 && new Set(heads).size === 1 && "every heading at the same left edge",
      Math.max(0, ...shown) < 0.15 && "no picture or drawing larger than 15% of the screen",
      Math.max(...hs.map((h) => px(getComputedStyle(h).fontSize)), 0) < body * 6 && "largest type under six times the body size",
    ].filter(Boolean);
    if (same.length >= 3) add("warning", "flat", `${secs.length} sections with little change: ${same.join("; ")}. See references/composition.md, or accept it with the reason`);
  }

  // 18. First view: the menu stays one row on a phone, the main action is visible, one color does not shout everywhere
  const box = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY }; };
  if (innerWidth < 700 && !modal) for (const nav of document.querySelectorAll("nav, header")) {
    if (!visible(nav) || box(nav).top > 200 || (nav.tagName === "HEADER" && nav.querySelector("nav")) || nav.closest("dialog, [popover]")) continue;
    const rows = new Map();
    for (const a of nav.querySelectorAll("a, button")) if (visible(a)) { const k = Math.round(box(a).top / 12); rows.set(k, (rows.get(k) || 0) + 1); }
    const logo = nav.querySelector("a"); // a row with the logo (and perhaps the cart) above one row of links is fine
    if (logo && (logo.querySelector("img, svg") || /^(\/|\.\/|#|index\.html|\/index\.html)$/.test(logo.getAttribute("href") || "")) && rows.get(Math.round(box(logo).top / 12)) <= 2) rows.delete(Math.round(box(logo).top / 12));
    const menuRows = [...rows.values()];
    if (nav.tagName === "NAV" && menuRows.length > 1 && Math.max(...menuRows) > 1) add("warning", "nav-wrap", `Menu breaks into ${menuRows.length} rows on a phone and pushes the page down; use a bottom bar, a menu button or fewer entries`, nav);
  }
  const filled = (el) => { const c = parse(getComputedStyle(el).backgroundColor); return c[3] > 0.9 && Math.abs(lum(c) - lum(background(el.parentElement) || [255, 255, 255, 1])) > 0.03 ? c : null; };
  const buttons = [...document.querySelectorAll("main a[href], main button")].filter((b) => visible(b) && b.offsetHeight >= 32 && b.offsetHeight <= 72 && b.offsetWidth < 500 && filled(b));
  const title = document.querySelector("h1"), hero = title && visible(title) && title.closest("section, main > *");
  const lead = hero && buttons.find((b) => hero.contains(b));
  if (lead && !modal && !hero.querySelector("form, input") && box(title).top < innerHeight && box(lead).top < innerHeight * 1.6 && box(lead).bottom > innerHeight)
    add("warning", "first-action", `Main action sits at ${Math.round(box(lead).bottom)} px, below the first screen of ${innerHeight} px; tighten the space above or move it up`, lead);
  const loud = new Map();
  for (const b of buttons) { const c = filled(b); if (chroma(c) > 60 && box(b).bottom <= innerHeight) loud.set(String(c), [...(loud.get(String(c)) || []), b]); }
  for (const set of loud.values()) if (set.length > 4) add("warning", "loud-actions", `${set.length} filled buttons in the same strong color on one screen; fill the one that matters now, outline the rest`, set[0]);

  // 19. Sections that leave their right half empty again and again
  if (innerWidth >= 1200 && secs.length >= 4) {
    const leaf = (e) => [...e.querySelectorAll("*")].filter((n) => visible(n) && (n.matches("img, svg, canvas, video, input, table, hr") || hasText(n)));
    const half = secs.filter((e) => { const right = Math.max(0, ...leaf(e).map((n) => { if (!hasText(n)) return box(n).right; const g = document.createRange(); g.selectNodeContents(n); return g.getBoundingClientRect().right; })); return right > 0 && right < innerWidth * 0.6; });
    if (half.length >= 3) add("warning", "empty-half", `${half.length} of ${secs.length} sections hold only a text column on the left; give the empty half a picture, a table or a different layout`, half[0]);
  }

  // 20. A date field nobody can fill: its earliest day lies after its latest (a season that is over)
  for (const f of document.querySelectorAll("input[type=date], input[type=datetime-local], input[type=month]"))
    if (visible(f) && f.min && f.max && f.min > f.max) add("error", "date-range", `No date can be chosen: earliest ${f.min}, latest ${f.max}. Offer the next season or say when booking opens`, f);

  // 21. Neighbouring fields whose boxes start at different heights (a hint or a longer label pushes one down)
  const rowFields = [...document.querySelectorAll("form input, form select")].filter((f) => visible(f) && !/^(checkbox|radio|range|hidden|submit|button|file|color)$/.test(f.type) && f.getBoundingClientRect().height >= 24);
  rowFields.forEach((f, i) => {
    const a = f.getBoundingClientRect(), n = rowFields[i + 1], b = n && n.getBoundingClientRect();
    if (b && f.form === n.form && b.left >= a.right && b.left - a.right < 80 && Math.abs(a.top - b.top) > 3 && Math.abs(a.top - b.top) < 30 && Math.abs(a.height - b.height) < 16)
      add("warning", "field-offset", `Two fields side by side start ${Math.round(Math.abs(a.top - b.top))} px apart; align the boxes, hints go below`, n);
  });

  // 22. Like items stacked under each other whose content starts at different x (typical: `:first-child { padding-left: 0 }` left over from a row)
  for (const parent of document.querySelectorAll("ul, ol, dl, div, section")) {
    const kids = [...parent.children].filter(visible);
    if (kids.length < 3 || kids.length > 12 || kids.some((k) => k.tagName !== kids[0].tagName || k.className !== kids[0].className)) continue;
    const at = kids.map((k) => k.getBoundingClientRect());
    if (at.some((r, i) => i && (r.top < at[i - 1].bottom - 1 || Math.abs(r.left - at[0].left) > 1))) continue;
    const pad = kids.map((k) => px(getComputedStyle(k).paddingLeft)), off = Math.max(...pad) - Math.min(...pad);
    if (off > 3 && off < 40 && new Set(pad).size === 2) add("warning", "stack-offset", `Stacked items are indented differently (${off} px); reset the row padding on narrow screens`, parent);
  }

  // 23. A word cut in the middle without a hyphen ("Hochdruckreinig" / "er")
  for (const el of all) {
    const st = getComputedStyle(el);
    if (!hasText(el) || !visible(el) || st.hyphens === "auto" || (st.overflowWrap === "normal" && !/break/.test(st.wordBreak))) continue;
    for (const node of el.childNodes) {
      if (node.nodeType !== 3) continue;
      const cut = [...node.data.matchAll(/\p{L}{6,}/gu)].find((m) => {
        const r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
        const tops = [...r.getClientRects()].filter((c) => c.width > 1).map((c) => c.top);
        return tops.length > 1 && Math.max(...tops) - Math.min(...tops) > 6;
      });
      if (cut) { add("warning", "word-cut", `"${cut[0]}" is cut in the middle of the word; hyphens: auto with the right lang, smaller type or a wider column`, el); break; }
    }
  }

  // 24. A value torn from its unit ("3" above "m"), and drawing lines that run through their own labels
  const torn = all.find((el) => {
    const text = el.textContent.trim();
    if (el.children.length || !/^[\d.,:]+\s\S{1,4}$/.test(text) || !visible(el)) return false;
    const g = document.createRange(); g.selectNodeContents(el);
    return new Set([...g.getClientRects()].map((r) => Math.round(r.top))).size > 1;
  });
  if (torn) add("warning", "torn-value", "A number and its unit break onto two lines; use a non-breaking space and give the column room", torn);
  for (const svg of document.querySelectorAll("svg")) {
    if (!visible(svg)) continue;
    const lines = [...svg.querySelectorAll("path, line, polyline")].filter((l) => l.getScreenCTM() && !l.closest("defs, clipPath, mask, pattern, symbol") && getComputedStyle(l).stroke !== "none" && l.getTotalLength() > 0);
    const crossed = [...svg.querySelectorAll("text")].filter(visible).find((t) => {
      const r = t.getBoundingClientRect(); // only the middle of the letters: a line under or above a label is fine
      return lines.some((l) => {
        const inv = l.getScreenCTM().inverse();
        for (let x = 0.1; x < 0.95; x += 0.05) for (let y = 0.4; y <= 0.65; y += 0.05)
          if (l.isPointInStroke(new DOMPoint(r.left + r.width * x, r.top + r.height * y).matrixTransform(inv))) return true;
        return false;
      });
    });
    if (crossed) add("warning", "label-crossed", "A line of the drawing runs through a label; move the label or the line", crossed);
  }

  const report = {
    url: location.href,
    viewport: `${innerWidth}x${innerHeight}`,
    errors: findings.filter((f) => f.severity === "error").length,
    warnings: findings.filter((f) => f.severity === "warning").length,
    system,
    findings,
  };
  console.log("[design-sense audit] " + JSON.stringify(report));
  return report;
})();
