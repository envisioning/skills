#!/usr/bin/env node
// Finds the mechanical mistakes in an HTML, SVG or CSS file. It reads the source, not the rendered page.
// Usage: node check.mjs <file> [<file>...]
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
if (!files.length) {
	console.error("usage: node check.mjs <file> [<file>...]");
	process.exit(2);
}

/** Hue family of a hex colour in 12 steps, or null for a grey. */
function hue(hex) {
	const full = hex.length < 7 ? hex.slice(1).replace(/./g, "$&$&") : hex.slice(1);
	const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16) / 255);
	const max = Math.max(r, g, b);
	const d = max - Math.min(r, g, b);
	if (d < 0.18) return null;
	const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
	return Math.round(h * 2) % 12;
}

let failed = false;
for (const file of files) {
	const text = readFileSync(file, "utf8");
	const found = [];
	const say = (ok, message) => ok || found.push(message);
	const page = /<html[\s>]/i.test(text);
	const visible = text.replace(/<(style|script)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ");

	const small = [...text.matchAll(/font-size["']?\s*[:=]\s*["'{]?\s*([\d.]+)(px|rem|em)?/gi)].filter(([, n, unit]) => Number(n) * (/r?em/.test(unit ?? "") ? 16 : 1) < 12);
	say(!small.length, `${small.length} text sizes under 12px: ${[...new Set(small.map((m) => m[1] + (m[2] ?? "")))].join(", ")}`);
	say(!/stroke-?dasharray|border[a-z-]*:[^;"}]*\b(dashed|dotted)\b/i.test(text), "a dashed or dotted line: use less weight or contrast");
	const hues = new Set([...text.matchAll(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi)].map((m) => hue(m[0])).filter((h) => h !== null));
	say(hues.size <= 4, `${hues.size} families of colour: does each one have a meaning?`);
	say(!/(linear|radial|conic)-gradient\(/i.test(text), "a gradient: does it carry data?");
	say(!/[\u2013\u2014]/.test(visible), "a long dash in the text: use a full stop, a comma or a colon");
	say(!/lorem ipsum|\bdummy\b|sample data|placeholder text/i.test(visible), "placeholder text");
	const loaded = [...text.matchAll(/<(?:script|img|link|iframe)\b[^>]*?(?:src|href)=["'](https?:[^"']+)/gi)].map((m) => m[1]);
	say(!loaded.length, `loads from elsewhere, so it breaks offline: ${loaded.join(", ")}`);
	if (page) {
		say(/<html[^>]*\slang=/i.test(text), "no language on <html>");
		say(/name=["']viewport["']/i.test(text), "no viewport, so phones will shrink it");
		say(/<title>[^<]+/i.test(text), "no title");
		say(/<h1[\s>]/i.test(text) || /h\(\s*["']h1["']/.test(text), "no main heading");
		say(/prefers-color-scheme/.test(text), "no dark mode");
		say(!/transition|animation/.test(text) || /prefers-reduced-motion/.test(text), "it moves, and ignores reduced motion");
	}
	const svgs = [...text.matchAll(/<svg\b[^>]*>/gi)].filter(([tag]) => !/aria-label|aria-hidden|role=/.test(tag));
	say(!svgs.length, `${svgs.length} drawings without a name (aria-label) and not marked as decoration (aria-hidden)`);

	console.log(`${file}: ${found.length ? `${found.length} to look at` : "nothing found"}`);
	for (const line of found) console.log(`  ${line}`);
	failed ||= found.length > 0;
}
process.exit(failed ? 1 : 0);
