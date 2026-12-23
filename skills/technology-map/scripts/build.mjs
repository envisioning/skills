#!/usr/bin/env node
// Checks map.json and writes one self-contained HTML file. No dependencies, no network.
// Usage: node build.mjs <map.json> [out.html] [--check]
import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2).filter((a) => a !== "--check");
const checkOnly = process.argv.includes("--check");
if (!args[0]) {
	console.error("usage: node build.mjs <map.json> [out.html] [--check]");
	process.exit(2);
}
const map = JSON.parse(readFileSync(args[0], "utf8"));
const errors = [];
const warnings = [];
const must = (ok, message) => ok || errors.push(message);
const should = (ok, message) => ok || warnings.push(message);

for (const key of ["title", "question", "date"]) must(typeof map[key] === "string" && map[key].trim(), `no "${key}"`);
must(/^\d{4}-\d{2}-\d{2}$/.test(map.date ?? ""), "date is not YYYY-MM-DD");
must(!map.accent || /^#[0-9a-f]{6}$/i.test(map.accent), "accent is not a #rrggbb colour");
const sectors = map.sectors ?? [];
const rings = map.rings ?? [];
const items = map.items ?? [];
must(sectors.length >= 3 && sectors.length <= 8, `${sectors.length} sectors, a map needs 3 to 8`);
must(rings.length >= 2 && rings.length <= 4, `${rings.length} rings, a map needs 2 to 4`);
must(rings.some((r) => r.from === 1), "no ring starts at readiness 1, so some items would have no place");
must(new Set(rings.map((r) => r.from)).size === rings.length, "two rings start at the same level");
for (const r of rings) must(r.name && r.does && Number.isInteger(r.from) && r.from >= 1 && r.from <= 9, `ring "${r.name}" needs a name, what it makes you do ("does") and a level from 1 to 9 ("from")`);
must(items.length >= 5, `${items.length} items, too few for a map: write a table`);

const slug = (t) => String(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-");
const seen = new Set();
const titles = new Set();
for (const i of items) {
	const at = `"${i.title ?? i.id}"`;
	must(i.id && !seen.has(i.id), `${at}: id is missing or used twice`);
	must(i.title && !titles.has(slug(i.title)), `${at}: title is missing or used twice`);
	seen.add(i.id);
	titles.add(slug(i.title));
	must(sectors.some((s) => s.id === i.sector), `${at}: sector "${i.sector}" does not exist`);
	must(Number.isInteger(i.readiness) && i.readiness >= 1 && i.readiness <= 9, `${at}: readiness must be a whole number from 1 to 9. Leave an item out until you know it`);
	must(i.score == null || (Number.isInteger(i.score) && i.score >= 1 && i.score <= 5), `${at}: score is 1 to 5, or null when nobody ranked it`);
	must(i.summary, `${at}: no summary`);
	must(Array.isArray(i.sources) && i.sources.length > 0 && i.sources.every((s) => /^https?:\/\//.test(s.url ?? "") && s.title), `${at}: needs a source with a title and an http(s) address`);
	should((i.title ?? "").length <= 32, `${at}: long title, the radar may not have room for it`);
	should(i.score == null || i.why, `${at}: has a score and no reason ("why")`);
	should((i.sources ?? []).every((s) => s.date), `${at}: a source has no date. Use the date of the page, or "read YYYY-MM-DD"`);
}
const share = (n) => n / Math.max(items.length, 1);
for (const s of sectors) {
	const n = items.filter((i) => i.sector === s.id).length;
	must(n > 0, `sector "${s.label}" is empty`);
	should(share(n) <= 0.4, `sector "${s.label}" holds ${Math.round(share(n) * 100)}% of the items: split it`);
}
const most = (values) => Math.max(0, ...Object.values(Object.groupBy(values, String)).map((g) => g.length));
should(share(most(items.map((i) => i.readiness))) <= 0.5, "more than half the items share one readiness level: check the levels");
const ranked = items.filter((i) => i.score != null).map((i) => i.score);
should(ranked.length < 6 || most(ranked) / ranked.length <= 1 / 3, "more than a third of the scores are the same: rank the items against each other");
const held = rings.toSorted((a, b) => b.from - a.from).map((r, k, all) => [r.name, items.filter((i) => i.readiness >= r.from && (!k || i.readiness < all[k - 1].from)).length]);
for (const [name, n] of held) should(share(n) <= 0.5, `ring "${name}" holds ${n} of ${items.length} items: move the limits so the rings separate them`);
should(items.length >= 12, `${items.length} items: fine for a short list, thin for a landscape`);
should(items.length <= 60, `${items.length} items: names will not fit beside the dots. Cut, or make one map per question`);
should(!/dummy|lorem|example\.com|acme/i.test(JSON.stringify(map)), "looks like placeholder text is left");

for (const w of warnings) console.log(`warning  ${w}`);
for (const e of errors) console.log(`error    ${e}`);
if (errors.length) process.exit(1);
console.log(`ok       ${items.length} items, ${ranked.length} ranked. ${held.map((h) => h.join(" ")).join(", ")}`);
if (!checkOnly) {
	const out = args[1] ?? args[0].replace(/\.json$/, "") + ".html";
	const template = readFileSync(new URL("../assets/template.html", import.meta.url), "utf8");
	const html = template.replace("/*MAP*/", () => JSON.stringify(map).replace(/</g, "\\u003c"));
	writeFileSync(out, html);
	console.log(`wrote    ${out}`);
}
