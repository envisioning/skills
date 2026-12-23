#!/usr/bin/env node
// Finds technologies in Envisioning's open library and turns the ones you pick into map items.
// No key and no dependencies. Data: CC BY 4.0, credit Envisioning.
//   node library.mjs hubs
//   node library.mjs find [words...] [--hub grid] [--min 4] [--max 9]
//   node library.mjs items <key> [<key>...]      keys come from the first column of `find`
const SITE = "https://www.envisioning.com";
const [command, ...rest] = process.argv.slice(2);
const flags = {};
const words = [];
for (let i = 0; i < rest.length; i++) rest[i].startsWith("--") ? (flags[rest[i].slice(2)] = rest[++i]) : words.push(rest[i]);

async function get(path) {
	const res = await fetch(SITE + path);
	if (!res.ok) throw new Error(`${res.status} for ${SITE + path}`);
	return res;
}
/** Every entry of one hub, or of all hubs. */
async function entries(hub) {
	const all = [];
	for (let offset = 0; ; offset += 200) {
		const page = await (await get(`/api/research/technologies?fields=full&limit=200&offset=${offset}${hub ? `&project=${encodeURIComponent(hub)}` : ""}`)).json();
		all.push(...page.items);
		if (!page.items.length || all.length >= page.total) return all;
	}
}

const slugOf = (title) => title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** Hub entries that already have a page of their own go under that page's key, so each one shows once. */
async function rows(hub) {
	const json = (path) => get(path).then((r) => r.json());
	const [open, graph, hubEntries] = await Promise.all([json("/api/public/technologies"), json("/api/public/graph"), entries(hub)]);
	const definition = new Map(graph.nodes.map((n) => [n.slug, n.definition]));
	const out = new Map();
	/* A regional entry (its id has "__") describes one country, so the general one goes first. */
	const general = (e) => !e.id.includes("__");
	for (const e of hubEntries.sort((a, b) => general(b) - general(a))) {
		const slug = [e.permalink.split("/").pop(), e.id, slugOf(e.title), slugOf(e.title.replace(/\(.*?\)/g, ""))].find((x) => open.technologies[x]);
		const key = slug ?? `${e.projectSlug}/${e.id}`;
		const tech = slug && open.technologies[slug];
		if (!out.has(key)) out.set(key, { key, trl: tech?.trl ?? e.trl?.value ?? null, title: tech?.title ?? e.title, summary: (tech && !general(e) && definition.get(slug)) || e.summary || "", date: tech?.as_of ?? e.asOf, url: tech?.url ?? e.permalink.replace("https://envisioning.com", SITE) });
	}
	return out;
}

async function find() {
	const hit = [...(await rows(flags.hub)).values()].filter((r) => {
		const text = ` ${r.title} ${r.summary}`.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ");
		return words.every((w) => text.includes(` ${w.toLowerCase()}`)) && r.trl >= (flags.min ?? 1) && r.trl <= (flags.max ?? 9);
	});
	for (const r of hit.sort((a, b) => b.trl - a.trl || a.title.localeCompare(b.title))) console.log(`${r.key}\t${r.trl}\t${r.title}\t${r.summary}`);
	console.error(`${hit.length} technologies: key, readiness, title, summary`);
}

async function pick(keys) {
	const all = await rows();
	const missing = keys.filter((k) => !all.has(k));
	if (missing.length) throw new Error(`not in the library: ${missing.join(", ")}. Copy the key from the first column of find`);
	return keys.map((key) => {
		const r = all.get(key);
		return {
			id: key.replace("/", "-"), title: r.title, summary: r.summary, sector: "", readiness: r.trl, score: null, why: "", next: "", url: r.url,
			sources: [{ url: r.url, title: "Envisioning", date: r.date ?? `read ${new Date().toISOString().slice(0, 10)}` }],
		};
	});
}

if (command === "hubs") {
	const count = Object.groupBy(await entries(), (e) => `${e.projectSlug}\t${e.projectTitle ?? e.projectSlug}`);
	for (const [hub, own] of Object.entries(count).sort()) console.log(`${hub}\t${own.length}`);
}
else if (command === "find") await find();
else if (command === "items" && words.length) console.log(JSON.stringify(await pick(words), null, 2));
else {
	console.error("usage: node library.mjs hubs | find [words] [--hub h] [--min n] [--max n] | items <key> ...");
	process.exit(2);
}
