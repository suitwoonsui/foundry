#!/usr/bin/env node
/**
 * Verifies the design token contract for the Foundry frontend.
 *
 * The rebuild replaced free-hand color and type utilities with a token layer.
 * This script is the guard that keeps it from drifting back. It does four
 * things:
 *
 *   1. Reads the tokens out of `app/globals.css` and `lib/design-tokens.ts`.
 *   2. Checks the contrast floor: every ink tier against every surface tier,
 *      every status chip against its own tinted background, every notice
 *      against its background.
 *   3. Checks the type ramp against the documented scale.
 *   4. Scans the source for anything outside the token set: stray text
 *      colors, font sizes below the floor, removed ramp steps, monospace on
 *      numbers, and hardcoded pillar colors outside the token module.
 *
 * Run with `npm run check:tokens`.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

const CONTRAST_FLOOR = 4.5;
const TYPE_FLOOR_PX = 12;
const EYEBROW_PX = 11;

/** The documented ramp. Any change here is a change to the design system. */
const EXPECTED_RAMP = {
  eyebrow: 11,
  xs: 12,
  sm: 14,
  base: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
  "4xl": 56,
};

/**
 * The Tailwind palette values the token module relies on. This script is the
 * auditor, so it holds the expected values independently of the app.
 */
const TAILWIND = {
  "emerald-500": "#10b981",
  "emerald-200": "#a7f3d0",
  "amber-500": "#f59e0b",
  "amber-200": "#fde68a",
  "amber-100": "#fef3c7",
  "sky-500": "#0ea5e9",
  "sky-200": "#bae6fd",
  "violet-500": "#8b5cf6",
  "violet-200": "#ddd6fe",
  "zinc-500": "#71717a",
  "zinc-400": "#a1a1aa",
  "zinc-200": "#e4e4e7",
  "zinc-300": "#d4d4d8",
};

/** Text colors allowed in app and component source. */
const ALLOWED_TEXT_COLORS = new Set([
  "text-ink-primary",
  "text-ink-secondary",
  "text-ink-muted",
  "text-[var(--foundry-accent-bright)]",
  "text-[var(--foundry-accent)]",
]);

/** Ramp steps that the namespace reset removed and that must not come back. */
const REMOVED_RAMP = ["2xs", "5xl", "6xl", "7xl", "8xl", "9xl"];

const failures = [];
const notes = [];

