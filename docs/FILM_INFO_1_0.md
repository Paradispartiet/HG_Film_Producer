# FilmInfo 1.0

Film Atlas already gives films shareable routes. FilmInfo adds a compact watch/buy section to canonical film pages and editorial candidate pages, using existing IDs and the four FilmWork languages (en, nb, fr, pt).

## Availability and markets

The initial links are provider search links, not verified availability or offers. The initial market follows UI language, not geolocation; users may select another market. Norwegian and Portuguese physical-media searches use German and Spanish Amazon stores respectively; shipping, region codes and language must be confirmed by the buyer. No partner tracking or analytics are enabled.

## Affiliate rollout

Activate only after provider acceptance and verification of permitted URL format, markets, eligible products, commission terms and disclosure requirements. Maintain film-specific offers by stable film ID, market, provider, exact HTTPS URL, verification date and affiliate status. Mark affiliate links visibly and use rel=sponsored. Keep noncommercial and legal free options visible. Do not infer availability, price or commission from search results. Review poster and trailer licensing separately before adding media.

## Acceptance

Check four UI languages, six market selections, unknown/unavailable films, keyboard and mobile layout, external search URLs, and preservation of existing workshop navigation and saved progress. Test provider-specific URLs in each target market. Future work: direct verified offers, dedicated film-info route if needed, partner reporting and privacy-reviewed aggregate analytics.

## FilmInfo 1.1 — first Norwegian pilot (2026-11-29)

Public indexed SF Anytime Norwegian listings were checked for Back to the Future (1985), Blade Runner (1982), Pulp Fiction (1994), Titanic (1997) and The Matrix (1999). They showed rental/purchase listings. Direct links are non-affiliate; no price is stored. Blade Runner refers to the provider's ordinary 1982 listing, not its separate Final Cut listing. Confirm live availability, version and price at checkout. Other markets retain search links. No purchase or partner signup has been made.

## FilmInfo 1.2 — official media

Five pilot films now have curated studio media: three anniversary trailers (Back to the Future, Blade Runner Final Cut, Titanic), one official film page with trailer (Pulp Fiction, Miramax), and one official clip (The Matrix, Warner Bros.). Back to the Future and Titanic additionally link to studio film pages. External links only; no autoplay, iframe, API key, remote image load or tracking. The poster model requires an approved asset, credit and rights URL; no unlicensed poster files have been added. The commercial display permission must be documented before uploading posters. Missing media produces no empty panel. Review sources and edition labels when expanding.

## FilmInfo 1.3 — affiliate approval gate (2026-11-29)

The central registry in src/core/filmInfoAffiliate.ts defaults to pending agreements and no tracking links. A dated approved agreement and exact film/market/provider/destination match are required to activate a supplied HTTPS affiliate link. Pending or paused agreements retain the ordinary link. Prominent localized advertising disclosure precedes the commercial offers and sponsored links carry a rel attribute. No user identifiers, tracking scripts or secrets are added. Currently only the direct SF Anytime pilot offers are connected to this resolver; other providers require verified film-specific destinations and approved links before activation.

### Applications and evidence

- SF Anytime / Tradedoubler: https://directory.tradedoubler.com/en/programs/284642-SF-Anytime (Finnish listing; Norwegian program and commission require confirmation).
- Amazon Germany: https://partnernet.amazon.de/ and https://partnernet.amazon.de/help/node/topic/GRXPHT8U84RAYDXZ (confirm market eligibility, website approval, qualifying products, disclosure wording, and rate for direct versus search links).
- Apple: https://performance-partners.apple.com/partners and https://performance-partners.apple.com/commissions-payments (limited admissions; published 7% sales rate for TV and movies, not a guaranteed FilmWork rate).

Before activation: register the actual legal publisher and production URL, accept terms only through the authorized account holder, document market approval, generate links through partner tools, confirm destinations and disclosures, and reconcile conversions with provider reports. Do not store tax/bank data or credentials in GitHub. Review advertising and privacy requirements before tracking or analytics. No applications have been submitted or agreements accepted by this change.

## FilmInfo 1.4 — local revenue room

