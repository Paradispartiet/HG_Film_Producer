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
