import type { ArchiveFilm } from "./filmViewingSources.js";
import { isFullFilm } from "./filmViewingSources.js";

type SubtitleOffer = {
  readonly confirmed: boolean;
  readonly availability?: { readonly norwegianSubtitles?: boolean } | null;
  readonly norwegianSubtitlesCatalogRetrievedOn?: string;
};

/** Registered evidence only; does not guarantee playback or current subtitles. */
export function getFilmGuideSubtitleFlags(sources: readonly ArchiveFilm[], offers: readonly SubtitleOffer[]) {
  const freeSubtitles = sources.some(source => isFullFilm(source) && source.norwegianSubtitlesListed === true);
  const paidSubtitles = offers.some(offer => {
    const current = offer.confirmed ? offer.availability?.norwegianSubtitles : undefined;
    return current === undefined ? Boolean(offer.norwegianSubtitlesCatalogRetrievedOn) : current;
  });
  return { freeSubtitles, subtitles: freeSubtitles || paidSubtitles };
}
