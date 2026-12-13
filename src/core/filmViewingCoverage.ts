import type { ArchiveFilm } from "./filmViewingSources.js";
import { isFullFilm } from "./filmViewingSources.js";

/** Market-filtered official paid sources require explicit territorial evidence. */
export function isRegisteredDirectPaidSource(source: ArchiveFilm) {
  return source.access === "paid" && source.kind === "official" && !source.catalogueOnly && source.market !== undefined;
}

/** Registered routes, not proof of playback. Paid count is the number of market-filtered affiliate offers. */
export function getFilmViewingCoverage(sources: readonly ArchiveFilm[], paidOfferCount: number) {
  const free = sources.some(isFullFilm);
  const paid = paidOfferCount > 0 || sources.some(isRegisteredDirectPaidSource);
  const subscription = sources.some(source => source.access === "subscription" && !source.catalogueOnly && source.kind === "official");
  const hasRoute = free || paid || subscription;
  const hasReference = sources.length > 0 || paid;
  return { free, paid, subscription, hasRoute, hasReference, withoutViewing: !hasRoute, referenceOnly: hasReference && !hasRoute };
}