Open the existing developer dashboard with ?dev=1 before the hash. The revenue room displays public partner agreement statuses and active registered links, and allows temporary manual entry of aggregate partner reports by period and currency: clicks, approved sales, approved commission and paid commission. Conversion and commission per click are derived from entered figures, not forecasts. Unknown values are not treated as zero; zero clicks yields no ratio. Changing partner, period or currency clears entered figures. The browser holds entries only in component memory; no persistence, network request, or click tracking is added. The developer flag is NOT authentication. Never put confidential partner reports, account credentials or personal data into bundled code or this public page. A genuine private revenue dashboard with live provider APIs will require authenticated server-side access and privacy review. No partner data or accounts have been connected.

## FilmInfo 1.5 — archive viewing links

Five title/year records link to institutional or festival-operated viewing pages: National Film Preservation Foundation (Blacksmith Scene), Yanco / Film Fest Gent (Workers Leaving the Lumière Factory), and Library of Congress (The Kiss, The Great Train Robbery, A Corner in Wheat). Three canonical IDs confirmed; two title/year matches appear only if present in the runtime catalogue. Archive options appear before commercial offers. Links are external and not monetized; no film, soundtrack, poster or restoration is copied. Regional access and archive terms apply. Record edition differences and rights before any future embedding. Sources reviewed 2026-11-29. The previous build failed on the choice-only audit's month input rule; the audit now permits only explicit month/number fields in the administrative revenue component, preserving gameplay rules. New CI pending.

## FilmInfo 1.6 — international film guide

Film Atlas has a Film guide tab with a responsive catalogue of canonical films and eligible editorial candidates (deduplicated by route slug without admitting candidates into the playable catalogue). Search title, original title, director and year; select one of six markets; filter by registered archive links, direct commercial links, official media or source-backed workshop. The catalogue uses the same lookup functions as film pages, with no invented availability and no new external data requests. Counts are calculated from runtime data; only 48 results are initially rendered. Clicking a card opens its existing Atlas route. Market selection filters the guide only; the individual film panel retains its own market control. No poster assets, commercial accounts or live inventory have been added. Validate build, mobile navigation, locale switches, all filters, market changes, pagination and candidate routing before release.

## FilmInfo 2.1 — Norwegian direct-link expansion, batch 1

18 additional SF Anytime Norwegian title pages were checked against indexed provider listings and matching FilmWork seed/expansion IDs on 2026-11-29. Total: 23 registered direct offer records. Aliens is explicitly labeled Special Edition; Dune (2021) uses /dune- rather than the 1984 listing. No price, live availability guarantee or tracking code added. Actual checkout and full runtime matching still require validation. This branch is based on FilmInfo 1.x to avoid interrupting its existing CI run.

### Batch 2 — 50 direct links

27 additional Norwegian SF Anytime title pages were checked against retrieved provider pages/search snapshots and matching FilmWork expansion IDs. Registry contains 50 distinct film IDs. Drive My Car is catalogued as 2021 in FilmWork but listed as 2022 by the provider; the director and runtime identify the same film. Rejected the Oldboy 2013 remake URL for the 2003 film. Excluded unconfirmed, unavailable or region-ambiguous pages. Provider snapshots are not live checkout verification. Runtime coverage must still be tested, since some expansion IDs may be replaced by existing seed IDs. No new tracking or price claims.

### Batch 3 — 83 direct links

Added 33 unique IDs from the existing seed catalogue and corresponding Norwegian SF Anytime pages with visible purchase/rental pricing in retrieved snapshots. Ex Machina is listed as 2015 by the provider and 2014 by FilmWork; the director and film identity match. Excluded pages without a price, inaccessible pages and pages returned in other locales. Snapshots vary in age and do not guarantee current checkout availability. Existing 50 links were not re-audited in this batch. No commission tracking activated. The branch is stacked on #911 to preserve its ongoing browser checks.

### Batch 4 — 102 direct links

19 additional Norwegian SF Anytime pages with explicit price display were reviewed on 2026-11-29. All 19 film IDs were checked against the existing seed catalogue. The registry now contains 102 distinct film IDs, including original Halloween (1978), Troll Hunter (2010), The Guilty (2018), and WALL·E (2008). Excluded unavailable titles and wrong editions, including the 2020 film The Hunt, and snapshots with ambiguous market language. Prices are not persisted; current checkout availability and complete runtime coverage remain unverified. No affiliate activation.

### Batch 5 — 120 direct links