function fail(message) {
  failures.push(message);
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function channel(value) {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  const high = Math.max(a, b);
  const low = Math.min(a, b);
  return (high + 0.05) / (low + 0.05);
}

/** An alpha-composited color: `top` at `alpha` over `bottom`. */
function over(top, alpha, bottom) {
  const t = hexToRgb(top);
  const b = hexToRgb(bottom);
  const mix = t.map((channelValue, i) => Math.round(channelValue * alpha + b[i] * (1 - alpha)));
  return `#${mix.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function read(relativePath) {
  return readFileSync(join(ROOT, relativePath), "utf8");
}

function walk(directory, extensions) {
  const found = [];
  for (const entry of readdirSync(directory)) {
    const full = join(directory, entry);
    if (statSync(full).isDirectory()) {
      found.push(...walk(full, extensions));
    } else if (extensions.some((ext) => entry.endsWith(ext))) {
      found.push(full);
    }
  }
  return found;
}

/* ------------------------------------------------------------------ tokens */

const css = read("app/globals.css");
const tokensTs = read("lib/design-tokens.ts");

function cssValue(name) {
  const match = css.match(new RegExp(`${name}:\\s*([^;]+);`));
  return match ? match[1].trim() : null;
}

const ink = {
  primary: cssValue("--color-ink-primary"),
  secondary: cssValue("--color-ink-secondary"),
  muted: cssValue("--color-ink-muted"),
};

const surface = {
  page: cssValue("--color-surface-page"),
  card: cssValue("--color-surface-card"),
  raised: cssValue("--color-surface-raised"),
};

for (const [name, value] of Object.entries({ ...ink, ...surface })) {
  if (!value) fail(`globals.css is missing a token: ${name}`);
}

/* ------------------------------------------------------- contrast checks */

for (const [inkName, inkHex] of Object.entries(ink)) {
  if (!inkHex) continue;
  for (const [surfaceName, surfaceHex] of Object.entries(surface)) {
    if (!surfaceHex) continue;
    const ratio = contrast(inkHex, surfaceHex);
    const line = `ink-${inkName} on surface-${surfaceName}: ${ratio.toFixed(2)}:1`;
    if (ratio < CONTRAST_FLOOR) {
      fail(`${line} is below the ${CONTRAST_FLOOR}:1 floor`);
    } else {
      notes.push(line);
    }
  }
}

/* -------------------------------------------------- status chip contrast */

const chipPattern = /(live|paused|draft|done|neutral):\s*"([^"]+)"/g;
const chipClasses = {};
let chipMatch;
while ((chipMatch = chipPattern.exec(tokensTs)) !== null) {
  chipClasses[chipMatch[1]] = chipMatch[2];
}

if (Object.keys(chipClasses).length !== 5) {
  fail(`expected 5 status chip tones, found ${Object.keys(chipClasses).length}`);
}

for (const [tone, classString] of Object.entries(chipClasses)) {
  const bgMatch = classString.match(/bg-([a-z]+-\d+)\/(\d+)/);
  const surfaceMatch = classString.match(/bg-surface-(\w+)/);
  const textMatch = classString.match(/text-([a-z]+-[a-z0-9]+)/);
  if (!textMatch) {
    fail(`status tone "${tone}" does not declare a text color: ${classString}`);
    continue;
  }
  const textHex = TAILWIND[textMatch[1]] ?? ink[textMatch[1].replace("ink-", "")];
  if (!textHex) {
    fail(`status tone "${tone}" uses a text color this script does not know: ${classString}`);
    continue;
  }

  let chipBg;
  if (surfaceMatch) {
    chipBg = surface[surfaceMatch[1]];
  } else if (bgMatch) {
    const bgHex = TAILWIND[bgMatch[1]];
    if (!bgHex) {
      fail(`status tone "${tone}" uses a background this script does not know: ${classString}`);
      continue;
    }
    chipBg = over(bgHex, Number(bgMatch[2]) / 100, surface.card);
  } else {
    fail(`status tone "${tone}" does not declare a background: ${classString}`);
    continue;
  }

  const ratio = contrast(textHex, chipBg);
  const line = `status "${tone}" text on its chip: ${ratio.toFixed(2)}:1`;
  if (ratio < CONTRAST_FLOOR) {
    fail(`${line} is below the ${CONTRAST_FLOOR}:1 floor`);
  } else {
    notes.push(line);
  }
}

/* --------------------------------------------------- notice text contrast */

const noticePattern = /(NOTICE_TEXT_CLASS|NOTICE_CODE_CLASS|WARN_TEXT_CLASS) = "text-([a-z]+-\d+)(?:\/(\d+))?"/g;
let noticeMatch;
let noticeCount = 0;
while ((noticeMatch = noticePattern.exec(tokensTs)) !== null) {
  noticeCount += 1;
  const name = noticeMatch[1];
  const hex = TAILWIND[noticeMatch[2]];
  if (!hex) {
    fail(`${name} uses a color this script does not know: ${noticeMatch[2]}`);
    continue;
  }
  const alpha = noticeMatch[3] ? Number(noticeMatch[3]) / 100 : 1;
  const effective = alpha < 1 ? over(hex, alpha, surface.card) : hex;
  const onCard = contrast(effective, surface.card);
  const onNotice = contrast(effective, over(TAILWIND["amber-500"], 0.1, surface.card));
  const line = `${name}: ${onCard.toFixed(2)}:1 on card, ${onNotice.toFixed(2)}:1 on the amber notice`;
  if (onCard < CONTRAST_FLOOR || onNotice < CONTRAST_FLOOR) {
    fail(`${line} is below the ${CONTRAST_FLOOR}:1 floor`);
  } else {
    notes.push(line);
  }
}
if (noticeCount !== 3) {
  fail(`expected 3 notice text tokens, found ${noticeCount}`);
}

/* ------------------------------------------------------- accent contract */

const accentPattern = /^\s{2}(\w+):\s*"(from-\[#([0-9a-f]{6})\]\/(\d+) to-\[#([0-9a-f]{6})\]\/(\d+) ring-\[#([0-9a-f]{6})\]\/(\d+))",$/gm;
const accents = [];
let accentMatch;
while ((accentMatch = accentPattern.exec(tokensTs)) !== null) {
  accents.push({
    slug: accentMatch[1],
    from: accentMatch[3],
    fromAlpha: Number(accentMatch[4]),
    to: accentMatch[5],
    toAlpha: Number(accentMatch[6]),
    ring: accentMatch[7],
    ringAlpha: Number(accentMatch[8]),
  });
}

if (accents.length !== 7) {
  fail(`expected 7 pillar accents, found ${accents.length}`);
}

const washFrom = new Set(accents.map((a) => a.fromAlpha));
const washTo = new Set(accents.map((a) => a.toAlpha));
const ringAlpha = new Set(accents.map((a) => a.ringAlpha));
if (washFrom.size !== 1) fail(`the wash start alpha is not uniform across pillars: ${[...washFrom]}`);
if (washTo.size !== 1) fail(`the wash end alpha is not uniform across pillars: ${[...washTo]}`);
if (ringAlpha.size !== 1) fail(`the ring alpha is not uniform across pillars: ${[...ringAlpha]}`);

/* ------------------------------------------- the app accent against pillars */

/**
 * The hue floor between the app accent and every pillar stop.
 *
 * The app accent is the one accent every SuiTwo app shares, so the constraint
 * belongs to the ecosystem palette rather than to one app. A project card
 * shows its pillar's wash and the app accent's hover border at the same time,
 * so the two must never read as the same colour.
 */
const HUE_FLOOR = 15;

/** The hue of a hex colour in degrees, 0 to 360. */
function hue(hex) {
  const [r, g, b] = hexToRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return 0;
  let h;
  if (max === r) h = ((g - b) / delta) % 6;
  else if (max === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;
  h *= 60;
  if (h < 0) h += 360;
  return h;
}

/** The smaller of the two arcs between two hues. */
function hueDistance(a, b) {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

const appAccent = cssValue("--foundry-accent");
const appAccentBright = cssValue("--foundry-accent-bright");
if (!appAccent) fail("globals.css is missing the app accent token: --foundry-accent");
if (!appAccentBright) fail("globals.css is missing the app accent token: --foundry-accent-bright");

if (appAccent && appAccentBright) {
  const appHues = [
    { name: "accent", hex: appAccent },
    { name: "accent bright", hex: appAccentBright },
  ];

  let tightest = 180;
  let tightestWhere = "";

  for (const app of appHues) {
    const appHue = hue(app.hex);

    for (const accent of accents) {
      for (const stop of ["from", "to", "ring"]) {
        const hex = accent[stop];
        if (hex === app.hex) {
          fail(`the "${accent.slug}" pillar uses the app ${app.name}, so the pillar and the primary action share a hue`);
          continue;
        }
        const distance = hueDistance(appHue, hue(hex));
        if (distance < tightest) {
          tightest = distance;
          tightestWhere = `${app.name} against the ${accent.slug} ${stop} stop`;
        }
        if (distance < HUE_FLOOR) {
          fail(
            `the app ${app.name} is ${distance.toFixed(1)} degrees from the "${accent.slug}" pillar ${stop} stop (#${hex}), below the ${HUE_FLOOR} degree floor`,
          );
        }
      }
    }
  }

  if (tightest < 180) {
    notes.push(`the tightest app accent to pillar gap is ${tightest.toFixed(1)} degrees (${tightestWhere}), floor ${HUE_FLOOR}`);
  }

  // The accent is a button fill, so the ink tier that sits on it must clear
  // the contrast floor against the accent itself.
  const onAccent = contrast(ink.primary, appAccent);
  if (onAccent < CONTRAST_FLOOR) {
    fail(`ink-primary on the app accent is ${onAccent.toFixed(2)}:1, below the ${CONTRAST_FLOOR}:1 floor`);
  } else {
    notes.push(`ink-primary on the app accent: ${onAccent.toFixed(2)}:1`);
  }
}

