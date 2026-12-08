# FilmInfo 9.11 — free-route verification queue (2026-12-07)

These eight films have exact scenario IDs in the atlas and no current entry in the viewing registry. This is a research queue, not a published availability list. No count promotions until a direct title-specific provider link and adequate territorial evidence are established.

| Scenario ID | Reported route | Evidence and limitation |
|---|---|---|
| scenario_paterson_2016 | Cineast / Pluto TV | https://www.playpilot.com/no/movie/paterson/ and https://streampassport.com/movie/paterson-2016/no ; both PlayPilot outbound links failed in audit. |
| scenario_midnight_in_paris_2011 | Pluto TV / Cineast | https://sofatid.no/t/film/59436 ; Pluto reported free, direct provider title URL unresolved. |
| scenario_cold_war_2018 | Pluto TV | https://streampassport.com/service/pluto-tv/no ; title-specific provider link unresolved. |
| scenario_i_daniel_blake_2016 | Pluto TV | https://filmsok.no/pa/pluto-tv/ and https://streampassport.com/service/pluto-tv/no ; title-specific provider link unresolved. |
| scenario_wings_of_desire_1987 | Pluto TV | https://streampassport.com/service/pluto-tv/no ; title-specific provider link unresolved. |
| scenario_cafe_society_2016 | Pluto TV | https://streampassport.com/service/pluto-tv/no ; title-specific provider link unresolved. |
| scenario_dogtooth_2009 | Cineast | https://semerfilm.no/movie/38810 reports library access; exact loan link unresolved. Paid fallback https://www.sfanytime.com/no/movie/dogtooth- lists Norwegian subtitles, from NOK 49; no free playback implication. |
| scenario_the_host_2006 | Plex (UK) | https://watch.plex.tv/en-GB/movie/the-host-2006 explicitly says Watch Free; Norwegian title URL failed to load. UK access does not establish Norway access. |

## Territorial false positive

The Norwegian-language Plex title page https://watch.plex.tv/no/movie/the-guilty-2018 displayed prices in CHF and no verified free offer. Locale path alone must not be treated as Norwegian entitlement. The Plex FAQ https://watch.plex.tv/no/on-demand?origin=marketing&plex_utm=1 explicitly describes country-dependent licensing.

## Registry status

310 rows; 218 registered scenario-linked free routes; 193 distinct free scenario IDs; zero duplicate URLs. No registry changes in this audit. 32 routes to milestone; seven distinct films to 200. Actual playback not tested.

## 9.12 — corroboration and direct-link retry (2026-12-07)

- Paterson: https://semerfilm.no/movie/370755 lists Cineasterna (free) and Pluto TV (ads); https://streampassport.com/movie/paterson-2016/no also lists both. PlayPilot's two outbound links were retried and inaccessible. Paid fallback https://viaplay.no/store/paterson-2016 explicitly lists Norwegian subtitles, rental 49 NOK, purchase 99 NOK; actual rental not attempted.
- Dogtooth: https://web.playpilot.com/no/movie/dogtooth-pptitA7/ and https://semerfilm.no/movie/38810 corroborate Cineast/Cineasterna. PlayPilot outbound link was inaccessible; VG https://tvguide.vg.no/program/dogtooth only lists paid SF Anytime. Do not promote to direct loan until verified.
- The Host: https://watch.plex.tv/en-GB/movie/the-host-2006 still shows Watch Free in UK. No Norwegian offer confirmed.
- The Last Laugh: https://sofatid.no/t/film/5991 reports JustWatch TV Beta but not free, while https://europeanscreen.com/titles/the-last-laugh/ lists free offers in several countries. Exact Norwegian JustWatch URL could not be loaded. No promotion.
- The Phantom Carriage: https://www.justwatch.com/uk/movie/the-phantom-carriage and US listing confirm foreign free offers, not Norway. Norwegian JustWatch title pages inaccessible. Nitrate uses the same Internet Archive item already registered; not an independent copy.
- The Lives of Others: https://sofatid.no/t/film/582 says unavailable in Norway, and https://www.primevideo.com/-/nb/detail/0HZS4N7PNF9KSOPQRGN30DVDC1 states its listed version unavailable. No free promotion.

Added regression cases for eight uncertain/paid catalogue records and counting distinct IDs across duplicate-film archive editions. Registry remains 310 rows, 218 registered free routes, 193 distinct free IDs. Actual playback not tested.

## 9.13 — official catalogue cross-check (2026-12-07)

