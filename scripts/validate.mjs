/** Dependency-free validator for data/schedules.json (CI runs on every push). */
import { readFileSync } from "node:fs";

const d = JSON.parse(readFileSync(new URL("../data/schedules.json", import.meta.url), "utf8"));
const errors = [];
const err = (m) => errors.push(m);
const SPECIES = new Set(["dog", "cat", "rabbit", "ferret"]);
const TYPES = new Set(["helminths", "fleas", "ticks", "fleas-ticks", "heartworm", "ear-mites", "lungworm", "coccidia", "fly-strike"]);
const CATS = new Set(["routine", "seasonal", "risk-based"]);
const STAGES = new Set(["puppy", "kitten", "young", "adult", "pregnant", "all"]);
const biLang = (o, at, field, minLen = 0) => {
	for (const lang of ["en", "ru"]) {
		const v = o?.[field]?.[lang];
		if (typeof v !== "string" || v.length < minLen) err(`${at}: ${field}.${lang} missing/short`);
	}
};

if (d.meta?.license !== "CC-BY-4.0") err("meta.license must be CC-BY-4.0");
const ids = new Set();
const DOSE_RE = /\d+\s*(mg|мг|ml|мл)\b|мг\/кг|mg\/kg/i;
for (const it of d.schedules ?? []) {
	const at = `schedule "${it.id ?? "?"}"`;
	if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.id ?? "")) err(`${at}: bad id`);
	if (ids.has(it.id)) err(`${at}: duplicate id`); ids.add(it.id);
	if (!SPECIES.has(it.species)) err(`${at}: bad species "${it.species}"`);
	if (!TYPES.has(it.parasite?.type)) err(`${at}: bad parasite.type "${it.parasite?.type}"`);
	if (!CATS.has(it.category)) err(`${at}: bad category`);
	if (!STAGES.has(it.life_stage)) err(`${at}: bad life_stage`);
	for (const lang of ["en", "ru"]) if (!it.parasite?.[lang]) err(`${at}: parasite.${lang} missing`);
	if (!it.schedule?.interval) err(`${at}: schedule.interval missing`);
	biLang(it, at, "why", 15);
	biLang(it, at, "notes", 20);
	if (!Array.isArray(it.sources) || !it.sources.length) err(`${at}: sources required`);
	// жёсткое правило датасета: никаких дозировок
	const flat = JSON.stringify(it);
	if (DOSE_RE.test(flat)) err(`${at}: looks like a DOSE mentioned — forbidden`);
}
if ((d.schedules ?? []).length < 25) err(`only ${(d.schedules ?? []).length} schedules (<25)`);

if (d.meta?.changelog?.at(-1)?.version !== d.meta?.version) err("meta.changelog: last entry must describe meta.version");

if (errors.length) {
	console.error("FAILED:\n" + errors.map((e) => "  - " + e).join("\n"));
	process.exit(1);
}
console.log(`OK: ${d.schedules.length} schedules`);
