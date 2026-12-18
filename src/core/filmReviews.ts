import type { FilmWorkLanguage } from "./filmWorkLanguage.js";

export interface ReviewSource {
  readonly name: string;
  readonly domain: string;
}
export const reviewSources: Readonly<Record<FilmWorkLanguage, readonly ReviewSource[]>> = {
  nb: [{name:"Aftenposten",domain:"aftenposten.no"},{name:"VG",domain:"vg.no"},{name:"Dagbladet",domain:"dagbladet.no"},{name:"Dagsavisen",domain:"dagsavisen.no"},{name:"Morgenbladet",domain:"morgenbladet.no"},{name:"Filmkikk",domain:"filmkikk.no"},{name:"Bergens Tidende",domain:"bt.no"},{name:"Adresseavisen",domain:"adressa.no"},{name:"Stavanger Aftenblad",domain:"aftenbladet.no"}],
  en: [{name:"The Guardian",domain:"theguardian.com"},{name:"The New York Times",domain:"nytimes.com"},{name:"The Washington Post",domain:"washingtonpost.com"},{name:"Los Angeles Times",domain:"latimes.com"},{name:"The Times",domain:"thetimes.com"},{name:"The Telegraph",domain:"telegraph.co.uk"},{name:"RogerEbert.com",domain:"rogerebert.com"},{name:"Variety",domain:"variety.com"},{name:"The Hollywood Reporter",domain:"hollywoodreporter.com"},{name:"Sight and Sound",domain:"bfi.org.uk"},{name:"Empire",domain:"empireonline.com"}],
  fr: [{name:"Le Monde",domain:"lemonde.fr"},{name:"Le Figaro",domain:"lefigaro.fr"},{name:"Libération",domain:"liberation.fr"},{name:"Télérama",domain:"telerama.fr"},{name:"Les Inrockuptibles",domain:"lesinrocks.com"},{name:"Cahiers du cinéma",domain:"cahiersducinema.com"}],
  pt: [{name:"Público",domain:"publico.pt"},{name:"Expresso",domain:"expresso.pt"},{name:"Observador",domain:"observador.pt"},{name:"Diário de Notícias",domain:"dn.pt"},{name:"Folha de S.Paulo",domain:"folha.uol.com.br"},{name:"O Globo",domain:"oglobo.globo.com"},{name:"O Estado de S. Paulo",domain:"estadao.com.br"}],
};

export interface FilmReview {
  readonly filmTitle: string;
  readonly year: number;
  readonly language: FilmWorkLanguage;
  readonly publisher: string;
  readonly headline: string;
  readonly author: string;
  readonly published: string;
  readonly url: string;
  readonly englishSummary: string;
  readonly checkedOn: string;
}
// Only individually inspected editorial reviews; no generated article URLs.
export const filmReviews: readonly FilmReview[] = [
  {"filmTitle":"The Machinist","year":2004,"language":"nb","publisher":"Filmkikk","headline":"Guffen og forstyrrende psykologisk thriller!","author":"Pål Frostad","published":"2013-01-15","url":"https://filmkikk.no/anmeldelse.php?id=4673","englishSummary":"Frostad describes a disturbing psychological thriller and follows its gradual immersion in the protagonist's chaotic perception.","checkedOn":"2026-12-18"},
  {"filmTitle":"The Machinist","year":2004,"language":"fr","publisher":"Télérama","headline":"“The Machinist”, de Brad Anderson : notre critique","author":"Jérémie Couston","published":"2007-12-15","url":"https://www.telerama.fr/cinema/films/the-machinist%2C194120.php","englishSummary":"The publicly visible introduction highlights cryptic cultural references, including links to Nine Inch Nails and David Lynch. The remainder of the review requires a subscription; this summary covers only the visible introduction.","checkedOn":"2026-12-18"},
  {"filmTitle":"Searching","year":2018,"language":"en","publisher":"The Observer (Guardian archive)","headline":"Searching review – a hi-tech mystery without its finger on the button","author":"Simran Hans","published":"2018-09-02","url":"https://www.theguardian.com/film/2018/sep/02/searching-film-review","englishSummary":"Hans appreciates the voyeuristic effect of the screen-only format but questions the film's understanding of online habits and its uneven tone.","checkedOn":"2026-12-18"},
  {"filmTitle":"Searching","year":2018,"language":"en","publisher":"The Guardian","headline":"Searching review – satnav, CCTV and social media fuel missing daughter mystery","author":"Mike McCahill","published":"2018-08-29","url":"https://www.theguardian.com/film/2018/aug/29/searching-review-satnav-cctv-and-social-media-fuel-missing-daughter-mystery","englishSummary":"McCahill finds nuance in the use of interfaces and online identities, while arguing that the polished digital visuals limit the film's suspense.","checkedOn":"2026-12-18"},
  {filmTitle:"The Machinist",year:2004,language:"en",publisher:"RogerEbert.com",headline:"A character on thin ice",author:"Roger Ebert",published:"2004-11-18",url:"https://www.rogerebert.com/reviews/the-machinist-2004",englishSummary:"Ebert sees the film as a portrait of a troubled consciousness rather than simply a puzzle. He singles out the performance and the desaturated photography as ways of making the protagonist's subjective reality persuasive.",checkedOn:"2026-12-18"},
  {filmTitle:"The Machinist",year:2004,language:"en",publisher:"The Guardian",headline:"The Machinist",author:"Rob Mackie",published:"2005-08-05",url:"https://www.theguardian.com/film/2005/aug/05/dvdreviews",englishSummary:"Mackie praises the oppressive visual atmosphere and the way Anderson resolves the mystery without relying on extravagant effects.",checkedOn:"2026-12-18"},
];
function normalizedTitle(title: string) {
  return title.normalize("NFKC").trim().toLowerCase();
}
export function reviewsForFilm(title: string, year: number, language: FilmWorkLanguage) {
  const matching = filmReviews.filter(r => normalizedTitle(r.filmTitle) === normalizedTitle(title) && r.year === year);
  return {regional: matching.filter(r => r.language === language), english: language === "en" ? [] : matching.filter(r => r.language === "en")};
}
export function reviewDiscoveryUrl(source: ReviewSource, title: string, year: number, language: FilmWorkLanguage) {
  const term = {en:"film review",nb:"filmanmeldelse",fr:"critique film",pt:"crítica filme"}[language];
  return "https://www.google.com/search?q=" + encodeURIComponent('site:' + source.domain + ' "' + title + '" ' + year + ' ' + term);
}
