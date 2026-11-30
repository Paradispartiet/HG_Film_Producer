import { checkFilmAvailabilityFeed } from "./film-availability-feed-check.mjs";
try { console.log(JSON.stringify(await checkFilmAvailabilityFeed())); }
catch { console.error("Film availability validation failed. No data published."); process.exitCode = 1; }
