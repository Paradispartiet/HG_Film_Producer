import type { ArchiveFilm } from "./filmViewingSources.js";
import { isFullFilm } from "./filmViewingSources.js";
import { isRegisteredDirectPaidSource } from "./filmViewingCoverage.js";

type SubtitleOffer = {
  readonly confirmed: boolean;
  readonly availability?: { readonly norwegianSubtitles?: boolean } | null | undefined;
  readonly norwegianSubtitlesCatalogRetrievedOn?: string;
};

// Provider-wide policy, not a title-specific subtitle observation.
export const FILMOTEKET_SUBTITLE_POLICY = {
  url: "https://norgesfilm.no/filmoteket/",
  reviewedOn: "2026-12-09",
} as const;

export function getFreeSubtitleEvidence(source: ArchiveFilm): "title" | "provider-policy" | undefined {
  if (!isFullFilm(source) || source.norwegianSubtitlesListed === false) return undefined;
  if (source.norwegianSubtitlesListed === true) return "title";
  if (source.provider === "Filmoteket" && source.market === "no" && source.kind === "library") {
    try {
      const url = new URL(source.url);
      if (url.protocol === "https:" && url.hostname === "filmoteket.no" && !url.username && !url.password && /^\/film\/\d+\/?$/.test(url.pathname)) return "provider-policy";
    } catch { /* Invalid URL is not evidence. */ }
  }
  return undefined;
}

/** Registered evidence only; does not guarantee playback or current subtitles. */
export function getFilmGuideSubtitleFlags(sources: readonly ArchiveFilm[], offers: readonly SubtitleOffer[]) {
  const freeSubtitles = sources.some(source => getFreeSubtitleEvidence(source) !== undefined);
  const paidSubtitles = offers.some(offer => {
    const current = offer.confirmed ? offer.availability?.norwegianSubtitles : undefined;
    return current === undefined ? Boolean(offer.norwegianSubtitlesCatalogRetrievedOn) : current;
  });
  const subscriptionSubtitles = sources.some(source => source.access === "subscription" && !source.catalogueOnly && source.kind === "official" && source.norwegianSubtitlesListed === true);
  const directPaidSubtitles = sources.some(source => isRegisteredDirectPaidSource(source) && source.norwegianSubtitlesListed === true);
  return { freeSubtitles, subtitles: freeSubtitles || paidSubtitles || subscriptionSubtitles || directPaidSubtitles };
}
