import type { FilmWorkLanguage } from "./filmWorkLanguage.js";

export interface ReviewSource {
  readonly name: string;
  readonly domain: string;
}
export const reviewSources: Readonly<Record<FilmWorkLanguage, readonly ReviewSource[]>> = {
  nb: [{name:"Aftenposten",domain:"aftenposten.no"},{name:"VG",domain:"vg.no"},{name:"Dagbladet",domain:"dagbladet.no"},{name:"Dagsavisen",domain:"dagsavisen.no"},{name:"Morgenbladet",domain:"morgenbladet.no"},{name:"Filmkikk",domain:"filmkikk.no"},{name:"Bergens Tidende",domain:"bt.no"},{name:"Adresseavisen",domain:"adressa.no"},{name:"Stavanger Aftenblad",domain:"aftenbladet.no"}],
  en: [{name:"The Guardian",domain:"theguardian.com"},{name:"The New York Times",domain:"nytimes.com"},{name:"The Washington Post",domain:"washingtonpost.com"},{name:"Los Angeles Times",domain:"latimes.com"},{name:"The Times",domain:"thetimes.com"},{name:"The Telegraph",domain:"telegraph.co.uk"},{name:"RogerEbert.com",domain:"rogerebert.com"},{name:"Variety",domain:"variety.com"},{name:"The Hollywood Reporter",domain:"hollywoodreporter.com"},{name:"Sight and Sound",domain:"bfi.org.uk"},{name:"Empire",domain:"empireonline.com"}],
  fr: [{name:"Le Monde",domain:"lemonde.fr"},{name:"Le Figaro",domain:"lefigaro.fr"},{name:"Libération",domain:"liberation.fr"},{name:"Télérama",domain:"telerama.fr"},{name:"Les Inrockuptibles",domain:"lesinrocks.com"},{name:"Cahiers du cinéma",domain:"cahiersducinema.com"}],
  pt: [{name:"Público",domain:"publico.pt"},{name:"Expresso",domain:"expresso.pt"},{name:"Observador",domain:"observador.pt"},{name:"Diário de Notícias",domain:"dn.pt"},{name:"Folha de S.Paulo",domain:"folha.uol.com.br"},{name:"O Globo",domain:"oglobo.globo.com"},{name:"O Estado de S. Paulo",domain:"estadao.com.br"},{name:"Jornal do Brasil",domain:"jb.com.br"}],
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
  {"filmTitle":"The Machinist","year":2004,"language":"nb","publisher":"Filmkikk","headline":"Krype-innunder-huden-faktor","author":"Kristine Oseth Gustavsen","published":"2009-12-29","url":"https://filmkikk.no/anmeldelse.php?id=223","englishSummary":"Gustavsen praises the muted colors, ominous score, understated visual hints and the satisfying resolution of the film's psychological mystery.","checkedOn":"2026-12-20"},
  {"filmTitle":"Searching","year":2018,"language":"nb","publisher":"Barnevakten","headline":"Searching","author":"Rune H. Rasmussen","published":"2018-09-13","url":"https://www.barnevakten.no/film/searching/","englishSummary":"This family-oriented review admires the tension achieved entirely through screen images and considers the film useful for discussing digital literacy.","checkedOn":"2026-12-20"},
  {"filmTitle":"Searching","year":2018,"language":"pt","publisher":"Jornal do Brasil","headline":"Quem procura acha...: confira crítica de 'Buscando...'","author":"Tom Leão","published":"2018-09-20","url":"https://www.jb.com.br/cultura/2018/09/7947-quem-procura-acha---confira-critica-de-buscando.html","englishSummary":"Leão argues that Chaganty makes the unusual visual format engaging and turns a familiar premise into a timely suspense film with an effective twist.","checkedOn":"2026-12-20"},
  {"filmTitle":"The Machinist","year":2004,"language":"pt","publisher":"Cinema com Rapadura","headline":"Operário, O","author":"Cinema com Rapadura Team","published":"2005-07-31","url":"https://cinemacomrapadura.com.br/criticas/82999/operario-o-2004-82999/","englishSummary":"The review connects Anderson's depiction of guilt and psychological deterioration to Dostoevsky, German expressionism and David Lynch.","checkedOn":"2026-12-20"},
  {"filmTitle":"Pulse","year":2001,"language":"fr","publisher":"Le Monde","headline":"\"Kairo\" : l’angoisse venue d’ailleurs","author":"Le Monde","published":"2001-05-12","url":"https://www.lemonde.fr/archives/article/2001/05/12/kairo-l-angoisse-venue-d-ailleurs_182734_1819218.html","englishSummary":"The available opening presents Kurosawa's film as a poetic account of isolation in the internet era and notes the restrained humor of its characterizations. The publisher marks the article as subscriber-only.","checkedOn":"2026-12-20"},
  {"filmTitle":"Unfriended","year":2014,"language":"fr","publisher":"Le Monde","headline":"« Unfriended » : l’horreur par ordinateur","author":"Jean-François Rauger","published":"2015-06-22","url":"https://www.lemonde.fr/cinema/article/2015/06/23/unfriended-l-horreur-par-ordinateur_4659872_3476.html","englishSummary":"Rauger commends the film's screen-based narrative experiment and its reflection on the uncertain boundary between online and physical reality. The publisher marks the article as subscriber-only.","checkedOn":"2026-12-20"},
  {"filmTitle":"Unfriended","year":2014,"language":"pt","publisher":"Jornalismo Júnior","headline":"Amizade Desfeita: Cyberterror que não dá medo","author":"Bianca Kirklewski","published":"2015-11-12","url":"https://jornalismojunior.com.br/amizade-desfeita-cyberterror-que-nao-da-medo/","englishSummary":"Kirklewski finds the desktop-only storytelling interesting but criticizes the exaggerated interpersonal drama and dependence on abrupt sound-based scares.","checkedOn":"2026-12-20"},
  {"filmTitle":"Searching","year":2018,"language":"en","publisher":"RogerEbert.com","headline":"Searching","author":"Christy Lemire","published":"2018-08-24","url":"https://www.rogerebert.com/reviews/searching-2018","englishSummary":"Lemire praises the emotional foundation and clever screen-based storytelling, while finding the final shifts in viewpoint less focused.","checkedOn":"2026-12-18"},
  {"filmTitle":"Pulse","year":2001,"language":"en","publisher":"Los Angeles Times","headline":"Horror in a strong and steady ‘Pulse’","author":"Carina Chocano","published":"2005-11-18","url":"https://www.latimes.com/archives/la-xpm-2005-nov-18-et-pulse18-story.html","englishSummary":"Chocano reads Kurosawa's unsettling ghost story as a meditation on technologically mediated isolation.","checkedOn":"2026-12-18"},
  {"filmTitle":"Profile","year":2018,"language":"en","publisher":"RogerEbert.com","headline":"Profile","author":"Glenn Kenny","published":"2021-05-14","url":"https://www.rogerebert.com/reviews/profile-movie-review-2021","englishSummary":"Kenny criticizes the screen-bound format, characterization and simplistic treatment of the subject; the review covers the 2021 release of Bekmambetov's film.","checkedOn":"2026-12-18"},
  {"filmTitle":"Timecode","year":2000,"language":"en","publisher":"RogerEbert.com","headline":"Time Code","author":"Roger Ebert","published":"2000-04-28","url":"https://www.rogerebert.com/reviews/time-code-2000","englishSummary":"Ebert recommends the ambitious four-screen experiment while questioning whether the simultaneous presentation obscures the performances and story.","checkedOn":"2026-12-18"},
  {"filmTitle":"Waking Life","year":2001,"language":"en","publisher":"RogerEbert.com","headline":"Waking Life","author":"Roger Ebert","published":"2001-10-19","url":"https://www.rogerebert.com/reviews/waking-life-2001","englishSummary":"Ebert celebrates the interplay of philosophical conversation and animated imagery, praising its vitality and openness to questioning.","checkedOn":"2026-12-18"},
  {"filmTitle":"Host","year":2020,"language":"en","publisher":"The Guardian","headline":"Host review – surprisingly effective Zoom-based horror","author":"Benjamin Lee","published":"2020-07-31","url":"https://www.theguardian.com/film/2020/jul/31/host-film-review-zoom-seance-shudder-rob-savage","englishSummary":"Lee credits convincing performances, inventive remote filmmaking and a short running time for the effectiveness of the scares.","checkedOn":"2026-12-18"},
  {"filmTitle":"Host","year":2020,"language":"en","publisher":"RogerEbert.com","headline":"Host","author":"Simon Abrams","published":"2020-07-30","url":"https://www.rogerebert.com/reviews/host-movie-review-2020","englishSummary":"Abrams finds the film modest but entertaining, praising its practical effects and restrained treatment of pandemic life.","checkedOn":"2026-12-18"},
  {"filmTitle":"Unfriended","year":2014,"language":"en","publisher":"The Guardian","headline":"Unfriended review – cyberbullying Skype tale rings too true","author":"Peter Bradshaw","published":"2015-04-30","url":"https://www.theguardian.com/film/2015/apr/30/unfriended-review-chilling-cyberbulling-tale-skype","englishSummary":"Bradshaw argues that the computer-screen format captures contemporary online life and creates an unsettling effect when projected in cinemas.","checkedOn":"2026-12-18"},
  {"filmTitle":"Unfriended","year":2014,"language":"en","publisher":"The Observer (Guardian archive)","headline":"Unfriended review: a Blair Witch for the broadband era","author":"Mark Kermode","published":"2015-05-03","url":"https://www.theguardian.com/film/2015/may/03/unfriended-review-mark-kermode-blair-witch-for-the-broadband-generation","englishSummary":"Kermode praises the commitment to a single-screen perspective, the editing and the film's understanding of digitally mediated relationships.","checkedOn":"2026-12-18"},
  {"filmTitle":"Unfriended","year":2014,"language":"en","publisher":"RogerEbert.com","headline":"Unfriended","author":"Mark Dujsik","published":"2015-04-17","url":"https://www.rogerebert.com/reviews/unfriended-2015","englishSummary":"Dujsik finds the formal experiment intriguing but argues that unsympathetic characters and repetitive screen interactions undermine suspense.","checkedOn":"2026-12-18"},
  {"filmTitle":"Searching","year":2018,"language":"fr","publisher":"Le Figaro","headline":"Searching-Portée disparue, thriller numérique malin","author":"Constance Jamet","published":"2018-09-12","url":"https://www.lefigaro.fr/cinema/2018/09/12/03002-20180912ARTFIG00020--searching-portee-disparue-thriller-numerique-malin.php","englishSummary":"The visible review praises the inventive use of connected screens and highlights the unusually extensive editing and visual design process.","checkedOn":"2026-12-18"},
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
// Distribution titles are for discovery only, never for matching verified records.
// Key includes the Atlas production/festival year, not the regional release date.
const reviewTitleAliases: Readonly<Record<string, Partial<Record<FilmWorkLanguage, readonly string[]>>>> = {
  "the machinist:2004": {nb:["Maskinisten"],pt:["O Maquinista","O Operário"]},
  "searching:2018": {fr:["Searching – Portée disparue"],pt:["Pesquisa Obsessiva","Buscando"]},
  "pulse:2001": {fr:["Kairo","Kaïro"],en:["Kairo"]},
  "unfriended:2014": {pt:["Amizade Desfeita"]},
  "host:2020": {pt:["Cuidado Com Quem Chama"]},
};
export function reviewDiscoveryTitles(title: string, year: number, language: FilmWorkLanguage): readonly string[] {
  const aliases = reviewTitleAliases[normalizedTitle(title) + ":" + year]?.[language] ?? [];
  const titles = [title.trim(), ...aliases].filter(Boolean);
  return titles.filter((value, index) => titles.findIndex(candidate => normalizedTitle(candidate) === normalizedTitle(value)) === index);
}
export function reviewDiscoveryUrl(source: ReviewSource, title: string, year: number, language: FilmWorkLanguage) {
  const term = {en:"film review",nb:"filmanmeldelse",fr:"critique film",pt:"crítica filme"}[language];
  const phrases = reviewDiscoveryTitles(title,year,language).map(value => '"' + value.replaceAll('"', '') + '"');
  const titleQuery = phrases.length > 1 ? '(' + phrases.join(' OR ') + ')' : phrases.join('');
  return "https://www.google.com/search?q=" + encodeURIComponent('site:' + source.domain + ' ' + titleQuery + ' ' + year + ' ' + term);
}
