// Read-only exact-ID coverage audit. No network requests or availability claims.
import { readFileSync } from "node:fs";
const inventory = JSON.parse(readFileSync(new URL("../data/film/film_history_representation_coverage_v1.json", import.meta.url), "utf8"));
const registry = readFileSync(new URL("../src/core/filmInfoRegistry.ts", import.meta.url), "utf8");
const match = registry.match(/const registeredOffers: readonly RegisteredFilmOffer\[\] = (\[[\s\S]*?\n\]);/);
if (!match) throw new Error("Registered offer array not found");
const rows = JSON.parse(match[1]);
const compute = (inventory,rows)=>{const ids=new Set(inventory.scenario_reviews.map(r=>r.scenario_id));const no=rows.filter(r=>r.market==="no");const linked=new Set(no.map(r=>r.filmId));const missing=[...ids].filter(id=>!linked.has(id)).sort();return {scope:"Audited representation-core inventory; exact scenario IDs, not live offers",inventoryCount:ids.size,covered:ids.size-missing.length,missingCount:missing.length,registeredNorwegianUrls:no.length,registeredNorwegianFilmIds:linked.size,outsideInventory:[...linked].filter(id=>!ids.has(id)).sort(),missing};};
console.log(JSON.stringify(compute(inventory, rows), null, 2));
