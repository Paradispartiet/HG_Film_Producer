import type { ArchiveFilm } from "./filmViewingSources.js";
import { isFullFilm } from "./filmViewingSources.js";

/** Registered routes, not proof of playback. Paid count is the number of market-filtered direct offers. */
export function getFilmViewingCoverage(sources: readonly ArchiveFilm[], paidOfferCount: number) {
  const free = sources.some(isFullFilm);
  const paid = paidOfferCount > 0;
  const subscription = sources.some(source => source.access === "subscription" && !source.catalogueOnly && source.kind === "official");
  const hasRoute = free || paid || subscription;
  const hasReference = sources.length > 0 || paid;
  return { free, paid, subscription, hasRoute, hasReference, withoutViewing: !hasRoute, referenceOnly: hasReference && !hasRoute };
}