/* ----------------------------------------------------------- type ramp */

for (const [step, expectedPx] of Object.entries(EXPECTED_RAMP)) {
  const value = cssValue(`--text-${step}`);
  if (!value) {
    fail(`globals.css is missing the ramp step --text-${step}`);
    continue;
  }
  const px = Math.round(parseFloat(value) * 16);
  if (px !== expectedPx) {
    fail(`the ramp step "${step}" is ${px}px, expected ${expectedPx}px`);
  }
}

if (!css.includes("--text-*: initial")) {
  fail("globals.css does not reset the text size namespace, so sizes outside the ramp can return");
}

/* --------------------------------------------------------- source scan */

const sources = [
  ...walk(join(ROOT, "app"), [".tsx"]),
  ...walk(join(ROOT, "components"), [".tsx"]),
];

const colorFamily =
  "(?:ink-|zinc-|white|black|amber-|emerald-|sky-|violet-|rose-|orange-|red-|blue-|gray-|slate-|stone-|neutral-|\\[var\\(--foundry-[a-z-]+\\)\\])";
const textColorPattern = new RegExp(`(?<![\\w-])((?:[a-z-]+:)*)text-(${colorFamily}[a-z0-9\\[\\]#_./%-]*)`, "g");
const sizePattern = /(?<![\w-])text-\[(\d+(?:\.\d+)?)px\]/g;
const remSizePattern = /(?<![\w-])text-\[(\d+(?:\.\d+)?)rem\]/g;

