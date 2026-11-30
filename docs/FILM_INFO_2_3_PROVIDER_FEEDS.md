# FilmInfo 2.3 — licensed availability and partner feeds

Research date: 2026-11-29. Status: preparation only; no live data connection or affiliate agreement activated.

## Priorities
1. Viaplay NO via Adtraction, program 1531119143: the public program explicitly covers rental and purchase commissions. Obtain approval for the FilmWork channel, confirm deep linking, rates, and whether a Norwegian Store feed is available.
2. JustWatch Content Partner API/data dump: documented daily availability updates, country-specific offers, prices, currency, monetization types and provider links. Norway locale en_NO. Request commercial terms and coverage of SF Anytime and Viaplay Store; confirm permitted storage, refresh and branded attribution. Do not assume subtitle coverage or affiliate rights.
3. SF Anytime: Tradedoubler program 284642 documents a product feed and deep links for Finland. Norwegian coverage and terms are NOT confirmed. Request the Norwegian program and feed explicitly.

Sources:
- https://adtraction.com/no/annonsor/1531119143
- https://help.adtraction.com/en/articles/13398866-product-feeds-via-adtraction
- https://apis.justwatch.com/docs/content_partner/
- https://apis.justwatch.com/docs/api/
- https://partners.justwatch.com/
- https://directory.tradedoubler.com/en/programs/284642-SF-Anytime

## Proposed data flow
Authorized server-side fetch (daily) -> validate source market and source timestamp -> match canonical film ID using provider/IMDb/TMDb identity and edition -> normalize explicit rent/buy offers in NOK -> validate -> publish sanitized public snapshot -> FilmInfo. Never expose API keys, feed credentials or account details. Keep licensing and affiliate approval separate. Do not treat an HTTP 200 or a search snapshot as availability. Avoid fuzzy title-only matches.

The UI now requires explicit rent or buy availability, authorized feed or live provider evidence, matching market, HTTPS evidence reference and a timestamp at most 48 hours old. This conservative threshold is an initial design choice. Expired data downgrades to an unconfirmed link, without price or affiliate tracking. Missing evidence does not imply unavailability. No subtitles inferred from missing fields. Confirm data source freshness, not merely download time. Only show a separate rental or purchase price if the corresponding mode is supported and currency is NOK.

## Next implementation gate
- Obtain authorized sample feed and credentials via a secure secret store (never repository).
- Confirm commercial rights and actual Norwegian provider coverage.
- Build adapter against documented sample; check wrong film edition, wrong country, stale feed, unknown prices, unavailable offers and failed sync. Test with a small pilot before full catalogue sync.
- Keep all 193 registered links; 77 snapshot reviews are historical evidence only.
- Do not publish current offers or activate tracking on the basis of these reviews.

## Partner eligibility gate — 2026-11-29
Adtraction's Norwegian guidelines dated 2026-09-29 specify original Norwegian content, established real traffic, professional design, and no channels primarily consisting of clearly AI-generated content. Indicative thresholds: about 20,000 monthly website visitors or 30,000 app users/downloads. FilmWork's measured audience and eligibility have not been established. Do not claim invented traffic or conceal the role of AI. Register only the actual live FilmWork website as its own channel, not an unrelated project. Approval of the channel precedes application to Viaplay NO. The owner must review and accept partner terms. The owner confirmed account creation and opened the channel-registration flow. Channel submission, channel approval, Viaplay application and program approval remain unconfirmed.

Sources:
- https://adtraction.com/no/blog/krav-og-retningslinjer-for-partnere-i-adtraction/
- https://help.adtraction.com/en/articles/12011193-how-do-i-register-a-channel
- https://help.adtraction.com/en/articles/12052590-how-do-i-apply-to-a-brand

Suggested pre-application inquiry (draft, not sent):
"Hei! FilmWork er en flerspråklig filmfaglig plattform med filmhistorie og interaktive produksjonsverksteder. Vi ønsker å vise relevante norske leie- og kjøpslenker på filmsidene. Vi benytter KI i deler av utviklingen og innholdsarbeidet. Kan dere avklare om denne typen plattform kan vurderes for Viaplay NO, hvilke krav som gjelder for trafikk og redaksjonell kvalitet, og om programmet tilbyr en norsk produktfeed for Store med direkte filmlenker og oppdatert tilgjengelighet? Vi ønsker ikke å aktivere sporing eller publisere priser før vilkår og datatilgang er avklart."

If not eligible, keep provider links non-commercial and unconfirmed; investigate direct licensing and alternative partners separately. Do not build an adapter against guessed API fields.

## FilmInfo 2.4 — activation checklist

Account creation is not channel approval. Do not activate tracking until the owner confirms the approved FilmWork channel and approved Viaplay NO program. Confirm the permitted deep-link method, actual commission conditions, tracking domain and whether a separate availability feed is licensed. Record approval date, market and matching film destination; use a single approved agreement and a single matching tracking record. Paused or conflicting agreements and duplicate links fall back to ordinary provider links. Never commit credentials. No fabricated prices or tracking IDs. Revenue reporting remains manual until authorized report access is established.

## FilmInfo 2.5 — offline batch preparation

The registered catalog now lives in a shared core module, with the same 193 provider records. After compiling with `npm run build`, run `node scripts/prepare-film-availability.mjs <normalized-authorized-input.json>` to produce a sanitized candidate snapshot on stdout and aggregate counts on stderr. No automatic publication, network fetch or credentials. Unknown, duplicate and stale observations are omitted; omission does not prove unavailability. Inspect the candidate and licensing before publishing. The production snapshot remains empty pending authorized provider access. The CLI is not a provider-specific adapter or a scheduled sync.

## FilmInfo 2.6 — daily validation, disabled by default

A separate read-only GitHub Actions workflow is scheduled at 04:23 UTC and can also be dispatched manually. The job is skipped unless the repository variable `FILM_AVAILABILITY_ENABLED` is explicitly `true`. Before enabling, obtain written data access and rights, implement an authorized server-side adapter returning the already documented normalized format, and add its HTTPS endpoint and bearer token as repository secrets `FILM_AVAILABILITY_ENDPOINT` and `FILM_AVAILABILITY_TOKEN`. These are internal adapter credentials, not assumed provider API fields. The checker refuses redirects, URL credentials/query strings, oversized payloads and responses with no valid current offers. Only aggregate validation counts are logged. No snapshots, credentials, prices, or provider payloads are published or committed by this job. Existing UI still falls back to unconfirmed provider links. Publication remains a separate reviewed milestone. Targeted mocked tests: `npm run build && node --test scripts/film-availability-feed-check.test.mjs`.
