#!/usr/bin/env node
// Makes one zip per skill, for apps that take a skill as an upload. Each zip works on its own:
// the shared files a skill links to are copied into its folder and the links are rewritten.
// Usage: node scripts/pack.mjs [out-folder]
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const out = resolve(process.argv[2] ?? join(root, "dist"));
rmSync(out, { recursive: true, force: true });
const names = readdirSync(join(root, "skills")).filter((name) => existsSync(join(root, "skills", name, "SKILL.md")));
const broken = [];
for (const name of names) {
	const folder = join(out, name);
	mkdirSync(folder, { recursive: true });
	cpSync(join(root, "skills", name), folder, { recursive: true });
	let text = readFileSync(join(folder, "SKILL.md"), "utf8");
	if (text.includes("../../core/")) cpSync(join(root, "core"), join(folder, "core"), { recursive: true });
	for (const [, script] of text.matchAll(/\.\.\/technology-map\/scripts\/([\w-]+\.mjs)/g)) cpSync(join(root, "skills/technology-map/scripts", script), join(folder, "scripts", script));
	text = text
		.replaceAll("../../core/", "core/")
		.replaceAll("../technology-map/scripts/", "scripts/")
		.replaceAll("../../examples/", "https://github.com/envisioning/skills/tree/main/examples/");
	if (text.includes("../")) broken.push(name);
	writeFileSync(join(folder, "SKILL.md"), text);
	execFileSync("zip", ["-qr", `${name}.zip`, name], { cwd: out });
	rmSync(folder, { recursive: true });
}
if (broken.length) {
	console.error(`links outside the folder are left in: ${broken.join(", ")}`);
	process.exit(1);
}
console.log(`${names.length} skills packed in ${out}`);