for (const file of sources) {
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");

  lines.forEach((line, index) => {
    const where = `${rel}:${index + 1}`;

    for (const match of line.matchAll(textColorPattern)) {
      const utility = `text-${match[2]}`;
      if (!ALLOWED_TEXT_COLORS.has(utility)) {
        fail(`${where} uses ${match[0]}, which is outside the token set`);
      }
    }

    for (const match of line.matchAll(sizePattern)) {
      const px = Number(match[1]);
      if (px < TYPE_FLOOR_PX) {
        fail(`${where} sets ${match[0]}, below the ${TYPE_FLOOR_PX}px floor`);
      }
    }

    for (const match of line.matchAll(remSizePattern)) {
      const px = Number(match[1]) * 16;
      if (px < TYPE_FLOOR_PX && px !== EYEBROW_PX) {
        fail(`${where} sets ${match[0]}, below the ${TYPE_FLOOR_PX}px floor`);
      }
    }

    for (const step of REMOVED_RAMP) {
      if (new RegExp(`(?<![\\w-])(?:[a-z-]+:)*text-${step}(?![\\w-])`).test(line)) {
        fail(`${where} uses text-${step}, which is not part of the ramp`);
      }
    }

    if (line.includes("font-mono") && !/wallet|handle/i.test(line)) {
      fail(`${where} uses font-mono on something that is not a wallet address or a handle`);
    }
  });
}

/* ------------------------------- one source of truth for the pillar hues */

const pillarHexes = new Set(accents.flatMap((a) => [a.from, a.to, a.ring]));
const tokenModule = join(ROOT, "lib/design-tokens.ts");
for (const file of [...walk(join(ROOT, "app"), [".tsx", ".ts"]), ...walk(join(ROOT, "components"), [".tsx"]), ...walk(join(ROOT, "lib"), [".ts"])]) {
  if (file === tokenModule) continue;
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  const text = readFileSync(file, "utf8");
  for (const hex of pillarHexes) {
    if (text.toLowerCase().includes(hex)) {
      fail(`${rel} hardcodes the pillar color ${hex}, which belongs in lib/design-tokens.ts`);
    }
  }
}

/* ---------------------------------------------------------------- report */

console.log("contrast checks:");
for (const note of notes) console.log(`  ok    ${note}`);
console.log(`  ok    ${accents.length} pillar accents share one set of alphas`);
console.log(`  ok    the ramp matches ${Object.keys(EXPECTED_RAMP).length} documented steps`);
console.log(`  ok    ${sources.length} source files scanned for strays`);

if (failures.length > 0) {
  console.log("");
  console.log("FAIL");
  for (const failure of failures) console.log(`  ${failure}`);
  process.exit(1);
}

console.log("");
console.log("OK  the token contract holds");