Added 18 distinct film IDs checked against the seed or expansion source and Norwegian-language SF Anytime title pages showing price in retrieved search/page snapshots on 2026-11-29. Examples: Birdman, Nebraska, Mommy, Sunset Boulevard, Raiders of the Lost Ark, Amour, 28 Days Later, Crouching Tiger Hidden Dragon, Kinds of Kindness. Omitted unavailable titles (e.g. 12 Angry Men, Holy Motors, The Boy and the Heron), wrong editions, ambiguous locale and inaccessible pages. Source snapshots may be old (Sunset Boulevard approx. 1.7 years); no live checkout verification. Existing links not re-audited. No affiliate activation. Registry total is 120 unique IDs; actual runtime coverage may differ. Stacked on #912 pending release of the 102-link version.

### Batch 6 — 131 registered direct film links

Added 11 distinct catalogue IDs after inspecting Norwegian-language SF Anytime snapshots with price display: Paris, Texas; A Prophet; Clockers; Leaving Las Vegas; Happy as Lazzaro; EO; Annette; A Hero; Cold War; Son of Saul; Pina. Each URL is explicitly stored in the offer registry. Snapshot age ranges from a few months to approximately 1.4 years; current checkout availability is not confirmed. Excluded unavailable films (The Machinist, True Romance, Moon, Mean Streets, Blindness), wrong editions (The Hunt 2020, Oldboy 2013, Memoria 2016), and locale-ambiguous pages. No affiliate activation. Previous 120 records were not re-audited. #912 merged; #913 retargeted to main. Latest code changes require fresh CI.

### Batch 7 — 140 registered film IDs, two direct-offer providers

Added five SF Anytime links (Café Society, The Lobster, Anatomy of a Fall, The Eight Mountains, Dogtooth) and four Viaplay Store links (Paterson, Being John Malkovich, Land of Mine, The House That Jack Built). The Lobster's SF snapshot has Swedish UI but the separate Norwegian VG TV-guide listing corroborates SF Anytime rental availability. Other SF pages displayed Norwegian pricing; the four Viaplay pages displayed specific rental prices. Source evidence: https://tvguide.vg.no/program/the-lobster and the exact provider URLs stored in the registry. Viaplay is represented in the affiliate registry and local revenue room, pending agreement; no tracking is active. No inference of subscription availability as a rental offer. 140 distinct registry IDs, not a verified runtime count. Prior 131 entries not re-audited; live checkout and current price not verified. Latest build and browser checks pending.

### Batch 8 — 150 registered film IDs

Added ten unique IDs matched to seed or expansion data. SF Anytime (4): Mad Max 2: The Road Warrior (1981), Gone with the Wind (1939), Princess Mononoke (1997), Spider-Man: Across the Spider-Verse (2023). Viaplay Store (6): Crash (2004, Paul Haggis), Furiosa (2024), Killers of the Flower Moon (2023), Boyz n the Hood (1991), Scarface (1932, Howard Hawks), Boys Don't Cry (1999). All ten source snapshots inspected on 2026-11-29 show Norwegian purchase/rental prices; snapshots are approximately 3 weeks to 9 months old. Exact provider URLs in the registry. Rejected subscription-only, wrong-edition and locale-ambiguous results. Total: 150 distinct film IDs, 140 SF Anytime and 10 Viaplay Store records. Existing 140 records not re-audited. No current checkout, runtime coverage or affiliate activation verified. New CI required before release.

### Batch 9 — 163 registered film IDs

Added 13 seed-catalogue films after reviewing Norwegian-language SF Anytime source snapshots with explicit price display on 2026-11-29: Adam's Apples, Leviathan, Winter's Bone, The Hunt (2012), The Celebration, Rams (2015), A Somewhat Gentle Man, The Bothersome Man, I, Daniel Blake, The Motorcycle Diaries, Taxi (2015), Psychobitch, and It's a Wonderful Life. The exact provider URLs are in the registry. Snapshots range from one month to approximately 1.4 years old. Excluded mixed-language price pages, unavailable films and incorrect editions (e.g. Oldboy 2013, Victoria 2013, The Hunt 2020 and 2022). All 13 IDs match the existing seed catalogue. Registry: 163 unique film IDs (153 SF Anytime, 10 Viaplay). Prior records not re-audited; no live checkout, runtime or commission verification. Stacked on #913 to preserve its ongoing CI.

### Batch 10 — 169 registered film IDs

