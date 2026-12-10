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
    const textLike = !["checkbox", "radio", "range", "color", "file"].includes(f.type);
    if (textLike && parseFloat(getComputedStyle(f).fontSize) < 16)
      add("warning", "input-size", `Field text is ${getComputedStyle(f).fontSize}; under 16px makes iOS zoom on focus`, f);
  }

  // 5. Images and accessible names
  for (const img of document.querySelectorAll("img")) {
    if (!img.hasAttribute("alt")) add("error", "alt", "Image has no alt attribute (use alt=\"\" if decorative)", img);
    if (!img.getAttribute("width") && !img.getAttribute("height") && getComputedStyle(img).aspectRatio === "auto")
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
    const r = el.getBoundingClientRect();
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
    if (st.position !== "fixed" && st.position !== "sticky") return false;
    const r = el.getBoundingClientRect();
    return visible(el) && r.bottom >= innerHeight - 2 && r.top > innerHeight * 0.5 && r.width > innerWidth * 0.5;
  });
  if (bars.length) {
    const barTop = Math.min(...bars.map((b) => b.getBoundingClientRect().top));
    const barShare = (innerHeight - barTop) / innerHeight;
    if (barShare > 0.2) add("warning", "sticky", `Bottom bar covers ${Math.round(barShare * 100)}% of the screen height; keep it compact`, bars[0]);
    const prev = scrollY;
    scrollTo(0, document.documentElement.scrollHeight);
    const content = [...document.body.querySelectorAll("p, li, a, button, input, textarea, select, h2, h3, h4, label, td")]
      .filter((el) => visible(el) && !bars.some((b) => b.contains(el)));
    const last = content.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)[0];
    const top2 = Math.min(...bars.map((b) => b.getBoundingClientRect().top));
    if (last && last.getBoundingClientRect().bottom > top2 + 1)
      add("warning", "sticky", "At the end of the page, content is hidden under a fixed bottom bar; add bottom padding", last);
    scrollTo(0, prev);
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

  const report = {
    url: location.href,
    viewport: `${innerWidth}x${innerHeight}`,
    errors: findings.filter((f) => f.severity === "error").length,
    warnings: findings.filter((f) => f.severity === "warning").length,
    findings,
  };
  console.log("[design-sense audit] " + JSON.stringify(report));
  return report;
})();
