export type FilmAffiliatePartner = "sf-anytime" | "amazon" | "apple" | "viaplay";
export type FilmAffiliateMarket = "no" | "uk" | "us" | "fr" | "pt" | "br";

export interface FilmAffiliateAgreement {
  readonly partner: FilmAffiliatePartner;
  readonly market: FilmAffiliateMarket;
  readonly status: "pending" | "approved" | "paused";
  readonly approvedOn?: string;
}

export interface FilmAffiliateLink {
  readonly filmId: string;
  readonly partner: FilmAffiliatePartner;
  readonly market: FilmAffiliateMarket;
  readonly destination: string;
  readonly trackingUrl: string;
}

// Enable only after documented approval for the specific market and website.
// These are public settings; never add account credentials or API secrets.
export const FILM_AFFILIATE_AGREEMENTS: readonly FilmAffiliateAgreement[] = [
  { partner: "sf-anytime", market: "no", status: "pending" },
  { partner: "amazon", market: "no", status: "pending" },
  { partner: "apple", market: "no", status: "pending" },
  { partner: "viaplay", market: "no", status: "pending" },
];
export const FILM_AFFILIATE_LINKS: readonly FilmAffiliateLink[] = [];

function isHttps(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function resolveFilmAffiliateLink(
  filmId: string,
  partner: FilmAffiliatePartner,
  market: FilmAffiliateMarket,
  destination: string,
  agreements: readonly FilmAffiliateAgreement[] = FILM_AFFILIATE_AGREEMENTS,
  links: readonly FilmAffiliateLink[] = FILM_AFFILIATE_LINKS,
): { readonly url: string; readonly affiliate: boolean } {
  const fallback = { url: destination, affiliate: false };
  const matches = agreements.filter(item => item.partner === partner && item.market === market);
  const agreement = matches[0];
  if (matches.length !== 1 || agreement?.status !== "approved" || !agreement.approvedOn || !/^\d{4}-\d{2}-\d{2}$/.test(agreement.approvedOn) || !Number.isFinite(Date.parse(agreement.approvedOn)) || agreement.approvedOn > new Date().toISOString().slice(0, 10) || !isHttps(destination)) return fallback;
  const candidates = links.filter(item => item.filmId === filmId && item.partner === partner && item.market === market && item.destination === destination);
  const link = candidates[0];
  if (candidates.length !== 1 || !link || !isHttps(link.trackingUrl) || link.trackingUrl === destination) return fallback;
  return { url: link.trackingUrl, affiliate: true };
}