- Pandora's Box (1929): https://semerfilm.no/en/movie/905 and https://sofatid.no/t/film/905 list Filmoteket and Cineasterna, but direct loan links remain unresolved. VG has a conflicting 1999 year in its listing; do not use as identity evidence alone. Direct paid fallback https://viaplay.no/store/pandoras-box-1929 specifies 1929, 127 min, Norwegian subtitles, NOK 49 rental / 129 purchase; not a free offer.
- Return to Seoul and Den brysomme mannen are listed on https://filmoteket.no/ in the recently published section (search snapshot 7 Dec); direct title links were not exposed in the retrieved homepage. No promotion.
- Traffic in Souls: https://www.loc.gov/item/93504516/ is an authoritative holding record, not a film player. https://www.justwatch.com/us/movie/traffic-in-souls reports 88-minute US availability; Norway not established.
- The Return: https://az-film.com/en/movies/4.html and https://iffr.com/en/iffr/2004/films/the-return corroborate film identity. Norwegian-language Plex lists subscription, not free play. US/UK guides do not establish Norwegian access.

Added two catalogue records. Registry 312 rows, 218 free routes, 193 distinct free IDs, zero duplicate URLs. No playback verified.

## 9.15 — silent-film edition and completeness audit (2026-12-07)

- Fantômas: https://kinolorber.com/film/fantomas confirms five episodes (54, 62, 90, 60, 71 min). Kino-polis lists all five but two Commons file pages could not be opened. Episode 1 has a Commons deletion-request reference under Category:Undelete in 2040. The episode 2 archived file page is accessible and marked public domain, but cannot be counted as the entire serial. Two conditional records added.
- Cœur fidèle: https://www.cinematheque.fr/film/coeur-fidele-48086 lists 84 minutes. Kino-polis lists an 87-minute YouTube-sourced edition and US public domain only. The previously indexed Commons video was inaccessible. One unconfirmed record added.
- The Last Laugh: https://openclassiccinema.com/en/films/the-last-laugh-1924 reports 87:39 and Internet Archive source; not established as independent from existing 88-minute archive route, so no duplicate added.
- Entr'acte: https://cinearchive.es/cinema/entr-acte-1924-rene-clair reports 16 minutes against 22-minute reference, and https://www.acmi.net.au/works/67209--entracte/ lists a 21-minute non-digitised holding. No promotion.
- Library of Congress https://www.loc.gov/item/00694220 confirms a digital viewing copy of The Great Train Robbery but explicitly notes incomplete material in certain holdings. Existing unconfirmed classification retained.
- Filmoteket's actual recently published titles appear in search snapshot, but linked film list returns a search form without the direct new-film IDs. No direct loan promotion.

319 registry rows; 218 free routes, 193 distinct free IDs; zero duplicate URLs. No new full-film free promotion. No playback verified.

## 9.18 — direct NRK destinations recovered from provider redirects (2026-12-07)

The VG/JustWatch outbound URLs explicitly embed NRK program destinations and free monetization, NOK and country no. Recent https://flickatlas.com/no/nrk-tv independently lists all four as free in Norway. About Dry Grasses is also listed by https://europeanscreen.com/titles/about-dry-grasses/ (2026-10-25). Direct NRK page and playback could not be checked due to access restrictions. Treat as registered guide-supported free routes, not independently played films; recheck expiry before relying on offers. Atlas production years retained rather than localized release years.

- scenario_about_dry_grasses_2023: https://tvguide.vg.no/film/about-dry-grasses → https://tv.nrk.no/program/koif11006423
- scenario_decision_to_leave_2022: https://tvguide.vg.no/program/decision-to-leave → https://tv.nrk.no/program/koif13008422
- scenario_quo_vadis_aida_2020: https://tvguide.vg.no/film/quo-vadis-aida → https://tv.nrk.no/program/koif10000122
- scenario_drive_my_car_2021: https://tvguide.vg.no/program/drive-my-car → https://tv.nrk.no/program/koif17004121

325 rows; 222 registered free routes; 194 distinct free scenario IDs; zero identical URLs. Four added routes, one newly covered film.

## 9.19 — Norwegian library leads (2026-12-08)

Three additional atlas IDs have library offers in Norwegian guides, but no direct lender title URL was retrieved:

- scenario_nightcrawler_2014 — Cineast: https://www.playpilot.com/no/movie/nightcrawler/ and https://wherefree.online/movie/242582-nightcrawler/norway report free access in Norway.
- scenario_the_hateful_eight_2015 — Filmoteket and Cineast: https://semerfilm.no/movie/273248 and https://www.playpilot.com/no/movie/the-hateful-eight-pptiPnB/; Cineast outbound PlayPilot redirect inaccessible; Filmoteket direct title ID unresolved. Editions differ in listed duration; verify before registration.
- scenario_the_substance_2024 — Cineast: https://wherefree.online/movie/933260-the-substance/norway and https://sofatid.no/t/film/933260; latter treats library access as subscription. Provider title URL unresolved.

Cineast's official help https://cineast.zendesk.com/hc/nb/articles/19460427926161-Koster-det-noe-%C3%A5-l%C3%A5ne-via-Cineasterna confirms that library-card access is free. Filmoteket https://filmoteket.no/faq confirms Norwegian IP restriction, local library lending limits and 48-hour viewing period. No direct route or playback confirmed in this audit. Registry unchanged at 325 rows, 222 registered free routes, 194 distinct free IDs.
