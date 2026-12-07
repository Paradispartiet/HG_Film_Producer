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
