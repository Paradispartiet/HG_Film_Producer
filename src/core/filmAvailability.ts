import type { FilmAffiliateMarket, FilmAffiliatePartner } from "./filmInfoAffiliate.js";

export type FilmAvailability = {
  readonly status: "available" | "unavailable" | "unverified";
  readonly checkedOn: string;
  readonly evidenceUrl: string;
  readonly evidenceSource: "licensed-feed" | "live-provider";
  readonly evidenceMarket: FilmAffiliateMarket;
  readonly rentAvailable?: boolean;
  readonly buyAvailable?: boolean;
  readonly rentPriceNok?: number;
  readonly buyPriceNok?: number;
  readonly norwegianSubtitles?: boolean;
};

export type FilmOfferIdentity = {
  readonly filmId: string;
  readonly market: FilmAffiliateMarket;
  readonly partner: FilmAffiliatePartner;
  readonly url: string;
  readonly edition?: string;
};

export const MAX_AVAILABILITY_AGE_MS = 48 * 60 * 60 * 1000;

// The publisher must supply the SOURCE observation time, never the download time.
export function isFreshEvidence(availability: FilmAvailability | undefined, market: FilmAffiliateMarket, now = Date.now()): boolean {
  if (!availability || availability.evidenceMarket !== market) return false;
  if (availability.evidenceSource !== "licensed-feed" && availability.evidenceSource !== "live-provider") return false;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(availability.checkedOn)) return false;
  const checked = Date.parse(availability.checkedOn);
  if (!Number.isFinite(now) || !Number.isFinite(checked) || checked > now || now - checked > MAX_AVAILABILITY_AGE_MS) return false;
  try {
    const url = new URL(availability.evidenceUrl);
    return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash;
  } catch { return false; }
}

export function isCurrentFilmAvailability(availability: FilmAvailability | undefined, market: FilmAffiliateMarket, now = Date.now()): boolean {
  return availability?.status === "available" && (availability.rentAvailable === true || availability.buyAvailable === true) && isFreshEvidence(availability, market, now);
}

export function isCurrentlyUnavailable(availability: FilmAvailability | undefined, market: FilmAffiliateMarket, now = Date.now()): boolean {
  return availability?.status === "unavailable" && availability.rentAvailable === false && availability.buyAvailable === false && isFreshEvidence(availability, market, now);
}

function object(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
}
function validPrice(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

// Input is FilmWork's normalized, sanitized format, NOT the raw partner API.
// A licensed server-side adapter must establish the canonical film/edition match first.
export function readFilmAvailability(rows: readonly unknown[], offer: FilmOfferIdentity, now = Date.now()): FilmAvailability | undefined {
  const matches = rows.map(object).filter((row): row is Record<string, unknown> =>
    !!row && row.filmId === offer.filmId && row.market === offer.market && row.partner === offer.partner &&
    row.url === offer.url && row.edition === offer.edition);
  // Conflicting/duplicate observations are not safe to publish.
  if (matches.length !== 1) return undefined;
  const row = matches[0]!;
  if (row.evidenceSource !== "licensed-feed" && row.evidenceSource !== "live-provider") return undefined;
  if (typeof row.checkedOn !== "string" || typeof row.evidenceUrl !== "string" || row.evidenceMarket !== offer.market) return undefined;
  const rent = row.rentAvailable;
  const buy = row.buyAvailable;
  if (rent !== undefined && typeof rent !== "boolean" || buy !== undefined && typeof buy !== "boolean") return undefined;
  const status = rent === true || buy === true ? "available" : rent === false && buy === false ? "unavailable" : "unverified";
  if (row.status !== status || status === "unverified") return undefined;
  const result: FilmAvailability = {
    status,
    checkedOn: row.checkedOn,
    evidenceUrl: row.evidenceUrl,
    evidenceSource: row.evidenceSource,
    evidenceMarket: offer.market,
    ...(typeof rent === "boolean" ? { rentAvailable: rent } : {}),
    ...(typeof buy === "boolean" ? { buyAvailable: buy } : {}),
    ...(offer.market === "no" && row.currency === "NOK" && rent === true && validPrice(row.rentPriceNok) ? { rentPriceNok: row.rentPriceNok } : {}),
    ...(offer.market === "no" && row.currency === "NOK" && buy === true && validPrice(row.buyPriceNok) ? { buyPriceNok: row.buyPriceNok } : {}),
    ...(typeof row.norwegianSubtitles === "boolean" ? { norwegianSubtitles: row.norwegianSubtitles } : {}),
  };
  return isFreshEvidence(result, offer.market, now) ? result : undefined;
}

// Intentionally empty until an authorized publisher has been configured.
// Historical audit rows must never be copied into this snapshot.
export const FILM_AVAILABILITY_SNAPSHOT: readonly unknown[] = [];
