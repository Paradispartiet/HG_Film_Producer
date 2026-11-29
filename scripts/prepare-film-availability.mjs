// Offline preparation only: never modifies the repository or fetches provider data.
import { readFile } from "node:fs/promises";
import { prepareFilmAvailabilitySnapshot } from "../dist/core/filmAvailabilityImport.js";
const path = process.argv[2];
if (!path || process.argv.length !== 3) {
  console.error("Usage: node scripts/prepare-film-availability.mjs <normalized-authorized-input.json>");
  process.exitCode = 1;
} else {
  try {
    const report = prepareFilmAvailabilitySnapshot(JSON.parse(await readFile(path,"utf8")));
    console.error(JSON.stringify({ inputRows: report.inputRows, registeredOffers: report.registeredOffers, accepted: report.accepted, omittedOffers: report.omittedOffers }));
    console.log(JSON.stringify(report.snapshot,null,2));
  } catch {
    console.error("Film availability import failed. No snapshot published.");
    process.exitCode = 1;
  }
}
