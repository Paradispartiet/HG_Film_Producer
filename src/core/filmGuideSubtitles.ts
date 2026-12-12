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
  const evidenced = sources.filter(source => source.languageEvidenceUrl && source.kind !== "excerpt");
  const online = evidenced.filter(source => isFullFilm(source) || isRegisteredDirectPaidSource(source) || (source.kind === "official" && source.access === "subscription" && !source.catalogueOnly));
  return {
    dialogueFree: online.some(source => source.dialogueFree === true),
    freeDialogueFree: online.some(source => isFullFilm(source) && source.dialogueFree === true),
    intertitles: evidenced.some(source => (source.intertitleLanguages?.length ?? 0) > 0),
    norwegianIntertitles: evidenced.some(source => source.intertitleLanguages?.some(language => ["no","nb","nn"].includes(language))),
    freeNorwegianIntertitles: online.some(source => isFullFilm(source) && source.intertitleLanguages?.some(language => ["no","nb","nn"].includes(language))),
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

/** Film-language filters use the same edition for the language and its free route. */
export function getFilmGuideCatalogueLanguages(sources: readonly ArchiveFilm[]) {
  const collect = (entries: readonly ArchiveFilm[]) => [...new Set(entries.flatMap(source =>
    getEditionLanguageEvidence(source).catalogueLanguages.map(code => ["nb", "nn"].includes(code) ? "no" : code)
  ))].sort();
  return { catalogueLanguages: collect(sources), freeCatalogueLanguages: collect(sources.filter(isFullFilm)) };
}
