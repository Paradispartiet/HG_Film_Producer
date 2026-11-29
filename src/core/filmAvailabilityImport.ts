import { readFilmAvailability, type FilmAvailability, type FilmOfferIdentity } from "./filmAvailability.js";
import { registeredOffers } from "./filmInfoRegistry.js";

export type PublicFilmObservation = FilmOfferIdentity & FilmAvailability & { readonly currency?: "NOK" };
export type FilmImportReport = {
  readonly inputRows: number;
  readonly registeredOffers: number;
  readonly accepted: number;
  readonly omittedOffers: number;
  readonly snapshot: readonly PublicFilmObservation[];
};

// This accepts normalized observations from an authorized adapter only.
// It does not fetch, license, or verify a provider's underlying statements.
export function prepareFilmAvailabilitySnapshot(input: unknown, now = Date.now(), offers: readonly FilmOfferIdentity[] = registeredOffers): FilmImportReport {
  if (!Array.isArray(input)) throw new TypeError("Expected an array of normalized film observations");
  if (!Number.isFinite(now)) throw new TypeError("Invalid import timestamp");
  const snapshot: PublicFilmObservation[] = [];
  const seen = new Set<string>();
  for (const offer of offers) {
    const key = JSON.stringify([offer.filmId, offer.market, offer.partner, offer.url, offer.edition]);
    if (seen.has(key)) continue;
    seen.add(key);
    const availability = readFilmAvailability(input, offer, now);
    if (!availability) continue;
    snapshot.push({
      filmId: offer.filmId, market: offer.market, partner: offer.partner, url: offer.url,
      ...(offer.edition !== undefined ? { edition: offer.edition } : {}),
      ...availability,
      ...(availability.rentPriceNok !== undefined || availability.buyPriceNok !== undefined ? { currency: "NOK" as const } : {}),
    });
  }
  return { inputRows: input.length, registeredOffers: seen.size, accepted: snapshot.length, omittedOffers: seen.size - snapshot.length, snapshot };
}
