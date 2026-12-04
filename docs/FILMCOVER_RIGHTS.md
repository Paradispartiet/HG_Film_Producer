# FilmCover 1.0 — rettigheter til originale filmplakater

Status: forslag til implementering, 2026-12-04. Gjelder Film Atlas, FilmInfo og FilmWork.
Målet er autentiske, offisielle filmplakater, ikke rekonstruksjoner. FilmInfo kan få kommersielle lenker; derfor skal standardvisningen kreve klarering for kommersiell digital bruk.

## Kilder i prioritert rekkefølge
1. Originalplakater i public domain, kontrollert for Norge og øvrige aktuelle territorier.
2. Originalplakater med dokumentert CC0, CC BY eller CC BY-SA, med nødvendige krediteringer og lisensvilkår.
3. Distributørers og produsenters pressemateriell med eksplisitt tillatelse til den aktuelle digitale, eventuelt kommersielle bruken.
4. Skriftlige samleavtaler med rettighetshavere eller autoriserte representanter.
5. TMDB bare når både API-vilkår og underliggende bilderettigheter er avklart. TMDBs API-lisens alene er ikke bevis på plakatrettigheter.

## Publiseringsport
En film kan ha flere plakatvarianter. Registrer den konkrete plakaten, ikke bare filmen. Status: pending, cleared, restricted, rejected, revoked. Ukjent eller manglende status betyr ingen visning. Krev dokumentert kilde, rettighetsgrunnlag, vurderingsdato, godkjenning, relevant territorium, kommersiell bruk, digital visning, lagring og eventuell utløpsdato. Respekter krav til kreditering og bearbeiding. Ikke beskjær eller modifiser uten rettighetsgrunnlag. Ingen automatisk nedlasting av uklarerte bilder, heller ikke til et offentlig repo. Ikke bruk hotlinking som erstatning for klarering. Bruk tekstbasert, egenprodusert reservekort med tittel og år ved manglende klarering.

## Arbeidsflyt
- Koble plakatkandidater til eksisterende kanoniske film-ID-er.
- Kontroller originalitet, kilde, konkret lisens og rettighetskjede. En amerikansk public-domain-merking er ikke tilstrekkelig alene for norsk bruk.
- Registrer dokumentasjon, og la en ansvarlig redaktør kontrollere den før godkjenning. Ikke legg private avtaler eller personopplysninger i offentlig repo.
- Ved godkjenning: lagre eller vis bildet kun i henhold til tillatelsen, med synlig kreditering når påkrevd.
- Ved tilbakekall, utløp eller innsigelse: stans visning og fjern distribuerte kopier der nødvendig.
- Test at uklarerte, utløpte og territorielt begrensede bilder aldri vises utenfor tillatt omfang.

## Juridisk avgrensning
Åndsverkloven § 29 er ingen generell lisens for katalogbilder. § 37 har særskilte vilkår, og digital gjengivelse er begrenset til ikke-ervervsmessig gjengivelse etter første ledd. Ikke bruk disse unntakene som standardgrunnlag for FilmInfo. Søk juridisk vurdering ved tvil.

Kilder kontrollert 2026-12-04:
- https://lovdata.no/nav/lov/2018-06-15-40/kap3
- https://developer.themoviedb.org/docs/faq
- https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia

## Neste leveranse
Kartlegg eksisterende film-ID-er og plakatbruk. Pilot med individuelt verifiserte plakater, deretter integrasjon og tester. Denne dokumentasjonen alene aktiverer ingen bilder og bekrefter ingen individuelle rettigheter.
