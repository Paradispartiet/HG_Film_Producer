# FilmCover 1.0 — rettigheter til originale filmplakater

Status: forslag til implementering, 2026-12-04. Gjelder Film Atlas, FilmInfo og FilmWork.
Målet er autentiske, offisielle filmplakater, ikke rekonstruksjoner. Etter brukerens beslutning 2026-12-04 er standardmålet ikke-kommersiell digital bruk. Kommersiell bruk, inkludert eventuell provisjonsfinansiert visning, krever separat vurdering. Prioriter originalplakater dokumentert public domain i USA eller plakatens hjemland.

## Kilder i prioritert rekkefølge
1. Originalplakater dokumentert public domain i USA eller hjemlandet. Vurder anvendelighet i Norge etter forskriften § 49, med hensyn til EØS-reglene og territoriet for faktisk publisering.
2. Originalplakater med dokumentert CC0, CC BY, CC BY-SA eller CC BY-NC/CC BY-NC-SA ved faktisk ikke-kommersiell bruk, med nødvendige krediteringer og lisensvilkår.
3. Distributørers og produsenters pressemateriell med eksplisitt tillatelse til den aktuelle digitale, eventuelt kommersielle bruken.
4. Skriftlige samleavtaler med rettighetshavere eller autoriserte representanter.
5. TMDB bare når både API-vilkår og underliggende bilderettigheter er avklart. TMDBs API-lisens alene er ikke bevis på plakatrettigheter.

## Publiseringsport
En film kan ha flere plakatvarianter. Registrer den konkrete plakaten, ikke bare filmen. Status: pending, cleared, restricted, rejected, revoked. Ukjent eller manglende status betyr ingen visning. Krev dokumentert kilde, rettighetsgrunnlag, vurderingsdato, godkjenning, relevant territorium, faktisk ikke-kommersiell bruk, eventuell kommersiell bruk, digital visning, lagring og eventuell utløpsdato. Respekter krav til kreditering og bearbeiding. Ikke beskjær eller modifiser uten rettighetsgrunnlag. Ingen automatisk nedlasting av uklarerte bilder, heller ikke til et offentlig repo. Ikke bruk hotlinking som erstatning for klarering. Bruk tekstbasert, egenprodusert reservekort med tittel og år ved manglende klarering.

## Arbeidsflyt
- Koble plakatkandidater til eksisterende kanoniske film-ID-er.
- Kontroller originalitet, kilde, konkret lisens og rettighetskjede. Registrer amerikansk eller hjemlandets public-domain-status som prioritert kildebevis. Forskrift til åndsverkloven § 49 kan begrense norsk vernetid til hjemlandets vernetid for verk omfattet av § 48; sjekk EØS-tilknytning, førsteutgivelse, konkret plakat og rettighetsgrunnlag. Ikke anta global tillatelse. Lenke til kildens beskrivelsesside kan brukes for kandidater mens avklaring pågår.
- Registrer dokumentasjon, og la en ansvarlig redaktør kontrollere den før godkjenning. Ikke legg private avtaler eller personopplysninger i offentlig repo.
- Ved godkjenning: lagre eller vis bildet kun i henhold til tillatelsen, med synlig kreditering når påkrevd.
- Ved tilbakekall, utløp eller innsigelse: stans visning og fjern distribuerte kopier der nødvendig.
- Test at uklarerte, utløpte og territorielt begrensede bilder aldri vises utenfor tillatt omfang.

## Juridisk avgrensning
Åndsverkloven § 29 er ingen generell lisens for katalogbilder. § 37 har særskilte vilkår, og digital gjengivelse er begrenset til ikke-ervervsmessig gjengivelse etter første ledd. Ikke bruk disse unntakene som standardgrunnlag for FilmInfo. Søk juridisk vurdering ved tvil.

Kilder kontrollert 2026-12-04:
- https://lovdata.no/dokument/SF/forskrift/2021-08-26-2608 (særlig §§ 47–49)
- https://lovdata.no/nav/lov/2018-06-15-40/kap3
- https://developer.themoviedb.org/docs/faq
- https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia

## Neste leveranse
Kartlegg eksisterende film-ID-er og plakatbruk. Pilot med individuelt verifiserte plakater, deretter integrasjon og tester. Denne dokumentasjonen alene aktiverer ingen bilder og bekrefter ingen individuelle rettigheter.

## Teknisk skille mellom pilot og offentlig visning (2026-12-05)

- Ordinære bygg viser kun kildelenker for hele pilotregisteret. De 62 visningskandidatene er ikke et offentlig klarert register.
- Et separat, upublisert testbygg kan aktiveres med `VITE_FILMCOVER_PREVIEW=1 npm run build:ui`. Flagget er et byggevalg, ikke innlogging eller adgangskontroll. Ikke publiser et slikt bygg uten rettighetsklarering.
- PR-nettlesertestene bruker pilotflagget; main-testene bruker standardvisning uten bilder. Full bygg- og Pages-jobb får ikke pilotflagget.
- En senere eksplisitt klarering må dokumentere plakat, territorium og bruksomfang før offentlig bildefremvisning aktiveres. 

Arkivspor kontrollert i denne runden: https://commons.wikimedia.org/wiki/File:A_Page_of_Madness_-_1926.jpg er et stillbilde, ikke en plakat; https://commons.wikimedia.org/wiki/File:Earth_Dovzhenko_1.jpg er også et stillbilde; https://www.eyefilm.nl/en/whats-on/the-phantom-carriage/811284 viser plakat i forbindelse med en ny musikalsk fremføring, uten klar lisens for gjenbruk; https://www.moma.org/collection/works/301141 er en filmoppføring med egne lisensinstrukser, ikke en frigitt originalplakat. Ingen nye poster registrert.
