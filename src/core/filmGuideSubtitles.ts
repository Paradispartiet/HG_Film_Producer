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
  // No spoken dialogue is not evidence of a Norwegian subtitle track.
  if (source.dialogueFree === true) return undefined;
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

/** Separate edition-level evidence from subtitle policy and from online entitlement. */
export function getFilmGuideLanguageFlags(sources: readonly ArchiveFilm[]) {
  const evidenced = sources.map(source => ({ source, ...getEditionLanguageEvidence(source) }));
  const online = evidenced.filter(({ source }) => isFullFilm(source) || isRegisteredDirectPaidSource(source) || (source.kind === "official" && source.access === "subscription" && !source.catalogueOnly));
  const norwegian = (language: string) => ["no","nb","nn"].includes(language);
  return {
    dialogueFree: online.some(entry => entry.dialogueFree),
    freeDialogueFree: online.some(entry => isFullFilm(entry.source) && entry.dialogueFree),
    intertitles: evidenced.some(entry => entry.intertitleLanguages.length > 0),
    norwegianIntertitles: evidenced.some(entry => entry.intertitleLanguages.some(norwegian)),
    freeNorwegianIntertitles: online.some(entry => isFullFilm(entry.source) && entry.intertitleLanguages.some(norwegian)),
  };
}

/** Edition-level catalogue metadata only: language fields never imply a subtitle track. */
export function getEditionLanguageEvidence(source: ArchiveFilm) {
  const empty = { dialogueFree: false, catalogueLanguages: [] as string[], intertitleLanguages: [] as string[] };
  if (!source.languageEvidenceUrl || source.kind === "excerpt") return empty;
  try {
    const url = new URL(source.languageEvidenceUrl);
    if (url.protocol !== "https:" || url.username || url.password) return empty;
  } catch { return empty; }
  const codes = (values: readonly string[] | undefined) => [...new Set((values ?? []).filter(value => /^[a-z]{2,3}$/.test(value)))];
  return { dialogueFree: source.dialogueFree === true, catalogueLanguages: codes(source.catalogueLanguages), intertitleLanguages: codes(source.intertitleLanguages) };
}

/** Do not label an unavailable catalogue entry as an active rental or subscription. */
export function getViewingSourceLabelKey(source: ArchiveFilm) {
  if (source.catalogueOnly && (!source.access || source.access === "paid" || source.access === "subscription")) {
    return source.kind === "library" ? "catalogueOnly" : "catalogueOffer";
  }
  return source.access ?? source.kind ?? "archive";
}

/** Historical audio metadata for registered provider offers. Never implies current availability. */
export function getOfferCatalogueLanguages(offer: { readonly catalogueLanguages?: readonly string[]; readonly languageEvidenceUrl?: string }) {
  if (!offer.languageEvidenceUrl) return [];
  try {
    const url = new URL(offer.languageEvidenceUrl);
    if (url.protocol !== "https:" || url.username || url.password) return [];
  } catch { return []; }
  return [...new Set((offer.catalogueLanguages ?? []).filter(code => /^[a-z]{2,3}$/.test(code)))];
}

/** Paid offers may contribute catalogue language but never free-edition language. */
export function getFilmGuideCatalogueLanguages(sources: readonly ArchiveFilm[], offers: readonly { readonly catalogueLanguages?: readonly string[]; readonly languageEvidenceUrl?: string }[] = []) {
  const normalize = (codes: readonly string[]) => [...new Set(codes.map(code => ["nb", "nn"].includes(code) ? "no" : code))].sort();
  const collect = (entries: readonly ArchiveFilm[]) => entries.flatMap(source => getEditionLanguageEvidence(source).catalogueLanguages);
  return { catalogueLanguages: normalize([...collect(sources), ...offers.flatMap(getOfferCatalogueLanguages)]), freeCatalogueLanguages: normalize(collect(sources.filter(isFullFilm))) };
}
