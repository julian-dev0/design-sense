#!/usr/bin/env node
// design-sense contrast checker. No dependencies, no network.
//
// Usage:
//   node contrast.mjs <foreground> <background> [<foreground> <background> ...]
//
// Colors: #rgb, #rrggbb, #rrggbbaa, rgb(r g b), rgb(r, g, b), oklch(L C H) with L as 0-1 or %.
// Example:
//   node contrast.mjs "#5b6168" "#fafaf9" "oklch(0.72 0.14 250)" "oklch(0.16 0.01 250)"

function srgbFromOklch(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const outOfGamut = lin.some((v) => v < -0.0005 || v > 1.0005);
  const enc = lin.map((v) => {
    v = Math.min(1, Math.max(0, v));
    return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  });
  return { rgb: enc, alpha: 1, outOfGamut };
}

function parse(input) {
  const s = input.trim().toLowerCase();
  let m;
  if ((m = s.match(/^#([0-9a-f]{3,8})$/))) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) throw new Error(`Cannot read color "${input}"`);
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return { rgb: [n(0), n(2), n(4)], alpha: h.length === 8 ? n(6) / 255 : 1 };
  }
  if ((m = s.match(/^rgba?\(([^)]+)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    return { rgb: p.slice(0, 3), alpha: p[3] ?? 1 };
  }
  if ((m = s.match(/^oklch\(([^)]+)\)$/))) {
    const parts = m[1].split(/[\s/]+/).filter(Boolean);
    let L = parseFloat(parts[0]);
    if (parts[0].endsWith("%")) L /= 100;
    const res = srgbFromOklch(L, parseFloat(parts[1]), parseFloat(parts[2]) || 0);
    if (parts[3]) res.alpha = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    return res;
  }
  throw new Error(`Cannot read color "${input}"`);
}

const luminance = (rgb) => {
  const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
};

const args = process.argv.slice(2);
if (args.length < 2 || args.length % 2) {
  console.log("Usage: node contrast.mjs <foreground> <background> [<foreground> <background> ...]");
  process.exit(args.length ? 1 : 0);
}

let failed = false;
for (let i = 0; i < args.length; i += 2) {
  try {
    const fg = parse(args[i]), bg = parse(args[i + 1]);
    if (bg.alpha < 1) console.log(`  note: background ${args[i + 1]} is translucent; measured as opaque`);
    const fgRgb = fg.rgb.map((v, k) => v * fg.alpha + bg.rgb[k] * (1 - fg.alpha));
    const [a, b] = [luminance(fgRgb), luminance(bg.rgb)].sort((x, y) => y - x);
    const r = (a + 0.05) / (b + 0.05);
    const ok = (t) => (r >= t ? "pass" : "FAIL");
    console.log(
      `${args[i]} on ${args[i + 1]}: ${r.toFixed(2)}:1  ` +
      `text ${ok(4.5)}  large text ${ok(3)}  UI ${ok(3)}  (AAA text, optional: ${r >= 7 ? "yes" : "no"})`
    );
    for (const [c, label] of [[fg, args[i]], [bg, args[i + 1]]])
      if (c.outOfGamut) console.log(`  note: ${label} is outside sRGB and was clipped for this check`);
    if (r < 4.5) failed = true;
  } catch (e) {
    console.log(e.message);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