Six Norwegian SF Anytime source pages with explicit price display and matching seed/expansion IDs inspected on 2026-11-29: In the Mood for Love (2000), The New World (2005), Dheepan (2015), Avatar: The Way of Water (2022), The Seed of the Sacred Fig (2024), One Battle After Another (2025). Exact URLs are stored in the registry. Retrieved page snapshots are 3 months to 1.1 years old. Excluded unavailable titles (The Lives of Others, Pan's Labyrinth, Do the Right Thing), mismatched editions (Oldboy 2013, Dracula 2025), mixed-locale listings and inaccessible pages. Total 169 unique IDs (159 SF Anytime, 10 Viaplay). Previous entries were not re-audited; live checkout, runtime coverage and affiliate activation remain unverified.

### Batch 11 — 177 registered film IDs

Eight additional SF Anytime records verified against source snapshots on 2026-11-29 and matching seed/expansion IDs. Sources: https://www.sfanytime.com/no/movie/city-of-god ; https://www.sfanytime.com/no/movie/affeksjonsverdi ; https://www.sfanytime.com/no/movie/o-agente-secreto ; https://www.sfanytime.com/no/movie/sirat ; https://www.sfanytime.com/no/movie/in-die-sonne-schauen ; https://www.sfanytime.com/no/movie/all-we-imagine-as-light . Two mixed-locale provider snapshots were independently corroborated for Norway: Spirited Away (https://www.sfanytime.com/no/movie/spirited-away and https://sofatid.no/t/film/129) and Another Round (https://www.sfanytime.com/no/movie/druk and https://tvguide.vg.no/program/et-glass-til). The other six have Norwegian price display. Excluded subscription-only, inaccessible or uncorroborated mixed-locale pages. Source snapshots range in age; no live checkout verification. Existing records not re-audited. Total 177 distinct IDs, 167 SF Anytime and 10 Viaplay. No affiliate activation. Stacked branch preserves ongoing CI for #914.

### Batch 12 — 186 registered film IDs

Added nine unique IDs verified against FilmWork seed/expansion sources on 2026-11-29. Five Norwegian price-display snapshots: https://www.sfanytime.com/no/movie/f1-the-movie ; https://www.sfanytime.com/no/movie/titane ; https://www.sfanytime.com/no/movie/boy-from-heaven ; https://www.sfanytime.com/no/movie/it-was-just-an-accident ; https://www.sfanytime.com/no/movie/manhattan . Four mixed-locale provider pages with price were corroborated by recent Norway-specific independent guides: Emilia Pérez (https://filmsok.no/film/emilia-perez-2024/), Clerks (https://tvguide.vg.no/film/clerks), Dog Day Afternoon (https://sofatid.no/t/film/968), The Blair Witch Project (https://sofatid.no/t/film/2667). The exact provider URLs are stored in the offer registry. Excluded unavailable, ambiguous-locale without corroboration, and incorrect edition results. Provider snapshots range from weeks to approximately 1.1 years old. Total 186 distinct film IDs (176 SF Anytime, 10 Viaplay). No re-audit of earlier entries, runtime coverage or live checkout verification; no affiliate activation.

### Batch 13 — 193 registered film IDs

Added seven unique IDs confirmed in Chapter 17, Scandinavian/European, festival-winner and Italy/France/Germany/Benelux expansion sources. Norwegian provider snapshots reviewed 2026-11-29: https://www.sfanytime.com/no/movie/chungking-express ; https://www.sfanytime.com/no/movie/close ; https://www.sfanytime.com/no/movie/aftersun ; https://www.sfanytime.com/no/movie/toni-erdmann ; https://www.sfanytime.com/no/movie/woman-at-war ; https://www.sfanytime.com/no/movie/triangle-of-sadness ; https://www.sfanytime.com/no/movie/cinema-paradiso . All show Norwegian price display in retrieved snapshots. Woman at War also corroborated by https://tvguide-web.lab.vg.no/film/woman-at-war and Triangle of Sadness by https://sofatid.no/t/film/497828 . Aftersun's provider lists 2023 (catalogue 2022); director and cast identify the same film. Source snapshots range from weeks to 1.8 years old, so checkout availability is not confirmed. Excluded unavailable or wrong-edition pages and titles without a confirmed catalogue ID. Registry now contains 193 distinct IDs (183 SF Anytime, 10 Viaplay). Previous records not re-audited; no affiliate activation or runtime coverage validation.
