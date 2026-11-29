import type { SourceBackedCaseWorkshop } from "./scenarioProductionSourceWorkshops.js";
import { coreCompletionSourceWorkshops } from "./scenarioProductionSourceWorkshopsCoreCompletion.js";

export const worldCinemaSourceWorkshopsPartFour = [
  {
    "scenarioId": "scenario_pelle_the_conqueror_1987",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Migration, farm labor and father-son performance",
      "nb": "Migrasjon, gårdsarbeid og far–sønn-spill",
      "fr": "Migration, travail agricole et jeu père-fils",
      "pt": "Migração, trabalho agrícola e atuação pai-filho"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Pelle the Conqueror",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/pelle-erobreren"
      },
      {
        "id": "s1",
        "title": "Pelle Erobreren",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/pelle-erobreren/"
      },
      {
        "id": "s2",
        "title": "PO Enquist and film",
        "publisher": "Swedish Film Institute",
        "url": "https://www.filminstitutet.se/sv/nyheter/2020/po-enquist-och-filmen/"
      },
      {
        "id": "s3",
        "title": "European Film Awards",
        "publisher": "Swedish Film Institute",
        "url": "https://www.filminstitutet.se/sv/fa-kunskap-om-film/svensk-film-i-utlandet/utmarkelser/efa-awards/"
      }
    ],
    "questions": [
      {
        "id": "pelle-the-conqueror-adapt",
        "area": "research",
        "prompt": {
          "en": "Collaborative literary adaptation. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Litterær adaptasjon i samarbeid. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Adaptation littéraire collaborative. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Adaptação literária colaborativa. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map the novel's social conflicts to playable scenes",
              "nb": "Knytt romanens sosiale konflikter til spillbare scener",
              "fr": "Relier les conflits sociaux du roman à des scènes jouables",
              "pt": "Ligar conflitos sociais do romance a cenas representáveis"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Retain every descriptive passage as dialogue",
              "nb": "Behold alle beskrivende avsnitt som dialog",
              "fr": "Conserver chaque passage descriptif en dialogue",
              "pt": "Manter cada passagem descritiva como diálogo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore historical differences in working conditions",
              "nb": "Ignorer historiske forskjeller i arbeidsforhold",
              "fr": "Ignorer les différences historiques des conditions de travail",
              "pt": "Ignorar diferenças históricas nas condições de trabalho"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Collaborative literary adaptation. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Map the novel's social conflicts to playable scenes.",
          "nb": "Litterær adaptasjon i samarbeid. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Knytt romanens sosiale konflikter til spillbare scener.",
          "fr": "Adaptation littéraire collaborative. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Relier les conflits sociaux du roman à des scènes jouables.",
          "pt": "Adaptação literária colaborativa. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Ligar conflitos sociais do romance a cenas representáveis."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "pelle-the-conqueror-farm",
        "area": "camera",
        "prompt": {
          "en": "Migration and farm labor setting. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Migrasjon og gårdsarbeidets miljø. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Migration et cadre du travail agricole. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Migração e ambiente do trabalho agrícola. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose farm equipment solely for visual novelty",
              "nb": "Velg gårdsutstyr bare etter visuelt særpreg",
              "fr": "Choisir les outils agricoles uniquement pour leur nouveauté visuelle",
              "pt": "Escolher ferramentas agrícolas apenas pela novidade visual"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Frame every task without its social context",
              "nb": "Film alle oppgaver uten sosial kontekst",
              "fr": "Cadrer chaque tâche sans son contexte social",
              "pt": "Enquadrar cada tarefa sem contexto social"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Stage period work routines with safe supervised props",
              "nb": "Iscenesett tidsriktige arbeidsrutiner med trygge rekvisitter under tilsyn",
              "fr": "Mettre en scène les tâches d'époque avec accessoires sûrs et encadrement",
              "pt": "Encenar tarefas de época com adereços seguros e supervisão"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Migration and farm labor setting. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Stage period work routines with safe supervised props.",
          "nb": "Migrasjon og gårdsarbeidets miljø. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Iscenesett tidsriktige arbeidsrutiner med trygge rekvisitter under tilsyn.",
          "fr": "Migration et cadre du travail agricole. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Mettre en scène les tâches d'époque avec accessoires sûrs et encadrement.",
          "pt": "Migração e ambiente do trabalho agrícola. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Encenar tarefas de época com adereços seguros e supervisão."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "pelle-the-conqueror-pair",
        "area": "editing",
        "prompt": {
          "en": "Central father-son performance. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Sentralt far–sønn-spill. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Jeu central du père et du fils. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Atuação central do pai e filho. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Give every exchange equal screen duration",
              "nb": "Gi hver samtale lik skjermtid",
              "fr": "Donner à chaque échange la même durée",
              "pt": "Dar a cada diálogo duração idêntica"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare cuts that preserve both generations' reactions",
              "nb": "Sammenlign klipp som bevarer begge generasjoners reaksjoner",
              "fr": "Comparer des montages préservant les réactions des deux générations",
              "pt": "Comparar montagens que preservem reações das duas gerações"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove all reactions from the younger character",
              "nb": "Fjern alle reaksjoner fra den yngre figuren",
              "fr": "Supprimer toutes les réactions du plus jeune personnage",
              "pt": "Eliminar todas as reações da personagem mais jovem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Central father-son performance. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare cuts that preserve both generations' reactions.",
          "nb": "Sentralt far–sønn-spill. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign klipp som bevarer begge generasjoners reaksjoner.",
          "fr": "Jeu central du père et du fils. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer des montages préservant les réactions des deux générations.",
          "pt": "Atuação central do pai e filho. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar montagens que preservem reações das duas gerações."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_central_station_1998",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Journey dramaturgy, casting and location sound",
      "nb": "Reisedramaturgi, casting og stedslyd",
      "fr": "Dramaturgie du voyage, casting et son direct",
      "pt": "Dramaturgia da viagem, elenco e som local"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Central Station - BFI Southbank Programme Notes",
        "publisher": "British Film Institute",
        "url": "https://bfidatadigipres.github.io/re-releases/2025/08/15/central-station/"
      },
      {
        "id": "s1",
        "title": "Central do Brasil",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/central-station"
      },
      {
        "id": "s2",
        "title": "Central do Brasil",
        "publisher": "Cinemateca Brasileira",
        "url": "https://cinemateca.org.br/filmes/central-do-brasil/"
      },
      {
        "id": "s3",
        "title": "Fernanda Montenegro Visual History",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://pstlala.oscars.org/interview/fernanda-montenegro/"
      }
    ],
    "questions": [
      {
        "id": "central-station-cast",
        "area": "research",
        "prompt": {
          "en": "Collaboration between established and young performers. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Samarbeid mellom erfaren og ung skuespiller. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Collaboration entre interprète confirmée et jeune acteur. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Colaboração entre intérprete experiente e jovem ator. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Demand identical technique from both generations",
              "nb": "Krev identisk teknikk fra begge generasjoner",
              "fr": "Exiger une technique identique des deux générations",
              "pt": "Exigir técnica idêntica das duas gerações"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Skip preparation for emotionally demanding scenes",
              "nb": "Hopp over forberedelse til følelsesmessig krevende scener",
              "fr": "Sauter la préparation des scènes émotionnellement difficiles",
              "pt": "Saltar preparação de cenas emocionalmente exigentes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build age-appropriate rehearsals and trust between performers",
              "nb": "Bygg alderstilpassede prøver og tillit mellom utøvere",
              "fr": "Construire des répétitions adaptées à l'âge et la confiance mutuelle",
              "pt": "Construir ensaios adequados à idade e confiança mútua"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Collaboration between established and young performers. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Build age-appropriate rehearsals and trust between performers.",
          "nb": "Samarbeid mellom erfaren og ung skuespiller. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Bygg alderstilpassede prøver og tillit mellom utøvere.",
          "fr": "Collaboration entre interprète confirmée et jeune acteur. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Construire des répétitions adaptées à l'âge et la confiance mutuelle.",
          "pt": "Colaboração entre intérprete experiente e jovem ator. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Construir ensaios adequados à idade e confiança mútua."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "central-station-journey",
        "area": "editing",
        "prompt": {
          "en": "Journey-centered Brazilian story. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Reisesentrert brasiliansk fortelling. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Récit brésilien centré sur le voyage. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Narrativa brasileira centrada na viagem. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Give every destination identical dramatic weight",
              "nb": "Gi alle reisemål lik dramatisk vekt",
              "fr": "Donner le même poids dramatique à chaque destination",
              "pt": "Dar peso dramático idêntico a cada destino"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Link location changes to shifts in the central relationship",
              "nb": "Knytt stedsskifter til endringer i hovedrelasjonen",
              "fr": "Relier les changements de lieux aux évolutions de la relation",
              "pt": "Ligar mudanças de locais a alterações da relação central"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Include travel scenes without narrative purpose",
              "nb": "Ta med reisescener uten fortellerfunksjon",
              "fr": "Inclure des trajets sans fonction narrative",
              "pt": "Incluir viagens sem função narrativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Journey-centered Brazilian story. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Link location changes to shifts in the central relationship.",
          "nb": "Reisesentrert brasiliansk fortelling. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Knytt stedsskifter til endringer i hovedrelasjonen.",
          "fr": "Récit brésilien centré sur le voyage. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Relier les changements de lieux aux évolutions de la relation.",
          "pt": "Narrativa brasileira centrada na viagem. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Ligar mudanças de locais a alterações da relação central."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "central-station-soundscape",
        "area": "sound",
        "prompt": {
          "en": "Location recording and Foley collaboration. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Samarbeid om stedsopptak og Foley. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Collaboration entre prise de son et bruitage. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Colaboração entre som local e foley. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Collect distinct ambience and match footsteps to surfaces",
              "nb": "Samle ulik miljølyd og tilpass fottrinn til underlag",
              "fr": "Recueillir des ambiances distinctes et adapter les pas aux sols",
              "pt": "Recolher ambientes distintos e adaptar passos às superfícies"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reuse one street recording at every location",
              "nb": "Gjenbruk ett gateopptak alle steder",
              "fr": "Réutiliser un seul son de rue partout",
              "pt": "Reutilizar uma gravação de rua em todos os locais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Replace every location sound with music",
              "nb": "Erstatt all stedslyd med musikk",
              "fr": "Remplacer tous les sons des lieux par la musique",
              "pt": "Substituir todos os sons locais por música"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Location recording and Foley collaboration. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Collect distinct ambience and match footsteps to surfaces.",
          "nb": "Samarbeid om stedsopptak og Foley. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Samle ulik miljølyd og tilpass fottrinn til underlag.",
          "fr": "Collaboration entre prise de son et bruitage. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Recueillir des ambiances distinctes et adapter les pas aux sols.",
          "pt": "Colaboração entre som local e foley. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Recolher ambientes distintos e adaptar passos às superfícies."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_eternity_and_a_day_1998",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Long takes, historical time and border landscapes",
      "nb": "Lange tagninger, historisk tid og grenselandskap",
      "fr": "Plans longs, temps historique et paysages frontaliers",
      "pt": "Planos longos, tempo histórico e paisagens fronteiriças"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Eternity and a Day",
        "publisher": "Thessaloniki Film Festival",
        "url": "https://filmfestival.gr/en/films/eternity-and-a-day/"
      },
      {
        "id": "s1",
        "title": "Theo Angelopoulos",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/p/theo-angelopoulos/"
      },
      {
        "id": "s2",
        "title": "Eternity and a Day",
        "publisher": "British Film Institute",
        "url": "https://old.bfi.org.uk/sightandsound/review/125"
      },
      {
        "id": "s3",
        "title": "Where to begin with Theo Angelopoulos",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/where-begin-with-theo-angelopoulos"
      }
    ],
    "questions": [
      {
        "id": "eternity-and-a-day-time",
        "area": "camera",
        "prompt": {
          "en": "Historical time within a long take. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Historisk tid i en lang tagning. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Temps historique dans un plan long. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Tempo histórico num plano longo. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use arbitrary costume changes without continuity",
              "nb": "Bruk vilkårlige kostymeskifter uten kontinuitet",
              "fr": "Changer les costumes arbitrairement sans raccord",
              "pt": "Mudar figurinos arbitrariamente sem continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse changing temporal cues within one continuous frame",
              "nb": "Øv skiftende tidsmarkører i ett sammenhengende utsnitt",
              "fr": "Répéter des repères temporels changeants dans un cadre continu",
              "pt": "Ensaiar marcas temporais variáveis num plano contínuo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut immediately at every shift in time",
              "nb": "Klipp straks ved hvert tidsskifte",
              "fr": "Couper immédiatement à chaque changement temporel",
              "pt": "Cortar imediatamente a cada mudança temporal"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Historical time within a long take. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Rehearse changing temporal cues within one continuous frame.",
          "nb": "Historisk tid i en lang tagning. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Øv skiftende tidsmarkører i ett sammenhengende utsnitt.",
          "fr": "Temps historique dans un plan long. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Répéter des repères temporels changeants dans un cadre continu.",
          "pt": "Tempo histórico num plano longo. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Ensaiar marcas temporais variáveis num plano contínuo."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "eternity-and-a-day-border",
        "area": "research",
        "prompt": {
          "en": "Border landscapes and displacement. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Grenselandskap og fordrivelse. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Paysages frontaliers et déplacement. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Paisagens fronteiriças e deslocação. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Consult local history and displaced communities respectfully",
              "nb": "Undersøk lokalhistorie og rådfør deg respektfullt med fordrevne miljøer",
              "fr": "Consulter respectueusement l'histoire locale et les communautés déplacées",
              "pt": "Consultar respeitosamente história local e comunidades deslocadas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use refugee experiences as decorative background",
              "nb": "Bruk flyktningerfaringer som dekorativ bakgrunn",
              "fr": "Utiliser les expériences des réfugiés comme décor",
              "pt": "Usar experiências de refugiados como decoração"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat different border histories as interchangeable",
              "nb": "Behandle ulike grensehistorier som utskiftbare",
              "fr": "Traiter les histoires frontalières comme interchangeables",
              "pt": "Tratar histórias fronteiriças como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Border landscapes and displacement. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Consult local history and displaced communities respectfully.",
          "nb": "Grenselandskap og fordrivelse. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Undersøk lokalhistorie og rådfør deg respektfullt med fordrevne miljøer.",
          "fr": "Paysages frontaliers et déplacement. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Consulter respectueusement l'histoire locale et les communautés déplacées.",
          "pt": "Paisagens fronteiriças e deslocação. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Consultar respeitosamente história local e comunidades deslocadas."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "eternity-and-a-day-landscape",
        "area": "camera",
        "prompt": {
          "en": "Landscape and architectural composition. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Landskap og arkitektonisk komposisjon. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Composition paysagère et architecturale. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Composição paisagística e arquitetónica. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use tight portraits that erase all geography",
              "nb": "Bruk tette portretter som visker ut geografien",
              "fr": "Utiliser des portraits serrés effaçant la géographie",
              "pt": "Usar retratos apertados que apagam a geografia"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose locations without considering movement routes",
              "nb": "Velg steder uten å vurdere bevegelsesruter",
              "fr": "Choisir les lieux sans étudier les déplacements",
              "pt": "Escolher locais sem considerar percursos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test performer scale against architectural distances",
              "nb": "Test skuespillerens skala mot arkitektoniske avstander",
              "fr": "Tester l'échelle des interprètes face aux distances architecturales",
              "pt": "Testar escala dos intérpretes perante distâncias arquitetónicas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Landscape and architectural composition. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test performer scale against architectural distances.",
          "nb": "Landskap og arkitektonisk komposisjon. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test skuespillerens skala mot arkitektoniske avstander.",
          "fr": "Composition paysagère et architecturale. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester l'échelle des interprètes face aux distances architecturales.",
          "pt": "Composição paisagística e arquitetónica. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar escala dos intérpretes perante distâncias arquitetónicas."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_head_on_2004",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Cross-border production, cultural context and continuity",
      "nb": "Grensekryssende produksjon, kulturkontekst og kontinuitet",
      "fr": "Production transfrontalière, contexte culturel et raccords",
      "pt": "Produção transfronteiriça, contexto cultural e continuidade"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Head On",
        "publisher": "Wüste Film",
        "url": "https://www.wuestefilm.de/en/filme/gegen-die-wand/"
      },
      {
        "id": "s1",
        "title": "Head-On - BFI Southbank Programme Notes",
        "publisher": "British Film Institute",
        "url": "https://bfidatadigipres.github.io/t%20a%20p%20e%20%20presents%3Cbr%3E%20but%20where%20are%20you%20really%20from%20%26%2363/2021/07/11/head-on/"
      },
      {
        "id": "s2",
        "title": "Head-On",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/head-on/"
      },
      {
        "id": "s3",
        "title": "HEAD ON: The Films of Fatih Akin",
        "publisher": "Goethe-Institut",
        "url": "https://www.goethe.de/ins/us/en/ver.cfm?event_id=21131581"
      }
    ],
    "questions": [
      {
        "id": "head-on-units",
        "area": "research",
        "prompt": {
          "en": "Hamburg and Turkish production units. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Opptaksenheter i Hamburg og Tyrkia. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Équipes de tournage à Hambourg et en Turquie. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Equipas de filmagem em Hamburgo e na Turquia. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Coordinate shared continuity records between units",
              "nb": "Samordne felles kontinuitetsnotater mellom enhetene",
              "fr": "Coordonner les dossiers de raccord entre équipes",
              "pt": "Coordenar registos de continuidade entre equipas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let each unit use unrelated character designs",
              "nb": "La hver enhet bruke ulike karakterdesign",
              "fr": "Laisser chaque équipe utiliser des designs de personnages distincts",
              "pt": "Deixar cada equipa usar designs de personagens desconexos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Delay coordination until the final edit",
              "nb": "Utsett samordning til sluttklippen",
              "fr": "Reporter la coordination au montage final",
              "pt": "Adiar coordenação até à montagem final"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Hamburg and Turkish production units. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Coordinate shared continuity records between units.",
          "nb": "Opptaksenheter i Hamburg og Tyrkia. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Samordne felles kontinuitetsnotater mellom enhetene.",
          "fr": "Équipes de tournage à Hambourg et en Turquie. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Coordonner les dossiers de raccord entre équipes.",
          "pt": "Equipas de filmagem em Hamburgo e na Turquia. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Coordenar registos de continuidade entre equipas."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "head-on-culture",
        "area": "research",
        "prompt": {
          "en": "German-Turkish border-crossing cinema. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tysk-tyrkisk grensekryssende film. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Cinéma germano-turc transfrontalier. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Cinema germano-turco transfronteiriço. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce cultural identity to visual stereotypes",
              "nb": "Reduser kulturell identitet til visuelle stereotypier",
              "fr": "Réduire l'identité culturelle à des stéréotypes visuels",
              "pt": "Reduzir identidade cultural a estereótipos visuais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Translate idioms without checking context",
              "nb": "Oversett uttrykk uten å undersøke kontekst",
              "fr": "Traduire les expressions sans vérifier leur contexte",
              "pt": "Traduzir expressões sem verificar contexto"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop culturally specific dialogue with bilingual collaborators",
              "nb": "Utvikle kulturspesifikk dialog med tospråklige samarbeidspartnere",
              "fr": "Développer un dialogue culturellement précis avec des collaborateurs bilingues",
              "pt": "Desenvolver diálogo culturalmente específico com colaboradores bilingues"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "German-Turkish border-crossing cinema. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Develop culturally specific dialogue with bilingual collaborators.",
          "nb": "Tysk-tyrkisk grensekryssende film. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Utvikle kulturspesifikk dialog med tospråklige samarbeidspartnere.",
          "fr": "Cinéma germano-turc transfrontalier. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Développer un dialogue culturellement précis avec des collaborateurs bilingues.",
          "pt": "Cinema germano-turco transfronteiriço. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Desenvolver diálogo culturalmente específico com colaboradores bilingues."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "head-on-music",
        "area": "sound",
        "prompt": {
          "en": "Music and location sound across production units. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Musikk og stedslyd på tvers av opptaksenheter. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Musique et sons directs entre équipes. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Música e som local entre equipas. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Defer all music rights checks until release",
              "nb": "Utsett alle rettighetskontroller til lansering",
              "fr": "Reporter toutes les vérifications de droits à la sortie",
              "pt": "Adiar todas as verificações de direitos até à estreia"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan source music clearance and location-specific ambience",
              "nb": "Planlegg musikkrettigheter og stedsspesifikk miljølyd",
              "fr": "Prévoir les droits musicaux et ambiances propres aux lieux",
              "pt": "Planear direitos musicais e ambientes específicos dos locais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical ambience for every city",
              "nb": "Bruk identisk miljølyd i hver by",
              "fr": "Utiliser une ambiance identique dans chaque ville",
              "pt": "Usar ambiente idêntico em cada cidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Music and location sound across production units. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Plan source music clearance and location-specific ambience.",
          "nb": "Musikk og stedslyd på tvers av opptaksenheter. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Planlegg musikkrettigheter og stedsspesifikk miljølyd.",
          "fr": "Musique et sons directs entre équipes. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Prévoir les droits musicaux et ambiances propres aux lieux.",
          "pt": "Música e som local entre equipas. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Planear direitos musicais e ambientes específicos dos locais."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_pieta_2012",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Industrial change, constrained schedule and social themes",
      "nb": "Industriell endring, stram opptaksplan og samfunnstemaer",
      "fr": "Mutation industrielle, calendrier contraint et thèmes sociaux",
      "pt": "Mudança industrial, calendário restrito e temas sociais"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Pieta",
        "publisher": "La Biennale di Venezia",
        "url": "https://asac.labiennale.org/attivita/cinema/230584"
      },
      {
        "id": "s1",
        "title": "Pieta (2012)",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?mode=INDEX_FILMS_LIST&movieCd=20124934&pageIndex=1&pageRowSize=10&peopleCd=&s_genre=ALL&searchKeyword=Pieta&searchType=ALL&strMenuId=010401"
      },
      {
        "id": "s2",
        "title": "The Return of KIM Ki-duk",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/news/interview.jsp?mode=INTERVIEW_VIEW&seq=19"
      },
      {
        "id": "s3",
        "title": "PIETA Wins Best Picture at Blue Dragon Awards",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/news/news.jsp?blbdComCd=601006&mode=VIEW&pageIndex=8&returnUrl=&searchKeyword=&seq=2054"
      }
    ],
    "questions": [
      {
        "id": "pieta-industry",
        "area": "research",
        "prompt": {
          "en": "Disappearing industrial locations. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Industrimiljøer som forsvinner. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Sites industriels en disparition. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Locais industriais em desaparecimento. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat every workshop as a generic industrial backdrop",
              "nb": "Behandle hvert verksted som generisk industribakgrunn",
              "fr": "Traiter chaque atelier comme un décor industriel générique",
              "pt": "Tratar cada oficina como cenário industrial genérico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Enter active industrial spaces without permission",
              "nb": "Gå inn i aktive industrilokaler uten tillatelse",
              "fr": "Entrer dans des locaux industriels actifs sans autorisation",
              "pt": "Entrar em espaços industriais ativos sem autorização"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Document local working life with consent and safe access",
              "nb": "Dokumenter lokalt arbeidsliv med samtykke og trygg adkomst",
              "fr": "Documenter le travail local avec consentement et accès sûr",
              "pt": "Documentar trabalho local com consentimento e acesso seguro"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Disappearing industrial locations. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Document local working life with consent and safe access.",
          "nb": "Industrimiljøer som forsvinner. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Dokumenter lokalt arbeidsliv med samtykke og trygg adkomst.",
          "fr": "Sites industriels en disparition. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Documenter le travail local avec consentement et accès sûr.",
          "pt": "Locais industriais em desaparecimento. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Documentar trabalho local com consentimento e acesso seguro."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "pieta-schedule",
        "area": "research",
        "prompt": {
          "en": "Short shooting period and small crew. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Kort opptaksperiode og lite team. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Tournage court et équipe réduite. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Filmagem curta e equipa reduzida. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Schedule complex scenes without preparation",
              "nb": "Planlegg krevende scener uten forberedelser",
              "fr": "Planifier des scènes complexes sans préparation",
              "pt": "Planear cenas complexas sem preparação"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prioritize essential setups and protect breaks in the schedule",
              "nb": "Prioriter nødvendige oppsett og sikre pauser i planen",
              "fr": "Prioriser les installations essentielles et préserver les pauses",
              "pt": "Priorizar montagens essenciais e preservar pausas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume a small budget justifies unlimited overtime",
              "nb": "Anta at lite budsjett forsvarer ubegrenset overtid",
              "fr": "Supposer qu'un petit budget justifie des heures illimitées",
              "pt": "Supor que orçamento reduzido justifica horas ilimitadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Short shooting period and small crew. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Prioritize essential setups and protect breaks in the schedule.",
          "nb": "Kort opptaksperiode og lite team. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Prioriter nødvendige oppsett og sikre pauser i planen.",
          "fr": "Tournage court et équipe réduite. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Prioriser les installations essentielles et préserver les pauses.",
          "pt": "Filmagem curta e equipa reduzida. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Priorizar montagens essenciais e preservar pausas."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "pieta-theme",
        "area": "editing",
        "prompt": {
          "en": "Money and family as linked themes. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Penger og familie som sammenknyttede temaer. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Argent et famille comme thèmes liés. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Dinheiro e família como temas ligados. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare cuts that connect economic pressure and family choices",
              "nb": "Sammenlign klipp som kobler økonomisk press og familievalg",
              "fr": "Comparer des montages reliant pression économique et choix familiaux",
              "pt": "Comparar montagens que liguem pressão económica e escolhas familiares"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce all characters to one motivation",
              "nb": "Reduser alle figurer til én motivasjon",
              "fr": "Réduire tous les personnages à une motivation",
              "pt": "Reduzir todas as personagens a uma motivação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain every theme through repeated captions",
              "nb": "Forklar alle temaer med gjentatte tekstplakater",
              "fr": "Expliquer chaque thème par des cartons répétés",
              "pt": "Explicar cada tema por letreiros repetidos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Money and family as linked themes. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare cuts that connect economic pressure and family choices.",
          "nb": "Penger og familie som sammenknyttede temaer. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign klipp som kobler økonomisk press og familievalg.",
          "fr": "Argent et famille comme thèmes liés. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer des montages reliant pression économique et choix familiaux.",
          "pt": "Dinheiro e família como temas ligados. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar montagens que liguem pressão económica e escolhas familiares."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_black_coal_thin_ice_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Industrial noir, neon contrast and limited resources",
      "nb": "Industrinoir, neonkontrast og begrensede ressurser",
      "fr": "Film noir industriel, néons et ressources limitées",
      "pt": "Noir industrial, néon e recursos limitados"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Black Coal, Thin Ice",
        "publisher": "Tribeca Festival",
        "url": "https://tribecafilm.com/festival/archive/53208b5bc07f5df7d200092f-black-coal-thin-ice"
      },
      {
        "id": "s1",
        "title": "Black Coal, Thin Ice - BFI London Film Festival",
        "publisher": "British Film Institute",
        "url": "https://whatson.bfi.org.uk/LFF/Online/default.asp?BOparam%3A%3AWScontent%3A%3AloadArticle%3A%3Apermalink=blackcoalthinice"
      },
      {
        "id": "s2",
        "title": "ND/NF Interview: Vivian Qu",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/blog/interview-vivian-qu/"
      },
      {
        "id": "s3",
        "title": "Berlin Fest Awards Top Prize to Diao Yinan's Black Coal, Thin Ice",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/daily/berlin-awards-hong-kongs-black-coal-thin-ice-top-prize-linklater-wins-best/"
      }
    ],
    "questions": [
      {
        "id": "black-coal-thin-ice-neon",
        "area": "camera",
        "prompt": {
          "en": "Colored neon and industrial winter setting. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Farget neon og industrielt vintermiljø. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Néons colorés et milieu industriel hivernal. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Néon colorido e ambiente industrial de inverno. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore face exposure in mixed colored light",
              "nb": "Ignorer ansiktseksponering i blandet fargelys",
              "fr": "Ignorer l'exposition des visages en lumière mixte",
              "pt": "Ignorar exposição facial em luz colorida mista"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test reflective winter surfaces under colored practical lights",
              "nb": "Test reflekterende vinterflater under fargede praktiske lyskilder",
              "fr": "Tester les surfaces hivernales réfléchissantes sous lumières pratiques colorées",
              "pt": "Testar superfícies de inverno refletoras sob luzes práticas coloridas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Apply identical neon color to all locations",
              "nb": "Bruk identisk neonfarge på alle steder",
              "fr": "Appliquer la même couleur néon à tous les lieux",
              "pt": "Aplicar cor de néon idêntica em todos os locais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Colored neon and industrial winter setting. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test reflective winter surfaces under colored practical lights.",
          "nb": "Farget neon og industrielt vintermiljø. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test reflekterende vinterflater under fargede praktiske lyskilder.",
          "fr": "Néons colorés et milieu industriel hivernal. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester les surfaces hivernales réfléchissantes sous lumières pratiques colorées.",
          "pt": "Néon colorido e ambiente industrial de inverno. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar superfícies de inverno refletoras sob luzes práticas coloridas."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "black-coal-thin-ice-time",
        "area": "editing",
        "prompt": {
          "en": "Narrative shift between 1999 and 2004. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Fortellingsskifte mellom 1999 og 2004. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Changement narratif entre 1999 et 2004. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Mudança narrativa entre 1999 e 2004. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Use changed routines and visual cues to establish elapsed time",
              "nb": "Bruk endrede rutiner og visuelle tegn for å vise tid som har gått",
              "fr": "Utiliser routines et indices visuels modifiés pour établir le temps écoulé",
              "pt": "Usar rotinas e sinais visuais alterados para estabelecer tempo decorrido"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep every environment unchanged across years",
              "nb": "Hold alle miljøer uendret gjennom årene",
              "fr": "Garder chaque environnement identique au fil des ans",
              "pt": "Manter todos os ambientes inalterados ao longo dos anos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain each elapsed month in dialogue",
              "nb": "Forklar hver måned som har gått i dialog",
              "fr": "Expliquer chaque mois écoulé en dialogue",
              "pt": "Explicar cada mês decorrido em diálogo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Narrative shift between 1999 and 2004. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Use changed routines and visual cues to establish elapsed time.",
          "nb": "Fortellingsskifte mellom 1999 og 2004. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Bruk endrede rutiner og visuelle tegn for å vise tid som har gått.",
          "fr": "Changement narratif entre 1999 et 2004. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Utiliser routines et indices visuels modifiés pour établir le temps écoulé.",
          "pt": "Mudança narrativa entre 1999 e 2004. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Usar rotinas e sinais visuais alterados para estabelecer tempo decorrido."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "black-coal-thin-ice-budget",
        "area": "research",
        "prompt": {
          "en": "Independent vision under budget constraints. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Selvstendig uttrykk under budsjettbegrensninger. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Vision indépendante sous contrainte budgétaire. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Visão independente sob limitações orçamentais. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut every department by the same percentage",
              "nb": "Kutt alle avdelinger med samme prosent",
              "fr": "Réduire chaque département du même pourcentage",
              "pt": "Cortar todos os departamentos pela mesma percentagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore production costs until filming ends",
              "nb": "Ignorer produksjonskostnader til opptakene slutter",
              "fr": "Ignorer les coûts jusqu'à la fin du tournage",
              "pt": "Ignorar custos até ao fim da filmagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Protect essential visual motifs while simplifying coverage",
              "nb": "Bevar sentrale visuelle motiver mens opptaksdekningen forenkles",
              "fr": "Préserver les motifs essentiels tout en simplifiant la couverture",
              "pt": "Preservar motivos essenciais simplificando cobertura"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Independent vision under budget constraints. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Protect essential visual motifs while simplifying coverage.",
          "nb": "Selvstendig uttrykk under budsjettbegrensninger. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Bevar sentrale visuelle motiver mens opptaksdekningen forenkles.",
          "fr": "Vision indépendante sous contrainte budgétaire. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Préserver les motifs essentiels tout en simplifiant la couverture.",
          "pt": "Visão independente sob limitações orçamentais. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Preservar motivos essenciais simplificando cobertura."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_from_afar_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Caracas geography, restrained framing and ambiguity",
      "nb": "Caracas-geografi, tilbakeholdent utsnitt og tvetydighet",
      "fr": "Géographie de Caracas, cadrage retenu et ambiguïté",
      "pt": "Geografia de Caracas, enquadramento contido e ambiguidade"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Desde allá",
        "publisher": "La Biennale di Venezia",
        "url": "https://asac.labiennale.org/attivita/cinema/257956"
      },
      {
        "id": "s1",
        "title": "Film of the week: From Afar",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-from-afar"
      },
      {
        "id": "s2",
        "title": "The Politics of Looking: An Interview with Lorenzo Vigas",
        "publisher": "Institute of Contemporary Arts",
        "url": "https://archive.ica.art/bulletin/politics-looking-interview-lorenzo-vigas"
      },
      {
        "id": "s3",
        "title": "Opposite Country: Lorenzo Vigas on Anamorphic Intimacy in From Afar",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/opposite-country-lorenzo-vigas-from-afar/"
      }
    ],
    "questions": [
      {
        "id": "from-afar-depth",
        "area": "camera",
        "prompt": {
          "en": "Changing depth of field and class geography. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Skiftende dybdeskarphet og klassegeografi. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Profondeur de champ variable et géographie sociale. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Profundidade de campo variável e geografia social. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare focus choices that reveal or withhold context",
              "nb": "Sammenlign fokusvalg som avdekker eller holder tilbake kontekst",
              "fr": "Comparer les mises au point révélant ou retenant le contexte",
              "pt": "Comparar escolhas de foco que revelam ou ocultam contexto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep every background blurred regardless of meaning",
              "nb": "Hold alle bakgrunner uskarpe uansett betydning",
              "fr": "Garder tous les arrière-plans flous sans égard au sens",
              "pt": "Manter todos os fundos desfocados independentemente do sentido"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use arbitrary focus shifts at every line",
              "nb": "Bruk vilkårlige fokusskifter ved hver replikk",
              "fr": "Changer arbitrairement le point à chaque réplique",
              "pt": "Mudar arbitrariamente o foco a cada fala"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Changing depth of field and class geography. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare focus choices that reveal or withhold context.",
          "nb": "Skiftende dybdeskarphet og klassegeografi. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign fokusvalg som avdekker eller holder tilbake kontekst.",
          "fr": "Profondeur de champ variable et géographie sociale. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer les mises au point révélant ou retenant le contexte.",
          "pt": "Profundidade de campo variável e geografia social. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar escolhas de foco que revelam ou ocultam contexto."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "from-afar-locations",
        "area": "research",
        "prompt": {
          "en": "Extended location scouting and natural light. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Langvarig stedsresearch og naturlig lys. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Repérages prolongés et lumière naturelle. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Pesquisa prolongada de locais e luz natural. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Approve locations from a single daytime photograph",
              "nb": "Godkjenn steder fra ett dagslysbilde",
              "fr": "Valider les lieux à partir d'une seule photo diurne",
              "pt": "Aprovar locais por uma única fotografia diurna"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore access and community permission",
              "nb": "Ignorer adkomst og tillatelse fra lokalmiljøet",
              "fr": "Ignorer l'accès et l'autorisation de la communauté",
              "pt": "Ignorar acesso e autorização da comunidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record daylight changes and neighborhood context during scouting",
              "nb": "Registrer dagslysendringer og nabolagskontekst under stedsresearch",
              "fr": "Noter les variations du jour et le contexte des quartiers au repérage",
              "pt": "Registar variações de luz natural e contexto dos bairros na pesquisa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Extended location scouting and natural light. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Record daylight changes and neighborhood context during scouting.",
          "nb": "Langvarig stedsresearch og naturlig lys. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Registrer dagslysendringer og nabolagskontekst under stedsresearch.",
          "fr": "Repérages prolongés et lumière naturelle. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Noter les variations du jour et le contexte des quartiers au repérage.",
          "pt": "Pesquisa prolongada de locais e luz natural. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Registar variações de luz natural e contexto dos bairros na pesquisa."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "from-afar-ambiguity",
        "area": "editing",
        "prompt": {
          "en": "Ambiguity strengthened through editing. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tvetydighet styrket gjennom klipping. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Ambiguïté renforcée au montage. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Ambiguidade reforçada na montagem. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Add narration explaining each uncertain gesture",
              "nb": "Legg til fortellerstemme som forklarer hver usikker gest",
              "fr": "Ajouter une narration expliquant chaque geste incertain",
              "pt": "Adicionar narração explicando cada gesto incerto"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test withholding explanatory dialogue while preserving causal clarity",
              "nb": "Test å holde tilbake forklarende dialog og bevare årsakssammenheng",
              "fr": "Tester la rétention du dialogue explicatif en gardant la causalité claire",
              "pt": "Testar omissão de diálogo explicativo preservando clareza causal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every cue to character relationships",
              "nb": "Fjern alle spor av karakterrelasjoner",
              "fr": "Supprimer tous les indices des relations",
              "pt": "Eliminar todos os indícios das relações"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ambiguity strengthened through editing. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test withholding explanatory dialogue while preserving causal clarity.",
          "nb": "Tvetydighet styrket gjennom klipping. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test å holde tilbake forklarende dialog og bevare årsakssammenheng.",
          "fr": "Ambiguïté renforcée au montage. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester la rétention du dialogue explicatif en gardant la causalité claire.",
          "pt": "Ambiguidade reforçada na montagem. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar omissão de diálogo explicativo preservando clareza causal."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_room_next_door_2024",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Actor-centered color, reconstructed city and adaptation",
      "nb": "Skuespillersentrerte farger, rekonstruert by og adaptasjon",
      "fr": "Couleur centrée sur le jeu, ville reconstruite et adaptation",
      "pt": "Cor centrada na atuação, cidade reconstruída e adaptação"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Room Next Door",
        "publisher": "La Biennale di Venezia",
        "url": "https://www.labiennale.org/en/cinema/2024/venezia-81-competition/room-next-door"
      },
      {
        "id": "s1",
        "title": "Official awards of the 81st Venice International Film Festival",
        "publisher": "La Biennale di Venezia",
        "url": "https://www.labiennale.org/en/news/official-awards-81st-venice-international-film-festival"
      },
      {
        "id": "s2",
        "title": "The Room Next Door",
        "publisher": "Edu Grau",
        "url": "https://www.edugrau.com/features/c-c-c-c-passing-530"
      },
      {
        "id": "s3",
        "title": "How Pedro Almodóvar Creates His Signature, Vibrant Look",
        "publisher": "Vanity Fair",
        "url": "https://www.vanityfair.com/hollywood/story/the-room-next-door-pedro-almodovar-shot-list-awards-insider"
      }
    ],
    "questions": [
      {
        "id": "the-room-next-door-city",
        "area": "research",
        "prompt": {
          "en": "New York research and Spanish reconstruction. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "New York-research og spansk rekonstruksjon. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Recherche new-yorkaise et reconstruction espagnole. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Pesquisa em Nova Iorque e reconstrução espanhola. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume every modern city looks the same",
              "nb": "Anta at alle moderne byer ser like ut",
              "fr": "Supposer que toutes les villes modernes se ressemblent",
              "pt": "Supor que todas as cidades modernas são iguais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose locations without checking their visual continuity",
              "nb": "Velg steder uten å sjekke visuell kontinuitet",
              "fr": "Choisir les lieux sans vérifier leurs raccords visuels",
              "pt": "Escolher locais sem verificar continuidade visual"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a reference book matching architecture and street details",
              "nb": "Bygg en referansebok som samordner arkitektur og gatedetaljer",
              "fr": "Créer un dossier raccordant architecture et détails de rue",
              "pt": "Criar dossier que coordene arquitetura e detalhes de rua"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "New York research and Spanish reconstruction. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Build a reference book matching architecture and street details.",
          "nb": "New York-research og spansk rekonstruksjon. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Bygg en referansebok som samordner arkitektur og gatedetaljer.",
          "fr": "Recherche new-yorkaise et reconstruction espagnole. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Créer un dossier raccordant architecture et détails de rue.",
          "pt": "Pesquisa em Nova Iorque e reconstrução espanhola. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Criar dossier que coordene arquitetura e detalhes de rua."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "the-room-next-door-color",
        "area": "camera",
        "prompt": {
          "en": "Actor-centered composition and color palette. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Skuespillersentrert komposisjon og fargepalett. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Composition centrée sur le jeu et palette colorée. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Composição centrada na atuação e paleta cromática. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Apply one saturated grade to every scene",
              "nb": "Legg én mettet fargekorrigering på alle scener",
              "fr": "Appliquer un étalonnage saturé à toutes les scènes",
              "pt": "Aplicar gradação saturada a todas as cenas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test costume and set colors against the performers' faces",
              "nb": "Test kostyme- og scenografifarger mot skuespillernes ansikter",
              "fr": "Tester costumes et décors en relation avec les visages",
              "pt": "Testar cores de figurinos e cenários em relação aos rostos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose every color independently of the performers",
              "nb": "Velg hver farge uavhengig av skuespillerne",
              "fr": "Choisir chaque couleur indépendamment des interprètes",
              "pt": "Escolher cada cor independentemente dos intérpretes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Actor-centered composition and color palette. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test costume and set colors against the performers' faces.",
          "nb": "Skuespillersentrert komposisjon og fargepalett. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test kostyme- og scenografifarger mot skuespillernes ansikter.",
          "fr": "Composition centrée sur le jeu et palette colorée. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester costumes et décors en relation avec les visages.",
          "pt": "Composição centrada na atuação e paleta cromática. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar cores de figurinos e cenários em relação aos rostos."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "the-room-next-door-read",
        "area": "research",
        "prompt": {
          "en": "Adaptation and table-read process. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Adaptasjon og manuslesning. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Adaptation et lecture collective. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Adaptação e leitura de mesa. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Use a read-through to test dialogue rhythm and character distinctions",
              "nb": "Bruk manuslesning til å teste dialogrytme og karakterforskjeller",
              "fr": "Utiliser une lecture pour tester rythme et distinction des personnages",
              "pt": "Usar leitura para testar ritmo e distinção das personagens"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Finalize dialogue without hearing it spoken",
              "nb": "Ferdigstill dialog uten å høre den fremført",
              "fr": "Finaliser les dialogues sans les entendre",
              "pt": "Finalizar diálogo sem o ouvir falado"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make every character speak in an identical rhythm",
              "nb": "La alle figurer snakke i identisk rytme",
              "fr": "Faire parler tous les personnages au même rythme",
              "pt": "Fazer todas as personagens falar no mesmo ritmo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Adaptation and table-read process. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Use a read-through to test dialogue rhythm and character distinctions.",
          "nb": "Adaptasjon og manuslesning. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Bruk manuslesning til å teste dialogrytme og karakterforskjeller.",
          "fr": "Adaptation et lecture collective. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Utiliser une lecture pour tester rythme et distinction des personnages.",
          "pt": "Adaptação e leitura de mesa. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Usar leitura para testar ritmo e distinção das personagens."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_milk_of_sorrow_2009",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Conflict memory, cultural context and visual authorship",
      "nb": "Konfliktminne, kulturkontekst og visuelt uttrykk",
      "fr": "Mémoire du conflit, contexte culturel et écriture visuelle",
      "pt": "Memória do conflito, contexto cultural e autoria visual"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Milk of Sorrow",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/viden-om-film/filmdatabasen/film/faustas-perler"
      },
      {
        "id": "s1",
        "title": "The Milk of Sorrow",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/film/89662/"
      },
      {
        "id": "s2",
        "title": "World Cinema Fund supported projects",
        "publisher": "Berlin International Film Festival",
        "url": "https://www.berlinale.de/de/wcf/gefoerderte-projekte.html"
      },
      {
        "id": "s3",
        "title": "Women's work: ten female filmmakers at Cannes 2016",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/news/womens-work-ten-female-filmmakers-cannes-2016"
      }
    ],
    "questions": [
      {
        "id": "the-milk-of-sorrow-memory",
        "area": "research",
        "prompt": {
          "en": "Conflict memory and inherited experience. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Konfliktminne og nedarvede erfaringer. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Mémoire du conflit et expérience héritée. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Memória do conflito e experiência herdada. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Generalize one character's experience to every community",
              "nb": "Generaliser én figurs erfaring til alle lokalsamfunn",
              "fr": "Généraliser l'expérience d'un personnage à toutes les communautés",
              "pt": "Generalizar experiência de uma personagem a todas as comunidades"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Consult relevant communities and distinguish fictional belief from documented history",
              "nb": "Rådfør deg med berørte miljøer og skill fiktive forestillinger fra dokumentert historie",
              "fr": "Consulter les communautés et distinguer croyances fictives et histoire documentée",
              "pt": "Consultar comunidades e distinguir crenças ficcionais de história documentada"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat a fictional character's belief as medical evidence",
              "nb": "Behandle en fiktiv figurs forestilling som medisinsk bevis",
              "fr": "Traiter la croyance fictive comme preuve médicale",
              "pt": "Tratar crença ficcional como prova médica"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Conflict memory and inherited experience. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Consult relevant communities and distinguish fictional belief from documented history.",
          "nb": "Konfliktminne og nedarvede erfaringer. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Rådfør deg med berørte miljøer og skill fiktive forestillinger fra dokumentert historie.",
          "fr": "Mémoire du conflit et expérience héritée. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Consulter les communautés et distinguer croyances fictives et histoire documentée.",
          "pt": "Memória do conflito e experiência herdada. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Consultar comunidades e distinguir crenças ficcionais de história documentada."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-milk-of-sorrow-image",
        "area": "camera",
        "prompt": {
          "en": "Visually inventive independent cinematography. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Visuelt nyskapende uavhengig filmfoto. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Photographie indépendante inventive. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Fotografia independente inventiva. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test composition and color against the character's emotional distance",
              "nb": "Test komposisjon og farge mot figurens følelsesmessige avstand",
              "fr": "Tester composition et couleur selon la distance affective du personnage",
              "pt": "Testar composição e cor conforme distância emocional da personagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use exoticizing imagery without contextual research",
              "nb": "Bruk eksotiserende bilder uten kontekstuell research",
              "fr": "Employer des images exotisantes sans recherche contextuelle",
              "pt": "Usar imagens exotizantes sem pesquisa contextual"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select a camera look without testing actual locations",
              "nb": "Velg kamerauttrykk uten å teste virkelige steder",
              "fr": "Choisir une image caméra sans tester les lieux réels",
              "pt": "Escolher visual de câmara sem testar locais reais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Visually inventive independent cinematography. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test composition and color against the character's emotional distance.",
          "nb": "Visuelt nyskapende uavhengig filmfoto. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test komposisjon og farge mot figurens følelsesmessige avstand.",
          "fr": "Photographie indépendante inventive. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester composition et couleur selon la distance affective du personnage.",
          "pt": "Fotografia independente inventiva. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar composição e cor conforme distância emocional da personagem."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "the-milk-of-sorrow-fund",
        "area": "research",
        "prompt": {
          "en": "International film development support. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Internasjonal utviklingsstøtte til film. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Soutien international au développement cinématographique. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Apoio internacional ao desenvolvimento cinematográfico. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume festival recognition guarantees future funding",
              "nb": "Anta at festivalanerkjennelse garanterer videre finansiering",
              "fr": "Supposer que la reconnaissance garantit un financement futur",
              "pt": "Supor que reconhecimento garante financiamento futuro"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Omit the development budget from the proposal",
              "nb": "Utelat utviklingsbudsjettet fra søknaden",
              "fr": "Omettre le budget de développement du dossier",
              "pt": "Omitir orçamento de desenvolvimento da proposta"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prepare a development proposal with local creative responsibilities",
              "nb": "Forbered utviklingssøknad med lokalt kreativt ansvar",
              "fr": "Préparer un dossier précisant les responsabilités créatives locales",
              "pt": "Preparar proposta de desenvolvimento com responsabilidades criativas locais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "International film development support. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Prepare a development proposal with local creative responsibilities.",
          "nb": "Internasjonal utviklingsstøtte til film. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Forbered utviklingssøknad med lokalt kreativt ansvar.",
          "fr": "Soutien international au développement cinématographique. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Préparer un dossier précisant les responsabilités créatives locales.",
          "pt": "Apoio internacional ao desenvolvimento cinematográfico. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Preparar proposta de desenvolvimento com responsabilidades criativas locais."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_somewhere_2010",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Hotel routine, restrained coverage and real-time editing",
      "nb": "Hotellrutiner, nøktern opptaksdekning og sanntidsklipp",
      "fr": "Routine hôtelière, couverture retenue et montage en temps réel",
      "pt": "Rotina hoteleira, cobertura contida e montagem em tempo real"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Somewhere: About The Production",
        "publisher": "Focus Features",
        "url": "https://www.focusfeatures.com/article/somewhere__about__the_production?film=somewhere"
      },
      {
        "id": "s1",
        "title": "Somewhere",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/cinemateket/biograf/alle-film/film/25592"
      },
      {
        "id": "s2",
        "title": "Where to begin with Sofia Coppola",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/where-begin-sofia-coppola"
      },
      {
        "id": "s3",
        "title": "History of the Venice Film Festival",
        "publisher": "La Biennale di Venezia",
        "url": "https://www.labiennale.org/en/history-venice-film-festival"
      }
    ],
    "questions": [
      {
        "id": "somewhere-hotel",
        "area": "research",
        "prompt": {
          "en": "Hotel immersion and small-scale production. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Hotellfordypning og småskala produksjon. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Immersion hôtelière et production à petite échelle. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Imersão hoteleira e produção em pequena escala. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Observe permitted daily hotel routines before writing original scenes",
              "nb": "Observer tillatte daglige hotellrutiner før originale scener skrives",
              "fr": "Observer les routines hôtelières autorisées avant d'écrire des scènes originales",
              "pt": "Observar rotinas hoteleiras permitidas antes de escrever cenas originais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Record private guests without their consent",
              "nb": "Ta opp private gjester uten samtykke",
              "fr": "Enregistrer des clients privés sans consentement",
              "pt": "Gravar hóspedes privados sem consentimento"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use only luxury advertisements as location research",
              "nb": "Bruk bare luksusreklamer som stedsresearch",
              "fr": "Utiliser uniquement des publicités de luxe comme repérage",
              "pt": "Usar apenas anúncios de luxo como pesquisa local"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Hotel immersion and small-scale production. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Observe permitted daily hotel routines before writing original scenes.",
          "nb": "Hotellfordypning og småskala produksjon. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Observer tillatte daglige hotellrutiner før originale scener skrives.",
          "fr": "Immersion hôtelière et production à petite échelle. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Observer les routines hôtelières autorisées avant d'écrire des scènes originales.",
          "pt": "Imersão hoteleira e produção em pequena escala. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Observar rotinas hoteleiras permitidas antes de escrever cenas originais."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "somewhere-duration",
        "area": "editing",
        "prompt": {
          "en": "Real-time editing method. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Klippemetode i sanntid. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Méthode de montage en temps réel. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Método de montagem em tempo real. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove all pauses automatically during assembly",
              "nb": "Fjern alle pauser automatisk under sammenstilling",
              "fr": "Supprimer automatiquement toutes les pauses au montage",
              "pt": "Eliminar automaticamente todas as pausas na montagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Cut every routine to the same number of seconds",
              "nb": "Klipp hver rutine til samme antall sekunder",
              "fr": "Monter chaque routine au même nombre de secondes",
              "pt": "Montar cada rotina com o mesmo número de segundos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a complete routine with a compressed version",
              "nb": "Sammenlign en fullstendig rutine med en komprimert versjon",
              "fr": "Comparer une routine complète et une version condensée",
              "pt": "Comparar rotina completa e versão condensada"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Real-time editing method. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare a complete routine with a compressed version.",
          "nb": "Klippemetode i sanntid. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign en fullstendig rutine med en komprimert versjon.",
          "fr": "Méthode de montage en temps réel. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer une routine complète et une version condensée.",
          "pt": "Método de montagem em tempo real. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar rotina completa e versão condensada."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "somewhere-solitude",
        "area": "camera",
        "prompt": {
          "en": "Solitary routine and celebrity hotel cinema. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Ensom rutine og kjendisens hotellfilm. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Routine solitaire et cinéma hôtelier de célébrité. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Rotina solitária e cinema hoteleiro de celebridade. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Move the camera whenever the character is alone",
              "nb": "Beveg kameraet hver gang figuren er alene",
              "fr": "Déplacer la caméra chaque fois que le personnage est seul",
              "pt": "Mover a câmara sempre que a personagem está sozinha"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a static frame where ordinary actions reveal isolation",
              "nb": "Test et statisk utsnitt der hverdagslige handlinger viser isolasjon",
              "fr": "Tester un cadre fixe où des gestes quotidiens révèlent l'isolement",
              "pt": "Testar plano fixo em que ações quotidianas revelem isolamento"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Fill every shot with glamorous background action",
              "nb": "Fyll hvert opptak med glamorøs bakgrunnshandling",
              "fr": "Remplir chaque plan d'action glamour à l'arrière-plan",
              "pt": "Preencher cada plano com ação glamorosa ao fundo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Solitary routine and celebrity hotel cinema. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test a static frame where ordinary actions reveal isolation.",
          "nb": "Ensom rutine og kjendisens hotellfilm. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test et statisk utsnitt der hverdagslige handlinger viser isolasjon.",
          "fr": "Routine solitaire et cinéma hôtelier de célébrité. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester un cadre fixe où des gestes quotidiens révèlent l'isolement.",
          "pt": "Rotina solitária e cinema hoteleiro de celebridade. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar plano fixo em que ações quotidianas revelem isolamento."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_vera_drake_2004",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Character research, historical detail and rehearsal",
      "nb": "Karakterresearch, historiske detaljer og prøver",
      "fr": "Recherche des personnages, détails historiques et répétitions",
      "pt": "Pesquisa de personagens, detalhes históricos e ensaios"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Vera Drake",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/viden-om-film/filmdatabasen/film/vera-drakes-hemmelighed"
      },
      {
        "id": "s1",
        "title": "Vera Drake - BFI Southbank Programme Notes",
        "publisher": "British Film Institute",
        "url": "https://bfidatadigipres.github.io/mike%20leigh/2021/11/12/vera-drake/"
      },
      {
        "id": "s2",
        "title": "Mike Leigh interview: My job is to liberate actors",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/interviews/mike-leigh-interview-vera-drake"
      },
      {
        "id": "s3",
        "title": "Recent years - 2004",
        "publisher": "La Biennale di Venezia",
        "url": "https://www.labiennale.org/en/history/recent-years"
      }
    ],
    "questions": [
      {
        "id": "vera-drake-biography",
        "area": "research",
        "prompt": {
          "en": "Extended character research. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Langvarig karakterresearch. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Recherche approfondie des personnages. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Pesquisa aprofundada de personagens. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Develop separate biographies before ensemble rehearsals",
              "nb": "Utvikle separate biografier før ensembleprøver",
              "fr": "Développer des biographies distinctes avant les répétitions collectives",
              "pt": "Desenvolver biografias distintas antes de ensaios coletivos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give all characters identical backgrounds",
              "nb": "Gi alle figurer identisk bakgrunn",
              "fr": "Donner le même passé à tous les personnages",
              "pt": "Dar o mesmo passado a todas as personagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Skip historical research before improvisation",
              "nb": "Hopp over historisk research før improvisasjon",
              "fr": "Omettre la recherche historique avant improvisation",
              "pt": "Omitir pesquisa histórica antes da improvisação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Extended character research. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Develop separate biographies before ensemble rehearsals.",
          "nb": "Langvarig karakterresearch. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Utvikle separate biografier før ensembleprøver.",
          "fr": "Recherche approfondie des personnages. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Développer des biographies distinctes avant les répétitions collectives.",
          "pt": "Pesquisa aprofundada de personagens. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Desenvolver biografias distintas antes de ensaios coletivos."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "vera-drake-period",
        "area": "camera",
        "prompt": {
          "en": "Period design and specialist collaboration. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tidstypisk scenografi og fagsamarbeid. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Décors d'époque et collaboration spécialisée. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Cenários de época e colaboração especializada. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose props only for decorative appearance",
              "nb": "Velg rekvisitter bare etter dekorativt utseende",
              "fr": "Choisir les accessoires uniquement pour leur aspect décoratif",
              "pt": "Escolher adereços apenas pelo aspeto decorativo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore period differences in household routines",
              "nb": "Ignorer historiske forskjeller i husarbeid",
              "fr": "Ignorer les différences historiques des routines domestiques",
              "pt": "Ignorar diferenças históricas das rotinas domésticas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test researched domestic props with the lighting team",
              "nb": "Test historisk undersøkte husgeråd med lysteamet",
              "fr": "Tester les accessoires domestiques documentés avec l'équipe lumière",
              "pt": "Testar adereços domésticos pesquisados com a equipa de luz"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Period design and specialist collaboration. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test researched domestic props with the lighting team.",
          "nb": "Tidstypisk scenografi og fagsamarbeid. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test historisk undersøkte husgeråd med lysteamet.",
          "fr": "Décors d'époque et collaboration spécialisée. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester les accessoires domestiques documentés avec l'équipe lumière.",
          "pt": "Cenários de época e colaboração especializada. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar adereços domésticos pesquisados com a equipa de luz."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "vera-drake-improv",
        "area": "editing",
        "prompt": {
          "en": "Improvisation and structured scenes. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Improvisasjon og strukturerte scener. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Improvisation et scènes structurées. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Improvisação e cenas estruturadas. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all pauses between emotional reactions",
              "nb": "Fjern alle pauser mellom følelsesreaksjoner",
              "fr": "Supprimer toutes les pauses entre réactions émotionnelles",
              "pt": "Eliminar todas as pausas entre reações emocionais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare rehearsal versions before fixing scene beats",
              "nb": "Sammenlign prøveversjoner før scenens vendepunkter fastsettes",
              "fr": "Comparer les répétitions avant de fixer les temps dramatiques",
              "pt": "Comparar ensaios antes de fixar momentos dramáticos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep every improvised line regardless of function",
              "nb": "Behold hver improviserte replikk uansett funksjon",
              "fr": "Conserver chaque réplique improvisée sans considérer sa fonction",
              "pt": "Manter cada fala improvisada sem considerar função"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Improvisation and structured scenes. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare rehearsal versions before fixing scene beats.",
          "nb": "Improvisasjon og strukturerte scener. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign prøveversjoner før scenens vendepunkter fastsettes.",
          "fr": "Improvisation et scènes structurées. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer les répétitions avant de fixer les temps dramatiques.",
          "pt": "Improvisação e cenas estruturadas. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar ensaios antes de fixar momentos dramáticos."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_wrestler_2008",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Super 16, embodied performance and ambiguous endings",
      "nb": "Super 16, kroppslig spill og tvetydige avslutninger",
      "fr": "Super 16, jeu incarné et fins ambiguës",
      "pt": "Super 16, atuação corporal e finais ambíguos"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Wrestler",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/wrestler"
      },
      {
        "id": "s1",
        "title": "The Wrestler",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/55496-THE-WRESTLER"
      },
      {
        "id": "s2",
        "title": "Maryse Alberti Captures the Spirit of The Wrestler",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/maryse-alberti-the-wrestler-spirit-award-20090319/"
      },
      {
        "id": "s3",
        "title": "History of the Venice Film Festival",
        "publisher": "La Biennale di Venezia",
        "url": "https://www.labiennale.org/en/history-venice-film-festival"
      }
    ],
    "questions": [
      {
        "id": "the-wrestler-format",
        "area": "camera",
        "prompt": {
          "en": "Handheld Super 16 widescreen strategy. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Håndholdt Super 16 i bredformat. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Stratégie Super 16 panoramique à main levée. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Estratégia Super 16 panorâmica à mão. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Select film stock without exposure tests",
              "nb": "Velg filmmateriale uten eksponeringstester",
              "fr": "Choisir la pellicule sans essais d'exposition",
              "pt": "Escolher película sem testes de exposição"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use unstable camera movement in every shot",
              "nb": "Bruk ustabil kamerabevegelse i alle opptak",
              "fr": "Utiliser des mouvements instables dans chaque plan",
              "pt": "Usar movimentos instáveis em todos os planos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test handheld framing and grain under practical lighting",
              "nb": "Test håndholdt utsnitt og korn under praktisk lys",
              "fr": "Tester cadrage porté et grain sous lumières pratiques",
              "pt": "Testar enquadramento à mão e grão sob luzes práticas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Handheld Super 16 widescreen strategy. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test handheld framing and grain under practical lighting.",
          "nb": "Håndholdt Super 16 i bredformat. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test håndholdt utsnitt og korn under praktisk lys.",
          "fr": "Stratégie Super 16 panoramique à main levée. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester cadrage porté et grain sous lumières pratiques.",
          "pt": "Estratégia Super 16 panorâmica à mão. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar enquadramento à mão e grão sob luzes práticas."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "the-wrestler-performance",
        "area": "research",
        "prompt": {
          "en": "Independent wrestling environment and casting. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Uavhengig wrestlingmiljø og casting. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Milieu du catch indépendant et casting. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Ambiente de luta livre independente e elenco. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat all physical performers as interchangeable",
              "nb": "Behandle alle fysiske utøvere som utskiftbare",
              "fr": "Considérer tous les interprètes physiques comme interchangeables",
              "pt": "Considerar todos os intérpretes físicos intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Consult performers and qualified stunt specialists for safe staging",
              "nb": "Rådfør deg med utøvere og stuntfagfolk om trygg iscenesettelse",
              "fr": "Consulter interprètes et cascadeurs qualifiés pour une mise en scène sûre",
              "pt": "Consultar intérpretes e especialistas qualificados para encenação segura"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Demand realistic impacts without professional supervision",
              "nb": "Krev realistiske sammenstøt uten faglig tilsyn",
              "fr": "Exiger de vrais impacts sans encadrement professionnel",
              "pt": "Exigir impactos reais sem supervisão profissional"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Independent wrestling environment and casting. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Consult performers and qualified stunt specialists for safe staging.",
          "nb": "Uavhengig wrestlingmiljø og casting. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Rådfør deg med utøvere og stuntfagfolk om trygg iscenesettelse.",
          "fr": "Milieu du catch indépendant et casting. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Consulter interprètes et cascadeurs qualifiés pour une mise en scène sûre.",
          "pt": "Ambiente de luta livre independente e elenco. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Consultar intérpretes e especialistas qualificados para encenação segura."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-wrestler-ending",
        "area": "editing",
        "prompt": {
          "en": "Ambiguous final construction. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tvetydig sluttkonstruksjon. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Construction finale ambiguë. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Construção final ambígua. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare endings that leave the outcome open but character choice clear",
              "nb": "Sammenlign avslutninger med åpent utfall og tydelig karaktervalg",
              "fr": "Comparer des fins ouvertes où le choix du personnage reste clair",
              "pt": "Comparar finais abertos com escolha da personagem clara"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain the outcome in a definitive final caption",
              "nb": "Forklar utfallet i en endelig tekstplakat",
              "fr": "Expliquer l'issue dans un carton final définitif",
              "pt": "Explicar desfecho num letreiro final definitivo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all prior character motivation",
              "nb": "Fjern all tidligere karaktermotivasjon",
              "fr": "Supprimer toute motivation antérieure",
              "pt": "Eliminar toda motivação anterior"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ambiguous final construction. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare endings that leave the outcome open but character choice clear.",
          "nb": "Tvetydig sluttkonstruksjon. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign avslutninger med åpent utfall og tydelig karaktervalg.",
          "fr": "Construction finale ambiguë. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer des fins ouvertes où le choix du personnage reste clair.",
          "pt": "Construção final ambígua. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar finais abertos com escolha da personagem clara."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_there_is_no_evil_2020",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Anthology structure, ethical choices and production planning",
      "nb": "Antologistruktur, etiske valg og produksjonsplanlegging",
      "fr": "Structure d'anthologie, choix éthiques et planification",
      "pt": "Estrutura de antologia, escolhas éticas e planeamento"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Interview: Mohammad Rasoulof",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-mohammad-rasoulof-there-is-no-evil/"
      },
      {
        "id": "s1",
        "title": "There Is No Evil (2020)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/d61778d7-f299-563d-85c6-16f2cfdbb960/there-is-no-evil"
      },
      {
        "id": "s2",
        "title": "Watch There Is No Evil online",
        "publisher": "British Film Institute",
        "url": "https://player.bfi.org.uk/subscription/film/watch-there-is-no-evil-2020-online"
      },
      {
        "id": "s3",
        "title": "Berlinale Chronicle 2021",
        "publisher": "Berlin International Film Festival",
        "url": "https://www.berlinale.de/de/archiv/chroniken/2021.html"
      }
    ],
    "questions": [
      {
        "id": "there-is-no-evil-anthology",
        "area": "editing",
        "prompt": {
          "en": "Four thematically linked stories. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Fire tematisk sammenknyttede historier. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Quatre histoires liées thématiquement. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Quatro histórias ligadas por tema. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Join unrelated scenes without a shared theme",
              "nb": "Sett sammen løsrevne scener uten felles tema",
              "fr": "Assembler des scènes sans thème commun",
              "pt": "Juntar cenas desconexas sem tema comum"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Connect distinct episodes through recurring ethical dilemmas",
              "nb": "Knytt ulike episoder sammen med gjentatte etiske dilemmaer",
              "fr": "Relier des épisodes distincts par des dilemmes éthiques récurrents",
              "pt": "Ligar episódios distintos por dilemas éticos recorrentes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Repeat the same protagonist and ending in every episode",
              "nb": "Gjenta samme hovedfigur og slutt i alle episoder",
              "fr": "Répéter le même protagoniste et la même fin dans chaque épisode",
              "pt": "Repetir protagonista e final em todos os episódios"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Four thematically linked stories. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Connect distinct episodes through recurring ethical dilemmas.",
          "nb": "Fire tematisk sammenknyttede historier. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Knytt ulike episoder sammen med gjentatte etiske dilemmaer.",
          "fr": "Quatre histoires liées thématiquement. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Relier des épisodes distincts par des dilemmes éthiques récurrents.",
          "pt": "Quatro histórias ligadas por tema. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Ligar episódios distintos por dilemas éticos recorrentes."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "there-is-no-evil-choice",
        "area": "research",
        "prompt": {
          "en": "Psychological and generational consequences. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Psykologiske og generasjonelle konsekvenser. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Conséquences psychologiques et générationnelles. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Consequências psicológicas e geracionais. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Write consequences from multiple affected viewpoints",
              "nb": "Skriv konsekvenser fra flere berørte perspektiver",
              "fr": "Écrire les conséquences selon plusieurs regards concernés",
              "pt": "Escrever consequências de várias perspetivas afetadas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce all ethical conflicts to simple slogans",
              "nb": "Reduser alle etiske konflikter til enkle slagord",
              "fr": "Réduire tous les conflits éthiques à des slogans",
              "pt": "Reduzir conflitos éticos a simples slogans"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Exclude consequences beyond the central character",
              "nb": "Utelat konsekvenser utover hovedfiguren",
              "fr": "Exclure les conséquences au-delà du protagoniste",
              "pt": "Excluir consequências além do protagonista"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Psychological and generational consequences. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Write consequences from multiple affected viewpoints.",
          "nb": "Psykologiske og generasjonelle konsekvenser. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Skriv konsekvenser fra flere berørte perspektiver.",
          "fr": "Conséquences psychologiques et générationnelles. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Écrire les conséquences selon plusieurs regards concernés.",
          "pt": "Consequências psicológicas e geracionais. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Escrever consequências de várias perspetivas afetadas."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "there-is-no-evil-production",
        "area": "research",
        "prompt": {
          "en": "Separate episode shoots and production resources. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Separate episodeopptak og produksjonsressurser. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Tournages séparés et ressources de production. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Filmagens separadas e recursos de produção. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all episodes require identical locations and resources",
              "nb": "Anta at alle episoder krever identiske steder og ressurser",
              "fr": "Supposer que tous les épisodes exigent les mêmes lieux et ressources",
              "pt": "Supor que todos os episódios exigem locais e recursos idênticos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore crew safety when estimating the schedule",
              "nb": "Ignorer teamsikkerhet ved beregning av opptaksplan",
              "fr": "Ignorer la sécurité des équipes lors du planning",
              "pt": "Ignorar segurança da equipa ao calcular calendário"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan distinct episode schedules with lawful permissions and crew protections",
              "nb": "Planlegg separate episodeopptak med lovlige tillatelser og vern av teamet",
              "fr": "Planifier les épisodes avec autorisations légales et protection des équipes",
              "pt": "Planear episódios com autorizações legais e proteção das equipas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Separate episode shoots and production resources. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Plan distinct episode schedules with lawful permissions and crew protections.",
          "nb": "Separate episodeopptak og produksjonsressurser. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Planlegg separate episodeopptak med lovlige tillatelser og vern av teamet.",
          "fr": "Tournages séparés et ressources de production. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Planifier les épisodes avec autorisations légales et protection des équipes.",
          "pt": "Filmagens separadas e recursos de produção. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Planear episódios com autorizações legais e proteção das equipas."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_woman_at_war_2018",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Visible music, genre shifts and parallel responsibility",
      "nb": "Synlig musikk, sjangerskifter og parallelt ansvar",
      "fr": "Musique visible, changements de genre et responsabilités parallèles",
      "pt": "Música visível, mudanças de género e responsabilidades paralelas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Benedikt Erlingsson on saving the planet and #MeToo",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/interview/benedikt-erlingsson-on-saving-the-planet-and-metoo"
      },
      {
        "id": "s1",
        "title": "Beta Cinema boards Erlingsson's Woman at War",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/beta-cinema-boards-erlingssons-woman-at-war"
      },
      {
        "id": "s2",
        "title": "Clean sweep for Woman at War at Edda awards",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/clean-sweep-for-woman-at-war-at-edda-awards"
      },
      {
        "id": "s3",
        "title": "Kona fer í stríð (Woman at War)",
        "publisher": "La Semaine de la Critique",
        "url": "https://www.semainedelacritique.com/en/edition/2018/movie/konaferi-stri"
      }
    ],
    "questions": [
      {
        "id": "woman-at-war-chorus",
        "area": "sound",
        "prompt": {
          "en": "Visible musical trio as a dramatic chorus. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Synlig musikktrio som dramatisk kor. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Trio musical visible comme chœur dramatique. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Trio musical visível como coro dramático. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test musicians in frame as commentary on an original scene",
              "nb": "Test musikere i bildet som kommentar til en original scene",
              "fr": "Tester des musiciens dans le cadre comme commentaire d'une scène originale",
              "pt": "Testar músicos no plano como comentário de uma cena original"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Hide all musicians while preserving identical staging",
              "nb": "Skjul alle musikere og behold identisk iscenesettelse",
              "fr": "Cacher tous les musiciens en conservant la même mise en scène",
              "pt": "Ocultar músicos mantendo encenação idêntica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Place music randomly without dramatic purpose",
              "nb": "Plasser musikk tilfeldig uten dramatisk funksjon",
              "fr": "Placer la musique au hasard sans fonction dramatique",
              "pt": "Colocar música ao acaso sem função dramática"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Visible musical trio as a dramatic chorus. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test musicians in frame as commentary on an original scene.",
          "nb": "Synlig musikktrio som dramatisk kor. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test musikere i bildet som kommentar til en original scene.",
          "fr": "Trio musical visible comme chœur dramatique. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester des musiciens dans le cadre comme commentaire d'une scène originale.",
          "pt": "Trio musical visível como coro dramático. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar músicos no plano como comentário de uma cena original."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "woman-at-war-parallel",
        "area": "research",
        "prompt": {
          "en": "Environmental and family responsibilities. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Miljøansvar og familieansvar. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Responsabilités environnementales et familiales. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Responsabilidades ambientais e familiares. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Resolve both obligations before conflict begins",
              "nb": "Løs begge forpliktelser før konflikten begynner",
              "fr": "Résoudre les deux obligations avant le conflit",
              "pt": "Resolver ambas obrigações antes do conflito"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Keep the two narrative strands entirely disconnected",
              "nb": "Hold de to fortellingssporene helt atskilt",
              "fr": "Maintenir les deux fils narratifs sans aucun lien",
              "pt": "Manter as duas linhas narrativas totalmente desligadas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop two obligations that create a character dilemma",
              "nb": "Utvikle to forpliktelser som skaper et karakterdilemma",
              "fr": "Développer deux obligations créant un dilemme",
              "pt": "Desenvolver duas obrigações que criam um dilema"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Environmental and family responsibilities. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Develop two obligations that create a character dilemma.",
          "nb": "Miljøansvar og familieansvar. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Utvikle to forpliktelser som skaper et karakterdilemma.",
          "fr": "Responsabilités environnementales et familiales. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Développer deux obligations créant un dilemme.",
          "pt": "Responsabilidades ambientais e familiares. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Desenvolver duas obrigações que criam um dilema."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "woman-at-war-genre",
        "area": "editing",
        "prompt": {
          "en": "Playful shifts between genres. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Lekne skifter mellom sjangre. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Passages ludiques entre genres. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Mudanças lúdicas entre géneros. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove every comic beat from dramatic scenes",
              "nb": "Fjern alle komiske øyeblikk fra dramatiske scener",
              "fr": "Supprimer tout temps comique des scènes dramatiques",
              "pt": "Eliminar momentos cómicos das cenas dramáticas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test tonal transitions through recurring motifs",
              "nb": "Test toneoverganger gjennom gjentatte motiver",
              "fr": "Tester les transitions de ton par des motifs récurrents",
              "pt": "Testar transições de tom por motivos recorrentes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Change tone at arbitrary fixed intervals",
              "nb": "Skift tone med vilkårlige faste intervaller",
              "fr": "Changer de ton à intervalles arbitraires",
              "pt": "Mudar tom a intervalos arbitrários"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Playful shifts between genres. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test tonal transitions through recurring motifs.",
          "nb": "Lekne skifter mellom sjangre. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test toneoverganger gjennom gjentatte motiver.",
          "fr": "Passages ludiques entre genres. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester les transitions de ton par des motifs récurrents.",
          "pt": "Mudanças lúdicas entre géneros. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar transições de tom por motivos recorrentes."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_insomnia_1997",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Midnight sun, reversed noir and subjective atmosphere",
      "nb": "Midnattssol, omvendt noir og subjektiv atmosfære",
      "fr": "Soleil de minuit, noir inversé et atmosphère subjective",
      "pt": "Sol da meia-noite, noir invertido e atmosfera subjetiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Insomnia",
        "publisher": "Nasjonalbiblioteket – Norsk filmografi",
        "url": "https://www.nb.no/filmografi/show?id=793724"
      },
      {
        "id": "s1",
        "title": "Insomnia",
        "publisher": "British Film Institute",
        "url": "https://player.bfi.org.uk/subscription/film/watch-insomnia-1997-online"
      },
      {
        "id": "s2",
        "title": "Insomnia",
        "publisher": "Cinemateket",
        "url": "https://www.cinemateket.no/filmer/insomnia"
      },
      {
        "id": "s3",
        "title": "Insomnia",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/insomnia"
      }
    ],
    "questions": [
      {
        "id": "insomnia-light",
        "area": "camera",
        "prompt": {
          "en": "Light rather than darkness as dramatic pressure. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Lys fremfor mørke som dramatisk press. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Lumière plutôt qu'obscurité comme pression dramatique. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Luz em vez de escuridão como pressão dramática. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use conventional darkness in every tense scene",
              "nb": "Bruk konvensjonelt mørke i alle spenningsscener",
              "fr": "Employer l'obscurité conventionnelle dans chaque scène tendue",
              "pt": "Usar escuridão convencional em cada cena tensa"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Overexpose every image without preserving detail",
              "nb": "Overeksponer alle bilder uten å bevare detaljer",
              "fr": "Surexposer chaque image sans préserver les détails",
              "pt": "Sobre-expor todas as imagens sem preservar detalhes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test bright frames that still create unease",
              "nb": "Test lyse utsnitt som likevel skaper uro",
              "fr": "Tester des cadres lumineux produisant un malaise",
              "pt": "Testar planos luminosos que ainda criem desconforto"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Light rather than darkness as dramatic pressure. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test bright frames that still create unease.",
          "nb": "Lys fremfor mørke som dramatisk press. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test lyse utsnitt som likevel skaper uro.",
          "fr": "Lumière plutôt qu'obscurité comme pression dramatique. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester des cadres lumineux produisant un malaise.",
          "pt": "Luz em vez de escuridão como pressão dramática. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar planos luminosos que ainda criem desconforto."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "insomnia-place",
        "area": "research",
        "prompt": {
          "en": "Tromsø setting and continuous daylight. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tromsø-miljø og kontinuerlig dagslys. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Cadre de Tromsø et lumière continue. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Ambiente de Tromsø e luz contínua. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore seasonal differences during location planning",
              "nb": "Ignorer sesongforskjeller i stedsplanleggingen",
              "fr": "Ignorer les différences saisonnières lors des repérages",
              "pt": "Ignorar diferenças sazonais no planeamento"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Scout daylight directions and plan consistent shooting windows",
              "nb": "Kartlegg dagslysretninger og planlegg konsistente opptaksvinduer",
              "fr": "Repérer les directions du jour et planifier des créneaux cohérents",
              "pt": "Pesquisar direções da luz e planear horários coerentes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume daylight is identical at every hour",
              "nb": "Anta at dagslyset er identisk hver time",
              "fr": "Supposer que la lumière est identique à toute heure",
              "pt": "Supor que luz natural é idêntica a toda hora"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Tromsø setting and continuous daylight. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Scout daylight directions and plan consistent shooting windows.",
          "nb": "Tromsø-miljø og kontinuerlig dagslys. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Kartlegg dagslysretninger og planlegg konsistente opptaksvinduer.",
          "fr": "Cadre de Tromsø et lumière continue. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Repérer les directions du jour et planifier des créneaux cohérents.",
          "pt": "Ambiente de Tromsø e luz contínua. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Pesquisar direções da luz e planear horários coerentes."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "insomnia-sound",
        "area": "sound",
        "prompt": {
          "en": "Atmosphere and credited sound collaboration. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Atmosfære og dokumentert lydsamarbeid. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Atmosphère et collaboration sonore créditée. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Atmosfera e colaboração sonora creditada. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare sparse ambience with a restrained original score",
              "nb": "Sammenlign sparsom miljølyd med tilbakeholden originalmusikk",
              "fr": "Comparer ambiance réduite et musique originale retenue",
              "pt": "Comparar ambiente discreto com música original contida"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Add loud suspense cues beneath every line",
              "nb": "Legg høy spenningsmusikk under hver replikk",
              "fr": "Ajouter de forts signaux de suspense sous chaque réplique",
              "pt": "Adicionar música de suspense alta sob cada fala"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all environmental details in quiet scenes",
              "nb": "Fjern alle miljødetaljer i stille scener",
              "fr": "Supprimer tous les détails ambiants des scènes calmes",
              "pt": "Eliminar detalhes ambientais em cenas calmas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Atmosphere and credited sound collaboration. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare sparse ambience with a restrained original score.",
          "nb": "Atmosfære og dokumentert lydsamarbeid. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign sparsom miljølyd med tilbakeholden originalmusikk.",
          "fr": "Atmosphère et collaboration sonore créditée. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer ambiance réduite et musique originale retenue.",
          "pt": "Atmosfera e colaboração sonora creditada. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar ambiente discreto com música original contida."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_wendy_and_lucy_2008",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Economic precarity, restrained performance and anti-road form",
      "nb": "Økonomisk utrygghet, tilbakeholdent spill og anti-roadfilm",
      "fr": "Précarité économique, jeu retenu et anti-road movie",
      "pt": "Precariedade económica, atuação contida e anti-road movie"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Wendy and Lucy",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Catalog/moviedetails/55495"
      },
      {
        "id": "s1",
        "title": "Wendy and Lucy",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/wendy-and-lucy/"
      },
      {
        "id": "s2",
        "title": "Questioning the American Dream in Kelly Reichardt's Cinema",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/6327-questioning-the-american-dream-in-kelly-reichardt-s-cinema"
      },
      {
        "id": "s3",
        "title": "Wendy and Lucy",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/09bc49fb-2c30-5a95-9156-7654f413fbba/wendy-and-lucy"
      }
    ],
    "questions": [
      {
        "id": "wendy-and-lucy-losses",
        "area": "research",
        "prompt": {
          "en": "Accumulation of practical losses. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Opphopning av praktiske tap. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Accumulation de pertes concrètes. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Acumulação de perdas práticas. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Give every obstacle the same dramatic weight",
              "nb": "Gi alle hindringer samme dramatiske vekt",
              "fr": "Donner le même poids dramatique à chaque obstacle",
              "pt": "Dar o mesmo peso dramático a cada obstáculo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Write a chain of small expenses that change available choices",
              "nb": "Skriv en kjede av små utgifter som endrer handlingsrommet",
              "fr": "Écrire une chaîne de petites dépenses qui modifie les choix possibles",
              "pt": "Escrever uma cadeia de pequenas despesas que altere escolhas disponíveis"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Resolve material hardship through an unexplained windfall",
              "nb": "Løs materiell nød med en uforklart pengegevinst",
              "fr": "Résoudre la précarité par un gain inexpliqué",
              "pt": "Resolver precariedade com ganho inexplicado"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Accumulation of practical losses. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Write a chain of small expenses that change available choices.",
          "nb": "Opphopning av praktiske tap. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Skriv en kjede av små utgifter som endrer handlingsrommet.",
          "fr": "Accumulation de pertes concrètes. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Écrire une chaîne de petites dépenses qui modifie les choix possibles.",
          "pt": "Acumulação de perdas práticas. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Escrever uma cadeia de pequenas despesas que altere escolhas disponíveis."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "wendy-and-lucy-place",
        "area": "camera",
        "prompt": {
          "en": "Oregon anti-road narrative. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Anti-roadfortelling i Oregon. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Anti-road movie situé en Oregon. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Anti-road movie no Oregon. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Frame stalled journeys through everyday waiting spaces",
              "nb": "Komponer avbrutte reiser gjennom hverdagslige venterom",
              "fr": "Cadrer les trajets interrompus dans des espaces d'attente ordinaires",
              "pt": "Enquadrar viagens interrompidas em espaços de espera quotidianos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use only expansive triumphant travel vistas",
              "nb": "Bruk bare storslåtte triumferende reiseutsikter",
              "fr": "Utiliser uniquement de vastes panoramas triomphants",
              "pt": "Usar apenas panoramas triunfantes de viagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore how limited mobility shapes composition",
              "nb": "Ignorer hvordan begrenset mobilitet former komposisjonen",
              "fr": "Ignorer comment la mobilité limitée façonne le cadre",
              "pt": "Ignorar como mobilidade limitada molda composição"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Oregon anti-road narrative. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Frame stalled journeys through everyday waiting spaces.",
          "nb": "Anti-roadfortelling i Oregon. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Komponer avbrutte reiser gjennom hverdagslige venterom.",
          "fr": "Anti-road movie situé en Oregon. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Cadrer les trajets interrompus dans des espaces d'attente ordinaires.",
          "pt": "Anti-road movie no Oregon. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Enquadrar viagens interrompidas em espaços de espera quotidianos."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "wendy-and-lucy-restraint",
        "area": "editing",
        "prompt": {
          "en": "Restrained lead performance. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tilbakeholdent hovedrollespill. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Interprétation principale retenue. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Interpretação principal contida. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut away at every hesitation",
              "nb": "Klipp bort ved hver nøling",
              "fr": "Couper à chaque hésitation",
              "pt": "Cortar a cada hesitação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Add explanatory narration to every quiet action",
              "nb": "Legg forklarende fortellerstemme på alle stille handlinger",
              "fr": "Ajouter une narration explicative à chaque geste discret",
              "pt": "Adicionar narração explicativa a cada gesto discreto"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Hold quiet reactions long enough to reveal practical decisions",
              "nb": "Hold stille reaksjoner lenge nok til at praktiske valg blir synlige",
              "fr": "Maintenir les réactions discrètes pour révéler les décisions concrètes",
              "pt": "Manter reações discretas para revelar decisões práticas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Restrained lead performance. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Hold quiet reactions long enough to reveal practical decisions.",
          "nb": "Tilbakeholdent hovedrollespill. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Hold stille reaksjoner lenge nok til at praktiske valg blir synlige.",
          "fr": "Interprétation principale retenue. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Maintenir les réactions discrètes pour révéler les décisions concrètes.",
          "pt": "Interpretação principal contida. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Manter reações discretas para revelar decisões práticas."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_rider_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Natural light, horse handling and lived performance",
      "nb": "Naturlig lys, hestearbeid og erfaringsbasert spill",
      "fr": "Lumière naturelle, travail équestre et jeu vécu",
      "pt": "Luz natural, trabalho equestre e atuação vivida"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Rider: About the Production",
        "publisher": "Sony Pictures Classics",
        "url": "https://www.sonyclassics.com/therider/"
      },
      {
        "id": "s1",
        "title": "Horse Actors and a Six-Man Crew: How Chloé Zhao Made The Rider",
        "publisher": "Film Independent",
        "url": "https://www.filmindependent.org/blog/horse-actors-six-man-crew-chloe-zhao-made-rider/"
      },
      {
        "id": "s2",
        "title": "The Rider review: a visceral, organic western",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/rider-review-visceral-organic-western"
      },
      {
        "id": "s3",
        "title": "33rd Film Independent Spirit Award nominations",
        "publisher": "Film Independent",
        "url": "https://www.filmindependent.org/press-releases/33rd-film-independent-spirit-award-nominations-announced/"
      }
    ],
    "questions": [
      {
        "id": "the-rider-light",
        "area": "camera",
        "prompt": {
          "en": "Natural-light scheduling and sunset takes. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Opptaksplan etter dagslys og solnedgangstagninger. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Planning en lumière naturelle et plans au coucher du soleil. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Planeamento pela luz natural e planos ao pôr do sol. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Rehearse during daylight and reserve the best light window for filming",
              "nb": "Øv i dagslys og reserver beste lysvindu til opptak",
              "fr": "Répéter de jour et réserver le meilleur créneau lumineux au tournage",
              "pt": "Ensaiar de dia e reservar a melhor janela de luz para filmagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Schedule sunset scenes without tracking daylight",
              "nb": "Planlegg solnedgangsscener uten å følge dagslyset",
              "fr": "Planifier les couchers de soleil sans suivre la lumière",
              "pt": "Planear cenas de pôr do sol sem acompanhar a luz"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Demand unlimited takes in a short light window",
              "nb": "Krev ubegrensede tagninger i et kort lysvindu",
              "fr": "Exiger des prises illimitées dans un créneau lumineux court",
              "pt": "Exigir planos ilimitados numa janela de luz curta"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Natural-light scheduling and sunset takes. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Rehearse during daylight and reserve the best light window for filming.",
          "nb": "Opptaksplan etter dagslys og solnedgangstagninger. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Øv i dagslys og reserver beste lysvindu til opptak.",
          "fr": "Planning en lumière naturelle et plans au coucher du soleil. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Répéter de jour et réserver le meilleur créneau lumineux au tournage.",
          "pt": "Planeamento pela luz natural e planos ao pôr do sol. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Ensaiar de dia e reservar a melhor janela de luz para filmagem."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-rider-animals",
        "area": "research",
        "prompt": {
          "en": "Horse acclimation and skilled handling. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tilvenning av hester og kyndig håndtering. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Acclimatation des chevaux et manipulation experte. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Aclimatação de cavalos e maneio especializado. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Ask unfamiliar performers to handle horses alone",
              "nb": "Be uerfarne utøvere håndtere hester alene",
              "fr": "Demander aux interprètes inexpérimentés de manier seuls les chevaux",
              "pt": "Pedir a intérpretes inexperientes que manejem cavalos sozinhos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Force animals to repeat actions despite visible distress",
              "nb": "Tving dyr til gjentakelser tross tydelig stress",
              "fr": "Forcer les animaux à répéter malgré leur détresse visible",
              "pt": "Forçar animais a repetir apesar de sofrimento visível"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Coordinate with qualified handlers and respect animal welfare limits",
              "nb": "Samordne med kvalifiserte hestefolk og respekter dyrevelferdsgrenser",
              "fr": "Coordonner avec les professionnels et respecter le bien-être animal",
              "pt": "Coordenar com tratadores qualificados e respeitar bem-estar animal"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Horse acclimation and skilled handling. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Coordinate with qualified handlers and respect animal welfare limits.",
          "nb": "Tilvenning av hester og kyndig håndtering. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Samordne med kvalifiserte hestefolk og respekter dyrevelferdsgrenser.",
          "fr": "Acclimatation des chevaux et manipulation experte. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Coordonner avec les professionnels et respecter le bien-être animal.",
          "pt": "Aclimatação de cavalos e maneio especializado. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Coordenar com tratadores qualificados e respeitar bem-estar animal."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-rider-wind",
        "area": "sound",
        "prompt": {
          "en": "Wind, horse breath and landscape sound. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Vind, hestepust og landskapslyd. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Vent, souffle des chevaux et sons du paysage. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Vento, respiração dos cavalos e som da paisagem. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use one identical wind recording in every scene",
              "nb": "Bruk ett identisk vindopptak i alle scener",
              "fr": "Utiliser le même vent enregistré dans chaque scène",
              "pt": "Usar a mesma gravação de vento em todas as cenas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record distinct ambience and preserve meaningful quiet details",
              "nb": "Ta opp ulik miljølyd og bevar meningsfulle stille detaljer",
              "fr": "Enregistrer des ambiances distinctes et préserver les détails discrets",
              "pt": "Gravar ambientes distintos e preservar detalhes discretos significativos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cover all animal sounds with orchestral music",
              "nb": "Dekk all dyrelyd med orkestermusikk",
              "fr": "Couvrir tous les sons animaux de musique orchestrale",
              "pt": "Cobrir todos os sons animais com música orquestral"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Wind, horse breath and landscape sound. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Record distinct ambience and preserve meaningful quiet details.",
          "nb": "Vind, hestepust og landskapslyd. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Ta opp ulik miljølyd og bevar meningsfulle stille detaljer.",
          "fr": "Vent, souffle des chevaux et sons du paysage. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Enregistrer des ambiances distinctes et préserver les détails discrets.",
          "pt": "Vento, respiração dos cavalos e som da paisagem. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Gravar ambientes distintos e preservar detalhes discretos significativos."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_sound_of_metal_2019",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Subjective hearing, live performance and Deaf cultural context",
      "nb": "Subjektiv hørsel, livefremføring og døvekulturell kontekst",
      "fr": "Audition subjective, performance directe et culture sourde",
      "pt": "Audição subjetiva, atuação ao vivo e cultura surda"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Darius Marder on Acting, Authenticity and the Aural Experience of Sound of Metal",
        "publisher": "Film Independent",
        "url": "https://www.filmindependent.org/blog/darius-marder-on-acting-authenticity-and-the-aural-experience-of-sound-of-metal/"
      },
      {
        "id": "s1",
        "title": "Sound of Metal",
        "publisher": "AFI FEST",
        "url": "https://fest.afi.com/2020/world-cinema-2020/sound-of-metal/"
      },
      {
        "id": "s2",
        "title": "Sound of Metal explores the moment the music stops",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/sound-of-metal-riz-ahmed-deaf-drummer-darius-marder"
      },
      {
        "id": "s3",
        "title": "The Awareness of Sound Itself: Filmmakers Behind Sound of Metal",
        "publisher": "RogerEbert.com",
        "url": "https://www.rogerebert.com/interviews/the-awareness-of-sound-itself-filmmakers-behind-the-sound-of-metal-on-bringing-the-audience-inside-the-characters-hearing-loss"
      }
    ],
    "questions": [
      {
        "id": "sound-of-metal-perspective",
        "area": "sound",
        "prompt": {
          "en": "Shifting auditory point of view. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Skiftende auditivt perspektiv. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Point de vue auditif changeant. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Perspetiva auditiva variável. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Distort every sound equally throughout the film",
              "nb": "Forvreng all lyd likt gjennom filmen",
              "fr": "Déformer tous les sons également dans le film",
              "pt": "Distorcer todos os sons igualmente no filme"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Present one fictional sound design as universal Deaf experience",
              "nb": "Presenter ett fiktivt lyddesign som universell døveerfaring",
              "fr": "Présenter un design sonore fictif comme expérience sourde universelle",
              "pt": "Apresentar design sonoro ficcional como experiência surda universal"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare clearly motivated shifts between subjective and ambient sound",
              "nb": "Sammenlign tydelig motiverte skifter mellom subjektiv lyd og miljølyd",
              "fr": "Comparer des passages motivés entre son subjectif et ambiance",
              "pt": "Comparar mudanças motivadas entre som subjetivo e ambiente"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Shifting auditory point of view. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare clearly motivated shifts between subjective and ambient sound.",
          "nb": "Skiftende auditivt perspektiv. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign tydelig motiverte skifter mellom subjektiv lyd og miljølyd.",
          "fr": "Point de vue auditif changeant. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer des passages motivés entre son subjectif et ambiance.",
          "pt": "Perspetiva auditiva variável. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar mudanças motivadas entre som subjetivo e ambiente."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "sound-of-metal-prepare",
        "area": "research",
        "prompt": {
          "en": "Drumming and sign-language preparation. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tromme- og tegnspråkforberedelse. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Préparation à la batterie et à la langue des signes. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Preparação de bateria e língua gestual. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat language learning as optional decoration",
              "nb": "Behandle språklæring som valgfri dekorasjon",
              "fr": "Traiter l'apprentissage linguistique comme simple décoration",
              "pt": "Tratar aprendizagem linguística como decoração opcional"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan specialist-led rehearsal and Deaf consultant participation",
              "nb": "Planlegg fagledede prøver og deltakelse fra døve rådgivere",
              "fr": "Prévoir des répétitions encadrées et la participation de consultants sourds",
              "pt": "Planear ensaios especializados e participação de consultores surdos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Invent signs without checking their meaning",
              "nb": "Finn opp tegn uten å sjekke betydningen",
              "fr": "Inventer des signes sans vérifier leur sens",
              "pt": "Inventar gestos sem verificar o significado"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Drumming and sign-language preparation. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Plan specialist-led rehearsal and Deaf consultant participation.",
          "nb": "Tromme- og tegnspråkforberedelse. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Planlegg fagledede prøver og deltakelse fra døve rådgivere.",
          "fr": "Préparation à la batterie et à la langue des signes. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Prévoir des répétitions encadrées et la participation de consultants sourds.",
          "pt": "Preparação de bateria e língua gestual. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Planear ensaios especializados e participação de consultores surdos."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "sound-of-metal-silence",
        "area": "editing",
        "prompt": {
          "en": "Silence and sensory structure. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Stillhet og sansestruktur. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Silence et structure sensorielle. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Silêncio e estrutura sensorial. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare image cuts with different motivated transitions into silence",
              "nb": "Sammenlign bildeklipp med ulike motiverte overganger til stillhet",
              "fr": "Comparer des coupes avec diverses transitions motivées vers le silence",
              "pt": "Comparar cortes com diferentes transições motivadas para silêncio"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove captions to imitate hearing loss",
              "nb": "Fjern undertekster for å etterligne hørselstap",
              "fr": "Supprimer les sous-titres pour imiter la perte auditive",
              "pt": "Remover legendas para imitar perda auditiva"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use silence at random rather than with narrative purpose",
              "nb": "Bruk stillhet tilfeldig fremfor med fortellerfunksjon",
              "fr": "Employer le silence au hasard plutôt qu'avec une fonction narrative",
              "pt": "Usar silêncio ao acaso em vez de função narrativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Silence and sensory structure. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare image cuts with different motivated transitions into silence.",
          "nb": "Stillhet og sansestruktur. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign bildeklipp med ulike motiverte overganger til stillhet.",
          "fr": "Silence et structure sensorielle. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer des coupes avec diverses transitions motivées vers le silence.",
          "pt": "Silêncio e estrutura sensorial. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar cortes com diferentes transições motivadas para silêncio."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_desert_hearts_1985",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Independent adaptation, desert landscapes and period music",
      "nb": "Uavhengig adaptasjon, ørkenlandskap og tidstypisk musikk",
      "fr": "Adaptation indépendante, paysages désertiques et musique d'époque",
      "pt": "Adaptação independente, paisagens desérticas e música de época"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Desert Hearts",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/29139-desert-hearts"
      },
      {
        "id": "s1",
        "title": "Desert Hearts",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/84240502-4060-5daf-aa04-e9c73ba8fa5d/desert-hearts"
      },
      {
        "id": "s2",
        "title": "Desert Hearts returns to the Sundance collection",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/but-wait-theres-more-2017-sundance-film-festival-adds-four-films-3/"
      },
      {
        "id": "s3",
        "title": "Get to know influential LGBTQ+ directors from Sundance history",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/get-to-know-15-influential-lgbtq-directors-from-sundance-history/"
      }
    ],
    "questions": [
      {
        "id": "desert-hearts-adapt",
        "area": "research",
        "prompt": {
          "en": "Independent adaptation of Jane Rule. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Uavhengig adaptasjon av Jane Rule. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Adaptation indépendante de Jane Rule. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Adaptação independente de Jane Rule. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove the relationship context to simplify the script",
              "nb": "Fjern relasjonskonteksten for å forenkle manuset",
              "fr": "Supprimer le contexte relationnel pour simplifier le scénario",
              "pt": "Remover contexto relacional para simplificar guião"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Select playable encounters that preserve the relationship arc",
              "nb": "Velg spillbare møter som bevarer relasjonsbuen",
              "fr": "Choisir des rencontres jouables préservant l'arc relationnel",
              "pt": "Escolher encontros representáveis que preservem o arco relacional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Convert all novel description into spoken dialogue",
              "nb": "Gjør alle romanbeskrivelser til muntlig dialog",
              "fr": "Transformer toutes les descriptions en dialogues parlés",
              "pt": "Converter todas as descrições em diálogo falado"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Independent adaptation of Jane Rule. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Select playable encounters that preserve the relationship arc.",
          "nb": "Uavhengig adaptasjon av Jane Rule. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Velg spillbare møter som bevarer relasjonsbuen.",
          "fr": "Adaptation indépendante de Jane Rule. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Choisir des rencontres jouables préservant l'arc relationnel.",
          "pt": "Adaptação independente de Jane Rule. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Escolher encontros representáveis que preservem o arco relacional."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "desert-hearts-landscape",
        "area": "camera",
        "prompt": {
          "en": "Rocky Nevada landscape. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Steinete Nevada-landskap. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Paysage rocheux du Nevada. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Paisagem rochosa do Nevada. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare wide landscape scale with close interpersonal distance",
              "nb": "Sammenlign vid landskapsskala med nær mellommenneskelig avstand",
              "fr": "Comparer l'échelle du paysage et la proximité interpersonnelle",
              "pt": "Comparar escala da paisagem e proximidade interpessoal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the same framing for every landscape encounter",
              "nb": "Bruk samme utsnitt for alle møter i landskapet",
              "fr": "Utiliser le même cadre pour chaque rencontre paysagère",
              "pt": "Usar o mesmo enquadramento em cada encontro na paisagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore terrain and weather during location tests",
              "nb": "Ignorer terreng og vær under stedstester",
              "fr": "Ignorer terrain et météo pendant les essais",
              "pt": "Ignorar terreno e clima nos testes locais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Rocky Nevada landscape. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Compare wide landscape scale with close interpersonal distance.",
          "nb": "Steinete Nevada-landskap. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Sammenlign vid landskapsskala med nær mellommenneskelig avstand.",
          "fr": "Paysage rocheux du Nevada. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Comparer l'échelle du paysage et la proximité interpersonnelle.",
          "pt": "Paisagem rochosa do Nevada. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Comparar escala da paisagem e proximidade interpessoal."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "desert-hearts-songs",
        "area": "sound",
        "prompt": {
          "en": "Country-and-western period songs. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Tidstypiske country- og westernlåter. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Chansons country-western d'époque. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Canções country-western de época. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use contemporary songs without assessing period context",
              "nb": "Bruk samtidige låter uten å vurdere tidskontekst",
              "fr": "Utiliser des chansons actuelles sans évaluer le contexte historique",
              "pt": "Usar canções atuais sem avaliar contexto de época"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Mix music over every quiet exchange",
              "nb": "Miks musikk over alle stille samtaler",
              "fr": "Mixer la musique sur chaque échange discret",
              "pt": "Misturar música sobre cada conversa discreta"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Choose cleared songs that express period and character context",
              "nb": "Velg rettighetsklarerte låter som uttrykker tid og karakterkontekst",
              "fr": "Choisir des chansons autorisées exprimant époque et contexte",
              "pt": "Escolher canções autorizadas que expressem época e contexto"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Country-and-western period songs. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Choose cleared songs that express period and character context.",
          "nb": "Tidstypiske country- og westernlåter. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Velg rettighetsklarerte låter som uttrykker tid og karakterkontekst.",
          "fr": "Chansons country-western d'époque. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Choisir des chansons autorisées exprimant époque et contexte.",
          "pt": "Canções country-western de época. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Escolher canções autorizadas que expressem época e contexto."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_paris_is_burning_1990",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Community documentary, interview montage and archival care",
      "nb": "Miljødokumentar, intervjumontasje og arkivomsorg",
      "fr": "Documentaire communautaire, montage d'entretiens et soin des archives",
      "pt": "Documentário comunitário, montagem de entrevistas e cuidado de arquivos"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Paris Is Burning",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/29647-paris-is-burning"
      },
      {
        "id": "s1",
        "title": "1991 Sundance Grand Jury Prize winner Paris Is Burning added to Sundance Collection",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/1991-sundance-film-festival-grand-jury-prize-winner-paris-is-burning-added-to-sundance-collection-3/"
      },
      {
        "id": "s2",
        "title": "Paris Is Burning",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/a5127db5-f329-5865-bb89-f3928194cf52/paris-is-burning"
      },
      {
        "id": "s3",
        "title": "With 20,000 Leagues, the National Film Registry reaches 700",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/item/prn-16-209"
      }
    ],
    "questions": [
      {
        "id": "paris-is-burning-consent",
        "area": "research",
        "prompt": {
          "en": "Long-term ballroom community documentation. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Langvarig dokumentasjon av ballroommiljøet. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Documentation durable de la communauté ballroom. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Documentação prolongada da comunidade ballroom. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Discuss consent and representation with participants throughout production",
              "nb": "Drøft samtykke og representasjon med deltakere gjennom produksjonen",
              "fr": "Discuter consentement et représentation avec les participants durant la production",
              "pt": "Discutir consentimento e representação com participantes durante produção"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat initial consent as permission for any future use",
              "nb": "Behandle første samtykke som tillatelse til all fremtidig bruk",
              "fr": "Considérer le consentement initial comme autorisation de tout usage futur",
              "pt": "Tratar consentimento inicial como autorização para todo uso futuro"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Film private conversations without participant knowledge",
              "nb": "Film private samtaler uten deltakernes viten",
              "fr": "Filmer les conversations privées à l'insu des participants",
              "pt": "Filmar conversas privadas sem conhecimento dos participantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Long-term ballroom community documentation. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Discuss consent and representation with participants throughout production.",
          "nb": "Langvarig dokumentasjon av ballroommiljøet. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Drøft samtykke og representasjon med deltakere gjennom produksjonen.",
          "fr": "Documentation durable de la communauté ballroom. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Discuter consentement et représentation avec les participants durant la production.",
          "pt": "Documentação prolongada da comunidade ballroom. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Discutir consentimento e representação com participantes durante produção."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "paris-is-burning-interviews",
        "area": "editing",
        "prompt": {
          "en": "Ballroom contests and participant interviews. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Ballroomkonkurranser og deltakerintervjuer. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Concours ballroom et entretiens avec les participants. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Concursos ballroom e entrevistas com participantes. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reorder quotations to reverse a participant's intended meaning",
              "nb": "Omorganiser sitater for å snu deltakerens tilsiktede mening",
              "fr": "Réordonner les citations pour inverser le sens voulu",
              "pt": "Reordenar citações para inverter sentido pretendido"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all context explaining the ballroom categories",
              "nb": "Fjern all kontekst som forklarer ballroomkategoriene",
              "fr": "Supprimer tout contexte expliquant les catégories ballroom",
              "pt": "Eliminar todo contexto que explica categorias ballroom"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Intercut interviews and events while retaining the speaker's context",
              "nb": "Kryssklipp intervjuer og hendelser med talerens kontekst intakt",
              "fr": "Alterner entretiens et événements en gardant le contexte du locuteur",
              "pt": "Intercalar entrevistas e eventos preservando contexto do orador"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ballroom contests and participant interviews. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Intercut interviews and events while retaining the speaker's context.",
          "nb": "Ballroomkonkurranser og deltakerintervjuer. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Kryssklipp intervjuer og hendelser med talerens kontekst intakt.",
          "fr": "Concours ballroom et entretiens avec les participants. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Alterner entretiens et événements en gardant le contexte du locuteur.",
          "pt": "Concursos ballroom e entrevistas com participantes. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Intercalar entrevistas e eventos preservando contexto do orador."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "paris-is-burning-archive",
        "area": "research",
        "prompt": {
          "en": "Preservation of documentary production elements. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Bevaring av dokumentarens produksjonsmateriale. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Préservation des éléments de production documentaire. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Preservação de elementos de produção documental. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Publish restricted archival materials without reviewing permissions",
              "nb": "Publiser begrenset arkivmateriale uten å gjennomgå tillatelser",
              "fr": "Publier des archives restreintes sans revoir les autorisations",
              "pt": "Publicar arquivos restritos sem rever permissões"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Inventory original media and document permissions for future access",
              "nb": "Registrer originalmateriale og dokumenter tillatelser til fremtidig tilgang",
              "fr": "Inventorier les médias originaux et documenter les autorisations d'accès",
              "pt": "Inventariar materiais originais e documentar permissões de acesso"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Discard source footage once a release master exists",
              "nb": "Kast kildematerialet når en distribusjonsmaster finnes",
              "fr": "Jeter les sources dès qu'un master existe",
              "pt": "Descartar material fonte quando existir master"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Preservation of documentary production elements. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Inventory original media and document permissions for future access.",
          "nb": "Bevaring av dokumentarens produksjonsmateriale. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Registrer originalmateriale og dokumenter tillatelser til fremtidig tilgang.",
          "fr": "Préservation des éléments de production documentaire. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Inventorier les médias originaux et documenter les autorisations d'accès.",
          "pt": "Preservação de elementos de produção documental. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Inventariar materiais originais e documentar permissões de acesso."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_safe_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Environmental ambiguity, visual distance and restrained diagnosis",
      "nb": "Miljøtvetydighet, visuell avstand og tilbakeholden diagnose",
      "fr": "Ambiguïté environnementale, distance visuelle et diagnostic retenu",
      "pt": "Ambiguidade ambiental, distância visual e diagnóstico contido"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Safe",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28548-safe"
      },
      {
        "id": "s1",
        "title": "Nowhere to hide: Todd Haynes on Safe",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/interviews/todd-haynes-safe-1996"
      },
      {
        "id": "s2",
        "title": "Safe",
        "publisher": "American Film Institute",
        "url": "https://catalog.afi.com/Film/60081-SAFE"
      },
      {
        "id": "s3",
        "title": "Safe official movie site",
        "publisher": "Sony Pictures Classics",
        "url": "https://www.sonyclassics.com/safe/safe.html"
      }
    ],
    "questions": [
      {
        "id": "safe-distance",
        "area": "camera",
        "prompt": {
          "en": "Visual distance and environmental uncertainty. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Visuell avstand og miljømessig usikkerhet. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Distance visuelle et incertitude environnementale. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Distância visual e incerteza ambiental. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use close-ups exclusively regardless of spatial context",
              "nb": "Bruk bare nærbilder uansett romlig kontekst",
              "fr": "Utiliser uniquement des gros plans malgré le contexte spatial",
              "pt": "Usar apenas grandes planos apesar do contexto espacial"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make every background overtly threatening",
              "nb": "Gjør alle bakgrunner åpenlyst truende",
              "fr": "Rendre chaque arrière-plan ouvertement menaçant",
              "pt": "Tornar cada fundo abertamente ameaçador"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Frame a character within an environment that remains ambiguous",
              "nb": "Komponer en figur i et miljø som forblir tvetydig",
              "fr": "Cadrer un personnage dans un environnement restant ambigu",
              "pt": "Enquadrar personagem num ambiente que permanece ambíguo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Visual distance and environmental uncertainty. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Frame a character within an environment that remains ambiguous.",
          "nb": "Visuell avstand og miljømessig usikkerhet. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Komponer en figur i et miljø som forblir tvetydig.",
          "fr": "Distance visuelle et incertitude environnementale. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Cadrer un personnage dans un environnement restant ambigu.",
          "pt": "Distância visual e incerteza ambiental. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Enquadrar personagem num ambiente que permanece ambíguo."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "safe-closure",
        "area": "research",
        "prompt": {
          "en": "Refusal of diagnostic closure. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Avvisning av diagnostisk avklaring. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Refus de clôture diagnostique. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Recusa de conclusão diagnóstica. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Present a fictional treatment as proven medical advice",
              "nb": "Presenter fiktiv behandling som dokumentert medisinsk råd",
              "fr": "Présenter un traitement fictif comme conseil médical prouvé",
              "pt": "Apresentar tratamento ficcional como conselho médico comprovado"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Distinguish a fictional character's uncertainty from medical claims",
              "nb": "Skill fiktiv karakterusikkerhet fra medisinske påstander",
              "fr": "Distinguer l'incertitude fictive des affirmations médicales",
              "pt": "Distinguir incerteza ficcional de afirmações médicas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Declare a diagnosis without supporting evidence",
              "nb": "Fastslå en diagnose uten støttende bevis",
              "fr": "Déclarer un diagnostic sans preuve",
              "pt": "Declarar diagnóstico sem evidência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Refusal of diagnostic closure. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Distinguish a fictional character's uncertainty from medical claims.",
          "nb": "Avvisning av diagnostisk avklaring. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Skill fiktiv karakterusikkerhet fra medisinske påstander.",
          "fr": "Refus de clôture diagnostique. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Distinguer l'incertitude fictive des affirmations médicales.",
          "pt": "Recusa de conclusão diagnóstica. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Distinguir incerteza ficcional de afirmações médicas."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "safe-space",
        "area": "camera",
        "prompt": {
          "en": "Affluent Los Angeles environment and retreat setting. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Velstående Los Angeles-miljø og tilbaketrekningssted. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Milieu aisé de Los Angeles et lieu de retraite. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Ambiente abastado de Los Angeles e local de retiro. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test contrasting interiors for how they position the character",
              "nb": "Test kontrasterende interiører for hvordan de plasserer figuren",
              "fr": "Tester comment des intérieurs contrastés situent le personnage",
              "pt": "Testar como interiores contrastantes posicionam a personagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Dress every interior with identical furnishings",
              "nb": "Innred alle interiører med identiske møbler",
              "fr": "Meubler tous les intérieurs de façon identique",
              "pt": "Mobilar todos os interiores de forma idêntica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore spatial scale when blocking performers",
              "nb": "Ignorer romskala ved plassering av skuespillere",
              "fr": "Ignorer l'échelle spatiale lors du placement des acteurs",
              "pt": "Ignorar escala espacial ao marcar atores"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Affluent Los Angeles environment and retreat setting. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Test contrasting interiors for how they position the character.",
          "nb": "Velstående Los Angeles-miljø og tilbaketrekningssted. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Test kontrasterende interiører for hvordan de plasserer figuren.",
          "fr": "Milieu aisé de Los Angeles et lieu de retraite. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Tester comment des intérieurs contrastés situent le personnage.",
          "pt": "Ambiente abastado de Los Angeles e local de retiro. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Testar como interiores contrastantes posicionam a personagem."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_watermelon_woman_1996",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Hybrid film form, fabricated archives and historical gaps",
      "nb": "Hybrid filmform, konstruerte arkiver og historiske hull",
      "fr": "Forme hybride, archives fabriquées et lacunes historiques",
      "pt": "Forma híbrida, arquivos fabricados e lacunas históricas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Watermelon Woman",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/30705-the-watermelon-woman"
      },
      {
        "id": "s1",
        "title": "The Watermelon Woman at 25",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/watermelon-woman-cheryl-dunye"
      },
      {
        "id": "s2",
        "title": "The Watermelon Woman",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/ebcf1c13-189e-5979-bee3-6c043f03870b/the-watermelon-woman"
      },
      {
        "id": "s3",
        "title": "National Film Registry inductee gallery",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/programs/national-film-preservation-board/film-registry/inductee-gallery/?st=gallery"
      }
    ],
    "questions": [
      {
        "id": "the-watermelon-woman-archive",
        "area": "research",
        "prompt": {
          "en": "Fabricated photographs responding to archival gaps. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Konstruerte fotografier som svar på arkivhull. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Photographies fabriquées face aux lacunes des archives. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Fotografias fabricadas perante lacunas de arquivo. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume missing records mean a history never existed",
              "nb": "Anta at manglende kilder betyr at en historie aldri fantes",
              "fr": "Supposer que l'absence d'archives signifie l'absence d'histoire",
              "pt": "Supor que ausência de arquivos significa ausência de história"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Label original staged archive materials as fictional in documentation",
              "nb": "Merk originale iscenesatte arkivbilder som fiktive i dokumentasjonen",
              "fr": "Identifier les archives mises en scène comme fictives dans la documentation",
              "pt": "Identificar arquivos encenados como ficcionais na documentação"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Attribute invented photographs to real archives",
              "nb": "Tilskriv oppdiktede fotografier ekte arkiver",
              "fr": "Attribuer des photographies inventées à des archives réelles",
              "pt": "Atribuir fotografias inventadas a arquivos reais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Fabricated photographs responding to archival gaps. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Label original staged archive materials as fictional in documentation.",
          "nb": "Konstruerte fotografier som svar på arkivhull. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Merk originale iscenesatte arkivbilder som fiktive i dokumentasjonen.",
          "fr": "Photographies fabriquées face aux lacunes des archives. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Identifier les archives mises en scène comme fictives dans la documentation.",
          "pt": "Fotografias fabricadas perante lacunas de arquivo. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Identificar arquivos encenados como ficcionais na documentação."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-watermelon-woman-formats",
        "area": "camera",
        "prompt": {
          "en": "Mixed 16mm and video forms. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Blandet 16 mm og videoform. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Formes mêlant 16 mm et vidéo. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Formas que combinam 16 mm e vídeo. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Assign distinct capture textures to narrative layers",
              "nb": "Gi fortellingslagene ulike opptaksteksturer",
              "fr": "Attribuer des textures distinctes aux couches narratives",
              "pt": "Atribuir texturas distintas às camadas narrativas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Normalize all textures without considering their function",
              "nb": "Utjevn alle teksturer uten å vurdere funksjonen",
              "fr": "Uniformiser toutes les textures sans considérer leur fonction",
              "pt": "Uniformizar texturas sem considerar função"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change formats at random between matching shots",
              "nb": "Skift format tilfeldig mellom sammenhengende opptak",
              "fr": "Changer de format au hasard entre plans raccordés",
              "pt": "Mudar formato ao acaso entre planos consecutivos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Mixed 16mm and video forms. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Assign distinct capture textures to narrative layers.",
          "nb": "Blandet 16 mm og videoform. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Gi fortellingslagene ulike opptaksteksturer.",
          "fr": "Formes mêlant 16 mm et vidéo. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Attribuer des textures distinctes aux couches narratives.",
          "pt": "Formas que combinam 16 mm e vídeo. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Atribuir texturas distintas às camadas narrativas."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-watermelon-woman-hybrid",
        "area": "editing",
        "prompt": {
          "en": "Romantic comedy and film-history investigation. In an original production exercise inspired by this documented aspect, which approach would you test?",
          "nb": "Romantisk komedie og filmhistorisk undersøkelse. Hvilken tilnærming ville du testet i en original produksjonsøvelse inspirert av dette dokumenterte aspektet?",
          "fr": "Comédie romantique et enquête sur l'histoire du cinéma. Dans un exercice de production original inspiré de cet aspect documenté, quelle approche testeriez-vous ?",
          "pt": "Comédia romântica e investigação da história do cinema. Num exercício de produção original inspirado neste aspeto documentado, que abordagem testaria?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep all research scenes isolated from character development",
              "nb": "Hold alle researchscener atskilt fra karakterutviklingen",
              "fr": "Isoler toutes les scènes de recherche du développement des personnages",
              "pt": "Isolar todas as cenas de pesquisa do desenvolvimento das personagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Replace every discovery with an explanatory title",
              "nb": "Erstatt alle funn med forklarende tekstplakater",
              "fr": "Remplacer chaque découverte par un carton explicatif",
              "pt": "Substituir cada descoberta por letreiro explicativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Interweave personal encounters with research discoveries",
              "nb": "Flett personlige møter sammen med researchfunn",
              "fr": "Entrelacer rencontres personnelles et découvertes de recherche",
              "pt": "Entrelaçar encontros pessoais e descobertas de pesquisa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Romantic comedy and film-history investigation. The cited dossier documents this aspect of the film. Test the proposed choice in a new scene and compare the outcome: Interweave personal encounters with research discoveries.",
          "nb": "Romantisk komedie og filmhistorisk undersøkelse. Kildedokumentasjonen beskriver dette aspektet ved filmen. Prøv det foreslåtte valget i en ny scene og sammenlign resultatet: Flett personlige møter sammen med researchfunn.",
          "fr": "Comédie romantique et enquête sur l'histoire du cinéma. Le dossier cité documente cet aspect du film. Testez ce choix dans une nouvelle scène et comparez le résultat : Entrelacer rencontres personnelles et découvertes de recherche.",
          "pt": "Comédia romântica e investigação da história do cinema. O dossiê citado documenta este aspeto do filme. Teste esta escolha numa nova cena e compare o resultado: Entrelaçar encontros pessoais e descobertas de pesquisa."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_blood_simple_1984",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Independent noir, misunderstanding and sound",
      "nb": "Uavhengig noir, misforståelser og lyd",
      "fr": "Noir indépendant, malentendus et son",
      "pt": "Noir independente, mal-entendidos e som"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Blood Simple",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28852-blood-simple"
      },
      {
        "id": "s1",
        "title": "Blood Simple",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/67010-BLOOD-SIMPLE"
      },
      {
        "id": "s2",
        "title": "Filmmakers’ Favorites: Sundance Film Festival Alums on Blood Simple",
        "publisher": "Sundance Film Festival",
        "url": "https://fest26-wp.festival.sundance.org/blogs/filmmakers-favorites-sundance-film-festival-alums-on-blood-simple/"
      },
      {
        "id": "s3",
        "title": "Watch Blood Simple online",
        "publisher": "British Film Institute",
        "url": "https://player.bfi.org.uk/subscription/film/watch-blood-simple-1983-online"
      }
    ],
    "questions": [
      {
        "id": "blood-simple-misread",
        "area": "research",
        "prompt": {
          "en": "Misunderstanding-driven narrative. Which approach would you test in a new production exercise?",
          "nb": "Fortelling drevet av misforståelser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Récit fondé sur les malentendus. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narrativa movida por mal-entendidos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map differing beliefs before writing each scene",
              "nb": "Kartlegg ulike forestillinger før hver scene skrives",
              "fr": "Cartographier les croyances divergentes avant chaque scène",
              "pt": "Mapear crenças divergentes antes de cada cena"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let every character share the same knowledge",
              "nb": "La alle karakterer ha samme kunnskap",
              "fr": "Donner le même savoir à tous les personnages",
              "pt": "Dar o mesmo conhecimento a todas as personagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain all misunderstandings immediately",
              "nb": "Forklar alle misforståelser straks",
              "fr": "Expliquer immédiatement tous les malentendus",
              "pt": "Explicar imediatamente todos os mal-entendidos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Misunderstanding-driven narrative. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map differing beliefs before writing each scene.",
          "nb": "Fortelling drevet av misforståelser. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg ulike forestillinger før hver scene skrives.",
          "fr": "Récit fondé sur les malentendus. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier les croyances divergentes avant chaque scène.",
          "pt": "Narrativa movida por mal-entendidos. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear crenças divergentes antes de cada cena."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "blood-simple-texas",
        "area": "camera",
        "prompt": {
          "en": "Dusty Texas setting and dark comedy. Which approach would you test in a new production exercise?",
          "nb": "Støvete Texas-miljø og mørk komedie. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Cadre texan poussiéreux et comédie noire. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ambiente texano poeirento e comédia negra. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical exposure in every environment",
              "nb": "Bruk identisk eksponering i alle miljøer",
              "fr": "Utiliser la même exposition partout",
              "pt": "Usar exposição idêntica em todos os ambientes"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose a look without location tests",
              "nb": "Velg uttrykk uten stedstester",
              "fr": "Choisir une image sans essais sur place",
              "pt": "Escolher visual sem testes locais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test harsh daylight against restrained night interiors",
              "nb": "Test hardt dagslys mot nøkterne nattinteriører",
              "fr": "Tester le jour dur face aux intérieurs nocturnes sobres",
              "pt": "Testar luz diurna dura contra interiores noturnos sóbrios"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dusty Texas setting and dark comedy. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test harsh daylight against restrained night interiors.",
          "nb": "Støvete Texas-miljø og mørk komedie. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test hardt dagslys mot nøkterne nattinteriører.",
          "fr": "Cadre texan poussiéreux et comédie noire. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester le jour dur face aux intérieurs nocturnes sobres.",
          "pt": "Ambiente texano poeirento e comédia negra. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar luz diurna dura contra interiores noturnos sóbrios."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "blood-simple-sound",
        "area": "sound",
        "prompt": {
          "en": "Score and sound-editing collaboration. Which approach would you test in a new production exercise?",
          "nb": "Samarbeid mellom musikk og lydklipp. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Collaboration musique et montage sonore. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Colaboração entre música e montagem sonora. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Suppress environmental sound under all dialogue",
              "nb": "Fjern miljølyd under all dialog",
              "fr": "Supprimer les ambiances sous tous les dialogues",
              "pt": "Suprimir ambiente sob todo diálogo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare sparse score cues with specific ambient sounds",
              "nb": "Sammenlign sparsomme musikkinnslag med konkret miljølyd",
              "fr": "Comparer des motifs musicaux discrets et des ambiances précises",
              "pt": "Comparar música discreta e sons ambientais específicos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Score every scene at a constant intensity",
              "nb": "Musikklegg alle scener med konstant intensitet",
              "fr": "Mettre chaque scène en musique à intensité constante",
              "pt": "Musicalizar cada cena com intensidade constante"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Score and sound-editing collaboration. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare sparse score cues with specific ambient sounds.",
          "nb": "Samarbeid mellom musikk og lydklipp. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign sparsomme musikkinnslag med konkret miljølyd.",
          "fr": "Collaboration musique et montage sonore. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des motifs musicaux discrets et des ambiances précises.",
          "pt": "Colaboração entre música e montagem sonora. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar música discreta e sons ambientais específicos."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_reservoir_dogs_1992",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Chamber dialogue, fractured chronology and musical counterpoint",
      "nb": "Kammerdialog, brutt kronologi og musikalsk kontrapunkt",
      "fr": "Dialogue de chambre, chronologie brisée et contrepoint musical",
      "pt": "Diálogo de câmara, cronologia fragmentada e contraponto musical"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Reservoir Dogs",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/59373-RESERVOIR-DOGS"
      },
      {
        "id": "s1",
        "title": "Filmmakers’ Favorites: Sundance Film Festival Alums on Reservoir Dogs",
        "publisher": "Sundance Film Festival",
        "url": "https://fest26-wp.festival.sundance.org/blogs/filmmakers-favorites-sundance-film-festival-alums-on-reservoir-dogs/"
      },
      {
        "id": "s2",
        "title": "Reservoir Dogs: 30 years of the film that shook up American cinema",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/reservoir-dogs-quentin-tarantino"
      },
      {
        "id": "s3",
        "title": "From Rags to Reservoir Dogs",
        "publisher": "American Society of Cinematographers",
        "url": "https://theasc.com/articles/flashback-reservoir-dogs"
      }
    ],
    "questions": [
      {
        "id": "reservoir-dogs-structure",
        "area": "editing",
        "prompt": {
          "en": "Nonlinear chapter structure and offscreen events. Which approach would you test in a new production exercise?",
          "nb": "Ikke-lineær kapittelstruktur og hendelser utenfor bildet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Chapitres non linéaires et événements hors champ. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Capítulos não lineares e acontecimentos fora de campo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Present chapters randomly without causal links",
              "nb": "Presenter kapitler tilfeldig uten årsakssammenheng",
              "fr": "Présenter les chapitres au hasard sans causalité",
              "pt": "Apresentar capítulos aleatórios sem causalidade"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Repeat every event from identical perspectives",
              "nb": "Gjenta alle hendelser fra identiske perspektiver",
              "fr": "Répéter chaque événement du même point de vue",
              "pt": "Repetir eventos da mesma perspetiva"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Arrange chapters around changes in audience knowledge",
              "nb": "Ordne kapitler etter endringer i publikums kunnskap",
              "fr": "Organiser les chapitres selon les variations du savoir du public",
              "pt": "Organizar capítulos segundo mudanças no conhecimento do público"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nonlinear chapter structure and offscreen events. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Arrange chapters around changes in audience knowledge.",
          "nb": "Ikke-lineær kapittelstruktur og hendelser utenfor bildet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Ordne kapitler etter endringer i publikums kunnskap.",
          "fr": "Chapitres non linéaires et événements hors champ. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Organiser les chapitres selon les variations du savoir du public.",
          "pt": "Capítulos não lineares e acontecimentos fora de campo. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Organizar capítulos segundo mudanças no conhecimento do público."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "reservoir-dogs-palette",
        "area": "camera",
        "prompt": {
          "en": "Deep blacks and saturated color. Which approach would you test in a new production exercise?",
          "nb": "Dype svarttoner og mettet farge. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Noirs profonds et couleurs saturées. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Pretos profundos e cores saturadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore the effect of lighting on fabric colors",
              "nb": "Ignorer lysets effekt på stoffargene",
              "fr": "Ignorer l'effet de la lumière sur les tissus",
              "pt": "Ignorar efeito da luz nas cores dos tecidos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test contrast and color with actual wardrobe and sets",
              "nb": "Test kontrast og farge med faktiske kostymer og scenografi",
              "fr": "Tester contraste et couleur avec costumes et décors réels",
              "pt": "Testar contraste e cor com figurinos e cenários reais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose contrast solely from a digital reference",
              "nb": "Velg kontrast bare fra en digital referanse",
              "fr": "Choisir le contraste sur une référence numérique seule",
              "pt": "Escolher contraste só por referência digital"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Deep blacks and saturated color. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test contrast and color with actual wardrobe and sets.",
          "nb": "Dype svarttoner og mettet farge. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test kontrast og farge med faktiske kostymer og scenografi.",
          "fr": "Noirs profonds et couleurs saturées. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester contraste et couleur avec costumes et décors réels.",
          "pt": "Pretos profundos e cores saturadas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar contraste e cor com figurinos e cenários reais."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "reservoir-dogs-radio",
        "area": "sound",
        "prompt": {
          "en": "Fictional radio and pop-song counterpoint. Which approach would you test in a new production exercise?",
          "nb": "Fiktiv radio og popmusikk som kontrapunkt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Radio fictive et contrepoint pop. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Rádio fictícia e contraponto pop. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Design a fictional broadcast with cleared music and dramatic contrast",
              "nb": "Utform en fiktiv radiosending med klarert musikk og dramatisk kontrast",
              "fr": "Créer une émission fictive avec musique autorisée et contraste dramatique",
              "pt": "Criar emissão fictícia com música autorizada e contraste dramático"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use unrelated songs without rights clearance",
              "nb": "Bruk uvedkommende låter uten rettighetsklarering",
              "fr": "Utiliser des chansons sans rapport ni autorisation",
              "pt": "Usar canções desconexas sem autorização"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make radio speech obscure every dialogue line",
              "nb": "La radiostemmen overdøve alle replikker",
              "fr": "Faire couvrir chaque réplique par la radio",
              "pt": "Fazer rádio encobrir todas as falas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Fictional radio and pop-song counterpoint. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Design a fictional broadcast with cleared music and dramatic contrast.",
          "nb": "Fiktiv radio og popmusikk som kontrapunkt. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Utform en fiktiv radiosending med klarert musikk og dramatisk kontrast.",
          "fr": "Radio fictive et contrepoint pop. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Créer une émission fictive avec musique autorisée et contraste dramatique.",
          "pt": "Rádio fictícia e contraponto pop. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Criar emissão fictícia com música autorizada e contraste dramático."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_el_mariachi_1992",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Asset-driven writing, microbudget and independent production",
      "nb": "Ressursbasert manus, mikrobudsjett og uavhengig produksjon",
      "fr": "Écriture par ressources, microbudget et production indépendante",
      "pt": "Escrita por recursos, micro-orçamento e produção independente"
    },
    "sources": [
      {
        "id": "s0",
        "title": "El Mariachi",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/59510-EL-MARIACHI"
      },
      {
        "id": "s1",
        "title": "2013 Sundance Film Festival Adds Four Feature Films, Including El Mariachi",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/2013-sundance-film-festival-adds-four-feature-films-including-el-mariachi-a-3/"
      },
      {
        "id": "s2",
        "title": "2011 National Film Registry More Than a Box of Chocolates",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/item/prn-11-240/2011-national-film-registry-more-than-a-box-of-chocolates/"
      },
      {
        "id": "s3",
        "title": "Watch El Mariachi online",
        "publisher": "British Film Institute",
        "url": "https://player.bfi.org.uk/subscription/film/watch-el-mariachi-1992-online"
      }
    ],
    "questions": [
      {
        "id": "el-mariachi-assets",
        "area": "research",
        "prompt": {
          "en": "Writing from available production assets. Which approach would you test in a new production exercise?",
          "nb": "Manus basert på tilgjengelige produksjonsressurser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Écriture à partir des ressources disponibles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Escrita a partir de recursos disponíveis. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume every borrowed asset is free to use",
              "nb": "Anta at alle lånte ressurser er fritt tilgjengelige",
              "fr": "Supposer que tout emprunt est libre d'usage",
              "pt": "Supor que todo recurso emprestado é livre"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Inventory permitted locations and props before developing scenes",
              "nb": "Registrer tillatte steder og rekvisitter før sceneutvikling",
              "fr": "Inventorier lieux et accessoires autorisés avant l'écriture",
              "pt": "Inventariar locais e adereços autorizados antes da escrita"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Write scenes requiring unavailable resources",
              "nb": "Skriv scener som krever utilgjengelige ressurser",
              "fr": "Écrire des scènes exigeant des ressources indisponibles",
              "pt": "Escrever cenas que exijam recursos indisponíveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Writing from available production assets. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Inventory permitted locations and props before developing scenes.",
          "nb": "Manus basert på tilgjengelige produksjonsressurser. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Registrer tillatte steder og rekvisitter før sceneutvikling.",
          "fr": "Écriture à partir des ressources disponibles. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Inventorier lieux et accessoires autorisés avant l'écriture.",
          "pt": "Escrita a partir de recursos disponíveis. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Inventariar locais e adereços autorizados antes da escrita."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "el-mariachi-schedule",
        "area": "research",
        "prompt": {
          "en": "Two-week microbudget production. Which approach would you test in a new production exercise?",
          "nb": "To ukers mikrobudsjettproduksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Production à microbudget de deux semaines. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Produção de micro-orçamento em duas semanas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Group scenes by location and protect crew rest",
              "nb": "Grupper scener etter sted og sikre teamets hvile",
              "fr": "Regrouper les scènes par lieu et protéger le repos",
              "pt": "Agrupar cenas por local e proteger descanso da equipa"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Schedule every scene in screenplay order",
              "nb": "Planlegg alle scener i manusrekkefølge",
              "fr": "Planifier toutes les scènes dans l'ordre du scénario",
              "pt": "Planear todas as cenas na ordem do guião"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Omit contingency time for location changes",
              "nb": "Utelat reserve for stedsendringer",
              "fr": "Omettre les marges pour changements de lieu",
              "pt": "Omitir margem para mudanças de local"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Two-week microbudget production. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Group scenes by location and protect crew rest.",
          "nb": "To ukers mikrobudsjettproduksjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Grupper scener etter sted og sikre teamets hvile.",
          "fr": "Production à microbudget de deux semaines. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Regrouper les scènes par lieu et protéger le repos.",
          "pt": "Produção de micro-orçamento em duas semanas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Agrupar cenas por local e proteger descanso da equipa."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "el-mariachi-coverage",
        "area": "editing",
        "prompt": {
          "en": "DIY genre filmmaking. Which approach would you test in a new production exercise?",
          "nb": "Selvstendig sjangerproduksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Cinéma de genre artisanal. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cinema de género artesanal. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Collect unrelated inserts without a scene plan",
              "nb": "Samle løsrevne innklipp uten sceneplan",
              "fr": "Accumuler des inserts sans plan de scène",
              "pt": "Acumular inserts sem plano de cena"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Depend on expensive pickups for basic continuity",
              "nb": "Gjør grunnleggende kontinuitet avhengig av dyre etteropptak",
              "fr": "Dépendre de reprises coûteuses pour les raccords",
              "pt": "Depender de refilmagens caras para continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan essential coverage for a safely staged original scene",
              "nb": "Planlegg nødvendig dekning av en trygt iscenesatt originalscene",
              "fr": "Prévoir la couverture essentielle d'une scène originale sûre",
              "pt": "Planear cobertura essencial de cena original segura"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "DIY genre filmmaking. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Plan essential coverage for a safely staged original scene.",
          "nb": "Selvstendig sjangerproduksjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Planlegg nødvendig dekning av en trygt iscenesatt originalscene.",
          "fr": "Cinéma de genre artisanal. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Prévoir la couverture essentielle d'une scène originale sûre.",
          "pt": "Cinema de género artesanal. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Planear cobertura essencial de cena original segura."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_chameleon_street_1990",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Identity performance, narration and regional financing",
      "nb": "Identitetsspill, fortellerstemme og regional finansiering",
      "fr": "Jeu identitaire, narration et financement régional",
      "pt": "Performance identitária, narração e financiamento regional"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Chameleon Street",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/58795-CHAMELEON-STREET"
      },
      {
        "id": "s1",
        "title": "Lost and found: Chameleon Street",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/features/lost-found-chameleon-street"
      },
      {
        "id": "s2",
        "title": "Festival History",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/festival-history/"
      },
      {
        "id": "s3",
        "title": "I think therefore I scam! The lost masterpiece about the con artist who said he performed 36 successful hysterectomies",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2024/jan/29/chameleon-street-con-artist-film-wendell-b-harris-jr"
      }
    ],
    "questions": [
      {
        "id": "chameleon-street-voice",
        "area": "sound",
        "prompt": {
          "en": "Dry narration and wordplay. Which approach would you test in a new production exercise?",
          "nb": "Tørr fortellerstemme og ordspill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Narration sèche et jeux de mots. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narração seca e jogos de palavras. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test narration that contrasts with visible behavior",
              "nb": "Test fortellerstemme som står i kontrast til synlig atferd",
              "fr": "Tester une narration contrastant avec le comportement visible",
              "pt": "Testar narração que contrasta com comportamento visível"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Repeat all visible actions verbatim in narration",
              "nb": "Gjenta alle synlige handlinger ordrett i fortellerstemmen",
              "fr": "Répéter verbalement toutes les actions visibles",
              "pt": "Repetir verbalmente todas as ações visíveis"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use one emotional delivery for all wordplay",
              "nb": "Bruk samme følelsesuttrykk for alle ordspill",
              "fr": "Employer la même intonation pour tous les jeux de mots",
              "pt": "Usar a mesma entoação em todos os jogos de palavras"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dry narration and wordplay. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test narration that contrasts with visible behavior.",
          "nb": "Tørr fortellerstemme og ordspill. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test fortellerstemme som står i kontrast til synlig atferd.",
          "fr": "Narration sèche et jeux de mots. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester une narration contrastant avec le comportement visible.",
          "pt": "Narração seca e jogos de palavras. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar narração que contrasta com comportamento visível."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "chameleon-street-regional",
        "area": "research",
        "prompt": {
          "en": "Regional and community financing. Which approach would you test in a new production exercise?",
          "nb": "Regional finansiering og lokalmiljøfinansiering. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Financement régional et communautaire. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Financiamento regional e comunitário. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Promise returns without a distribution plan",
              "nb": "Lov avkastning uten distribusjonsplan",
              "fr": "Promettre des rendements sans plan de distribution",
              "pt": "Prometer retornos sem plano de distribuição"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Leave ownership agreements undocumented",
              "nb": "La eierskapsavtaler være udokumenterte",
              "fr": "Laisser les accords de propriété sans trace écrite",
              "pt": "Deixar acordos de propriedade sem documentação"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Document investor expectations and creative responsibilities",
              "nb": "Dokumenter investorforventninger og kreativt ansvar",
              "fr": "Documenter les attentes des investisseurs et responsabilités créatives",
              "pt": "Documentar expectativas dos investidores e responsabilidades criativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Regional and community financing. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Document investor expectations and creative responsibilities.",
          "nb": "Regional finansiering og lokalmiljøfinansiering. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Dokumenter investorforventninger og kreativt ansvar.",
          "fr": "Financement régional et communautaire. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Documenter les attentes des investisseurs et responsabilités créatives.",
          "pt": "Financiamento regional e comunitário. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Documentar expectativas dos investidores e responsabilidades criativas."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "chameleon-street-episodes",
        "area": "editing",
        "prompt": {
          "en": "Episodic identity-performance structure. Which approach would you test in a new production exercise?",
          "nb": "Episodisk struktur med identitetsspill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Structure épisodique du jeu identitaire. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Estrutura episódica de performance identitária. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain each identity shift before it occurs",
              "nb": "Forklar hvert identitetsskifte før det skjer",
              "fr": "Expliquer chaque changement d'identité avant son apparition",
              "pt": "Explicar cada mudança de identidade antes de ocorrer"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Link episodes through changing self-presentation",
              "nb": "Knytt episoder sammen gjennom skiftende selvpresentasjon",
              "fr": "Relier les épisodes par les variations de présentation de soi",
              "pt": "Ligar episódios por mudanças de apresentação pessoal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make each episode unrelated to identity",
              "nb": "Gjør hver episode urelatert til identitet",
              "fr": "Rendre chaque épisode indépendant de l'identité",
              "pt": "Tornar cada episódio alheio à identidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Episodic identity-performance structure. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Link episodes through changing self-presentation.",
          "nb": "Episodisk struktur med identitetsspill. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Knytt episoder sammen gjennom skiftende selvpresentasjon.",
          "fr": "Structure épisodique du jeu identitaire. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Relier les épisodes par les variations de présentation de soi.",
          "pt": "Estrutura episódica de performance identitária. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ligar episódios por mudanças de apresentação pessoal."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_gas_food_lodging_1992",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Desert setting, distinct perspectives and adaptation",
      "nb": "Ørkenmiljø, ulike perspektiver og adaptasjon",
      "fr": "Cadre désertique, perspectives distinctes et adaptation",
      "pt": "Ambiente desértico, perspetivas distintas e adaptação"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Gas Food Lodging",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/59253-GAS-FOOD-LODGING"
      },
      {
        "id": "s1",
        "title": "Gas Food Lodging",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/4bcf25a5-7156-5e3c-be4d-5849d7e878cf/gas-food-lodging"
      },
      {
        "id": "s2",
        "title": "The Ultimate Sundance Watchlist: A Film to Stream for Every Year of the Festival",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/the-ultimate-sundance-watchlist-a-film-to-stream-for-every-year-of-the-festival-3/"
      },
      {
        "id": "s3",
        "title": "The Criterion Channel's January 2022 Lineup",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/7643-the-criterion-channel-s-january-2022-lineup"
      }
    ],
    "questions": [
      {
        "id": "gas-food-lodging-perspectives",
        "area": "research",
        "prompt": {
          "en": "Three distinct female perspectives. Which approach would you test in a new production exercise?",
          "nb": "Tre forskjellige kvinnelige perspektiver. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Trois perspectives féminines distinctes. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Três perspetivas femininas distintas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Give all three characters identical motivations",
              "nb": "Gi alle tre karakterer identiske motiver",
              "fr": "Donner les mêmes motivations aux trois personnages",
              "pt": "Dar motivações idênticas às três personagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Let one character explain every other's feelings",
              "nb": "La én karakter forklare alle andres følelser",
              "fr": "Faire expliquer tous les sentiments par un seul personnage",
              "pt": "Fazer uma personagem explicar todos os sentimentos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Write shared events from different character priorities",
              "nb": "Skriv felles hendelser fra ulike karakterprioriteringer",
              "fr": "Écrire des événements communs selon diverses priorités",
              "pt": "Escrever acontecimentos comuns segundo prioridades diferentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three distinct female perspectives. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Write shared events from different character priorities.",
          "nb": "Tre forskjellige kvinnelige perspektiver. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Skriv felles hendelser fra ulike karakterprioriteringer.",
          "fr": "Trois perspectives féminines distinctes. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Écrire des événements communs selon diverses priorités.",
          "pt": "Três perspetivas femininas distintas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Escrever acontecimentos comuns segundo prioridades diferentes."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "gas-food-lodging-park",
        "area": "camera",
        "prompt": {
          "en": "Desert trailer-park environment. Which approach would you test in a new production exercise?",
          "nb": "Campingvognmiljø i ørkenen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Parc de caravanes désertique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Parque de caravanas no deserto. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose locations without regard to family routines",
              "nb": "Velg steder uten hensyn til familierutiner",
              "fr": "Choisir les lieux sans tenir compte des routines familiales",
              "pt": "Escolher locais sem considerar rotinas familiares"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test domestic framing against the open desert scale",
              "nb": "Test hjemlige utsnitt mot ørkenens åpne skala",
              "fr": "Tester les cadres domestiques face à l'étendue du désert",
              "pt": "Testar enquadramentos domésticos face à escala do deserto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Film all environments with the same spatial scale",
              "nb": "Film alle miljøer med samme romlige skala",
              "fr": "Filmer tous les milieux à la même échelle",
              "pt": "Filmar todos os ambientes na mesma escala"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Desert trailer-park environment. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test domestic framing against the open desert scale.",
          "nb": "Campingvognmiljø i ørkenen. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test hjemlige utsnitt mot ørkenens åpne skala.",
          "fr": "Parc de caravanes désertique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester les cadres domestiques face à l'étendue du désert.",
          "pt": "Parque de caravanas no deserto. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar enquadramentos domésticos face à escala do deserto."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "gas-food-lodging-voice",
        "area": "sound",
        "prompt": {
          "en": "Shade's voice-over and adaptation. Which approach would you test in a new production exercise?",
          "nb": "Shades fortellerstemme og adaptasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Voix off de Shade et adaptation. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Voz off de Shade e adaptação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test voice-over that adds a distinct personal perspective",
              "nb": "Test fortellerstemme som tilfører et eget personlig perspektiv",
              "fr": "Tester une voix off apportant un regard personnel distinct",
              "pt": "Testar voz off que acrescente uma perspetiva pessoal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Narrate each action already visible on screen",
              "nb": "Fortell hver handling som allerede vises på skjermen",
              "fr": "Raconter chaque action déjà visible à l'écran",
              "pt": "Narrar cada ação já visível no ecrã"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use narration to erase differences between characters",
              "nb": "Bruk fortellerstemme til å viske ut karakterforskjeller",
              "fr": "Utiliser la narration pour effacer les différences",
              "pt": "Usar narração para apagar diferenças"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Shade's voice-over and adaptation. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test voice-over that adds a distinct personal perspective.",
          "nb": "Shades fortellerstemme og adaptasjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test fortellerstemme som tilfører et eget personlig perspektiv.",
          "fr": "Voix off de Shade et adaptation. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester une voix off apportant un regard personnel distinct.",
          "pt": "Voz off de Shade e adaptação. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar voz off que acrescente uma perspetiva pessoal."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_george_washington_2000",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Youth ensemble, regional atmosphere and widescreen composition",
      "nb": "Ungdomsensemble, regional atmosfære og bredformatkomposisjon",
      "fr": "Ensemble de jeunes, atmosphère régionale et cadre panoramique",
      "pt": "Elenco jovem, atmosfera regional e composição panorâmica"
    },
    "sources": [
      {
        "id": "s0",
        "title": "George Washington",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/691-george-washington"
      },
      {
        "id": "s1",
        "title": "George Washington",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/61291-GEORGE-WASHINGTON"
      },
      {
        "id": "s2",
        "title": "George Washington",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/32ff3536-8798-5901-a1a0-2f4bb2c739d8/george-washington"
      },
      {
        "id": "s3",
        "title": "David Gordon Green on A Day with the Boys",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/4393-david-gordon-green-on-a-day-with-the-boys"
      }
    ],
    "questions": [
      {
        "id": "george-washington-ensemble",
        "area": "research",
        "prompt": {
          "en": "Young ensemble and community portrait. Which approach would you test in a new production exercise?",
          "nb": "Ungt ensemble og lokalsamfunnsportrett. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jeune ensemble et portrait communautaire. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Elenco jovem e retrato comunitário. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat community details as generic background",
              "nb": "Behandle lokalsamfunnsdetaljer som generisk bakgrunn",
              "fr": "Traiter les détails communautaires comme décor générique",
              "pt": "Tratar detalhes comunitários como fundo genérico"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop age-appropriate original scenes with local consultation",
              "nb": "Utvikle alderstilpassede originalscener med lokal rådgivning",
              "fr": "Développer des scènes adaptées à l'âge avec consultation locale",
              "pt": "Desenvolver cenas adequadas à idade com consulta local"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Impose adult dialogue on every young performer",
              "nb": "Pålegg alle unge utøvere voksendialog",
              "fr": "Imposer des dialogues adultes à tous les jeunes interprètes",
              "pt": "Impor diálogos adultos a todos os jovens intérpretes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Young ensemble and community portrait. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Develop age-appropriate original scenes with local consultation.",
          "nb": "Ungt ensemble og lokalsamfunnsportrett. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Utvikle alderstilpassede originalscener med lokal rådgivning.",
          "fr": "Jeune ensemble et portrait communautaire. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Développer des scènes adaptées à l'âge avec consultation locale.",
          "pt": "Elenco jovem e retrato comunitário. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Desenvolver cenas adequadas à idade com consulta local."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "george-washington-wide",
        "area": "camera",
        "prompt": {
          "en": "Wide 2.35 color presentation. Which approach would you test in a new production exercise?",
          "nb": "Bred 2,35-fargepresentasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Présentation couleur panoramique 2,35. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Apresentação panorâmica a cores 2,35. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test group compositions with meaningful lateral space",
              "nb": "Test gruppekomposisjoner med meningsbærende siderom",
              "fr": "Tester des compositions de groupe avec espace latéral signifiant",
              "pt": "Testar composições de grupo com espaço lateral significativo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Center every performer without considering surroundings",
              "nb": "Sentrer alle utøvere uten å vurdere omgivelsene",
              "fr": "Centrer chaque interprète sans considérer le décor",
              "pt": "Centrar cada intérprete sem considerar arredores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Crop wide frames without reviewing composition",
              "nb": "Beskjær brede utsnitt uten komposisjonskontroll",
              "fr": "Recadrer les plans larges sans vérifier la composition",
              "pt": "Recortar planos largos sem rever composição"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Wide 2.35 color presentation. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test group compositions with meaningful lateral space.",
          "nb": "Bred 2,35-fargepresentasjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test gruppekomposisjoner med meningsbærende siderom.",
          "fr": "Présentation couleur panoramique 2,35. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester des compositions de groupe avec espace latéral signifiant.",
          "pt": "Apresentação panorâmica a cores 2,35. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar composições de grupo com espaço lateral significativo."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "george-washington-atmosphere",
        "area": "editing",
        "prompt": {
          "en": "Emotional atmosphere as storytelling. Which approach would you test in a new production exercise?",
          "nb": "Følelsesmessig atmosfære som fortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Atmosphère émotionnelle comme récit. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Atmosfera emocional como narrativa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every quiet atmospheric passage",
              "nb": "Fjern alle stille atmosfæriske partier",
              "fr": "Supprimer chaque passage atmosphérique calme",
              "pt": "Eliminar cada passagem atmosférica calma"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain the mood through continuous narration",
              "nb": "Forklar stemningen gjennom kontinuerlig fortellerstemme",
              "fr": "Expliquer l'ambiance par narration continue",
              "pt": "Explicar ambiente por narração contínua"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare cuts linked by mood and visual motifs",
              "nb": "Sammenlign klipp knyttet sammen av stemning og visuelle motiver",
              "fr": "Comparer des montages liés par ambiance et motifs visuels",
              "pt": "Comparar montagens ligadas por ambiente e motivos visuais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Emotional atmosphere as storytelling. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare cuts linked by mood and visual motifs.",
          "nb": "Følelsesmessig atmosfære som fortelling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign klipp knyttet sammen av stemning og visuelle motiver.",
          "fr": "Atmosphère émotionnelle comme récit. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des montages liés par ambiance et motifs visuels.",
          "pt": "Atmosfera emocional como narrativa. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar montagens ligadas por ambiente e motivos visuais."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_poison_1991",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Genre plurality, mixed formats and intercut narrative",
      "nb": "Sjangermangfold, blandede formater og kryssklipp",
      "fr": "Pluralité des genres, formats mixtes et récit alterné",
      "pt": "Pluralidade de géneros, formatos mistos e narrativa intercalada"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Poison",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/59007-POISON"
      },
      {
        "id": "s1",
        "title": "Transcendent Transgression: Looking Back at Todd Haynes’ Poison",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/transcendent-transgression-looking-back-at-todd-haynes-poison/"
      },
      {
        "id": "s2",
        "title": "Poison. 1991. Written and directed by Todd Haynes",
        "publisher": "Museum of Modern Art",
        "url": "https://www.moma.org/calendar/events/8844"
      },
      {
        "id": "s3",
        "title": "Festival History",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/festival-history/"
      }
    ],
    "questions": [
      {
        "id": "poison-genres",
        "area": "research",
        "prompt": {
          "en": "Three distinct genre languages. Which approach would you test in a new production exercise?",
          "nb": "Tre ulike sjangerspråk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Trois langages de genre distincts. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Três linguagens de género distintas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Define separate visual rules for each strand",
              "nb": "Definer egne bilderegler for hvert fortellingsspor",
              "fr": "Définir des règles visuelles propres à chaque fil",
              "pt": "Definir regras visuais próprias para cada linha"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give all strands the same genre conventions",
              "nb": "Gi alle spor samme sjangerkonvensjoner",
              "fr": "Donner les mêmes conventions à tous les fils",
              "pt": "Dar as mesmas convenções a todas as linhas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change genre without a thematic connection",
              "nb": "Skift sjanger uten tematisk forbindelse",
              "fr": "Changer de genre sans lien thématique",
              "pt": "Mudar género sem ligação temática"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three distinct genre languages. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Define separate visual rules for each strand.",
          "nb": "Tre ulike sjangerspråk. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Definer egne bilderegler for hvert fortellingsspor.",
          "fr": "Trois langages de genre distincts. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Définir des règles visuelles propres à chaque fil.",
          "pt": "Três linguagens de género distintas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Definir regras visuais próprias para cada linha."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "poison-formats",
        "area": "camera",
        "prompt": {
          "en": "Color and monochrome 16mm. Which approach would you test in a new production exercise?",
          "nb": "Farge og svart-hvitt på 16 mm. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "16 mm couleur et monochrome. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "16 mm a cores e monocromático. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Standardize the entire film's texture",
              "nb": "Standardiser teksturen i hele filmen",
              "fr": "Uniformiser la texture de tout le film",
              "pt": "Uniformizar textura de todo o filme"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Switch formats without considering continuity",
              "nb": "Bytt format uten å vurdere kontinuitet",
              "fr": "Changer de format sans considérer les raccords",
              "pt": "Mudar formato sem considerar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test distinct textures for the narrative strands",
              "nb": "Test ulike teksturer for fortellingssporene",
              "fr": "Tester des textures distinctes pour les fils narratifs",
              "pt": "Testar texturas distintas para linhas narrativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Color and monochrome 16mm. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test distinct textures for the narrative strands.",
          "nb": "Farge og svart-hvitt på 16 mm. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test ulike teksturer for fortellingssporene.",
          "fr": "16 mm couleur et monochrome. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester des textures distinctes pour les fils narratifs.",
          "pt": "16 mm a cores e monocromático. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar texturas distintas para linhas narrativas."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "poison-intercut",
        "area": "editing",
        "prompt": {
          "en": "Increasingly frequent intercutting. Which approach would you test in a new production exercise?",
          "nb": "Stadig hyppigere kryssklipping. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Alternance de plus en plus fréquente. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Alternância cada vez mais frequente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finish one complete strand before introducing the others",
              "nb": "Fullfør ett helt spor før de andre introduseres",
              "fr": "Terminer un fil avant d'introduire les autres",
              "pt": "Terminar uma linha antes de introduzir as restantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare accelerating transitions against a steady rhythm",
              "nb": "Sammenlign akselererende overganger med jevn rytme",
              "fr": "Comparer transitions accélérées et rythme constant",
              "pt": "Comparar transições aceleradas com ritmo constante"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut each story into equal fixed segments",
              "nb": "Klipp hver historie i like faste segmenter",
              "fr": "Découper chaque histoire en segments égaux fixes",
              "pt": "Dividir cada história em segmentos fixos iguais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Increasingly frequent intercutting. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare accelerating transitions against a steady rhythm.",
          "nb": "Stadig hyppigere kryssklipping. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign akselererende overganger med jevn rytme.",
          "fr": "Alternance de plus en plus fréquente. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer transitions accélérées et rythme constant.",
          "pt": "Alternância cada vez mais frequente. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar transições aceleradas com ritmo constante."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_fish_tank_2009",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Social realism, square framing and performance discovery",
      "nb": "Sosialrealisme, kvadratisk utsnitt og skuespillerutforskning",
      "fr": "Réalisme social, cadre carré et découverte du jeu",
      "pt": "Realismo social, quadro quadrado e descoberta da atuação"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Fish Tank",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/27541-fish-tank"
      },
      {
        "id": "s1",
        "title": "Fish Tank",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/fish-tank/"
      },
      {
        "id": "s2",
        "title": "Where to begin with Andrea Arnold",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/where-begin-with-andrea-arnold"
      },
      {
        "id": "s3",
        "title": "Fish Tank (2009)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/a794f00b-faf0-506e-af8d-91b46c922ea0/fish-tank"
      }
    ],
    "questions": [
      {
        "id": "fish-tank-cast",
        "area": "research",
        "prompt": {
          "en": "Professional and nonprofessional casting. Which approach would you test in a new production exercise?",
          "nb": "Profesjonell og ikke-profesjonell casting. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Casting professionnel et non professionnel. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Elenco profissional e não profissional. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Require identical acting experience from every performer",
              "nb": "Krev identisk skuespillererfaring fra alle utøvere",
              "fr": "Exiger une expérience identique de tous les interprètes",
              "pt": "Exigir experiência idêntica de todos os intérpretes"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix every gesture before meeting the performers",
              "nb": "Fastsett hver gest før møtet med utøverne",
              "fr": "Fixer chaque geste avant de rencontrer les acteurs",
              "pt": "Fixar cada gesto antes de conhecer intérpretes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build consent-based rehearsals around ordinary actions",
              "nb": "Bygg samtykkebaserte prøver rundt hverdagslige handlinger",
              "fr": "Construire des répétitions consenties autour de gestes ordinaires",
              "pt": "Construir ensaios consentidos em torno de ações comuns"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Professional and nonprofessional casting. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Build consent-based rehearsals around ordinary actions.",
          "nb": "Profesjonell og ikke-profesjonell casting. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bygg samtykkebaserte prøver rundt hverdagslige handlinger.",
          "fr": "Casting professionnel et non professionnel. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Construire des répétitions consenties autour de gestes ordinaires.",
          "pt": "Elenco profissional e não profissional. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Construir ensaios consentidos em torno de ações comuns."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "fish-tank-frame",
        "area": "camera",
        "prompt": {
          "en": "Compact 1.33 frame. Which approach would you test in a new production exercise?",
          "nb": "Kompakt 1,33-utsnitt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Cadre compact 1,33. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Quadro compacto 1,33. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Keep actors centered regardless of movement",
              "nb": "Hold utøvere sentrert uansett bevegelse",
              "fr": "Garder les acteurs centrés malgré les mouvements",
              "pt": "Manter atores centrados apesar do movimento"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compose full bodies and surrounding space within the narrow ratio",
              "nb": "Komponer hele kropper og omgivelsesrom i det smale formatet",
              "fr": "Composer corps entiers et espace environnant dans le format étroit",
              "pt": "Compor corpos inteiros e espaço envolvente no formato estreito"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Crop a widescreen plan without reframing",
              "nb": "Beskjær et bredformatopptak uten ny komposisjon",
              "fr": "Recadrer un plan large sans recomposer",
              "pt": "Recortar plano panorâmico sem recompor"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Compact 1.33 frame. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compose full bodies and surrounding space within the narrow ratio.",
          "nb": "Kompakt 1,33-utsnitt. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Komponer hele kropper og omgivelsesrom i det smale formatet.",
          "fr": "Cadre compact 1,33. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Composer corps entiers et espace environnant dans le format étroit.",
          "pt": "Quadro compacto 1,33. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Compor corpos inteiros e espaço envolvente no formato estreito."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "fish-tank-routine",
        "area": "editing",
        "prompt": {
          "en": "Scripted and improvised everyday action. Which approach would you test in a new production exercise?",
          "nb": "Manusbasert og improvisert hverdagshandling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Action quotidienne écrite et improvisée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ação quotidiana escrita e improvisada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Retain small spontaneous reactions that clarify the scene",
              "nb": "Behold små spontane reaksjoner som tydeliggjør scenen",
              "fr": "Conserver les petites réactions spontanées éclairant la scène",
              "pt": "Preservar pequenas reações espontâneas que esclareçam a cena"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove all unscripted movements automatically",
              "nb": "Fjern automatisk alle ikke-manusbaserte bevegelser",
              "fr": "Supprimer automatiquement tout mouvement improvisé",
              "pt": "Eliminar automaticamente todos os movimentos improvisados"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Keep every improvisation regardless of coherence",
              "nb": "Behold all improvisasjon uansett sammenheng",
              "fr": "Garder toute improvisation malgré la cohérence",
              "pt": "Manter toda improvisação independentemente da coerência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Scripted and improvised everyday action. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Retain small spontaneous reactions that clarify the scene.",
          "nb": "Manusbasert og improvisert hverdagshandling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Behold små spontane reaksjoner som tydeliggjør scenen.",
          "fr": "Action quotidienne écrite et improvisée. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Conserver les petites réactions spontanées éclairant la scène.",
          "pt": "Ação quotidiana escrita e improvisada. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Preservar pequenas reações espontâneas que esclareçam a cena."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_pariah_2011",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Identity, expressive photography and short-to-feature development",
      "nb": "Identitet, ekspressivt foto og utvikling fra kortfilm",
      "fr": "Identité, photographie expressive et passage au long métrage",
      "pt": "Identidade, fotografia expressiva e passagem à longa-metragem"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Pariah",
        "publisher": "Focus Features",
        "url": "https://www.focusfeatures.com/pariah"
      },
      {
        "id": "s1",
        "title": "Pariah",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/68335-PARIAH"
      },
      {
        "id": "s2",
        "title": "AFI Movie Club: Pariah",
        "publisher": "American Film Institute",
        "url": "https://www.afi.com/news/afi-movie-club-pariah/"
      },
      {
        "id": "s3",
        "title": "Why Dee Rees’ Pariah is more than just the ‘female Moonlight’",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/why-dee-rees-pariah-moonlight"
      }
    ],
    "questions": [
      {
        "id": "pariah-expand",
        "area": "research",
        "prompt": {
          "en": "Short-to-feature development. Which approach would you test in a new production exercise?",
          "nb": "Utvikling fra kortfilm til spillefilm. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Passage du court au long métrage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Passagem da curta à longa-metragem. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Add unrelated subplots to reach feature length",
              "nb": "Legg til løsrevne sidehistorier for å nå spillefilmlengde",
              "fr": "Ajouter des intrigues sans rapport pour atteindre la durée",
              "pt": "Adicionar subtramas desconexas para atingir duração"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Expand character relationships rather than simply extending scenes",
              "nb": "Utvid karakterrelasjonene fremfor bare å forlenge scenene",
              "fr": "Élargir les relations plutôt que simplement allonger les scènes",
              "pt": "Ampliar relações em vez de apenas alongar cenas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Repeat the short film's scenes to fill time",
              "nb": "Gjenta kortfilmens scener for å fylle tiden",
              "fr": "Répéter les scènes du court pour remplir la durée",
              "pt": "Repetir cenas da curta para preencher tempo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Short-to-feature development. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Expand character relationships rather than simply extending scenes.",
          "nb": "Utvikling fra kortfilm til spillefilm. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Utvid karakterrelasjonene fremfor bare å forlenge scenene.",
          "fr": "Passage du court au long métrage. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Élargir les relations plutôt que simplement allonger les scènes.",
          "pt": "Passagem da curta à longa-metragem. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ampliar relações em vez de apenas alongar cenas."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "pariah-wardrobe",
        "area": "camera",
        "prompt": {
          "en": "Clothing as identity and visual storytelling. Which approach would you test in a new production exercise?",
          "nb": "Klær som identitet og visuell fortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Vêtements comme identité et récit visuel. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Roupa como identidade e narrativa visual. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test costume changes against character context and lighting",
              "nb": "Test kostymeskifter mot karakterkontekst og lys",
              "fr": "Tester les changements de costume selon contexte et lumière",
              "pt": "Testar mudanças de figurino conforme contexto e luz"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use one costume without considering character development",
              "nb": "Bruk ett kostyme uten å vurdere karakterutvikling",
              "fr": "Employer un costume sans considérer l'évolution du personnage",
              "pt": "Usar um figurino sem considerar evolução da personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose costume colors without camera tests",
              "nb": "Velg kostymefarger uten kameratester",
              "fr": "Choisir les couleurs sans essais caméra",
              "pt": "Escolher cores sem testes de câmara"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Clothing as identity and visual storytelling. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test costume changes against character context and lighting.",
          "nb": "Klær som identitet og visuell fortelling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test kostymeskifter mot karakterkontekst og lys.",
          "fr": "Vêtements comme identité et récit visuel. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester les changements de costume selon contexte et lumière.",
          "pt": "Roupa como identidade e narrativa visual. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar mudanças de figurino conforme contexto e luz."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "pariah-club",
        "area": "camera",
        "prompt": {
          "en": "Expressive club photography. Which approach would you test in a new production exercise?",
          "nb": "Ekspressivt klubbfotografi. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Photographie expressive du club. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Fotografia expressiva do clube. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Light the club like a neutral office",
              "nb": "Lyssett klubben som et nøytralt kontor",
              "fr": "Éclairer le club comme un bureau neutre",
              "pt": "Iluminar clube como escritório neutro"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Allow strong color to erase every facial detail",
              "nb": "La sterke farger viske ut alle ansiktsdetaljer",
              "fr": "Laisser la couleur effacer tous les détails du visage",
              "pt": "Deixar cor forte apagar todos os detalhes faciais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare colored practical light and readable skin tones",
              "nb": "Sammenlign farget praktisk lys og lesbare hudtoner",
              "fr": "Comparer lumière pratique colorée et carnations lisibles",
              "pt": "Comparar luz prática colorida e tons de pele legíveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Expressive club photography. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare colored practical light and readable skin tones.",
          "nb": "Ekspressivt klubbfotografi. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign farget praktisk lys og lesbare hudtoner.",
          "fr": "Photographie expressive du club. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer lumière pratique colorée et carnations lisibles.",
          "pt": "Fotografia expressiva do clube. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar luz prática colorida e tons de pele legíveis."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_souvenir_2019",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Autobiographical memory, period research and artist formation",
      "nb": "Selvbiografisk minne, epokeresearch og kunstnerutvikling",
      "fr": "Mémoire autobiographique, recherche d'époque et formation artistique",
      "pt": "Memória autobiográfica, pesquisa de época e formação artística"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Souvenir",
        "publisher": "A24",
        "url": "https://a24films.com/films/the-souvenir"
      },
      {
        "id": "s1",
        "title": "The Souvenir",
        "publisher": "British Council UK Films Database",
        "url": "https://filmsandfestivals.britishcouncil.org/projects/the-souvenir"
      },
      {
        "id": "s2",
        "title": "Joanna Hogg on The Souvenir: 6 visual influences",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/interviews/joanna-hogg-souvenir-6-visual-influences"
      },
      {
        "id": "s3",
        "title": "2019 Sundance Film Festival: 112 Features Announced",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/2019-sundance-film-festival-112-features-announced-3/"
      }
    ],
    "questions": [
      {
        "id": "the-souvenir-memory",
        "area": "research",
        "prompt": {
          "en": "Period films, music and visual memories. Which approach would you test in a new production exercise?",
          "nb": "Tidstypiske filmer, musikk og visuelle minner. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Films, musique et souvenirs visuels d'époque. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Filmes, música e memórias visuais de época. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build a dated personal reference collection and note uncertainty",
              "nb": "Bygg en datert personlig referansesamling og noter usikkerhet",
              "fr": "Créer un ensemble de références datées et noter les incertitudes",
              "pt": "Criar coleção de referências datadas e anotar incerteza"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat all personal memories as exact historical records",
              "nb": "Behandle alle personlige minner som nøyaktige historiske kilder",
              "fr": "Traiter tous les souvenirs comme archives exactes",
              "pt": "Tratar memórias pessoais como registos históricos exatos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select period references from unrelated decades",
              "nb": "Velg tidsreferanser fra uvedkommende tiår",
              "fr": "Choisir des références de décennies sans rapport",
              "pt": "Escolher referências de décadas sem relação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Period films, music and visual memories. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Build a dated personal reference collection and note uncertainty.",
          "nb": "Tidstypiske filmer, musikk og visuelle minner. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bygg en datert personlig referansesamling og noter usikkerhet.",
          "fr": "Films, musique et souvenirs visuels d'époque. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Créer un ensemble de références datées et noter les incertitudes.",
          "pt": "Filmes, música e memórias visuais de época. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Criar coleção de referências datadas e anotar incerteza."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "the-souvenir-artist",
        "area": "editing",
        "prompt": {
          "en": "Artist finding a personal voice. Which approach would you test in a new production exercise?",
          "nb": "Kunstneren finner sitt eget uttrykk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Artiste découvrant sa voix personnelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Artista a encontrar a própria voz. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Separate all art-making from character development",
              "nb": "Skill alt kunstnerarbeid fra karakterutviklingen",
              "fr": "Séparer toute création de l'évolution du personnage",
              "pt": "Separar toda criação da evolução da personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain the artistic transformation in one final speech",
              "nb": "Forklar kunstnerutviklingen i én avsluttende tale",
              "fr": "Expliquer la transformation artistique dans un discours final",
              "pt": "Explicar transformação artística num discurso final"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Connect creative exercises to evolving personal choices",
              "nb": "Knytt kreative øvelser til personlige valg i utvikling",
              "fr": "Relier exercices créatifs et choix personnels évolutifs",
              "pt": "Ligar exercícios criativos a escolhas pessoais em evolução"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Artist finding a personal voice. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Connect creative exercises to evolving personal choices.",
          "nb": "Kunstneren finner sitt eget uttrykk. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Knytt kreative øvelser til personlige valg i utvikling.",
          "fr": "Artiste découvrant sa voix personnelle. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Relier exercices créatifs et choix personnels évolutifs.",
          "pt": "Artista a encontrar a própria voz. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ligar exercícios criativos a escolhas pessoais em evolução."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "the-souvenir-rooms",
        "area": "camera",
        "prompt": {
          "en": "Intimate production design and cinematography. Which approach would you test in a new production exercise?",
          "nb": "Intim scenografi og filmfoto. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Décors intimes et photographie. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cenografia íntima e fotografia. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use one framing regardless of dramatic distance",
              "nb": "Bruk ett utsnitt uansett dramatisk avstand",
              "fr": "Employer un cadre unique malgré la distance dramatique",
              "pt": "Usar um enquadramento apesar da distância dramática"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test recurring interiors as the relationship changes",
              "nb": "Test gjentatte interiører mens relasjonen endrer seg",
              "fr": "Tester les intérieurs récurrents selon l'évolution de la relation",
              "pt": "Testar interiores recorrentes conforme a relação evolui"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Redesign every room between connected scenes",
              "nb": "Redesign hvert rom mellom sammenhengende scener",
              "fr": "Redessiner chaque pièce entre scènes liées",
              "pt": "Redesenhar cada divisão entre cenas ligadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Intimate production design and cinematography. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test recurring interiors as the relationship changes.",
          "nb": "Intim scenografi og filmfoto. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test gjentatte interiører mens relasjonen endrer seg.",
          "fr": "Décors intimes et photographie. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester les intérieurs récurrents selon l'évolution de la relation.",
          "pt": "Cenografia íntima e fotografia. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar interiores recorrentes conforme a relação evolui."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_never_rarely_sometimes_always_2020",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Research-led realism, intimate framing and practical barriers",
      "nb": "Researchbasert realisme, intime utsnitt og praktiske barrierer",
      "fr": "Réalisme documenté, cadre intime et obstacles concrets",
      "pt": "Realismo pesquisado, quadro íntimo e barreiras práticas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Giving Voice To Women's Lives: Never Rarely Sometimes Always' Vital Filmmaking",
        "publisher": "Focus Features",
        "url": "https://www.focusfeatures.com/article/interview_director_eliza-hittman"
      },
      {
        "id": "s1",
        "title": "From the Fest: Eliza Hittman's Neorealist Drama Never Rarely Sometimes Always",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/from-the-fest-eliza-hittmans-neorealist-drama-never-rarely-sometimes-always-3/"
      },
      {
        "id": "s2",
        "title": "DP Hélène Louvart AFC creates intimacy and connection using Kodak 16mm",
        "publisher": "Kodak",
        "url": "https://www.kodak.com/en/motion/blog-post/h%C3%A9l%C3%A8ne-louvart-never-rarely-sometimes-always/"
      },
      {
        "id": "s3",
        "title": "Eliza Hittman's Never Rarely Sometimes Always",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/6804-eliza-hittman-s-never-rarely-sometimes-always"
      }
    ],
    "questions": [
      {
        "id": "never-rarely-sometimes-always-barriers",
        "area": "research",
        "prompt": {
          "en": "Practical barriers as dramatic structure. Which approach would you test in a new production exercise?",
          "nb": "Praktiske barrierer som dramatisk struktur. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Obstacles concrets comme structure dramatique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Barreiras práticas como estrutura dramática. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Invent legal requirements without checking the setting",
              "nb": "Finn opp lovkrav uten å undersøke konteksten",
              "fr": "Inventer des exigences légales sans vérifier le contexte",
              "pt": "Inventar requisitos legais sem verificar contexto"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Turn every practical barrier into an abstract debate",
              "nb": "Gjør hver praktisk barriere til abstrakt debatt",
              "fr": "Transformer chaque obstacle en débat abstrait",
              "pt": "Transformar cada barreira prática em debate abstrato"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map verified access barriers and their narrative consequences",
              "nb": "Kartlegg dokumenterte tilgangsbarrierer og fortellerkonsekvensene",
              "fr": "Cartographier les obstacles vérifiés et leurs conséquences narratives",
              "pt": "Mapear barreiras verificadas e consequências narrativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Practical barriers as dramatic structure. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map verified access barriers and their narrative consequences.",
          "nb": "Praktiske barrierer som dramatisk struktur. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg dokumenterte tilgangsbarrierer og fortellerkonsekvensene.",
          "fr": "Obstacles concrets comme structure dramatique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier les obstacles vérifiés et leurs conséquences narratives.",
          "pt": "Barreiras práticas como estrutura dramática. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear barreiras verificadas e consequências narrativas."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "never-rarely-sometimes-always-gesture",
        "area": "camera",
        "prompt": {
          "en": "Intimate 16mm gesture photography. Which approach would you test in a new production exercise?",
          "nb": "Intimt 16 mm-fotografi av gester. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Photographie intime des gestes en 16 mm. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Fotografia íntima de gestos em 16 mm. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Replace subtle physical details with generic wide coverage",
              "nb": "Erstatt subtile fysiske detaljer med generisk vid dekning",
              "fr": "Remplacer les détails physiques subtils par une couverture large générique",
              "pt": "Substituir detalhes físicos subtis por cobertura ampla genérica"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test respectful close framing of hands and faces",
              "nb": "Test respektfulle nære utsnitt av hender og ansikter",
              "fr": "Tester un cadrage rapproché respectueux des mains et visages",
              "pt": "Testar enquadramento próximo respeitoso de mãos e rostos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use intrusive framing without performer agreement",
              "nb": "Bruk påtrengende utsnitt uten utøverens samtykke",
              "fr": "Employer un cadrage intrusif sans accord",
              "pt": "Usar enquadramento intrusivo sem acordo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Intimate 16mm gesture photography. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test respectful close framing of hands and faces.",
          "nb": "Intimt 16 mm-fotografi av gester. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test respektfulle nære utsnitt av hender og ansikter.",
          "fr": "Photographie intime des gestes en 16 mm. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester un cadrage rapproché respectueux des mains et visages.",
          "pt": "Fotografia íntima de gestos em 16 mm. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar enquadramento próximo respeitoso de mãos e rostos."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "never-rarely-sometimes-always-support",
        "area": "editing",
        "prompt": {
          "en": "Sustained observation and wordless support. Which approach would you test in a new production exercise?",
          "nb": "Vedvarende observasjon og ordløs støtte. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Observation prolongée et soutien silencieux. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Observação prolongada e apoio silencioso. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Preserve quiet mutual gestures without explaining them",
              "nb": "Bevar stille gjensidige gester uten å forklare dem",
              "fr": "Préserver les gestes mutuels silencieux sans les expliquer",
              "pt": "Preservar gestos mútuos silenciosos sem os explicar"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut away whenever dialogue stops",
              "nb": "Klipp bort hver gang dialogen stopper",
              "fr": "Couper dès que le dialogue cesse",
              "pt": "Cortar sempre que diálogo cessa"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Add a narrator explaining every supportive action",
              "nb": "Legg til forteller som forklarer hver støttende handling",
              "fr": "Ajouter une narration expliquant chaque geste de soutien",
              "pt": "Adicionar narrador explicando cada gesto de apoio"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Sustained observation and wordless support. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Preserve quiet mutual gestures without explaining them.",
          "nb": "Vedvarende observasjon og ordløs støtte. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bevar stille gjensidige gester uten å forklare dem.",
          "fr": "Observation prolongée et soutien silencieux. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Préserver les gestes mutuels silencieux sans les expliquer.",
          "pt": "Observação prolongada e apoio silencioso. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Preservar gestos mútuos silenciosos sem os explicar."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_blue_is_the_warmest_colour_2013",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Adaptation, close observation and naturalist duration",
      "nb": "Adaptasjon, nærobservasjon og naturalistisk varighet",
      "fr": "Adaptation, observation rapprochée et durée naturaliste",
      "pt": "Adaptação, observação próxima e duração naturalista"
    },
    "sources": [
      {
        "id": "s0",
        "title": "La vie d'Adèle - chapitres 1 et 2",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/adeles-liv-kapitel-1-2"
      },
      {
        "id": "s1",
        "title": "La Vie d'Adèle - Chapitre 1 & 2",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/la-vie-d-adele-chapitre-1-2/"
      },
      {
        "id": "s2",
        "title": "Abdellatif Kechiche: I have started to imagine new chapters",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/2013/press-conference-abdellatif-kechiche-i-have-started-to-imagine-new-chapters/"
      },
      {
        "id": "s3",
        "title": "Up close and physical: Blue is the Warmest Colour",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/news/close-physical-blue-warmest-colour"
      }
    ],
    "questions": [
      {
        "id": "blue-is-the-warmest-colour-adapt",
        "area": "research",
        "prompt": {
          "en": "Free adaptation centered on a relationship arc. Which approach would you test in a new production exercise?",
          "nb": "Fri adaptasjon sentrert om en relasjonsbue. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Adaptation libre centrée sur une relation. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Adaptação livre centrada numa relação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Replace character development with unrelated episodes",
              "nb": "Erstatt karakterutvikling med løsrevne episoder",
              "fr": "Remplacer l'évolution des personnages par des épisodes sans lien",
              "pt": "Substituir evolução das personagens por episódios desconexos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map encounter and separation into original dramatic beats",
              "nb": "Kartlegg møte og avskjed som originale dramatiske vendepunkter",
              "fr": "Cartographier rencontre et séparation en temps dramatiques originaux",
              "pt": "Mapear encontro e separação em momentos dramáticos originais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Transcribe every source scene without selecting",
              "nb": "Overfør hver kildescene uten å velge",
              "fr": "Transcrire chaque scène source sans sélection",
              "pt": "Transcrever cada cena fonte sem seleção"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Free adaptation centered on a relationship arc. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map encounter and separation into original dramatic beats.",
          "nb": "Fri adaptasjon sentrert om en relasjonsbue. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg møte og avskjed som originale dramatiske vendepunkter.",
          "fr": "Adaptation libre centrée sur une relation. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier rencontre et séparation en temps dramatiques originaux.",
          "pt": "Adaptação livre centrada numa relação. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear encontro e separação em momentos dramáticos originais."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "blue-is-the-warmest-colour-faces",
        "area": "camera",
        "prompt": {
          "en": "Close-ups and subtle expressions. Which approach would you test in a new production exercise?",
          "nb": "Nærbilder og subtile uttrykk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Gros plans et expressions subtiles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Grandes planos e expressões subtis. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Agree framing boundaries and test subtle facial reactions",
              "nb": "Avtal utsnittsgrenser og test subtile ansiktsreaksjoner",
              "fr": "Convenir des limites du cadre et tester les réactions subtiles",
              "pt": "Acordar limites do enquadramento e testar reações subtis"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Demand intrusive framing without performer agreement",
              "nb": "Krev påtrengende utsnitt uten utøverens samtykke",
              "fr": "Exiger un cadre intrusif sans accord des interprètes",
              "pt": "Exigir enquadramento intrusivo sem acordo dos intérpretes"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use identical close-ups for every emotional beat",
              "nb": "Bruk identiske nærbilder for alle følelsesmessige vendepunkter",
              "fr": "Utiliser les mêmes gros plans à chaque temps émotionnel",
              "pt": "Usar grandes planos idênticos em todos os momentos emocionais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Close-ups and subtle expressions. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Agree framing boundaries and test subtle facial reactions.",
          "nb": "Nærbilder og subtile uttrykk. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Avtal utsnittsgrenser og test subtile ansiktsreaksjoner.",
          "fr": "Gros plans et expressions subtiles. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Convenir des limites du cadre et tester les réactions subtiles.",
          "pt": "Grandes planos e expressões subtis. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Acordar limites do enquadramento e testar reações subtis."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "blue-is-the-warmest-colour-duration",
        "area": "editing",
        "prompt": {
          "en": "Ordinary behavior and extended duration. Which approach would you test in a new production exercise?",
          "nb": "Hverdagsatferd og utstrakt varighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Comportement ordinaire et durée prolongée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Comportamento quotidiano e duração prolongada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every pause between spoken lines",
              "nb": "Fjern alle pauser mellom replikkene",
              "fr": "Supprimer toutes les pauses entre répliques",
              "pt": "Eliminar todas as pausas entre falas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Retain every take without evaluating dramatic purpose",
              "nb": "Behold alle tagninger uten å vurdere dramatisk funksjon",
              "fr": "Conserver toutes les prises sans évaluer leur fonction",
              "pt": "Manter todos os planos sem avaliar função dramática"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare longer everyday interactions with compressed edits",
              "nb": "Sammenlign lengre hverdagsmøter med komprimerte klipp",
              "fr": "Comparer interactions quotidiennes longues et montages condensés",
              "pt": "Comparar interações quotidianas longas e montagens condensadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ordinary behavior and extended duration. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare longer everyday interactions with compressed edits.",
          "nb": "Hverdagsatferd og utstrakt varighet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign lengre hverdagsmøter med komprimerte klipp.",
          "fr": "Comportement ordinaire et durée prolongée. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer interactions quotidiennes longues et montages condensés.",
          "pt": "Comportamento quotidiano e duração prolongada. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar interações quotidianas longas e montagens condensadas."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_bad_luck_banging_or_loony_porn_2021",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Essay montage, street observation and public discourse",
      "nb": "Essaymontasje, gateobservasjon og offentlig diskurs",
      "fr": "Montage essayistique, observation de rue et discours public",
      "pt": "Montagem ensaística, observação de rua e discurso público"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Watch Bad Luck Banging or Loony Porn online",
        "publisher": "British Film Institute",
        "url": "https://player.bfi.org.uk/rentals/film/watch-bad-luck-banging-or-loony-porn-2021-online"
      },
      {
        "id": "s1",
        "title": "Bad Luck Banging or Loony Porn pokes Romania's hypocrisies in the eye",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/bad-luck-banging-or-loony-porn-radu-jude-berlinale-golden-bear-romanian-hypocrisy"
      },
      {
        "id": "s2",
        "title": "Bad Luck Banging or Loony Porn",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/nyff2021/films/bad-luck-banging-or-loony-porn/"
      },
      {
        "id": "s3",
        "title": "Successful scouting at the Berlinale Co-Production Market",
        "publisher": "Berlin International Film Festival",
        "url": "https://www.berlinale.de/en/2022/news-press-releases/119880.html"
      }
    ],
    "questions": [
      {
        "id": "bad-luck-banging-or-loony-porn-street",
        "area": "camera",
        "prompt": {
          "en": "Pandemic street observation. Which approach would you test in a new production exercise?",
          "nb": "Gateobservasjon under pandemien. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Observation de rue pendant la pandémie. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Observação de rua durante a pandemia. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Observe public space with lawful access and privacy safeguards",
              "nb": "Observer offentlig rom med lovlig adgang og personvern",
              "fr": "Observer l'espace public avec accès légal et protection de la vie privée",
              "pt": "Observar espaço público com acesso legal e proteção de privacidade"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Record identifiable private activity without permission",
              "nb": "Ta opp identifiserbar privat aktivitet uten tillatelse",
              "fr": "Enregistrer une activité privée identifiable sans autorisation",
              "pt": "Gravar atividade privada identificável sem autorização"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Stage all street details as generic background",
              "nb": "Iscenesett alle gatedetaljer som generisk bakgrunn",
              "fr": "Mettre en scène tous les détails de rue comme fond générique",
              "pt": "Encenar todos os detalhes de rua como fundo genérico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Pandemic street observation. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Observe public space with lawful access and privacy safeguards.",
          "nb": "Gateobservasjon under pandemien. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Observer offentlig rom med lovlig adgang og personvern.",
          "fr": "Observation de rue pendant la pandémie. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Observer l'espace public avec accès légal et protection de la vie privée.",
          "pt": "Observação de rua durante a pandemia. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Observar espaço público com acesso legal e proteção de privacidade."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "bad-luck-banging-or-loony-porn-glossary",
        "area": "editing",
        "prompt": {
          "en": "Associative archive glossary. Which approach would you test in a new production exercise?",
          "nb": "Assosiativ arkivordliste. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Glossaire associatif d'archives. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Glossário associativo de arquivos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove provenance from every archive image",
              "nb": "Fjern proveniens fra alle arkivbilder",
              "fr": "Supprimer la provenance de chaque image d'archives",
              "pt": "Eliminar proveniência de cada imagem de arquivo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Arrange all entries without thematic association",
              "nb": "Ordne alle oppføringer uten tematisk assosiasjon",
              "fr": "Classer les entrées sans association thématique",
              "pt": "Ordenar entradas sem associação temática"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a montage linking verified archive material and original commentary",
              "nb": "Bygg montasje som kobler dokumentert arkivmateriale med original kommentar",
              "fr": "Créer un montage liant archives vérifiées et commentaire original",
              "pt": "Criar montagem ligando arquivos verificados e comentário original"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Associative archive glossary. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Build a montage linking verified archive material and original commentary.",
          "nb": "Assosiativ arkivordliste. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bygg montasje som kobler dokumentert arkivmateriale med original kommentar.",
          "fr": "Glossaire associatif d'archives. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Créer un montage liant archives vérifiées et commentaire original.",
          "pt": "Glossário associativo de arquivos. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Criar montagem ligando arquivos verificados e comentário original."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "bad-luck-banging-or-loony-porn-discourse",
        "area": "research",
        "prompt": {
          "en": "Three movements and public hypocrisy. Which approach would you test in a new production exercise?",
          "nb": "Tre bevegelser og offentlig hykleri. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Trois mouvements et hypocrisie publique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Três movimentos e hipocrisia pública. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use real private recordings without consent",
              "nb": "Bruk ekte private opptak uten samtykke",
              "fr": "Utiliser des enregistrements privés réels sans consentement",
              "pt": "Usar gravações privadas reais sem consentimento"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Write a fictional public debate with distinct contradictory arguments",
              "nb": "Skriv en fiktiv offentlig debatt med ulike motstridende argumenter",
              "fr": "Écrire un débat public fictif avec des arguments contradictoires distincts",
              "pt": "Escrever debate público ficcional com argumentos contraditórios distintos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make every participant repeat the same opinion",
              "nb": "La alle deltakere gjenta samme mening",
              "fr": "Faire répéter la même opinion à tous",
              "pt": "Fazer todos repetirem a mesma opinião"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three movements and public hypocrisy. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Write a fictional public debate with distinct contradictory arguments.",
          "nb": "Tre bevegelser og offentlig hykleri. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Skriv en fiktiv offentlig debatt med ulike motstridende argumenter.",
          "fr": "Trois mouvements et hypocrisie publique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Écrire un débat public fictif avec des arguments contradictoires distincts.",
          "pt": "Três movimentos e hipocrisia pública. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Escrever debate público ficcional com argumentos contraditórios distintos."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_oasis_2002",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Performance, intimate framing and imagined sequences",
      "nb": "Skuespillerarbeid, intime utsnitt og fantasiscener",
      "fr": "Interprétation, cadrage intime et séquences imaginaires",
      "pt": "Interpretação, quadro íntimo e sequências imaginadas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Oasis",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20020226&strMenuId=010301"
      },
      {
        "id": "s1",
        "title": "Oasis — Venezia 59",
        "publisher": "La Biennale di Venezia Historical Archive",
        "url": "https://asac.labiennale.org/attivita/cinema/3035"
      },
      {
        "id": "s2",
        "title": "Oasis",
        "publisher": "Museum of Modern Art",
        "url": "https://www.moma.org/calendar/events/5155"
      },
      {
        "id": "s3",
        "title": "Lee Chang-dong's locations",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/news/location.jsp?blbdComCd=601020&mode=VIEW&pageIndex=1&pageRowSize=5&seq=39"
      }
    ],
    "questions": [
      {
        "id": "oasis-performance",
        "area": "research",
        "prompt": {
          "en": "Demanding performance and patient direction. Which approach would you test in a new production exercise?",
          "nb": "Krevende skuespillerarbeid og tålmodig regi. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jeu exigeant et direction patiente. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Atuação exigente e direção paciente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce a character to a physical impersonation",
              "nb": "Reduser en karakter til fysisk etterligning",
              "fr": "Réduire un personnage à une imitation physique",
              "pt": "Reduzir personagem a imitação física"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore accessibility requirements during rehearsal",
              "nb": "Ignorer tilgjengelighetskrav under prøver",
              "fr": "Ignorer l'accessibilité pendant les répétitions",
              "pt": "Ignorar acessibilidade durante ensaios"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Consult disabled collaborators and design accessible rehearsals",
              "nb": "Rådfør deg med funksjonshemmede samarbeidspartnere og utform tilgjengelige prøver",
              "fr": "Consulter des collaborateurs handicapés et concevoir des répétitions accessibles",
              "pt": "Consultar colaboradores com deficiência e conceber ensaios acessíveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Demanding performance and patient direction. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Consult disabled collaborators and design accessible rehearsals.",
          "nb": "Krevende skuespillerarbeid og tålmodig regi. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Rådfør deg med funksjonshemmede samarbeidspartnere og utform tilgjengelige prøver.",
          "fr": "Jeu exigeant et direction patiente. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Consulter des collaborateurs handicapés et concevoir des répétitions accessibles.",
          "pt": "Atuação exigente e direção paciente. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Consultar colaboradores com deficiência e conceber ensaios acessíveis."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "oasis-space",
        "area": "camera",
        "prompt": {
          "en": "Constrained interiors and selected locations. Which approach would you test in a new production exercise?",
          "nb": "Trange interiører og utvalgte steder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Intérieurs contraints et lieux choisis. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Interiores apertados e locais selecionados. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Film every interior from the same distance",
              "nb": "Film alle interiører fra samme avstand",
              "fr": "Filmer tous les intérieurs à la même distance",
              "pt": "Filmar todos os interiores à mesma distância"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test actor access and intimate framing in the set",
              "nb": "Test utøvernes adkomst og intime utsnitt i scenografien",
              "fr": "Tester l'accès des interprètes et le cadrage intime dans le décor",
              "pt": "Testar acesso dos intérpretes e enquadramento íntimo no cenário"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose cramped spaces without checking access",
              "nb": "Velg trange rom uten å sjekke adkomst",
              "fr": "Choisir des espaces exigus sans vérifier l'accès",
              "pt": "Escolher espaços apertados sem verificar acesso"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Constrained interiors and selected locations. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test actor access and intimate framing in the set.",
          "nb": "Trange interiører og utvalgte steder. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test utøvernes adkomst og intime utsnitt i scenografien.",
          "fr": "Intérieurs contraints et lieux choisis. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester l'accès des interprètes et le cadrage intime dans le décor.",
          "pt": "Interiores apertados e locais selecionados. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar acesso dos intérpretes e enquadramento íntimo no cenário."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "oasis-fantasy",
        "area": "editing",
        "prompt": {
          "en": "Fantasy passages within social reality. Which approach would you test in a new production exercise?",
          "nb": "Fantasipartier i sosial virkelighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Passages imaginaires dans la réalité sociale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Passagens imaginárias na realidade social. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Link imagined scenes to a character's subjective desire",
              "nb": "Knytt fantasiscener til karakterens subjektive ønske",
              "fr": "Relier les scènes imaginaires au désir subjectif du personnage",
              "pt": "Ligar cenas imaginadas ao desejo subjetivo da personagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Insert fantasy sequences without character motivation",
              "nb": "Sett inn fantasiscener uten karaktermotivasjon",
              "fr": "Insérer des séquences imaginaires sans motivation",
              "pt": "Inserir sequências imaginárias sem motivação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Erase all real-world consequences after a fantasy",
              "nb": "Slett alle virkelige konsekvenser etter en fantasi",
              "fr": "Effacer toutes les conséquences réelles après une séquence imaginaire",
              "pt": "Apagar consequências reais após fantasia"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Fantasy passages within social reality. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Link imagined scenes to a character's subjective desire.",
          "nb": "Fantasipartier i sosial virkelighet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Knytt fantasiscener til karakterens subjektive ønske.",
          "fr": "Passages imaginaires dans la réalité sociale. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Relier les scènes imaginaires au désir subjectif du personnage.",
          "pt": "Passagens imaginárias na realidade social. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ligar cenas imaginadas ao desejo subjetivo da personagem."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_wailing_2016",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Genre uncertainty, natural light and location design",
      "nb": "Sjangertvetydighet, naturlig lys og stedsdesign",
      "fr": "Incertitude de genre, lumière naturelle et décors",
      "pt": "Incerteza de género, luz natural e cenografia"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Goksung (The Wailing)",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/goksung/"
      },
      {
        "id": "s1",
        "title": "10 great South Korean horror films",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-south-korean-horror-films"
      },
      {
        "id": "s2",
        "title": "Na Hong-jin and Kwak Do-won discuss The Wailing",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/news/interview.jsp?blbdComCd=601019&mode=INTERVIEW_VIEW&seq=221"
      },
      {
        "id": "s3",
        "title": "Production designer Lee Hwo-kyung discusses The Wailing",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/news/interview.jsp?blbdComCd=601019&mode=INTERVIEW_VIEW&pageRowSize=10&seq=234"
      },
      {
        "id": "s4",
        "title": "Special makeup for The Wailing",
        "publisher": "Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/news/interview.jsp?blbdComCd=601019&mode=INTERVIEW_VIEW&pageIndex=4&pageRowSize=10&seq=271"
      }
    ],
    "questions": [
      {
        "id": "the-wailing-weather",
        "area": "camera",
        "prompt": {
          "en": "Rain-darkened landscape and natural light. Which approach would you test in a new production exercise?",
          "nb": "Regnmørkt landskap og naturlig lys. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Paysage assombri par la pluie et lumière naturelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Paisagem escurecida pela chuva e luz natural. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use one color correction without location tests",
              "nb": "Bruk én fargekorrigering uten stedstester",
              "fr": "Utiliser un étalonnage sans essais sur place",
              "pt": "Usar uma gradação sem testes locais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test wet-surface exposure and consistent weather continuity",
              "nb": "Test eksponering av våte flater og konsistent værkontinuitet",
              "fr": "Tester l'exposition des surfaces mouillées et les raccords météo",
              "pt": "Testar exposição de superfícies molhadas e continuidade climática"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Ignore changing weather across matching shots",
              "nb": "Ignorer værskifter mellom sammenhengende opptak",
              "fr": "Ignorer la météo changeante entre plans raccordés",
              "pt": "Ignorar mudanças de clima entre planos consecutivos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Rain-darkened landscape and natural light. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test wet-surface exposure and consistent weather continuity.",
          "nb": "Regnmørkt landskap og naturlig lys. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test eksponering av våte flater og konsistent værkontinuitet.",
          "fr": "Paysage assombri par la pluie et lumière naturelle. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester l'exposition des surfaces mouillées et les raccords météo.",
          "pt": "Paisagem escurecida pela chuva e luz natural. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar exposição de superfícies molhadas e continuidade climática."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-wailing-ambiguity",
        "area": "editing",
        "prompt": {
          "en": "Calculated audience response and distinctive cutting. Which approach would you test in a new production exercise?",
          "nb": "Planlagt publikumsrespons og særpreget klipping. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Réponse du public calculée et montage distinctif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Resposta do público calculada e montagem distinta. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare alternate cuts preserving competing explanations",
              "nb": "Sammenlign alternative klipp som bevarer konkurrerende forklaringer",
              "fr": "Comparer des montages conservant des explications concurrentes",
              "pt": "Comparar montagens preservando explicações concorrentes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Confirm every mystery immediately through exposition",
              "nb": "Avklar alle mysterier umiddelbart gjennom eksposisjon",
              "fr": "Confirmer chaque mystère immédiatement par exposition",
              "pt": "Confirmar cada mistério imediatamente por exposição"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Withhold all evidence without narrative purpose",
              "nb": "Hold tilbake alle spor uten fortellerfunksjon",
              "fr": "Retenir tous les indices sans fonction narrative",
              "pt": "Reter todos os indícios sem função narrativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Calculated audience response and distinctive cutting. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare alternate cuts preserving competing explanations.",
          "nb": "Planlagt publikumsrespons og særpreget klipping. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign alternative klipp som bevarer konkurrerende forklaringer.",
          "fr": "Réponse du public calculée et montage distinctif. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des montages conservant des explications concurrentes.",
          "pt": "Resposta do público calculada e montagem distinta. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar montagens preservando explicações concorrentes."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "the-wailing-design",
        "area": "research",
        "prompt": {
          "en": "Detailed location and performer-path planning. Which approach would you test in a new production exercise?",
          "nb": "Detaljert planlegging av steder og skuespillerbevegelser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Planification détaillée des lieux et déplacements. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Planeamento detalhado de locais e movimentos dos atores. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Approve sets without rehearsal or access review",
              "nb": "Godkjenn scenografi uten prøver eller adkomstkontroll",
              "fr": "Valider les décors sans répétition ni contrôle d'accès",
              "pt": "Aprovar cenários sem ensaio nem verificação de acesso"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use unrelated props without consulting the designer",
              "nb": "Bruk løsrevne rekvisitter uten å rådføre deg med scenografen",
              "fr": "Employer des accessoires sans rapport ni consultation du décorateur",
              "pt": "Usar adereços desconexos sem consultar cenógrafo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map safe actor paths through designed dramatic spaces",
              "nb": "Kartlegg trygge skuespillerbevegelser gjennom scenograferte rom",
              "fr": "Cartographier les déplacements sûrs dans les espaces conçus",
              "pt": "Mapear percursos seguros dos atores nos espaços concebidos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Detailed location and performer-path planning. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map safe actor paths through designed dramatic spaces.",
          "nb": "Detaljert planlegging av steder og skuespillerbevegelser. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg trygge skuespillerbevegelser gjennom scenograferte rom.",
          "fr": "Planification détaillée des lieux et déplacements. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier les déplacements sûrs dans les espaces conçus.",
          "pt": "Planeamento detalhado de locais e movimentos dos atores. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear percursos seguros dos atores nos espaços concebidos."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_man_of_iron_1981",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Historical archives, reporter viewpoint and restoration",
      "nb": "Historiske arkiver, reporterperspektiv og restaurering",
      "fr": "Archives historiques, regard journalistique et restauration",
      "pt": "Arquivos históricos, perspetiva jornalística e restauro"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Człowiek z żelaza (Man of Iron)",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/czlowiek-z-zelaza-3/"
      },
      {
        "id": "s1",
        "title": "Man of Iron",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/jernmanden"
      },
      {
        "id": "s2",
        "title": "Man of Iron",
        "publisher": "Polish Film Academy",
        "url": "https://m.akademiapolskiegofilmu.pl/en/historia-polskiego-filmu/films/man-of-iron-rez-andrzej-wajda/15"
      },
      {
        "id": "s3",
        "title": "Man of Iron",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/films/man-of-iron/"
      }
    ],
    "questions": [
      {
        "id": "man-of-iron-archive",
        "area": "research",
        "prompt": {
          "en": "Archive footage within a reporter-led narrative. Which approach would you test in a new production exercise?",
          "nb": "Arkivopptak i reporterstyrt fortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Images d'archives dans un récit journalistique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Imagens de arquivo numa narrativa jornalística. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Verify dates and provenance before integrating archive footage",
              "nb": "Verifiser datoer og proveniens før arkivopptak integreres",
              "fr": "Vérifier dates et provenance avant d'intégrer les archives",
              "pt": "Verificar datas e proveniência antes de integrar arquivos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat staged footage as verified historical evidence",
              "nb": "Behandle iscenesatte opptak som verifisert historisk bevis",
              "fr": "Traiter les images mises en scène comme preuves historiques vérifiées",
              "pt": "Tratar imagens encenadas como provas históricas verificadas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove provenance records after editing",
              "nb": "Fjern proveniensnotater etter klipping",
              "fr": "Supprimer les notices de provenance après montage",
              "pt": "Eliminar registos de proveniência após montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Archive footage within a reporter-led narrative. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Verify dates and provenance before integrating archive footage.",
          "nb": "Arkivopptak i reporterstyrt fortelling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Verifiser datoer og proveniens før arkivopptak integreres.",
          "fr": "Images d'archives dans un récit journalistique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Vérifier dates et provenance avant d'intégrer les archives.",
          "pt": "Imagens de arquivo numa narrativa jornalística. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Verificar datas e proveniência antes de integrar arquivos."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "man-of-iron-reporter",
        "area": "editing",
        "prompt": {
          "en": "Investigation-driven narrative. Which approach would you test in a new production exercise?",
          "nb": "Undersøkelsesdrevet fortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Récit construit autour d'une enquête. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narrativa construída em torno de investigação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal every discovery in the opening scene",
              "nb": "Avslør alle funn i åpningsscenen",
              "fr": "Révéler toutes les découvertes dès l'ouverture",
              "pt": "Revelar todas as descobertas na abertura"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use interviews without any narrative progression",
              "nb": "Bruk intervjuer uten fortellerutvikling",
              "fr": "Utiliser des entretiens sans progression narrative",
              "pt": "Usar entrevistas sem progressão narrativa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Organize discoveries by how they change the reporter's understanding",
              "nb": "Ordne funn etter hvordan de endrer reporterens forståelse",
              "fr": "Organiser les découvertes selon l'évolution du regard du journaliste",
              "pt": "Organizar descobertas segundo a evolução da compreensão do jornalista"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Investigation-driven narrative. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Organize discoveries by how they change the reporter's understanding.",
          "nb": "Undersøkelsesdrevet fortelling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Ordne funn etter hvordan de endrer reporterens forståelse.",
          "fr": "Récit construit autour d'une enquête. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Organiser les découvertes selon l'évolution du regard du journaliste.",
          "pt": "Narrativa construída em torno de investigação. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Organizar descobertas segundo a evolução da compreensão do jornalista."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "man-of-iron-restore",
        "area": "sound",
        "prompt": {
          "en": "Restoration from negative and magnetic sound. Which approach would you test in a new production exercise?",
          "nb": "Restaurering fra negativ og magnetlyd. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Restauration depuis négatif et son magnétique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Restauro a partir de negativo e som magnético. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all quiet historical background sound",
              "nb": "Fjern all stille historisk bakgrunnslyd",
              "fr": "Supprimer tous les sons historiques discrets",
              "pt": "Eliminar todos os sons históricos discretos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare archival sound elements and document restoration choices",
              "nb": "Sammenlign arkiverte lydelementer og dokumenter restaureringsvalg",
              "fr": "Comparer les éléments sonores et documenter les choix de restauration",
              "pt": "Comparar elementos sonoros e documentar escolhas de restauro"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace original recordings with modern effects by default",
              "nb": "Erstatt originale opptak med moderne effekter som standard",
              "fr": "Remplacer systématiquement les sons originaux par des effets modernes",
              "pt": "Substituir gravações originais por efeitos modernos por defeito"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Restoration from negative and magnetic sound. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare archival sound elements and document restoration choices.",
          "nb": "Restaurering fra negativ og magnetlyd. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign arkiverte lydelementer og dokumenter restaureringsvalg.",
          "fr": "Restauration depuis négatif et son magnétique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer les éléments sonores et documenter les choix de restauration.",
          "pt": "Restauro a partir de negativo e som magnético. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar elementos sonoros e documentar escolhas de restauro."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_yol_1982",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Parallel journeys, detailed script and cross-border production",
      "nb": "Parallelle reiser, detaljert manus og grensekryssende produksjon",
      "fr": "Voyages parallèles, scénario détaillé et production transfrontalière",
      "pt": "Viagens paralelas, guião detalhado e produção transfronteiriça"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Yol",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/yol/"
      },
      {
        "id": "s1",
        "title": "Yol",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/add60fd6-182a-5598-97f3-18aebeb5141f/yol"
      },
      {
        "id": "s2",
        "title": "Palme d'or: the 1980s",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/2020/palme-d-or-the-1980s/"
      },
      {
        "id": "s3",
        "title": "The Space Between: A Panorama of Cinema in Turkey",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/press/fslc-and-the-american-turkish-society-present-the-space-between-a-panorama/"
      }
    ],
    "questions": [
      {
        "id": "yol-handoff",
        "area": "research",
        "prompt": {
          "en": "Detailed screenplay guiding a collaborating director. Which approach would you test in a new production exercise?",
          "nb": "Detaljert manus som veileder samarbeidende regissør. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Scénario détaillé guidant un réalisateur collaborateur. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Guião detalhado orientando realizador colaborador. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all scene intentions are obvious to collaborators",
              "nb": "Anta at alle sceneintensjoner er åpenbare for samarbeidspartnere",
              "fr": "Supposer que toutes les intentions sont évidentes",
              "pt": "Supor que todas as intenções são evidentes"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Leave creative disagreements unresolved until delivery",
              "nb": "La kreative uenigheter stå uløst til levering",
              "fr": "Laisser les désaccords créatifs jusqu'à la livraison",
              "pt": "Deixar desacordos criativos até à entrega"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Document scene intentions and clarify creative responsibilities",
              "nb": "Dokumenter sceneintensjoner og avklar kreativt ansvar",
              "fr": "Documenter les intentions et clarifier les responsabilités créatives",
              "pt": "Documentar intenções das cenas e esclarecer responsabilidades criativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Detailed screenplay guiding a collaborating director. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Document scene intentions and clarify creative responsibilities.",
          "nb": "Detaljert manus som veileder samarbeidende regissør. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Dokumenter sceneintensjoner og avklar kreativt ansvar.",
          "fr": "Scénario détaillé guidant un réalisateur collaborateur. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Documenter les intentions et clarifier les responsabilités créatives.",
          "pt": "Guião detalhado orientando realizador colaborador. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Documentar intenções das cenas e esclarecer responsabilidades criativas."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "yol-journeys",
        "area": "editing",
        "prompt": {
          "en": "Five parallel journeys. Which approach would you test in a new production exercise?",
          "nb": "Fem parallelle reiser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Cinq voyages parallèles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cinco viagens paralelas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all differences between the protagonists",
              "nb": "Fjern alle forskjeller mellom hovedfigurene",
              "fr": "Supprimer toutes les différences entre protagonistes",
              "pt": "Eliminar todas as diferenças entre protagonistas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Intercut journeys around contrasting character choices",
              "nb": "Kryssklipp reiser rundt kontrasterende karaktervalg",
              "fr": "Alterner les voyages autour de choix contrastés",
              "pt": "Intercalar viagens em torno de escolhas contrastantes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give every journey the same sequence of scenes",
              "nb": "Gi alle reiser samme scenerekkefølge",
              "fr": "Donner la même suite de scènes à chaque voyage",
              "pt": "Dar a mesma sequência de cenas a todas as viagens"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five parallel journeys. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Intercut journeys around contrasting character choices.",
          "nb": "Fem parallelle reiser. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kryssklipp reiser rundt kontrasterende karaktervalg.",
          "fr": "Cinq voyages parallèles. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Alterner les voyages autour de choix contrastés.",
          "pt": "Cinco viagens paralelas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Intercalar viagens em torno de escolhas contrastantes."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "yol-landscape",
        "area": "camera",
        "prompt": {
          "en": "Physical landscapes and constrained freedom. Which approach would you test in a new production exercise?",
          "nb": "Fysiske landskap og begrenset frihet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Paysages physiques et liberté limitée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Paisagens físicas e liberdade limitada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test compositions contrasting open terrain and confined spaces",
              "nb": "Test komposisjoner som kontrasterer åpent terreng og lukkede rom",
              "fr": "Tester des compositions opposant terrain ouvert et espaces clos",
              "pt": "Testar composições contrastando terreno aberto e espaços fechados"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Frame every location as a scenic postcard",
              "nb": "Film alle steder som naturskjønne postkort",
              "fr": "Cadrer chaque lieu comme une carte postale",
              "pt": "Enquadrar cada local como postal"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore geography when planning transitions",
              "nb": "Ignorer geografi ved planlegging av overganger",
              "fr": "Ignorer la géographie en préparant les transitions",
              "pt": "Ignorar geografia ao planear transições"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Physical landscapes and constrained freedom. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test compositions contrasting open terrain and confined spaces.",
          "nb": "Fysiske landskap og begrenset frihet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test komposisjoner som kontrasterer åpent terreng og lukkede rom.",
          "fr": "Paysages physiques et liberté limitée. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester des compositions opposant terrain ouvert et espaces clos.",
          "pt": "Paisagens físicas e liberdade limitada. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar composições contrastando terreno aberto e espaços fechados."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_when_father_was_away_on_business_1985",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Child viewpoint, family drama and political history",
      "nb": "Barneperspektiv, familiedrama og politisk historie",
      "fr": "Regard enfantin, drame familial et histoire politique",
      "pt": "Perspetiva infantil, drama familiar e história política"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Malik - far er på forretningsrejse",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/viden-om-film/filmdatabasen/film/malik-far-er-pa-forretningsrejse"
      },
      {
        "id": "s1",
        "title": "10 great films from the Balkans",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-films-balkans"
      },
      {
        "id": "s2",
        "title": "Palme d'or: the 1980s",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/2020/palme-d-or-the-1980s/"
      },
      {
        "id": "s3",
        "title": "Emir Kusturica",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/p/emir-kusturica/"
      }
    ],
    "questions": [
      {
        "id": "when-father-was-away-on-business-view",
        "area": "research",
        "prompt": {
          "en": "Child viewpoint within political conflict. Which approach would you test in a new production exercise?",
          "nb": "Barneperspektiv i politisk konflikt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Regard enfantin au sein d'un conflit politique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Perspetiva infantil num conflito político. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Replace family reactions with historical lectures",
              "nb": "Erstatt familiereaksjoner med historiske foredrag",
              "fr": "Remplacer les réactions familiales par des cours historiques",
              "pt": "Substituir reações familiares por palestras históricas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Write adult events through a child's partial understanding",
              "nb": "Skriv voksne hendelser gjennom barnets delvise forståelse",
              "fr": "Écrire les événements adultes à travers la compréhension partielle de l'enfant",
              "pt": "Escrever acontecimentos adultos pela compreensão parcial da criança"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give the child an omniscient political explanation",
              "nb": "Gi barnet en allvitende politisk forklaring",
              "fr": "Donner à l'enfant une explication politique omnisciente",
              "pt": "Dar à criança uma explicação política omnisciente"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Child viewpoint within political conflict. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Write adult events through a child's partial understanding.",
          "nb": "Barneperspektiv i politisk konflikt. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Skriv voksne hendelser gjennom barnets delvise forståelse.",
          "fr": "Regard enfantin au sein d'un conflit politique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Écrire les événements adultes à travers la compréhension partielle de l'enfant.",
          "pt": "Perspetiva infantil num conflito político. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Escrever acontecimentos adultos pela compreensão parcial da criança."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "when-father-was-away-on-business-period",
        "area": "camera",
        "prompt": {
          "en": "Historical design and costume coordination. Which approach would you test in a new production exercise?",
          "nb": "Historisk scenografi og kostymesamordning. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Coordination des décors et costumes historiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Coordenação de cenários e figurinos históricos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build a shared period reference and test domestic colors",
              "nb": "Bygg en felles tidsreferanse og test hjemlige farger",
              "fr": "Créer une référence historique commune et tester les couleurs domestiques",
              "pt": "Criar referência histórica comum e testar cores domésticas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select costumes from unrelated historical periods",
              "nb": "Velg kostymer fra urelaterte historiske epoker",
              "fr": "Choisir des costumes d'époques sans rapport",
              "pt": "Escolher figurinos de épocas sem relação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve every set independently of wardrobe",
              "nb": "Godkjenn hver scenografi uavhengig av kostyme",
              "fr": "Valider chaque décor indépendamment des costumes",
              "pt": "Aprovar cada cenário independentemente dos figurinos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Historical design and costume coordination. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Build a shared period reference and test domestic colors.",
          "nb": "Historisk scenografi og kostymesamordning. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bygg en felles tidsreferanse og test hjemlige farger.",
          "fr": "Coordination des décors et costumes historiques. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Créer une référence historique commune et tester les couleurs domestiques.",
          "pt": "Coordenação de cenários e figurinos históricos. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Criar referência histórica comum e testar cores domésticas."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "when-father-was-away-on-business-absence",
        "area": "editing",
        "prompt": {
          "en": "Father's absence and family crisis. Which approach would you test in a new production exercise?",
          "nb": "Farens fravær og familiekrise. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Absence du père et crise familiale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ausência do pai e crise familiar. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Resolve the absence through an immediate explanation",
              "nb": "Løs fraværet gjennom en umiddelbar forklaring",
              "fr": "Résoudre l'absence par une explication immédiate",
              "pt": "Resolver ausência por explicação imediata"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all everyday consequences of the crisis",
              "nb": "Fjern alle krisens hverdagskonsekvenser",
              "fr": "Supprimer toutes les conséquences quotidiennes de la crise",
              "pt": "Eliminar todas as consequências quotidianas da crise"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Reveal changes in family routines through recurring scenes",
              "nb": "Vis endringer i familierutiner gjennom gjentatte scener",
              "fr": "Révéler les changements de routine par des scènes récurrentes",
              "pt": "Revelar mudanças na rotina por cenas recorrentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Father's absence and family crisis. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Reveal changes in family routines through recurring scenes.",
          "nb": "Farens fravær og familiekrise. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Vis endringer i familierutiner gjennom gjentatte scener.",
          "fr": "Absence du père et crise familiale. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Révéler les changements de routine par des scènes récurrentes.",
          "pt": "Ausência do pai e crise familiar. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Revelar mudanças na rotina por cenas recorrentes."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_an_elephant_sitting_still_2018",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Extended duration, constrained space and intersecting characters",
      "nb": "Utstrakt varighet, begrenset rom og kryssende karakterer",
      "fr": "Durée étendue, espace restreint et personnages croisés",
      "pt": "Duração extensa, espaço restrito e personagens cruzadas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "An Elephant Sitting Still",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/films/an-elephant-sitting-still/"
      },
      {
        "id": "s1",
        "title": "An Elephant Sitting Still (2018)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/13f20a55-598a-59b2-b847-e1b45221f04b/an-elephant-sitting-still"
      },
      {
        "id": "s2",
        "title": "Ice Age: An Elephant Sitting Still",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/article/ice-age/"
      },
      {
        "id": "s3",
        "title": "An Elephant Sitting Still review: a shattering, soul-searching Chinese one-off",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/elephant-sitting-still-review-shattering-soul-searching-chinese-one"
      }
    ],
    "questions": [
      {
        "id": "an-elephant-sitting-still-duration",
        "area": "editing",
        "prompt": {
          "en": "Single-day structure and extended duration. Which approach would you test in a new production exercise?",
          "nb": "Endagsstruktur og utstrakt varighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Structure sur un jour et durée étendue. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Estrutura de um dia e duração extensa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare sustained scenes with shorter edits that preserve the same emotional progression",
              "nb": "Sammenlign lange scener med kortere klipp som bevarer samme følelsesutvikling",
              "fr": "Comparer scènes prolongées et montages courts préservant la même progression émotionnelle",
              "pt": "Comparar cenas longas e montagens curtas que preservem a mesma evolução emocional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give every scene equal duration regardless of function",
              "nb": "Gi alle scener lik varighet uansett funksjon",
              "fr": "Donner la même durée à toutes les scènes sans considérer leur fonction",
              "pt": "Dar duração igual a todas as cenas sem considerar função"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all moments of hesitation",
              "nb": "Fjern alle øyeblikk med nøling",
              "fr": "Supprimer tous les moments d'hésitation",
              "pt": "Eliminar todos os momentos de hesitação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Single-day structure and extended duration. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare sustained scenes with shorter edits that preserve the same emotional progression.",
          "nb": "Endagsstruktur og utstrakt varighet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign lange scener med kortere klipp som bevarer samme følelsesutvikling.",
          "fr": "Structure sur un jour et durée étendue. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer scènes prolongées et montages courts préservant la même progression émotionnelle.",
          "pt": "Estrutura de um dia e duração extensa. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar cenas longas e montagens curtas que preservem a mesma evolução emocional."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "an-elephant-sitting-still-follow",
        "area": "camera",
        "prompt": {
          "en": "Long following shots and shallow space. Which approach would you test in a new production exercise?",
          "nb": "Lange følgeopptak og grunn romdybde. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Longs plans de suivi et espace peu profond. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Planos longos de seguimento e espaço pouco profundo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Track actors without rehearsing obstacles",
              "nb": "Følg skuespillere uten å øve rundt hindringer",
              "fr": "Suivre les acteurs sans répéter les obstacles",
              "pt": "Seguir atores sem ensaiar obstáculos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use identical focus for every spatial situation",
              "nb": "Bruk identisk fokus i alle romlige situasjoner",
              "fr": "Utiliser le même point dans chaque situation spatiale",
              "pt": "Usar foco idêntico em todas as situações espaciais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse safe following routes and compare focus distances",
              "nb": "Øv trygge følgeruter og sammenlign fokusavstander",
              "fr": "Répéter des parcours sûrs et comparer les distances de mise au point",
              "pt": "Ensaiar percursos seguros e comparar distâncias de foco"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Long following shots and shallow space. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Rehearse safe following routes and compare focus distances.",
          "nb": "Lange følgeopptak og grunn romdybde. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Øv trygge følgeruter og sammenlign fokusavstander.",
          "fr": "Longs plans de suivi et espace peu profond. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Répéter des parcours sûrs et comparer les distances de mise au point.",
          "pt": "Planos longos de seguimento e espaço pouco profundo. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ensaiar percursos seguros e comparar distâncias de foco."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "an-elephant-sitting-still-threads",
        "area": "research",
        "prompt": {
          "en": "Four intersecting characters in a postindustrial setting. Which approach would you test in a new production exercise?",
          "nb": "Fire kryssende karakterer i postindustrielt miljø. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Quatre personnages croisés dans un milieu postindustriel. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Quatro personagens cruzadas num ambiente pós-industrial. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Write separate stories with no intersection",
              "nb": "Skriv separate historier uten krysningspunkt",
              "fr": "Écrire des histoires séparées sans intersection",
              "pt": "Escrever histórias separadas sem interseção"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map how one character's choices affect the others",
              "nb": "Kartlegg hvordan én karakters valg påvirker de andre",
              "fr": "Cartographier comment les choix d'un personnage affectent les autres",
              "pt": "Mapear como escolhas de uma personagem afetam as outras"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give every character the same motivation",
              "nb": "Gi alle karakterer samme motivasjon",
              "fr": "Donner la même motivation à chaque personnage",
              "pt": "Dar a mesma motivação a todas as personagens"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Four intersecting characters in a postindustrial setting. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map how one character's choices affect the others.",
          "nb": "Fire kryssende karakterer i postindustrielt miljø. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg hvordan én karakters valg påvirker de andre.",
          "fr": "Quatre personnages croisés dans un milieu postindustriel. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier comment les choix d'un personnage affectent les autres.",
          "pt": "Quatro personagens cruzadas num ambiente pós-industrial. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear como escolhas de uma personagem afetam as outras."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_kagemusha_1980",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Painterly preparation, identity and large-scale color",
      "nb": "Malerisk forberedelse, identitet og storskala farger",
      "fr": "Préparation picturale, identité et couleur à grande échelle",
      "pt": "Preparação pictórica, identidade e cor em grande escala"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Kagemusha",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/kagemusha/"
      },
      {
        "id": "s1",
        "title": "Kagemusha",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/948-kagemusha"
      },
      {
        "id": "s2",
        "title": "Kagemusha: From Painting to Film Pageantry",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/360-kagemusha-from-painting-to-film-pageantry"
      },
      {
        "id": "s3",
        "title": "Where to begin with Akira Kurosawa",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/where-begin-with-akira-kurosawa"
      }
    ],
    "questions": [
      {
        "id": "kagemusha-paint",
        "area": "camera",
        "prompt": {
          "en": "Preparatory paintings as visual plans. Which approach would you test in a new production exercise?",
          "nb": "Forberedende malerier som bildeplaner. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Peintures préparatoires comme plans visuels. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Pinturas preparatórias como planos visuais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use paintings without checking set scale",
              "nb": "Bruk malerier uten å sjekke scenografisk skala",
              "fr": "Utiliser les peintures sans vérifier l'échelle du décor",
              "pt": "Usar pinturas sem verificar escala do cenário"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose all costumes independently of the palette",
              "nb": "Velg alle kostymer uavhengig av paletten",
              "fr": "Choisir tous les costumes indépendamment de la palette",
              "pt": "Escolher figurinos independentemente da paleta"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Translate painted references into tested camera compositions",
              "nb": "Oversett malte referanser til testede kamerakomposisjoner",
              "fr": "Transposer les références peintes en compositions caméra testées",
              "pt": "Transpor referências pintadas em composições de câmara testadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Preparatory paintings as visual plans. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Translate painted references into tested camera compositions.",
          "nb": "Forberedende malerier som bildeplaner. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Oversett malte referanser til testede kamerakomposisjoner.",
          "fr": "Peintures préparatoires comme plans visuels. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Transposer les références peintes en compositions caméra testées.",
          "pt": "Pinturas preparatórias como planos visuais. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Transpor referências pintadas em composições de câmara testadas."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "kagemusha-double",
        "area": "research",
        "prompt": {
          "en": "Gradual assumption of another identity. Which approach would you test in a new production exercise?",
          "nb": "Gradvis overtakelse av en annen identitet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Adoption progressive d'une autre identité. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Adoção gradual de outra identidade. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make both identities visually and behaviorally identical",
              "nb": "Gjør begge identiteter visuelt og atferdsmessig identiske",
              "fr": "Rendre les deux identités visuellement et physiquement identiques",
              "pt": "Tornar identidades visual e comportamentalmente idênticas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop incremental changes in posture and behavior",
              "nb": "Utvikle gradvise endringer i holdning og atferd",
              "fr": "Développer des changements progressifs de posture et comportement",
              "pt": "Desenvolver mudanças graduais de postura e comportamento"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal the full transformation in the first scene",
              "nb": "Vis hele forvandlingen i første scene",
              "fr": "Révéler toute la transformation dès la première scène",
              "pt": "Revelar toda transformação na primeira cena"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Gradual assumption of another identity. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Develop incremental changes in posture and behavior.",
          "nb": "Gradvis overtakelse av en annen identitet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Utvikle gradvise endringer i holdning og atferd.",
          "fr": "Adoption progressive d'une autre identité. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Développer des changements progressifs de posture et comportement.",
          "pt": "Adoção gradual de outra identidade. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Desenvolver mudanças graduais de postura e comportamento."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "kagemusha-scale",
        "area": "research",
        "prompt": {
          "en": "International support for ambitious production. Which approach would you test in a new production exercise?",
          "nb": "Internasjonal støtte til ambisiøs produksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Soutien international à une production ambitieuse. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Apoio internacional a produção ambiciosa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Phase large scenes according to confirmed resources and safety needs",
              "nb": "Del store scener i faser etter bekreftede ressurser og sikkerhetsbehov",
              "fr": "Organiser les grandes scènes selon ressources confirmées et sécurité",
              "pt": "Organizar grandes cenas por recursos confirmados e segurança"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Commit to costly scenes before financing is confirmed",
              "nb": "Forplikt produksjonen til dyre scener før finansiering er bekreftet",
              "fr": "Engager des scènes coûteuses avant confirmation du financement",
              "pt": "Comprometer cenas caras antes da confirmação de financiamento"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore coordination across craft departments",
              "nb": "Ignorer samordning mellom fagavdelingene",
              "fr": "Ignorer la coordination entre départements",
              "pt": "Ignorar coordenação entre departamentos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "International support for ambitious production. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Phase large scenes according to confirmed resources and safety needs.",
          "nb": "Internasjonal støtte til ambisiøs produksjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Del store scener i faser etter bekreftede ressurser og sikkerhetsbehov.",
          "fr": "Soutien international à une production ambitieuse. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Organiser les grandes scènes selon ressources confirmées et sécurité.",
          "pt": "Apoio internacional a produção ambiciosa. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Organizar grandes cenas por recursos confirmados e segurança."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_barton_fink_1991",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Enclosed sets, storyboard refinement and limited coverage",
      "nb": "Lukkede sett, storyboardrevisjon og begrenset dekning",
      "fr": "Décors clos, storyboard affiné et couverture limitée",
      "pt": "Cenários fechados, storyboard refinado e cobertura limitada"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Barton Fink",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/barton-fink/"
      },
      {
        "id": "s1",
        "title": "Barton Fink",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/58764-BARTON-FINK"
      },
      {
        "id": "s2",
        "title": "Barton Fink (1991)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/cf2b9005-adca-5b2a-bcdf-306df0d70f5b/barton-fink"
      },
      {
        "id": "s3",
        "title": "The End of the Century as We Knew It — The 1990s",
        "publisher": "American Society of Cinematographers",
        "url": "https://theasc.com/article/the-end-of-the-century-as-we-knew-it-the-1990s/"
      }
    ],
    "questions": [
      {
        "id": "barton-fink-hotel",
        "area": "camera",
        "prompt": {
          "en": "Seedy hotel as a starting image. Which approach would you test in a new production exercise?",
          "nb": "Slitt hotell som utgangsbilde. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Hôtel délabré comme image de départ. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Hotel degradado como imagem inicial. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose lens positions without examining the set",
              "nb": "Velg objektivposisjoner uten å undersøke settet",
              "fr": "Choisir les positions caméra sans examiner le décor",
              "pt": "Escolher posições de câmara sem examinar cenário"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test framing and texture against a deliberately designed interior",
              "nb": "Test utsnitt og tekstur mot et bevisst scenografert interiør",
              "fr": "Tester cadrage et texture dans un intérieur conçu délibérément",
              "pt": "Testar enquadramento e textura num interior concebido deliberadamente"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Dress the hotel as a generic neutral room",
              "nb": "Innred hotellet som et generisk nøytralt rom",
              "fr": "Aménager l'hôtel comme une pièce neutre générique",
              "pt": "Mobilar o hotel como divisão neutra genérica"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Seedy hotel as a starting image. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test framing and texture against a deliberately designed interior.",
          "nb": "Slitt hotell som utgangsbilde. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test utsnitt og tekstur mot et bevisst scenografert interiør.",
          "fr": "Hôtel délabré comme image de départ. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester cadrage et texture dans un intérieur conçu délibérément.",
          "pt": "Hotel degradado como imagem inicial. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar enquadramento e textura num interior concebido deliberadamente."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "barton-fink-boards",
        "area": "research",
        "prompt": {
          "en": "Storyboard refinement with cinematographer. Which approach would you test in a new production exercise?",
          "nb": "Storyboardrevisjon med filmfotograf. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Affinage du storyboard avec le directeur photo. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Refinamento de storyboard com diretor de fotografia. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Review storyboard beats with camera and design departments",
              "nb": "Gjennomgå storyboardets vendepunkter med foto og scenografi",
              "fr": "Revoir les temps du storyboard avec photo et décors",
              "pt": "Rever momentos do storyboard com fotografia e cenografia"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Finalize all boards without department input",
              "nb": "Ferdigstill alle storyboard uten faginnspill",
              "fr": "Finaliser tous les storyboards sans consulter les départements",
              "pt": "Finalizar storyboards sem consulta aos departamentos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore spatial continuity between storyboard panels",
              "nb": "Ignorer romlig kontinuitet mellom storyboardrutene",
              "fr": "Ignorer les raccords spatiaux entre vignettes",
              "pt": "Ignorar continuidade espacial entre quadros"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Storyboard refinement with cinematographer. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Review storyboard beats with camera and design departments.",
          "nb": "Storyboardrevisjon med filmfotograf. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Gjennomgå storyboardets vendepunkter med foto og scenografi.",
          "fr": "Affinage du storyboard avec le directeur photo. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Revoir les temps du storyboard avec photo et décors.",
          "pt": "Refinamento de storyboard com diretor de fotografia. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Rever momentos do storyboard com fotografia e cenografia."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "barton-fink-coverage",
        "area": "editing",
        "prompt": {
          "en": "Deliberately limited coverage. Which approach would you test in a new production exercise?",
          "nb": "Bevisst begrenset opptaksdekning. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Couverture volontairement limitée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cobertura deliberadamente limitada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Shoot every possible angle without dramatic priorities",
              "nb": "Film alle mulige vinkler uten dramatisk prioritering",
              "fr": "Filmer tous les angles sans priorités dramatiques",
              "pt": "Filmar todos os ângulos sem prioridades dramáticas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Omit key reaction shots without checking the edit",
              "nb": "Utelat sentrale reaksjonsbilder uten å sjekke klippen",
              "fr": "Omettre les réactions clés sans vérifier le montage",
              "pt": "Omitir reações essenciais sem verificar montagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Identify essential cuts before shooting a short original scene",
              "nb": "Identifiser nødvendige klipp før opptak av en kort originalscene",
              "fr": "Identifier les coupes essentielles avant une scène originale courte",
              "pt": "Identificar cortes essenciais antes de filmar cena original curta"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Deliberately limited coverage. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Identify essential cuts before shooting a short original scene.",
          "nb": "Bevisst begrenset opptaksdekning. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Identifiser nødvendige klipp før opptak av en kort originalscene.",
          "fr": "Couverture volontairement limitée. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Identifier les coupes essentielles avant une scène originale courte.",
          "pt": "Cobertura deliberadamente limitada. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Identificar cortes essenciais antes de filmar cena original curta."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_ballad_of_narayama_1983",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Literary adaptation, village design and ensemble continuity",
      "nb": "Litterær adaptasjon, landsbyscenografi og ensemblekontinuitet",
      "fr": "Adaptation littéraire, décors villageois et raccord collectif",
      "pt": "Adaptação literária, cenografia rural e continuidade coletiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Narayama-bushi-ko (The Ballad of Narayama)",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/narayama-bushi-ko-2/"
      },
      {
        "id": "s1",
        "title": "The Ballad of Narayama",
        "publisher": "Japanese Film Database",
        "url": "https://jfdb.jp/en/title/10084"
      },
      {
        "id": "s2",
        "title": "The Ballad of Narayama",
        "publisher": "Festival International du Film de Fribourg",
        "url": "https://www.fiff.ch/en/ballad-narayama"
      },
      {
        "id": "s3",
        "title": "The Ballad of Narayama",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/ce6883a6-ec42-5dc6-bf3a-8f8388f3b2f1/the-ballad-of-narayama"
      }
    ],
    "questions": [
      {
        "id": "the-ballad-of-narayama-adapt",
        "area": "research",
        "prompt": {
          "en": "Literary source and historical village. Which approach would you test in a new production exercise?",
          "nb": "Litterær kilde og historisk landsby. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Source littéraire et village historique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Fonte literária e aldeia histórica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map fictional customs against researched historical context",
              "nb": "Kartlegg fiktive skikker mot undersøkt historisk kontekst",
              "fr": "Comparer les coutumes fictives au contexte historique documenté",
              "pt": "Comparar costumes fictícios com contexto histórico pesquisado"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat fictional customs as universal historical fact",
              "nb": "Behandle fiktive skikker som universelle historiske fakta",
              "fr": "Traiter les coutumes fictives comme faits historiques universels",
              "pt": "Tratar costumes fictícios como factos históricos universais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Design every scene without consulting the source",
              "nb": "Utform alle scener uten å konsultere kilden",
              "fr": "Concevoir chaque scène sans consulter la source",
              "pt": "Conceber cada cena sem consultar a fonte"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Literary source and historical village. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map fictional customs against researched historical context.",
          "nb": "Litterær kilde og historisk landsby. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg fiktive skikker mot undersøkt historisk kontekst.",
          "fr": "Source littéraire et village historique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer les coutumes fictives au contexte historique documenté.",
          "pt": "Fonte literária e aldeia histórica. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar costumes fictícios com contexto histórico pesquisado."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-ballad-of-narayama-village",
        "area": "camera",
        "prompt": {
          "en": "Coordinated production design and landscape. Which approach would you test in a new production exercise?",
          "nb": "Samordnet scenografi og landskap. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Décors et paysage coordonnés. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cenografia e paisagem coordenadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose set locations solely for scenic views",
              "nb": "Velg settplassering bare etter vakker utsikt",
              "fr": "Choisir les décors uniquement pour la beauté des vues",
              "pt": "Escolher locais apenas pela beleza das vistas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use inconsistent seasonal details across matching scenes",
              "nb": "Bruk inkonsistente sesongdetaljer i sammenhengende scener",
              "fr": "Employer des détails saisonniers incohérents entre scènes liées",
              "pt": "Usar detalhes sazonais incoerentes entre cenas ligadas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test village layouts for coherent routes and natural light",
              "nb": "Test landsbyplaner for sammenhengende ruter og naturlig lys",
              "fr": "Tester les plans du village pour des parcours cohérents et la lumière naturelle",
              "pt": "Testar plantas da aldeia para percursos coerentes e luz natural"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Coordinated production design and landscape. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test village layouts for coherent routes and natural light.",
          "nb": "Samordnet scenografi og landskap. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test landsbyplaner for sammenhengende ruter og naturlig lys.",
          "fr": "Décors et paysage coordonnés. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester les plans du village pour des parcours cohérents et la lumière naturelle.",
          "pt": "Cenografia e paisagem coordenadas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar plantas da aldeia para percursos coerentes e luz natural."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-ballad-of-narayama-continuity",
        "area": "editing",
        "prompt": {
          "en": "Multiple cinematographers and editors. Which approach would you test in a new production exercise?",
          "nb": "Flere filmfotografer og klippere. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Plusieurs directeurs photo et monteurs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Vários diretores de fotografia e montadores. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore differences in color between shooting units",
              "nb": "Ignorer fargeforskjeller mellom opptaksenhetene",
              "fr": "Ignorer les différences de couleur entre équipes",
              "pt": "Ignorar diferenças de cor entre equipas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Maintain shared scene and visual continuity notes across teams",
              "nb": "Oppretthold felles scene- og bildecontinuitetsnotater mellom teamene",
              "fr": "Maintenir des notes communes de raccord entre équipes",
              "pt": "Manter notas comuns de continuidade entre equipas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let each team assign unrelated scene numbers",
              "nb": "La hvert team tildele løsrevne scenenumre",
              "fr": "Laisser chaque équipe attribuer des numéros de scène distincts",
              "pt": "Deixar cada equipa atribuir números de cena desconexos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Multiple cinematographers and editors. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Maintain shared scene and visual continuity notes across teams.",
          "nb": "Flere filmfotografer og klippere. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Oppretthold felles scene- og bildecontinuitetsnotater mellom teamene.",
          "fr": "Plusieurs directeurs photo et monteurs. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Maintenir des notes communes de raccord entre équipes.",
          "pt": "Vários diretores de fotografia e montadores. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Manter notas comuns de continuidade entre equipas."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_ghost_world_2001",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Graphic adaptation, production detail and musical tone",
      "nb": "Tegneserieadaptasjon, produksjonsdetaljer og musikalsk tone",
      "fr": "Adaptation graphique, détails de production et ton musical",
      "pt": "Adaptação gráfica, detalhes de produção e tom musical"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Ghost World",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/62025-GHOST-WORLD"
      },
      {
        "id": "s1",
        "title": "Ghost World",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28687-ghost-world"
      },
      {
        "id": "s2",
        "title": "The misfits of Zwigoff: a visit to the set of Ghost World",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/features/misfits-zwigoff-visit-set-ghost-world"
      },
      {
        "id": "s3",
        "title": "On the Music of Ghost World",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/4614-on-the-music-of-ghost-world"
      }
    ],
    "questions": [
      {
        "id": "ghost-world-adapt",
        "area": "research",
        "prompt": {
          "en": "Graphic novel adaptation. Which approach would you test in a new production exercise?",
          "nb": "Adaptasjon av tegneserieroman. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Adaptation de roman graphique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Adaptação de romance gráfico. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Copy every panel without adapting timing",
              "nb": "Kopier hver rute uten å tilpasse timing",
              "fr": "Copier chaque case sans adapter le rythme",
              "pt": "Copiar cada quadro sem adaptar ritmo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use dialogue to describe every visible detail",
              "nb": "Bruk dialog til å beskrive alle synlige detaljer",
              "fr": "Utiliser le dialogue pour décrire chaque détail visible",
              "pt": "Usar diálogo para descrever cada detalhe visível"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Turn selected panels into playable scenes with distinct beats",
              "nb": "Gjør utvalgte ruter til spillbare scener med tydelige vendepunkter",
              "fr": "Transformer des cases choisies en scènes jouables aux temps distincts",
              "pt": "Transformar quadros selecionados em cenas representáveis com momentos distintos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Graphic novel adaptation. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Turn selected panels into playable scenes with distinct beats.",
          "nb": "Adaptasjon av tegneserieroman. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Gjør utvalgte ruter til spillbare scener med tydelige vendepunkter.",
          "fr": "Adaptation de roman graphique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Transformer des cases choisies en scènes jouables aux temps distincts.",
          "pt": "Adaptação de romance gráfico. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Transformar quadros selecionados em cenas representáveis com momentos distintos."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "ghost-world-rooms",
        "area": "camera",
        "prompt": {
          "en": "Researched teenage rooms and collector culture. Which approach would you test in a new production exercise?",
          "nb": "Undersøkte tenåringsrom og samlerkultur. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Chambres adolescentes documentées et culture des collectionneurs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Quartos adolescentes pesquisados e cultura de colecionadores. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Fill the frame without considering character ownership",
              "nb": "Fyll utsnittet uten å vurdere hvem gjenstandene tilhører",
              "fr": "Remplir le cadre sans considérer à qui appartiennent les objets",
              "pt": "Preencher o plano sem considerar a quem pertencem os objetos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Select personal objects that distinguish the characters' interests",
              "nb": "Velg personlige gjenstander som skiller karakterenes interesser",
              "fr": "Choisir des objets personnels distinguant les intérêts des personnages",
              "pt": "Escolher objetos pessoais que distingam interesses das personagens"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Decorate every room with identical objects",
              "nb": "Dekorer alle rom med identiske gjenstander",
              "fr": "Décorer toutes les pièces avec des objets identiques",
              "pt": "Decorar todos os quartos com objetos idênticos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Researched teenage rooms and collector culture. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Select personal objects that distinguish the characters' interests.",
          "nb": "Undersøkte tenåringsrom og samlerkultur. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Velg personlige gjenstander som skiller karakterenes interesser.",
          "fr": "Chambres adolescentes documentées et culture des collectionneurs. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Choisir des objets personnels distinguant les intérêts des personnages.",
          "pt": "Quartos adolescentes pesquisados e cultura de colecionadores. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Escolher objetos pessoais que distingam interesses das personagens."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "ghost-world-music",
        "area": "sound",
        "prompt": {
          "en": "Vintage and contemporary musical contrasts. Which approach would you test in a new production exercise?",
          "nb": "Kontraster mellom eldre og nyere musikk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Contrastes entre musiques anciennes et contemporaines. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Contrastes entre músicas antigas e contemporâneas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test authorized musical contrasts for deadpan comic tone",
              "nb": "Test klarerte musikkontraster for tørr komisk tone",
              "fr": "Tester des contrastes musicaux autorisés pour un comique pince-sans-rire",
              "pt": "Testar contrastes musicais autorizados para humor impassível"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select songs solely by chart popularity",
              "nb": "Velg låter bare etter listepopularitet",
              "fr": "Choisir les chansons uniquement selon leur popularité",
              "pt": "Escolher canções apenas pela popularidade"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Score every humorous moment with an obvious cue",
              "nb": "Musikklegg hvert komisk øyeblikk med et åpenbart signal",
              "fr": "Souligner chaque moment drôle par un signal évident",
              "pt": "Sublinhar cada momento cómico com sinal óbvio"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vintage and contemporary musical contrasts. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test authorized musical contrasts for deadpan comic tone.",
          "nb": "Kontraster mellom eldre og nyere musikk. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test klarerte musikkontraster for tørr komisk tone.",
          "fr": "Contrastes entre musiques anciennes et contemporaines. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester des contrastes musicaux autorisés pour un comique pince-sans-rire.",
          "pt": "Contrastes entre músicas antigas e contemporâneas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar contrastes musicais autorizados para humor impassível."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_columbus_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Architecture, gesture and contemplative rhythm",
      "nb": "Arkitektur, gest og kontemplativ rytme",
      "fr": "Architecture, geste et rythme contemplatif",
      "pt": "Arquitetura, gesto e ritmo contemplativo"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Distribution Case Study: Columbus",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/case-studies/creative-distribution/columbus"
      },
      {
        "id": "s1",
        "title": "2017 Sundance Film Festival: Competition and NEXT Lineup Announced",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/2017-sundance-film-festival-competition-and-next-lineup-announced-3/"
      },
      {
        "id": "s2",
        "title": "Columbus",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/d56f30a0-f249-5b87-a31e-4f617d672b4e/columbus"
      },
      {
        "id": "s3",
        "title": "BFI Recommends: Columbus",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/bfi-recommends-columbus"
      }
    ],
    "questions": [
      {
        "id": "columbus-space",
        "area": "camera",
        "prompt": {
          "en": "Architecture as an emotionally active system. Which approach would you test in a new production exercise?",
          "nb": "Arkitektur som følelsesmessig aktivt system. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Architecture comme système émotionnel actif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Arquitetura como sistema emocional ativo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Shoot every building from a single postcard angle",
              "nb": "Film alle bygninger fra én postkortvinkel",
              "fr": "Filmer chaque bâtiment sous un seul angle de carte postale",
              "pt": "Filmar cada edifício de um único ângulo de postal"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Frame characters in relation to structural lines and empty space",
              "nb": "Komponer karakterer mot strukturelle linjer og tomrom",
              "fr": "Cadrer les personnages selon lignes structurelles et espaces vides",
              "pt": "Enquadrar personagens em relação a linhas estruturais e vazios"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use architecture as unrelated scenic background",
              "nb": "Bruk arkitektur som løsrevet vakker bakgrunn",
              "fr": "Utiliser l'architecture comme fond pittoresque sans rapport",
              "pt": "Usar arquitetura como fundo pitoresco desconexo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Architecture as an emotionally active system. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Frame characters in relation to structural lines and empty space.",
          "nb": "Arkitektur som følelsesmessig aktivt system. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Komponer karakterer mot strukturelle linjer og tomrom.",
          "fr": "Architecture comme système émotionnel actif. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cadrer les personnages selon lignes structurelles et espaces vides.",
          "pt": "Arquitetura como sistema emocional ativo. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Enquadrar personagens em relação a linhas estruturais e vazios."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "columbus-obligation",
        "area": "research",
        "prompt": {
          "en": "Family obligation and surrounding architecture. Which approach would you test in a new production exercise?",
          "nb": "Familieforpliktelse og omkringliggende arkitektur. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Obligation familiale et architecture environnante. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Obrigação familiar e arquitetura envolvente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build a character dilemma around a specific meaningful place",
              "nb": "Bygg et karakterdilemma rundt et konkret meningsbærende sted",
              "fr": "Construire un dilemme autour d'un lieu précis et signifiant",
              "pt": "Construir dilema em torno de local específico significativo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Separate every location from the characters' decisions",
              "nb": "Skill hvert sted fra karakterenes valg",
              "fr": "Séparer chaque lieu des décisions des personnages",
              "pt": "Separar cada local das decisões das personagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain all emotions in architectural lectures",
              "nb": "Forklar alle følelser i arkitekturforedrag",
              "fr": "Expliquer toutes les émotions par des cours d'architecture",
              "pt": "Explicar emoções por palestras de arquitetura"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Family obligation and surrounding architecture. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Build a character dilemma around a specific meaningful place.",
          "nb": "Familieforpliktelse og omkringliggende arkitektur. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bygg et karakterdilemma rundt et konkret meningsbærende sted.",
          "fr": "Obligation familiale et architecture environnante. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Construire un dilemme autour d'un lieu précis et signifiant.",
          "pt": "Obrigação familiar e arquitetura envolvente. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Construir dilema em torno de local específico significativo."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "columbus-gesture",
        "area": "editing",
        "prompt": {
          "en": "Contemplative pacing and gesture-based performance. Which approach would you test in a new production exercise?",
          "nb": "Kontemplativ rytme og gestbasert spill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Rythme contemplatif et jeu gestuel. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ritmo contemplativo e atuação gestual. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut whenever a character stops speaking",
              "nb": "Klipp hver gang en karakter slutter å snakke",
              "fr": "Couper chaque fois qu'un personnage cesse de parler",
              "pt": "Cortar sempre que uma personagem deixa de falar"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Add dialogue explaining every silent reaction",
              "nb": "Legg til dialog som forklarer alle stille reaksjoner",
              "fr": "Ajouter des dialogues expliquant chaque réaction silencieuse",
              "pt": "Adicionar diálogo explicando cada reação silenciosa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Hold a shot through a meaningful change in gesture",
              "nb": "Hold et opptak gjennom en meningsbærende endring i gest",
              "fr": "Tenir un plan durant un changement de geste signifiant",
              "pt": "Manter um plano durante uma mudança gestual significativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Contemplative pacing and gesture-based performance. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Hold a shot through a meaningful change in gesture.",
          "nb": "Kontemplativ rytme og gestbasert spill. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Hold et opptak gjennom en meningsbærende endring i gest.",
          "fr": "Rythme contemplatif et jeu gestuel. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tenir un plan durant un changement de geste signifiant.",
          "pt": "Ritmo contemplativo e atuação gestual. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Manter um plano durante uma mudança gestual significativa."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_red_rocket_2021",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Analog widescreen, small teams and location-based casting",
      "nb": "Analogt bredformat, små team og stedsbasert casting",
      "fr": "Panoramique analogique, petite équipe et casting local",
      "pt": "Panorâmico analógico, equipa pequena e elenco local"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Red Rocket",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/red-rocket/"
      },
      {
        "id": "s1",
        "title": "Red Rocket: back on home turf",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/2021/red-rocket-back-on-home-turf/"
      },
      {
        "id": "s2",
        "title": "Red Rocket",
        "publisher": "A24",
        "url": "https://a24films.com/films/red-rocket"
      },
      {
        "id": "s3",
        "title": "Director Sean Baker and DP Drew Daniels on embracing the organic aesthetic of 16mm for Red Rocket",
        "publisher": "Kodak",
        "url": "https://www.kodak.com/en/motion/blog-post/red-rocket."
      }
    ],
    "questions": [
      {
        "id": "red-rocket-format",
        "area": "camera",
        "prompt": {
          "en": "16mm anamorphic widescreen production. Which approach would you test in a new production exercise?",
          "nb": "Anamorf bredformatproduksjon på 16 mm. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Production panoramique anamorphique en 16 mm. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Produção panorâmica anamórfica em 16 mm. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test anamorphic framing and film exposure in actual locations",
              "nb": "Test anamorf komposisjon og filmeksponering på faktiske steder",
              "fr": "Tester cadrage anamorphique et exposition dans les lieux réels",
              "pt": "Testar enquadramento anamórfico e exposição nos locais reais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Apply a widescreen crop without checking compositions",
              "nb": "Legg på bredformatbeskjæring uten komposisjonskontroll",
              "fr": "Appliquer un recadrage panoramique sans vérifier les compositions",
              "pt": "Aplicar recorte panorâmico sem verificar composições"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select lens characteristics without camera tests",
              "nb": "Velg objektivegenskaper uten kameratester",
              "fr": "Choisir les caractéristiques des objectifs sans essais caméra",
              "pt": "Escolher características das objetivas sem testes de câmara"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "16mm anamorphic widescreen production. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test anamorphic framing and film exposure in actual locations.",
          "nb": "Anamorf bredformatproduksjon på 16 mm. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test anamorf komposisjon og filmeksponering på faktiske steder.",
          "fr": "Production panoramique anamorphique en 16 mm. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester cadrage anamorphique et exposition dans les lieux réels.",
          "pt": "Produção panorâmica anamórfica em 16 mm. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar enquadramento anamórfico e exposição nos locais reais."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "red-rocket-cast",
        "area": "research",
        "prompt": {
          "en": "Casting beyond conventional routes. Which approach would you test in a new production exercise?",
          "nb": "Casting utenfor vanlige kanaler. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Casting hors des circuits conventionnels. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Seleção de elenco fora dos circuitos convencionais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Select performers without explaining the role",
              "nb": "Velg utøvere uten å forklare rollen",
              "fr": "Choisir les interprètes sans expliquer le rôle",
              "pt": "Escolher intérpretes sem explicar o papel"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume every local performer has the same availability",
              "nb": "Anta at alle lokale utøvere har samme tilgjengelighet",
              "fr": "Supposer la même disponibilité pour tous les interprètes locaux",
              "pt": "Supor disponibilidade igual de todos os intérpretes locais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use accessible auditions and clear role expectations",
              "nb": "Bruk tilgjengelige prøvespill og tydelige rolleforventninger",
              "fr": "Organiser des auditions accessibles et préciser les attentes du rôle",
              "pt": "Organizar audições acessíveis e esclarecer expectativas do papel"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Casting beyond conventional routes. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Use accessible auditions and clear role expectations.",
          "nb": "Casting utenfor vanlige kanaler. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bruk tilgjengelige prøvespill og tydelige rolleforventninger.",
          "fr": "Casting hors des circuits conventionnels. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Organiser des auditions accessibles et préciser les attentes du rôle.",
          "pt": "Seleção de elenco fora dos circuitos convencionais. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Organizar audições acessíveis e esclarecer expectativas do papel."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "red-rocket-crew",
        "area": "research",
        "prompt": {
          "en": "Mobile crew and edit-conscious shot listing. Which approach would you test in a new production exercise?",
          "nb": "Mobilt team og klippebevisst opptaksliste. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Équipe mobile et découpage pensé pour le montage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Equipa móvel e lista de planos pensada para montagem. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat mobility as permission to skip safety planning",
              "nb": "Behandle mobilitet som tillatelse til å hoppe over sikkerhetsplanlegging",
              "fr": "Considérer la mobilité comme permission d'ignorer la sécurité",
              "pt": "Tratar mobilidade como autorização para ignorar segurança"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan essential setups around travel, light and crew breaks",
              "nb": "Planlegg nødvendige oppsett rundt reise, lys og teampauser",
              "fr": "Prévoir les installations essentielles selon trajets, lumière et pauses",
              "pt": "Planear montagens essenciais segundo deslocações, luz e pausas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Expand the shot list without considering available time",
              "nb": "Utvid opptakslisten uten å vurdere tilgjengelig tid",
              "fr": "Élargir le découpage sans considérer le temps disponible",
              "pt": "Ampliar lista de planos sem considerar tempo disponível"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Mobile crew and edit-conscious shot listing. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Plan essential setups around travel, light and crew breaks.",
          "nb": "Mobilt team og klippebevisst opptaksliste. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Planlegg nødvendige oppsett rundt reise, lys og teampauser.",
          "fr": "Équipe mobile et découpage pensé pour le montage. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Prévoir les installations essentielles selon trajets, lumière et pauses.",
          "pt": "Equipa móvel e lista de planos pensada para montagem. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Planear montagens essenciais segundo deslocações, luz e pausas."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_gategutter_1949",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "East Oslo locations, dialect and neorealism",
      "nb": "Østkantmiljø, dialekt og neorealisme",
      "fr": "Lieux de l'est d'Oslo, dialecte et néoréalisme",
      "pt": "Locais do leste de Oslo, dialeto e neorrealismo"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Gategutter",
        "publisher": "Nasjonalbiblioteket – Norsk filmografi",
        "url": "https://www.nb.no/filmografi/show?id=791718"
      },
      {
        "id": "s1",
        "title": "Gategutter",
        "publisher": "Filmweb",
        "url": "https://www.filmweb.no/film/CIN20130859"
      },
      {
        "id": "s2",
        "title": "Gategutter",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Gategutter"
      },
      {
        "id": "s3",
        "title": "Gategutter",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/166838"
      }
    ],
    "questions": [
      {
        "id": "gategutter-place",
        "area": "research",
        "prompt": {
          "en": "Real east-Oslo locations and labour conflict. Which approach would you test in a new production exercise?",
          "nb": "Virkelige østkantlokasjoner og arbeidskonflikt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lieux réels de l'est d'Oslo et conflit du travail. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Locais reais do leste de Oslo e conflito laboral. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use modern street images as evidence of 1949",
              "nb": "Bruk moderne gatebilder som dokumentasjon på 1949",
              "fr": "Utiliser les images de rues actuelles comme preuves de 1949",
              "pt": "Usar imagens atuais como prova de 1949"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat all Oslo neighborhoods as socially identical",
              "nb": "Behandle alle Oslo-bydeler som sosialt identiske",
              "fr": "Traiter tous les quartiers d'Oslo comme socialement identiques",
              "pt": "Tratar todos os bairros de Oslo como socialmente idênticos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare period street photographs and accounts of working life",
              "nb": "Sammenlign historiske gatebilder og beretninger om arbeidsliv",
              "fr": "Comparer les photographies de rue d'époque et les récits du travail",
              "pt": "Comparar fotografias de rua da época e relatos do trabalho"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Real east-Oslo locations and labour conflict. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare period street photographs and accounts of working life.",
          "nb": "Virkelige østkantlokasjoner og arbeidskonflikt. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign historiske gatebilder og beretninger om arbeidsliv.",
          "fr": "Lieux réels de l'est d'Oslo et conflit du travail. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer les photographies de rue d'époque et les récits du travail.",
          "pt": "Locais reais do leste de Oslo e conflito laboral. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar fotografias de rua da época e relatos do trabalho."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "gategutter-dialect",
        "area": "sound",
        "prompt": {
          "en": "Dialect dialogue in a mixed ensemble. Which approach would you test in a new production exercise?",
          "nb": "Dialektdialog i et blandet ensemble. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Dialogue dialectal dans un ensemble mixte. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Diálogo dialetal num elenco misto. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Invent dialect features without checking local usage",
              "nb": "Finn opp dialekttrekk uten å undersøke lokal språkbruk",
              "fr": "Inventer des traits dialectaux sans vérifier l'usage local",
              "pt": "Inventar traços dialetais sem verificar uso local"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse natural speech with local language consultants",
              "nb": "Øv naturlig tale med lokale språkveiledere",
              "fr": "Répéter une parole naturelle avec des conseillers linguistiques locaux",
              "pt": "Ensaiar fala natural com consultores linguísticos locais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Standardize every voice into one formal accent",
              "nb": "Standardiser alle stemmer til én formell uttale",
              "fr": "Uniformiser toutes les voix dans un accent formel",
              "pt": "Uniformizar todas as vozes num sotaque formal"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dialect dialogue in a mixed ensemble. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Rehearse natural speech with local language consultants.",
          "nb": "Dialektdialog i et blandet ensemble. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Øv naturlig tale med lokale språkveiledere.",
          "fr": "Dialogue dialectal dans un ensemble mixte. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Répéter une parole naturelle avec des conseillers linguistiques locaux.",
          "pt": "Diálogo dialetal num elenco misto. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ensaiar fala natural com consultores linguísticos locais."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "gategutter-street",
        "area": "camera",
        "prompt": {
          "en": "Neorealist street photography on Grünerløkka. Which approach would you test in a new production exercise?",
          "nb": "Neorealistisk gatefotografi på Grünerløkka. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Photographie de rue néoréaliste à Grünerløkka. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Fotografia de rua neorrealista em Grünerløkka. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Frame ordinary activity with meaningful background detail",
              "nb": "Komponer hverdagsaktivitet med meningsfulle bakgrunnsdetaljer",
              "fr": "Cadrer l'activité ordinaire avec des détails de fond signifiants",
              "pt": "Enquadrar atividade quotidiana com detalhes de fundo significativos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace every street with a neutral studio wall",
              "nb": "Erstatt alle gater med en nøytral studiovegg",
              "fr": "Remplacer chaque rue par un mur de studio neutre",
              "pt": "Substituir cada rua por parede neutra de estúdio"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Exclude every incidental neighborhood detail",
              "nb": "Utelat alle tilfeldige nabolagsdetaljer",
              "fr": "Exclure tout détail incident du quartier",
              "pt": "Excluir todos os detalhes incidentais do bairro"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Neorealist street photography on Grünerløkka. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Frame ordinary activity with meaningful background detail.",
          "nb": "Neorealistisk gatefotografi på Grünerløkka. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Komponer hverdagsaktivitet med meningsfulle bakgrunnsdetaljer.",
          "fr": "Photographie de rue néoréaliste à Grünerløkka. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cadrer l'activité ordinaire avec des détails de fond signifiants.",
          "pt": "Fotografia de rua neorrealista em Grünerløkka. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Enquadrar atividade quotidiana com detalhes de fundo significativos."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_fjols_til_fjells_1957",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Hotel farce, theatrical adaptation and double roles",
      "nb": "Hotellfarse, teateradaptasjon og dobbeltroller",
      "fr": "Farce hôtelière, adaptation théâtrale et doubles rôles",
      "pt": "Farsa hoteleira, adaptação teatral e papéis duplos"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Fjols til fjells",
        "publisher": "Nasjonalbiblioteket – Norsk filmografi",
        "url": "https://www.nb.no/filmografi/show?id=791516"
      },
      {
        "id": "s1",
        "title": "Fjols til fjells",
        "publisher": "Cinemateket",
        "url": "https://www.cinemateket.no/filmer/fjols-til-fjells"
      },
      {
        "id": "s2",
        "title": "Fjols til fjells",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Fjols_til_fjells"
      },
      {
        "id": "s3",
        "title": "Edith Carlmar: Filmarbeider på femtitallet",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/hva-skjer/norsk-films-forstekvinne-toril-moi-om-edith-carlmar/"
      }
    ],
    "questions": [
      {
        "id": "fjols-til-fjells-farce",
        "area": "research",
        "prompt": {
          "en": "Mistaken identities and disguise in theatrical adaptation. Which approach would you test in a new production exercise?",
          "nb": "Identitetsforveksling og forkledning i teateradaptasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Méprises d'identité et déguisement dans l'adaptation théâtrale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Trocas de identidade e disfarce na adaptação teatral. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make every disguise equally obvious to all characters",
              "nb": "Gjør alle forkledninger like åpenbare for alle karakterer",
              "fr": "Rendre chaque déguisement également évident pour tous",
              "pt": "Tornar todos os disfarces igualmente óbvios para todos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Track what each character believes during a comic misunderstanding",
              "nb": "Følg hva hver karakter tror under en komisk misforståelse",
              "fr": "Suivre ce que croit chaque personnage durant un malentendu comique",
              "pt": "Acompanhar o que cada personagem acredita durante mal-entendido cómico"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal all mistaken identities before the scene starts",
              "nb": "Avslør alle identitetsforvekslinger før scenen starter",
              "fr": "Révéler toutes les méprises avant le début de la scène",
              "pt": "Revelar todas as trocas antes do início da cena"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Mistaken identities and disguise in theatrical adaptation. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Track what each character believes during a comic misunderstanding.",
          "nb": "Identitetsforveksling og forkledning i teateradaptasjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Følg hva hver karakter tror under en komisk misforståelse.",
          "fr": "Méprises d'identité et déguisement dans l'adaptation théâtrale. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Suivre ce que croit chaque personnage durant un malentendu comique.",
          "pt": "Trocas de identidade e disfarce na adaptação teatral. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Acompanhar o que cada personagem acredita durante mal-entendido cómico."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "fjols-til-fjells-hotel",
        "area": "camera",
        "prompt": {
          "en": "Hotel farce and comic performance. Which approach would you test in a new production exercise?",
          "nb": "Hotellfarse og komisk skuespill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Farce hôtelière et jeu comique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Farsa hoteleira e atuação cómica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map entrances and eyelines for a clear comic ensemble scene",
              "nb": "Kartlegg innganger og blikkretninger for en tydelig komisk ensemblescene",
              "fr": "Cartographier entrées et regards pour une scène comique collective lisible",
              "pt": "Mapear entradas e olhares para cena cómica coletiva clara"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Place every actor in isolated close-ups",
              "nb": "Plasser alle skuespillere i isolerte nærbilder",
              "fr": "Placer tous les acteurs dans des gros plans isolés",
              "pt": "Colocar todos os atores em grandes planos isolados"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change room geography between matching shots",
              "nb": "Endre romgeografien mellom sammenhengende opptak",
              "fr": "Modifier la géographie du décor entre plans raccordés",
              "pt": "Alterar geografia do cenário entre planos consecutivos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Hotel farce and comic performance. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map entrances and eyelines for a clear comic ensemble scene.",
          "nb": "Hotellfarse og komisk skuespill. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg innganger og blikkretninger for en tydelig komisk ensemblescene.",
          "fr": "Farce hôtelière et jeu comique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier entrées et regards pour une scène comique collective lisible.",
          "pt": "Farsa hoteleira e atuação cómica. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear entradas e olhares para cena cómica coletiva clara."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "fjols-til-fjells-timing",
        "area": "editing",
        "prompt": {
          "en": "Disguise and double-role comedy. Which approach would you test in a new production exercise?",
          "nb": "Forkledning og dobbeltrollekomedie. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Comédie de déguisement et double rôle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Comédia de disfarce e papel duplo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut all reactions before they become readable",
              "nb": "Klipp alle reaksjoner før de blir lesbare",
              "fr": "Couper toutes les réactions avant qu'elles soient lisibles",
              "pt": "Cortar todas as reações antes de ficarem legíveis"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain every gag in voice-over",
              "nb": "Forklar alle vitser med fortellerstemme",
              "fr": "Expliquer chaque gag par voix off",
              "pt": "Explicar cada piada por voz off"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare cuts that delay recognition while preserving spatial clarity",
              "nb": "Sammenlign klipp som forsinker gjenkjennelse og bevarer romlig klarhet",
              "fr": "Comparer des montages retardant la reconnaissance tout en préservant la clarté spatiale",
              "pt": "Comparar montagens que atrasam reconhecimento mantendo clareza espacial"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Disguise and double-role comedy. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare cuts that delay recognition while preserving spatial clarity.",
          "nb": "Forkledning og dobbeltrollekomedie. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign klipp som forsinker gjenkjennelse og bevarer romlig klarhet.",
          "fr": "Comédie de déguisement et double rôle. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des montages retardant la reconnaissance tout en préservant la clarté spatiale.",
          "pt": "Comédia de disfarce e papel duplo. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar montagens que atrasam reconhecimento mantendo clareza espacial."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_de_dodes_tjern_1958",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Norwegian landscape, monochrome horror and ambiguity",
      "nb": "Norsk landskap, svart-hvitt-skrekk og tvetydighet",
      "fr": "Paysage norvégien, horreur monochrome et ambiguïté",
      "pt": "Paisagem norueguesa, terror monocromático e ambiguidade"
    },
    "sources": [
      {
        "id": "s0",
        "title": "De dødes tjern",
        "publisher": "Nasjonalbiblioteket – Norsk filmografi",
        "url": "https://www.nb.no/filmografi/show?id=2185"
      },
      {
        "id": "s1",
        "title": "De dødes tjern",
        "publisher": "Cinemateket",
        "url": "https://www.cinemateket.no/filmer/de-dodes-tjern"
      },
      {
        "id": "s2",
        "title": "De dødes tjern",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/De_d%C3%B8des_tjern"
      },
      {
        "id": "s3",
        "title": "De dødes tjern",
        "publisher": "Filmarkivet",
        "url": "https://filmarkivet.no/film/details.aspx?filmid=40605"
      }
    ],
    "questions": [
      {
        "id": "de-dodes-tjern-forest",
        "area": "camera",
        "prompt": {
          "en": "Black-and-white forest atmosphere. Which approach would you test in a new production exercise?",
          "nb": "Svart-hvitt-atmosfære i skogen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Atmosphère forestière en noir et blanc. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Atmosfera florestal a preto e branco. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test tonal separation between trees, figures and water",
              "nb": "Test toneseparasjon mellom trær, figurer og vann",
              "fr": "Tester la séparation tonale entre arbres, figures et eau",
              "pt": "Testar separação tonal entre árvores, figuras e água"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Convert color footage without testing monochrome contrast",
              "nb": "Konverter fargeopptak uten å teste svart-hvitt-kontrast",
              "fr": "Convertir les images couleur sans tester le contraste monochrome",
              "pt": "Converter imagens a cores sem testar contraste monocromático"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Light all forest depths with identical intensity",
              "nb": "Lyssett alle skogdybder med identisk intensitet",
              "fr": "Éclairer toutes les profondeurs forestières avec la même intensité",
              "pt": "Iluminar todas as profundidades da floresta com intensidade idêntica"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Black-and-white forest atmosphere. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test tonal separation between trees, figures and water.",
          "nb": "Svart-hvitt-atmosfære i skogen. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test toneseparasjon mellom trær, figurer og vann.",
          "fr": "Atmosphère forestière en noir et blanc. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester la séparation tonale entre arbres, figures et eau.",
          "pt": "Atmosfera florestal a preto e branco. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar separação tonal entre árvores, figuras e água."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "de-dodes-tjern-ambiguity",
        "area": "editing",
        "prompt": {
          "en": "Psychological and supernatural ambiguity. Which approach would you test in a new production exercise?",
          "nb": "Psykologisk og overnaturlig tvetydighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ambiguïté psychologique et surnaturelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ambiguidade psicológica e sobrenatural. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Confirm a single explanation at the outset",
              "nb": "Bekreft én forklaring helt fra starten",
              "fr": "Confirmer une seule explication dès le début",
              "pt": "Confirmar uma única explicação desde o início"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all narrative evidence of uncertainty",
              "nb": "Fjern alle fortellerspor av usikkerhet",
              "fr": "Supprimer tous les indices narratifs d'incertitude",
              "pt": "Eliminar todos os indícios narrativos de incerteza"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare alternate edits that sustain competing explanations",
              "nb": "Sammenlign alternative klipp som opprettholder ulike forklaringer",
              "fr": "Comparer des montages maintenant des explications concurrentes",
              "pt": "Comparar montagens que mantenham explicações concorrentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Psychological and supernatural ambiguity. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare alternate edits that sustain competing explanations.",
          "nb": "Psykologisk og overnaturlig tvetydighet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign alternative klipp som opprettholder ulike forklaringer.",
          "fr": "Ambiguïté psychologique et surnaturelle. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des montages maintenant des explications concurrentes.",
          "pt": "Ambiguidade psicológica e sobrenatural. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar montagens que mantenham explicações concorrentes."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "de-dodes-tjern-nature",
        "area": "research",
        "prompt": {
          "en": "Norwegian nature as a dramatic setting. Which approach would you test in a new production exercise?",
          "nb": "Norsk natur som dramatisk miljø. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Nature norvégienne comme cadre dramatique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Natureza norueguesa como ambiente dramático. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat every landscape as an interchangeable backdrop",
              "nb": "Behandle alle landskap som utskiftbar bakgrunn",
              "fr": "Traiter tous les paysages comme fonds interchangeables",
              "pt": "Tratar todas as paisagens como fundos intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Scout safe waterside locations and document weather variations",
              "nb": "Undersøk trygge steder ved vannet og dokumenter værvariasjoner",
              "fr": "Repérer des lieux sûrs au bord de l'eau et documenter la météo",
              "pt": "Pesquisar locais seguros junto à água e documentar variações meteorológicas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a remote location without checking safe access",
              "nb": "Velg avsides sted uten å sjekke trygg adkomst",
              "fr": "Choisir un lieu isolé sans vérifier l'accès sûr",
              "pt": "Escolher local remoto sem verificar acesso seguro"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Norwegian nature as a dramatic setting. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Scout safe waterside locations and document weather variations.",
          "nb": "Norsk natur som dramatisk miljø. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Undersøk trygge steder ved vannet og dokumenter værvariasjoner.",
          "fr": "Nature norvégienne comme cadre dramatique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Repérer des lieux sûrs au bord de l'eau et documenter la météo.",
          "pt": "Natureza norueguesa como ambiente dramático. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Pesquisar locais seguros junto à água e documentar variações meteorológicas."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Domestic duration, fixed camera and routine disruption",
      "nb": "Husarbeidets varighet, fast kamera og rutinebrudd",
      "fr": "Durée domestique, caméra fixe et perturbation des routines",
      "pt": "Duração doméstica, câmara fixa e perturbação da rotina"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Jeanne Dielman, 23 Quai du Commerce, 1080 Bruxelles",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/00638537-48d0-5522-9502-4e5ba0166194/jeanne-dielman-23-quai-du-commerce-1080-bruxelles"
      },
      {
        "id": "s1",
        "title": "Chantal Akerman film catalogue acquired by BFI Distribution",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/news/chantal-akerman-film-catalogue-acquired-bfi-distribution"
      },
      {
        "id": "s2",
        "title": "A Matter of Time: Jeanne Dielman, 23, quai du Commerce, 1080 Bruxelles",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/1215-a-matter-of-time-jeanne-dielman-23-quai-du-commerce-1080-bruxelles"
      },
      {
        "id": "s3",
        "title": "Jeanne Dielman restoration presentation",
        "publisher": "Museum of Modern Art",
        "url": "https://www.moma.org/calendar/events/1509"
      }
    ],
    "questions": [
      {
        "id": "jeanne-dielman-23-quai-du-commerce-1080-bruxelles-routine",
        "area": "editing",
        "prompt": {
          "en": "Repeated household tasks and gradual disruption. Which approach would you test in a new production exercise?",
          "nb": "Gjentatte husarbeidsoppgaver og gradvis forstyrrelse. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Tâches domestiques répétées et perturbation progressive. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Tarefas domésticas repetidas e perturbação gradual. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every repeated action automatically",
              "nb": "Fjern automatisk alle gjentatte handlinger",
              "fr": "Supprimer automatiquement toutes les actions répétées",
              "pt": "Eliminar automaticamente todas as ações repetidas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Add a caption announcing every disruption",
              "nb": "Legg til tekstplakat som varsler hvert rutinebrudd",
              "fr": "Ajouter un carton annonçant chaque perturbation",
              "pt": "Adicionar letreiro anunciando cada perturbação"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare identical routines with one meaningful variation",
              "nb": "Sammenlign identiske rutiner med én meningsfull variasjon",
              "fr": "Comparer des routines identiques avec une variation significative",
              "pt": "Comparar rotinas idênticas com uma variação significativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Repeated household tasks and gradual disruption. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare identical routines with one meaningful variation.",
          "nb": "Gjentatte husarbeidsoppgaver og gradvis forstyrrelse. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign identiske rutiner med én meningsfull variasjon.",
          "fr": "Tâches domestiques répétées et perturbation progressive. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des routines identiques avec une variation significative.",
          "pt": "Tarefas domésticas repetidas e perturbação gradual. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar rotinas idênticas com uma variação significativa."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "jeanne-dielman-23-quai-du-commerce-1080-bruxelles-fixed",
        "area": "camera",
        "prompt": {
          "en": "Fixed camera and extended domestic time. Which approach would you test in a new production exercise?",
          "nb": "Fast kamera og utstrakt husarbeidstid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Caméra fixe et temps domestique étendu. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Câmara fixa e tempo doméstico extenso. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Cut each task into conventional reaction shots",
              "nb": "Del hver oppgave i konvensjonelle reaksjonsbilder",
              "fr": "Découper chaque tâche en plans de réaction conventionnels",
              "pt": "Dividir cada tarefa em planos de reação convencionais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse ordinary actions within a stable frame",
              "nb": "Øv hverdagslige handlinger innenfor et stabilt utsnitt",
              "fr": "Répéter des gestes ordinaires dans un cadre stable",
              "pt": "Ensaiar ações quotidianas num plano estável"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reframe whenever the performer moves",
              "nb": "Komponer på nytt hver gang utøveren beveger seg",
              "fr": "Recadrer dès que l'interprète bouge",
              "pt": "Reenquadrar sempre que intérprete se move"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Fixed camera and extended domestic time. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Rehearse ordinary actions within a stable frame.",
          "nb": "Fast kamera og utstrakt husarbeidstid. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Øv hverdagslige handlinger innenfor et stabilt utsnitt.",
          "fr": "Caméra fixe et temps domestique étendu. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Répéter des gestes ordinaires dans un cadre stable.",
          "pt": "Câmara fixa e tempo doméstico extenso. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ensaiar ações quotidianas num plano estável."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "jeanne-dielman-23-quai-du-commerce-1080-bruxelles-domestic",
        "area": "sound",
        "prompt": {
          "en": "Direct sound of household work. Which approach would you test in a new production exercise?",
          "nb": "Direktelyd fra husarbeid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Son direct du travail domestique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Som direto do trabalho doméstico. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Capture distinct task sounds and test their variations across repetitions",
              "nb": "Ta opp ulike arbeidslyder og test variasjonene gjennom gjentakelsene",
              "fr": "Enregistrer les sons des tâches et tester leurs variations au fil des répétitions",
              "pt": "Gravar sons das tarefas e testar variações ao longo das repetições"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace all task sounds with continuous background music",
              "nb": "Erstatt alle arbeidslyder med kontinuerlig bakgrunnsmusikk",
              "fr": "Remplacer tous les sons des tâches par une musique continue",
              "pt": "Substituir todos os sons das tarefas por música contínua"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Reuse one identical recording for every task",
              "nb": "Gjenbruk ett identisk opptak til alle oppgaver",
              "fr": "Réutiliser un enregistrement identique pour chaque tâche",
              "pt": "Reutilizar uma gravação idêntica para todas as tarefas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Direct sound of household work. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Capture distinct task sounds and test their variations across repetitions.",
          "nb": "Direktelyd fra husarbeid. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Ta opp ulike arbeidslyder og test variasjonene gjennom gjentakelsene.",
          "fr": "Son direct du travail domestique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Enregistrer les sons des tâches et tester leurs variations au fil des répétitions.",
          "pt": "Som direto do trabalho doméstico. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Gravar sons das tarefas e testar variações ao longo das repetições."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_killer_of_sheep_1977",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Community realism, weekend production and music rights",
      "nb": "Lokalmiljørealisme, helgeproduksjon og musikkrettigheter",
      "fr": "Réalisme communautaire, tournage le week-end et droits musicaux",
      "pt": "Realismo comunitário, filmagens ao fim de semana e direitos musicais"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Killer of Sheep",
        "publisher": "UCLA Film & Television Archive",
        "url": "https://www.cinema.ucla.edu/collections/la-rebellion/killer-of-sheep/"
      },
      {
        "id": "s1",
        "title": "Killer of Sheep",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/item/91728204/"
      },
      {
        "id": "s2",
        "title": "Killer of Sheep",
        "publisher": "Criterion Collection",
        "url": "https://www.criterion.com/films/34233-killer-of-sheep"
      },
      {
        "id": "s3",
        "title": "Slaughterhouse blues: Charles Burnett on Killer of Sheep",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/interviews/slaughterhouse-blues-charles-burnett-killer-sheep"
      }
    ],
    "questions": [
      {
        "id": "killer-of-sheep-weekends",
        "area": "research",
        "prompt": {
          "en": "Extended weekend production with a small team. Which approach would you test in a new production exercise?",
          "nb": "Langvarig helgeproduksjon med lite team. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Production prolongée le week-end avec petite équipe. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Produção prolongada aos fins de semana com equipa pequena. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Discard continuity notes after every shooting day",
              "nb": "Kast kontinuitetsnotater etter hver opptaksdag",
              "fr": "Jeter les notes de raccord après chaque journée",
              "pt": "Descartar notas de continuidade após cada dia"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan repeatable setups and maintain continuity across shooting weekends",
              "nb": "Planlegg repeterbare oppsett og bevar kontinuitet mellom opptakshelger",
              "fr": "Planifier des installations répétables et conserver les raccords entre week-ends",
              "pt": "Planear montagens repetíveis e manter continuidade entre fins de semana"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume every performer is available on any weekend",
              "nb": "Anta at alle utøvere er tilgjengelige hver helg",
              "fr": "Supposer que chaque interprète est disponible tous les week-ends",
              "pt": "Supor que todos os intérpretes estão disponíveis todos os fins de semana"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Extended weekend production with a small team. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Plan repeatable setups and maintain continuity across shooting weekends.",
          "nb": "Langvarig helgeproduksjon med lite team. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Planlegg repeterbare oppsett og bevar kontinuitet mellom opptakshelger.",
          "fr": "Production prolongée le week-end avec petite équipe. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Planifier des installations répétables et conserver les raccords entre week-ends.",
          "pt": "Produção prolongada aos fins de semana com equipa pequena. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Planear montagens repetíveis e manter continuidade entre fins de semana."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "killer-of-sheep-realism",
        "area": "camera",
        "prompt": {
          "en": "Minimal lighting and working-class representation. Which approach would you test in a new production exercise?",
          "nb": "Minimal lyssetting og arbeiderklasserepresentasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Éclairage minimal et représentation ouvrière. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Iluminação mínima e representação da classe trabalhadora. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test available light while preserving authentic daily activity",
              "nb": "Test tilgjengelig lys mens autentisk hverdagsaktivitet bevares",
              "fr": "Tester la lumière disponible en préservant les activités quotidiennes authentiques",
              "pt": "Testar luz disponível preservando atividades quotidianas autênticas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Stylize every location as romantic scenery",
              "nb": "Stiliser alle steder som romantiske kulisser",
              "fr": "Styliser chaque lieu en décor romantique",
              "pt": "Estilizar cada local como cenário romântico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore exposure consistency between shooting days",
              "nb": "Ignorer eksponeringskontinuitet mellom opptaksdager",
              "fr": "Ignorer la continuité d'exposition entre les jours de tournage",
              "pt": "Ignorar continuidade da exposição entre dias de filmagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Minimal lighting and working-class representation. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test available light while preserving authentic daily activity.",
          "nb": "Minimal lyssetting og arbeiderklasserepresentasjon. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test tilgjengelig lys mens autentisk hverdagsaktivitet bevares.",
          "fr": "Éclairage minimal et représentation ouvrière. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester la lumière disponible en préservant les activités quotidiennes authentiques.",
          "pt": "Iluminação mínima e representação da classe trabalhadora. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar luz disponível preservando atividades quotidianas autênticas."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "killer-of-sheep-music",
        "area": "sound",
        "prompt": {
          "en": "Music and delayed rights clearance. Which approach would you test in a new production exercise?",
          "nb": "Musikk og forsinket rettighetsklarering. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Musique et autorisations tardives. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Música e autorizações tardias. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume archival recordings have no copyright",
              "nb": "Anta at arkivopptak ikke har opphavsrett",
              "fr": "Supposer que les enregistrements anciens sont libres de droits",
              "pt": "Supor que gravações antigas não têm direitos de autor"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Wait until release before checking music licenses",
              "nb": "Vent til lansering med å sjekke musikklisenser",
              "fr": "Attendre la sortie pour vérifier les licences musicales",
              "pt": "Esperar até à estreia para verificar licenças musicais"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan music permissions and alternate cleared tracks before editing",
              "nb": "Planlegg musikkrettigheter og alternative klarerte spor før klipping",
              "fr": "Prévoir droits musicaux et pistes autorisées alternatives avant montage",
              "pt": "Planear direitos musicais e faixas autorizadas alternativas antes da montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Music and delayed rights clearance. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Plan music permissions and alternate cleared tracks before editing.",
          "nb": "Musikk og forsinket rettighetsklarering. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Planlegg musikkrettigheter og alternative klarerte spor før klipping.",
          "fr": "Musique et autorisations tardives. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Prévoir droits musicaux et pistes autorisées alternatives avant montage.",
          "pt": "Música e autorizações tardias. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Planear direitos musicais e faixas autorizadas alternativas antes da montagem."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_psycho_1960",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Economical production, monochrome and expressive montage",
      "nb": "Økonomisk produksjon, svart-hvitt og ekspressiv montasje",
      "fr": "Production économique, monochrome et montage expressif",
      "pt": "Produção económica, monocromia e montagem expressiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Psycho",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/53260-PSYCHO"
      },
      {
        "id": "s1",
        "title": "Psycho (1960)",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"
      },
      {
        "id": "s2",
        "title": "On set with Alfred Hitchcock",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/set-alfred-hitchcock"
      },
      {
        "id": "s3",
        "title": "10 things you probably never knew about the shower scene in Psycho",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/interviews/psycho-shower-scene-alfred-hitchcock"
      }
    ],
    "questions": [
      {
        "id": "psycho-crew",
        "area": "research",
        "prompt": {
          "en": "Economical production with an established television crew. Which approach would you test in a new production exercise?",
          "nb": "Økonomisk produksjon med etablert TV-team. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Production économique avec une équipe de télévision établie. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Produção económica com equipa televisiva estabelecida. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Plan rehearsed setups using a compact experienced team",
              "nb": "Planlegg innøvde oppsett med et kompakt erfarent team",
              "fr": "Prévoir des installations répétées avec une petite équipe expérimentée",
              "pt": "Planear montagens ensaiadas com equipa pequena e experiente"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume small budgets remove the need for rehearsals",
              "nb": "Anta at små budsjetter fjerner behovet for prøver",
              "fr": "Supposer qu'un petit budget supprime le besoin de répétitions",
              "pt": "Supor que orçamentos pequenos eliminam necessidade de ensaios"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Schedule all scenes with identical setup time",
              "nb": "Planlegg alle scener med identisk oppsettstid",
              "fr": "Planifier toutes les scènes avec un temps d'installation identique",
              "pt": "Planear todas as cenas com tempo de montagem idêntico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Economical production with an established television crew. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Plan rehearsed setups using a compact experienced team.",
          "nb": "Økonomisk produksjon med etablert TV-team. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Planlegg innøvde oppsett med et kompakt erfarent team.",
          "fr": "Production économique avec une équipe de télévision établie. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Prévoir des installations répétées avec une petite équipe expérimentée.",
          "pt": "Produção económica com equipa televisiva estabelecida. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Planear montagens ensaiadas com equipa pequena e experiente."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "psycho-montage",
        "area": "editing",
        "prompt": {
          "en": "Frame-level adjustments and viewpoint breaks. Which approach would you test in a new production exercise?",
          "nb": "Justeringer på bildenivå og perspektivbrudd. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ajustements à l'image près et ruptures de regard. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ajustes ao fotograma e ruturas de perspetiva. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use equal shot lengths regardless of dramatic rhythm",
              "nb": "Bruk like opptakslengder uansett dramatisk rytme",
              "fr": "Utiliser des durées égales malgré le rythme dramatique",
              "pt": "Usar durações iguais apesar do ritmo dramático"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all subjective viewpoint cues",
              "nb": "Fjern alle subjektive perspektivsignaler",
              "fr": "Supprimer tous les repères de regard subjectif",
              "pt": "Eliminar todos os sinais de perspetiva subjetiva"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare frame-level cuts in an original nonviolent suspense scene",
              "nb": "Sammenlign klipp på bildenivå i en original ikkevoldelig spenningsscene",
              "fr": "Comparer des coupes à l'image près dans une scène de suspense non violente originale",
              "pt": "Comparar cortes ao fotograma numa cena original de suspense não violenta"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Frame-level adjustments and viewpoint breaks. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare frame-level cuts in an original nonviolent suspense scene.",
          "nb": "Justeringer på bildenivå og perspektivbrudd. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign klipp på bildenivå i en original ikkevoldelig spenningsscene.",
          "fr": "Ajustements à l'image près et ruptures de regard. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer des coupes à l'image près dans une scène de suspense non violente originale.",
          "pt": "Ajustes ao fotograma e ruturas de perspetiva. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar cortes ao fotograma numa cena original de suspense não violenta."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "psycho-score",
        "area": "sound",
        "prompt": {
          "en": "Discordant string score. Which approach would you test in a new production exercise?",
          "nb": "Dissonant strykermusikk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Musique de cordes dissonante. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Música de cordas dissonante. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Play the same loud cue over every scene",
              "nb": "Spill samme høye musikkinnslag over alle scener",
              "fr": "Jouer le même signal fort sur chaque scène",
              "pt": "Tocar o mesmo sinal sonoro alto em cada cena"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare an original dissonant motif with a quiet sound-only version",
              "nb": "Sammenlign et originalt dissonant motiv med en stille versjon med bare miljølyd",
              "fr": "Comparer un motif dissonant original et une version calme sans musique",
              "pt": "Comparar motivo dissonante original com versão calma sem música"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reuse a famous score without licensing",
              "nb": "Gjenbruk kjent filmmusikk uten lisens",
              "fr": "Réutiliser une musique célèbre sans licence",
              "pt": "Reutilizar música famosa sem licença"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Discordant string score. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare an original dissonant motif with a quiet sound-only version.",
          "nb": "Dissonant strykermusikk. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign et originalt dissonant motiv med en stille versjon med bare miljølyd.",
          "fr": "Musique de cordes dissonante. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer un motif dissonant original et une version calme sans musique.",
          "pt": "Música de cordas dissonante. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar motivo dissonante original com versão calma sem música."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_great_beauty_2013",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Episodic writing, mobile cameras and integrated light",
      "nb": "Episodisk manus, mobile kameraer og integrert lys",
      "fr": "Écriture épisodique, caméras mobiles et lumière intégrée",
      "pt": "Escrita episódica, câmaras móveis e luz integrada"
    },
    "sources": [
      {
        "id": "s0",
        "title": "La Grande Bellezza (The Great Beauty)",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/la-grande-bellezza/"
      },
      {
        "id": "s1",
        "title": "The Great Beauty",
        "publisher": "Indigo Film",
        "url": "https://www.indigofilm.it/en/production/the-great-beauty/"
      },
      {
        "id": "s2",
        "title": "The Great Beauty",
        "publisher": "Unifrance",
        "url": "https://en.unifrance.org/movie/35404/the-great-beauty"
      },
      {
        "id": "s3",
        "title": "The Great Beauty",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28604-the-great-beauty"
      },
      {
        "id": "s4",
        "title": "Interview: Paolo Sorrentino",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-paolo-sorrentino/"
      },
      {
        "id": "s5",
        "title": "The Misery of Some People: Paolo Sorrentino on The Great Beauty",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/84363-paolo-sorrentino-on-the-greaty-beauty/"
      },
      {
        "id": "s6",
        "title": "La luce necessaria: una conversazione con Luca Bigazzi",
        "publisher": "Anec Lazio",
        "url": "https://www.aneclazio.com/news-cinema/news/la-luce-necessaria-una-conversazione-con-luca-bigazzi/"
      },
      {
        "id": "s7",
        "title": "Ultra Prime Lenses",
        "publisher": "ARRI",
        "url": "https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/legacy/ultra-prime-lenses"
      },
      {
        "id": "s8",
        "title": "The Great Beauty",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/the-great-beauty/"
      },
      {
        "id": "s9",
        "title": "2014 Academy Awards",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/oscars/ceremonies/embed/2014"
      }
    ],
    "questions": [
      {
        "id": "the-great-beauty-episodes",
        "area": "editing",
        "prompt": {
          "en": "Novel-like narrative with deviations. Which approach would you test in a new production exercise?",
          "nb": "Romanlignende fortelling med avstikkere. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Récit romanesque avec digressions. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narrativa romanesca com desvios. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Force every episode into a conventional goal-driven arc",
              "nb": "Tving alle episoder inn i en konvensjonell målstyrt bue",
              "fr": "Forcer chaque épisode dans un arc classique orienté vers un but",
              "pt": "Forçar cada episódio num arco convencional orientado para um objetivo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all secondary characters automatically",
              "nb": "Fjern automatisk alle bipersoner",
              "fr": "Supprimer automatiquement tous les personnages secondaires",
              "pt": "Eliminar automaticamente personagens secundárias"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Link episodes by recurring observations and emotional motifs",
              "nb": "Knytt episoder sammen med gjentatte observasjoner og følelsesmotiver",
              "fr": "Relier les épisodes par observations et motifs émotionnels récurrents",
              "pt": "Ligar episódios por observações e motivos emocionais recorrentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Novel-like narrative with deviations. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Link episodes by recurring observations and emotional motifs.",
          "nb": "Romanlignende fortelling med avstikkere. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Knytt episoder sammen med gjentatte observasjoner og følelsesmotiver.",
          "fr": "Récit romanesque avec digressions. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Relier les épisodes par observations et motifs émotionnels récurrents.",
          "pt": "Narrativa romanesca com desvios. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ligar episódios por observações e motivos emocionais recorrentes."
        },
        "sourceIds": [
          "s5"
        ]
      },
      {
        "id": "the-great-beauty-light",
        "area": "camera",
        "prompt": {
          "en": "Integrated lighting across a surrounding environment. Which approach would you test in a new production exercise?",
          "nb": "Integrert lys i hele omgivelsen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Éclairage intégré dans tout l'environnement. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Iluminação integrada em todo o ambiente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore reflections of fixtures in the set",
              "nb": "Ignorer refleksjoner av lysutstyr i scenografien",
              "fr": "Ignorer les reflets des projecteurs dans le décor",
              "pt": "Ignorar reflexos de equipamento no cenário"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test concealed practical sources with different camera directions",
              "nb": "Test skjulte praktiske lyskilder med ulike kameraretninger",
              "fr": "Tester les sources pratiques dissimulées selon plusieurs axes caméra",
              "pt": "Testar fontes práticas ocultas com diferentes direções de câmara"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Light only one angle despite planned multicamera coverage",
              "nb": "Lyssett bare én vinkel tross planlagt flerkameradekning",
              "fr": "Éclairer un seul axe malgré la couverture multicaméra prévue",
              "pt": "Iluminar um só ângulo apesar da cobertura multicâmara prevista"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Integrated lighting across a surrounding environment. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test concealed practical sources with different camera directions.",
          "nb": "Integrert lys i hele omgivelsen. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test skjulte praktiske lyskilder med ulike kameraretninger.",
          "fr": "Éclairage intégré dans tout l'environnement. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester les sources pratiques dissimulées selon plusieurs axes caméra.",
          "pt": "Iluminação integrada em todo o ambiente. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar fontes práticas ocultas com diferentes direções de câmara."
        },
        "sourceIds": [
          "s6"
        ]
      },
      {
        "id": "the-great-beauty-assembly",
        "area": "editing",
        "prompt": {
          "en": "Large initial assembly and editorial reduction. Which approach would you test in a new production exercise?",
          "nb": "Stor førsteklipp og redaksjonell forkorting. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Premier montage volumineux et réduction éditoriale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Primeira montagem extensa e redução editorial. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare full and condensed assemblies by scene function",
              "nb": "Sammenlign fullstendig og forkortet førsteklipp etter scenefunksjon",
              "fr": "Comparer montages complets et condensés selon la fonction des scènes",
              "pt": "Comparar montagens completas e condensadas pela função das cenas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Shorten every scene by the same percentage",
              "nb": "Forkort alle scener med samme prosentandel",
              "fr": "Raccourcir chaque scène du même pourcentage",
              "pt": "Encurtar cada cena pela mesma percentagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove scenes solely by running time",
              "nb": "Fjern scener bare etter spilletid",
              "fr": "Supprimer les scènes uniquement selon leur durée",
              "pt": "Eliminar cenas apenas pela duração"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Large initial assembly and editorial reduction. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare full and condensed assemblies by scene function.",
          "nb": "Stor førsteklipp og redaksjonell forkorting. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign fullstendig og forkortet førsteklipp etter scenefunksjon.",
          "fr": "Premier montage volumineux et réduction éditoriale. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer montages complets et condensés selon la fonction des scènes.",
          "pt": "Primeira montagem extensa e redução editorial. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar montagens completas e condensadas pela função das cenas."
        },
        "sourceIds": [
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_la_haine_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Urban geography, monochrome and offscreen sound",
      "nb": "Bygeografi, svart-hvitt og lyd utenfor bildet",
      "fr": "Géographie urbaine, monochrome et son hors champ",
      "pt": "Geografia urbana, monocromia e som fora de campo"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Mathieu Kassovitz on La Haine: ‘I made the movie because kids die’",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/interviews/mathieu-kassovitz-la-haine-legacy"
      },
      {
        "id": "s1",
        "title": "La haine",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/216-la-haine"
      },
      {
        "id": "s2",
        "title": "La Haine",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/la-haine/"
      },
      {
        "id": "s3",
        "title": "La haine",
        "publisher": "Académie des César",
        "url": "https://www.academie-cinema.org/films/la-haine-29751/"
      },
      {
        "id": "s4",
        "title": "Mathieu Kassovitz à propos du point de départ de son film La Haine",
        "publisher": "Institut national de l'audiovisuel",
        "url": "https://www.ina.fr/ina-eclaire-actu/video/i15146685/mathieu-kassovitz-a-propos-du-point-de-depart-de-son-film-la-haine"
      },
      {
        "id": "s5",
        "title": "La haine",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/hadet"
      },
      {
        "id": "s6",
        "title": "La Haine Turns 25 – And Is As Relevant As Ever",
        "publisher": "AnOther",
        "url": "https://www.anothermag.com/design-living/12574/la-haine-25-anniversary-mathieu-kassovitz-hubert-kounde-pierre-aim-interview-bfi"
      },
      {
        "id": "s7",
        "title": "La Haine",
        "publisher": "Minerva Pictures",
        "url": "https://www.minervapictures.com/film/la-haine/?lang=en"
      },
      {
        "id": "s8",
        "title": "La Haine, jusqu'ici tout va bien",
        "publisher": "Maison CF",
        "url": "https://maisoncf.fr/en/products/la-haine-gilles-favier-mathieu-kassovitz/"
      },
      {
        "id": "s9",
        "title": "Comment Mathieu Kassovitz a recruté les acteurs de La Haine",
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/archives/article/1995/06/01/comment-mathieu-kassovitz-a-recrute-les-acteurs-de-la-haine_3867777_1819218.html"
      }
    ],
    "questions": [
      {
        "id": "la-haine-geography",
        "area": "camera",
        "prompt": {
          "en": "Contrasting lens choices for urban spaces. Which approach would you test in a new production exercise?",
          "nb": "Kontrasterende objektivvalg for byrom. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Choix d'objectifs contrastés pour les espaces urbains. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Escolhas de objetivas contrastantes para espaços urbanos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose lenses solely by equipment availability",
              "nb": "Velg objektiver bare etter utstyrstilgang",
              "fr": "Choisir les objectifs uniquement selon disponibilité",
              "pt": "Escolher objetivas apenas pela disponibilidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare wide and longer lenses for distinct spatial relationships",
              "nb": "Sammenlign vide og lengre objektiver for ulike romlige forhold",
              "fr": "Comparer grand-angle et longues focales pour des relations spatiales distinctes",
              "pt": "Comparar grande angular e focais longas para relações espaciais distintas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use one focal length without considering geography",
              "nb": "Bruk én brennvidde uten å vurdere geografien",
              "fr": "Utiliser une seule focale sans considérer la géographie",
              "pt": "Usar uma focal sem considerar a geografia"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Contrasting lens choices for urban spaces. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare wide and longer lenses for distinct spatial relationships.",
          "nb": "Kontrasterende objektivvalg for byrom. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign vide og lengre objektiver for ulike romlige forhold.",
          "fr": "Choix d'objectifs contrastés pour les espaces urbains. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer grand-angle et longues focales pour des relations spatiales distinctes.",
          "pt": "Escolhas de objetivas contrastantes para espaços urbanos. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar grande angular e focais longas para relações espaciais distintas."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "la-haine-sound",
        "area": "sound",
        "prompt": {
          "en": "Environmental music and offscreen sound. Which approach would you test in a new production exercise?",
          "nb": "Miljømusikk og lyd utenfor bildet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Musique environnementale et son hors champ. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Música ambiental e som fora de campo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Use licensed source music to suggest space beyond the frame",
              "nb": "Bruk klarert kildemusikk til å antyde rom utenfor bildet",
              "fr": "Utiliser une musique autorisée pour suggérer l'espace hors champ",
              "pt": "Usar música autorizada para sugerir espaço fora do plano"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make all music equally loud in every location",
              "nb": "Gjør all musikk like høy på alle steder",
              "fr": "Mettre toute musique au même volume partout",
              "pt": "Tornar toda música igualmente alta em todos os locais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove environmental sound whenever music begins",
              "nb": "Fjern miljølyd hver gang musikk begynner",
              "fr": "Supprimer l'ambiance dès que la musique commence",
              "pt": "Eliminar ambiente sempre que a música começa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Environmental music and offscreen sound. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Use licensed source music to suggest space beyond the frame.",
          "nb": "Miljømusikk og lyd utenfor bildet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Bruk klarert kildemusikk til å antyde rom utenfor bildet.",
          "fr": "Musique environnementale et son hors champ. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Utiliser une musique autorisée pour suggérer l'espace hors champ.",
          "pt": "Música ambiental e som fora de campo. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Usar música autorizada para sugerir espaço fora do plano."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "la-haine-community",
        "area": "research",
        "prompt": {
          "en": "Local relationship during housing-estate production. Which approach would you test in a new production exercise?",
          "nb": "Lokale relasjoner under opptak i boligområdet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Relations locales pendant le tournage dans la cité. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Relações locais durante filmagem no bairro. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat residents as interchangeable background figures",
              "nb": "Behandle beboere som utskiftbare bakgrunnsfigurer",
              "fr": "Traiter les habitants comme figurants interchangeables",
              "pt": "Tratar moradores como figurantes intercambiáveis"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Record identifiable residents without informing them",
              "nb": "Film identifiserbare beboere uten å informere dem",
              "fr": "Filmer des habitants identifiables sans les informer",
              "pt": "Filmar moradores identificáveis sem os informar"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Consult residents and establish clear consent for participation",
              "nb": "Rådfør deg med beboere og etabler tydelig samtykke til deltakelse",
              "fr": "Consulter les habitants et établir un consentement clair",
              "pt": "Consultar moradores e estabelecer consentimento claro para participação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Local relationship during housing-estate production. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Consult residents and establish clear consent for participation.",
          "nb": "Lokale relasjoner under opptak i boligområdet. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Rådfør deg med beboere og etabler tydelig samtykke til deltakelse.",
          "fr": "Relations locales pendant le tournage dans la cité. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Consulter les habitants et établir un consentement clair.",
          "pt": "Relações locais durante filmagem no bairro. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Consultar moradores e estabelecer consentimento claro para participação."
        },
        "sourceIds": [
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_character_1997",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Historical locations, adaptation and retrospective structure",
      "nb": "Historiske steder, adaptasjon og retrospektiv struktur",
      "fr": "Lieux historiques, adaptation et structure rétrospective",
      "pt": "Locais históricos, adaptação e estrutura retrospetiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Mike van Diem over Karakter — Alleen het verhaaltje vertellen, verder niets",
        "publisher": "Filmkrant",
        "url": "https://filmkrant.nl/?p=30530"
      },
      {
        "id": "s1",
        "title": "Karakter",
        "publisher": "Netherlands Film Festival",
        "url": "https://www.filmfestival.nl/en/film/karakter-5"
      },
      {
        "id": "s2",
        "title": "Karakter",
        "publisher": "Eye Filmmuseum",
        "url": "https://www.eyefilm.nl/en/whats-on/karakter/732598"
      },
      {
        "id": "s3",
        "title": "Karakter",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/karakter"
      },
      {
        "id": "s4",
        "title": "Character",
        "publisher": "Flanders Image",
        "url": "https://www.flandersimage.com/titles/character"
      },
      {
        "id": "s5",
        "title": "Karakter (1997)",
        "publisher": "Netherlands Film Commission",
        "url": "https://filmcommission.nl/database/production/karakter/"
      },
      {
        "id": "s6",
        "title": "Oscar-winning films in which Wroclaw appears",
        "publisher": "City of Wroclaw",
        "url": "https://www.wroclaw.pl/dla-mieszkanca/wroclaw-w-filmach-nagrodzonych-oscarem"
      },
      {
        "id": "s7",
        "title": "1998 Academy Awards",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/oscars/ceremonies/1998/U--Z"
      },
      {
        "id": "s8",
        "title": "Karakter — 1997 Selection",
        "publisher": "La Semaine de la Critique",
        "url": "https://www.semainedelacritique.com/en/edition/1997/movie/karakter"
      },
      {
        "id": "s9",
        "title": "Camerimage 1997",
        "publisher": "EnergaCAMERIMAGE",
        "url": "https://archive.camerimage.pl/en/archiwum/kronika-nagrod-camerimage-1997/camerimage-1997/"
      }
    ],
    "questions": [
      {
        "id": "character-locations",
        "area": "research",
        "prompt": {
          "en": "Brick and port textures across historical locations. Which approach would you test in a new production exercise?",
          "nb": "Murstein- og havneteksturer på historiske steder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Textures de brique et de port dans les lieux historiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Texturas de tijolo e porto em locais históricos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Document matching architectural features across locations",
              "nb": "Dokumenter samsvarende arkitektoniske trekk på tvers av steder",
              "fr": "Documenter les caractéristiques architecturales communes entre lieux",
              "pt": "Documentar características arquitetónicas comuns entre locais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select locations without matching period details",
              "nb": "Velg steder uten å samordne tidsdetaljer",
              "fr": "Choisir les lieux sans harmoniser les détails d'époque",
              "pt": "Escolher locais sem harmonizar detalhes de época"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume all brick buildings belong to the same period",
              "nb": "Anta at alle mursteinsbygg tilhører samme periode",
              "fr": "Supposer que tous les bâtiments en brique datent de la même époque",
              "pt": "Supor que todos os edifícios de tijolo são da mesma época"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Brick and port textures across historical locations. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Document matching architectural features across locations.",
          "nb": "Murstein- og havneteksturer på historiske steder. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Dokumenter samsvarende arkitektoniske trekk på tvers av steder.",
          "fr": "Textures de brique et de port dans les lieux historiques. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Documenter les caractéristiques architecturales communes entre lieux.",
          "pt": "Texturas de tijolo e porto em locais históricos. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Documentar características arquitetónicas comuns entre locais."
        },
        "sourceIds": [
          "s6"
        ]
      },
      {
        "id": "character-adapt",
        "area": "research",
        "prompt": {
          "en": "Combination of two literary sources. Which approach would you test in a new production exercise?",
          "nb": "Kombinasjon av to litterære kilder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Combinaison de deux sources littéraires. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Combinação de duas fontes literárias. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Mix passages without tracking their origin",
              "nb": "Bland passasjer uten å spore opphavet",
              "fr": "Mélanger les passages sans suivre leur origine",
              "pt": "Misturar passagens sem registar origem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Retain all incidents from both sources regardless of function",
              "nb": "Behold alle hendelser fra begge kilder uansett funksjon",
              "fr": "Conserver tous les incidents des deux sources sans égard à leur fonction",
              "pt": "Manter todos os incidentes de ambas as fontes sem considerar função"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map contributions from each source to the adapted narrative",
              "nb": "Kartlegg bidrag fra hver kilde til den adapterte fortellingen",
              "fr": "Cartographier les apports de chaque source au récit adapté",
              "pt": "Mapear contribuições de cada fonte para narrativa adaptada"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Combination of two literary sources. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Map contributions from each source to the adapted narrative.",
          "nb": "Kombinasjon av to litterære kilder. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Kartlegg bidrag fra hver kilde til den adapterte fortellingen.",
          "fr": "Combinaison de deux sources littéraires. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Cartographier les apports de chaque source au récit adapté.",
          "pt": "Combinação de duas fontes literárias. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Mapear contribuições de cada fonte para narrativa adaptada."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "character-frame",
        "area": "editing",
        "prompt": {
          "en": "Retrospective interrogation narrative. Which approach would you test in a new production exercise?",
          "nb": "Retrospektiv avhørsfortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Récit rétrospectif d'interrogatoire. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narrativa retrospetiva de interrogatório. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all cues distinguishing present and past",
              "nb": "Fjern alle signaler som skiller nåtid og fortid",
              "fr": "Supprimer tous les repères entre présent et passé",
              "pt": "Eliminar todos os sinais que distinguem presente e passado"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test flashback transitions that change audience understanding",
              "nb": "Test tilbakeblikksoverganger som endrer publikums forståelse",
              "fr": "Tester des transitions rétrospectives modifiant la compréhension du public",
              "pt": "Testar transições retrospetivas que alterem compreensão do público"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make every flashback reveal identical information",
              "nb": "La alle tilbakeblikk avsløre identisk informasjon",
              "fr": "Faire révéler les mêmes informations par chaque retour en arrière",
              "pt": "Fazer cada flashback revelar informações idênticas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Retrospective interrogation narrative. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test flashback transitions that change audience understanding.",
          "nb": "Retrospektiv avhørsfortelling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test tilbakeblikksoverganger som endrer publikums forståelse.",
          "fr": "Récit rétrospectif d'interrogatoire. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester des transitions rétrospectives modifiant la compréhension du public.",
          "pt": "Narrativa retrospetiva de interrogatório. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar transições retrospetivas que alterem compreensão do público."
        },
        "sourceIds": [
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_rosetta_1999",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Body-camera choreography, labour and restrained realism",
      "nb": "Kroppskamera-koreografi, arbeid og nøktern realisme",
      "fr": "Chorégraphie du corps-caméra, travail et réalisme retenu",
      "pt": "Coreografia corpo-câmara, trabalho e realismo contido"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Rosetta",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/rosetta/"
      },
      {
        "id": "s1",
        "title": "Rosetta",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28056-rosetta"
      },
      {
        "id": "s2",
        "title": "Rosetta — BFI Southbank Programme Notes",
        "publisher": "British Film Institute",
        "url": "https://bfidatadigipres.github.io/big%20screen%20classics/2022/06/10/rosetta/"
      },
      {
        "id": "s3",
        "title": "Rosetta",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/rosetta"
      },
      {
        "id": "s4",
        "title": "Rosetta",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/film/131210/"
      },
      {
        "id": "s5",
        "title": "Rosetta",
        "publisher": "Cinergie",
        "url": "https://www.cinergie.be/film/rosetta"
      },
      {
        "id": "s6",
        "title": "Le corps-caméra. Rencontre avec Benoît Dervaux",
        "publisher": "Fonction:Cinéma",
        "url": "https://www.fonction-cinema.ch/agenda/detail/article/1724061881-le-corps-camera-rencontre-avec-benoit-dervaux"
      },
      {
        "id": "s7",
        "title": "Mr Benoît Dervaux, Cadreur",
        "publisher": "Métiers.be",
        "url": "https://metiers.siep.be/interviews/benoit-dervaux-cadreur/"
      },
      {
        "id": "s8",
        "title": "When less is more",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/culture/1999/nov/09/artsfeatures3"
      },
      {
        "id": "s9",
        "title": "Rosetta",
        "publisher": "CINEMATEK",
        "url": "https://cinematek.be/2025-11-27-19-00/rosetta"
      }
    ],
    "questions": [
      {
        "id": "rosetta-body",
        "area": "camera",
        "prompt": {
          "en": "Handheld camera within rehearsed staging. Which approach would you test in a new production exercise?",
          "nb": "Håndholdt kamera i innøvd iscenesettelse. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Caméra portée au sein d'une mise en scène répétée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Câmara à mão dentro de encenação ensaiada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Follow actors without planning space or obstacles",
              "nb": "Følg utøvere uten å planlegge rom eller hindringer",
              "fr": "Suivre les acteurs sans prévoir espace ni obstacles",
              "pt": "Seguir atores sem planear espaço ou obstáculos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Demand unobstructed frontal portraits for every action",
              "nb": "Krev uhindrede frontportretter ved alle handlinger",
              "fr": "Exiger des portraits frontaux dégagés pour chaque action",
              "pt": "Exigir retratos frontais desimpedidos em cada ação"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse safe camera movement together with the performer",
              "nb": "Øv trygg kamerabevegelse sammen med skuespilleren",
              "fr": "Répéter le déplacement sûr de la caméra avec l'interprète",
              "pt": "Ensaiar movimento seguro da câmara com intérprete"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Handheld camera within rehearsed staging. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Rehearse safe camera movement together with the performer.",
          "nb": "Håndholdt kamera i innøvd iscenesettelse. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Øv trygg kamerabevegelse sammen med skuespilleren.",
          "fr": "Caméra portée au sein d'une mise en scène répétée. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Répéter le déplacement sûr de la caméra avec l'interprète.",
          "pt": "Câmara à mão dentro de encenação ensaiada. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ensaiar movimento seguro da câmara com intérprete."
        },
        "sourceIds": [
          "s7"
        ]
      },
      {
        "id": "rosetta-labour",
        "area": "research",
        "prompt": {
          "en": "Work and economy as narrative context. Which approach would you test in a new production exercise?",
          "nb": "Arbeid og økonomi som fortellerkontekst. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Travail et économie comme contexte narratif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Trabalho e economia como contexto narrativo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat all employment situations as identical",
              "nb": "Behandle alle arbeidssituasjoner som identiske",
              "fr": "Traiter toutes les situations professionnelles comme identiques",
              "pt": "Tratar todas as situações laborais como idênticas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Research concrete workplace routines and practical choices",
              "nb": "Undersøk konkrete arbeidsrutiner og praktiske valg",
              "fr": "Étudier les routines de travail et choix concrets",
              "pt": "Pesquisar rotinas laborais e escolhas práticas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace workplace research with generic dialogue",
              "nb": "Erstatt arbeidsplassresearch med generisk dialog",
              "fr": "Remplacer la recherche du travail par un dialogue générique",
              "pt": "Substituir pesquisa laboral por diálogo genérico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Work and economy as narrative context. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Research concrete workplace routines and practical choices.",
          "nb": "Arbeid og økonomi som fortellerkontekst. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Undersøk konkrete arbeidsrutiner og praktiske valg.",
          "fr": "Travail et économie comme contexte narratif. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Étudier les routines de travail et choix concrets.",
          "pt": "Trabalho e economia como contexto narrativo. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Pesquisar rotinas laborais e escolhas práticas."
        },
        "sourceIds": [
          "s5"
        ]
      },
      {
        "id": "rosetta-positions",
        "area": "editing",
        "prompt": {
          "en": "Multiple camera positions within physical action. Which approach would you test in a new production exercise?",
          "nb": "Flere kameraposisjoner i fysisk handling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Plusieurs positions caméra dans l'action physique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Várias posições de câmara dentro da ação física. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare cuts from different rehearsed positions for bodily continuity",
              "nb": "Sammenlign klipp fra ulike innøvde posisjoner for kroppslig kontinuitet",
              "fr": "Comparer les coupes depuis différentes positions répétées pour la continuité corporelle",
              "pt": "Comparar cortes de posições ensaiadas para continuidade corporal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut away whenever a body obscures the view",
              "nb": "Klipp bort hver gang en kropp skjuler utsikten",
              "fr": "Couper dès qu'un corps masque la vue",
              "pt": "Cortar sempre que um corpo tapa a vista"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Combine incompatible movements without reviewing the edit",
              "nb": "Kombiner uforenlige bevegelser uten å gjennomgå klippen",
              "fr": "Combiner des mouvements incompatibles sans revoir le montage",
              "pt": "Combinar movimentos incompatíveis sem rever montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Multiple camera positions within physical action. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare cuts from different rehearsed positions for bodily continuity.",
          "nb": "Flere kameraposisjoner i fysisk handling. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign klipp fra ulike innøvde posisjoner for kroppslig kontinuitet.",
          "fr": "Plusieurs positions caméra dans l'action physique. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer les coupes depuis différentes positions répétées pour la continuité corporelle.",
          "pt": "Várias posições de câmara dentro da ação física. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar cortes de posições ensaiadas para continuidade corporal."
        },
        "sourceIds": [
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_child_2005",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Observed streets, rehearsal and mobile camera",
      "nb": "Observerte gater, prøvearbeid og mobilt kamera",
      "fr": "Rues observées, répétitions et caméra mobile",
      "pt": "Ruas observadas, ensaios e câmara móvel"
    },
    "sources": [
      {
        "id": "s0",
        "title": "L'Enfant",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/l-enfant/"
      },
      {
        "id": "s1",
        "title": "The Child",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/the-child/"
      },
      {
        "id": "s2",
        "title": "Jean-Pierre et Luc Dardenne",
        "publisher": "Les Films du Fleuve",
        "url": "https://lesfilmsdufleuve.be/les-freres-dardenne/"
      },
      {
        "id": "s3",
        "title": "Dardenne brothers' The Child hits Belgian screens",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/newsdetail/54787/"
      },
      {
        "id": "s4",
        "title": "Where to begin with the Dardenne brothers",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/where-begin-with-dardenne-brothers"
      },
      {
        "id": "s5",
        "title": "Acting for the Dardennes",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/2416-acting-for-the-dardennes"
      },
      {
        "id": "s6",
        "title": "L'Enfant",
        "publisher": "Viennale",
        "url": "https://www.viennale.at/en/films/enfant"
      },
      {
        "id": "s7",
        "title": "43rd New York Film Festival",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/nyff/43rd-new-york-film-festival/"
      },
      {
        "id": "s8",
        "title": "Jérémie Renier: interview for L'Enfant",
        "publisher": "AlloCiné",
        "url": "https://www.allocine.fr/article/fichearticle_gen_carticle=18377362.html"
      },
      {
        "id": "s9",
        "title": "Dardenne brothers: We felt the rhythm of the film was wrong",
        "publisher": "The Irish Times",
        "url": "https://www.irishtimes.com/culture/film/dardenne-brothers-we-felt-the-rhythm-of-the-film-was-wrong-1.2876481"
      }
    ],
    "questions": [
      {
        "id": "the-child-observe",
        "area": "research",
        "prompt": {
          "en": "Observation inspiring fictional characters. Which approach would you test in a new production exercise?",
          "nb": "Observasjon som inspirerer fiktive karakterer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Observation inspirant des personnages fictifs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Observação inspirando personagens fictícias. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Record private details without permission",
              "nb": "Registrer private detaljer uten tillatelse",
              "fr": "Enregistrer des détails privés sans autorisation",
              "pt": "Registar detalhes privados sem autorização"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop fictional circumstances from respectful public observation",
              "nb": "Utvikle fiktive omstendigheter fra respektfull offentlig observasjon",
              "fr": "Développer des situations fictives à partir d'observations publiques respectueuses",
              "pt": "Desenvolver situações fictícias a partir de observação pública respeitosa"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Invent a real person's private history from appearances",
              "nb": "Finn opp en virkelig persons private historie ut fra utseendet",
              "fr": "Inventer l'histoire privée d'une personne réelle selon son apparence",
              "pt": "Inventar história privada de pessoa real pela aparência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Observation inspiring fictional characters. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Develop fictional circumstances from respectful public observation.",
          "nb": "Observasjon som inspirerer fiktive karakterer. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Utvikle fiktive omstendigheter fra respektfull offentlig observasjon.",
          "fr": "Observation inspirant des personnages fictifs. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Développer des situations fictives à partir d'observations publiques respectueuses.",
          "pt": "Observação inspirando personagens fictícias. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Desenvolver situações fictícias a partir de observação pública respeitosa."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-child-rehearse",
        "area": "research",
        "prompt": {
          "en": "Extended rehearsal on actual sets. Which approach would you test in a new production exercise?",
          "nb": "Langvarig prøvearbeid på faktiske sett. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Répétitions prolongées sur les vrais décors. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ensaios prolongados nos cenários reais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Rehearse actor movement before technical camera decisions",
              "nb": "Øv skuespillerbevegelse før tekniske kameravalg",
              "fr": "Répéter les mouvements avant les décisions techniques de caméra",
              "pt": "Ensaiar movimentos antes de decisões técnicas de câmara"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Fix camera positions before performers explore the space",
              "nb": "Fastsett kameraposisjoner før utøverne utforsker rommet",
              "fr": "Fixer les positions caméra avant l'exploration des acteurs",
              "pt": "Fixar posições de câmara antes de atores explorarem espaço"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat rehearsal as dispensable whenever time is limited",
              "nb": "Behandle prøver som unødvendige når tiden er knapp",
              "fr": "Considérer les répétitions superflues quand le temps manque",
              "pt": "Considerar ensaios dispensáveis quando falta tempo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Extended rehearsal on actual sets. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Rehearse actor movement before technical camera decisions.",
          "nb": "Langvarig prøvearbeid på faktiske sett. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Øv skuespillerbevegelse før tekniske kameravalg.",
          "fr": "Répétitions prolongées sur les vrais décors. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Répéter les mouvements avant les décisions techniques de caméra.",
          "pt": "Ensaios prolongados nos cenários reais. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Ensaiar movimentos antes de decisões técnicas de câmara."
        },
        "sourceIds": [
          "s9"
        ]
      },
      {
        "id": "the-child-camera",
        "area": "camera",
        "prompt": {
          "en": "Camera as another participant in the scene. Which approach would you test in a new production exercise?",
          "nb": "Kameraet som en annen deltaker i scenen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Caméra comme autre participant à la scène. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Câmara como outro participante na cena. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep identical distance regardless of dramatic action",
              "nb": "Hold identisk avstand uansett dramatisk handling",
              "fr": "Garder une distance identique malgré l'action dramatique",
              "pt": "Manter distância idêntica apesar da ação dramática"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore performers' agreed physical boundaries",
              "nb": "Ignorer utøvernes avtalte fysiske grenser",
              "fr": "Ignorer les limites physiques convenues des interprètes",
              "pt": "Ignorar limites físicos acordados dos intérpretes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test motivated camera proximity within the rehearsed action",
              "nb": "Test motivert kameranærhet i den innøvde handlingen",
              "fr": "Tester une proximité caméra motivée dans l'action répétée",
              "pt": "Testar proximidade motivada da câmara na ação ensaiada"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Camera as another participant in the scene. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test motivated camera proximity within the rehearsed action.",
          "nb": "Kameraet som en annen deltaker i scenen. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test motivert kameranærhet i den innøvde handlingen.",
          "fr": "Caméra comme autre participant à la scène. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester une proximité caméra motivée dans l'action répétée.",
          "pt": "Câmara como outro participante na cena. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar proximidade motivada da câmara na ação ensaiada."
        },
        "sourceIds": [
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_brand_new_testament_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Fairytale episodes, symmetrical framing and color systems",
      "nb": "Eventyrepisoder, symmetriske utsnitt og fargesystemer",
      "fr": "Épisodes de conte, cadrage symétrique et systèmes de couleur",
      "pt": "Episódios de conto, enquadramento simétrico e sistemas de cor"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Brand New Testament press kit",
        "publisher": "Unifrance",
        "url": "https://medias.unifrance.org/medias/159/76/150687/presse/the-brand-new-testament-presskit-english.pdf"
      },
      {
        "id": "s1",
        "title": "The Brand New Testament — Christophe Beaucarne interview",
        "publisher": "Belgian Society of Cinematographers",
        "url": "https://www.sbcine.be/?p=6277"
      },
      {
        "id": "s2",
        "title": "Jaco van Dormael • Director",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/293162/"
      },
      {
        "id": "s3",
        "title": "The Brand New Testament",
        "publisher": "Film Fund Luxembourg",
        "url": "https://filmfund.lu/en/catalogue/film/the-brand-new-testament/"
      },
      {
        "id": "s4",
        "title": "The Brand New Testament",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/the-brand-new-testament/"
      },
      {
        "id": "s5",
        "title": "The Brand New Testament",
        "publisher": "Flanders Image",
        "url": "https://www.flandersimage.com/titles/the-brand-new-testament"
      },
      {
        "id": "s6",
        "title": "9 Foreign Language Films Advance in Oscar Race",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/news/9-foreign-language-films-advance-oscarr-race-1"
      },
      {
        "id": "s7",
        "title": "Sylvie Olivé elected European Production Designer 2015",
        "publisher": "Association des Décorateurs de Cinéma",
        "url": "https://www.adcine.com/news/sylvie-olive-elue-european-production-designer-2015"
      },
      {
        "id": "s8",
        "title": "The Brand New Testament",
        "publisher": "New Zealand International Film Festival",
        "url": "https://www.nziff.co.nz/2015/archive/the-brand-new-testament/"
      },
      {
        "id": "s9",
        "title": "Interview with Jaco van Dormael on The Brand New Testament",
        "publisher": "epd Film",
        "url": "https://www.epd-film.de/meldungen/2015/interview-mit-jaco-van-dormael-zu-seinen-film-das-brandneue-testament"
      }
    ],
    "questions": [
      {
        "id": "the-brand-new-testament-symmetry",
        "area": "camera",
        "prompt": {
          "en": "Front-facing symmetry and child viewpoint. Which approach would you test in a new production exercise?",
          "nb": "Frontal symmetri og barneperspektiv. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Symétrie frontale et regard enfantin. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Simetria frontal e perspetiva infantil. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test centered compositions from a child's visual height",
              "nb": "Test sentrerte komposisjoner fra barnets synshøyde",
              "fr": "Tester des compositions centrées à hauteur du regard enfantin",
              "pt": "Testar composições centradas à altura do olhar infantil"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use adult eye height regardless of viewpoint",
              "nb": "Bruk voksnes synshøyde uansett perspektiv",
              "fr": "Utiliser une hauteur adulte quel que soit le regard",
              "pt": "Usar altura adulta independentemente da perspetiva"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Apply symmetry without considering character placement",
              "nb": "Bruk symmetri uten å vurdere karakterplassering",
              "fr": "Appliquer la symétrie sans considérer la place des personnages",
              "pt": "Aplicar simetria sem considerar posição das personagens"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Front-facing symmetry and child viewpoint. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test centered compositions from a child's visual height.",
          "nb": "Frontal symmetri og barneperspektiv. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test sentrerte komposisjoner fra barnets synshøyde.",
          "fr": "Symétrie frontale et regard enfantin. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester des compositions centrées à hauteur du regard enfantin.",
          "pt": "Simetria frontal e perspetiva infantil. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar composições centradas à altura do olhar infantil."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "the-brand-new-testament-palette",
        "area": "camera",
        "prompt": {
          "en": "Character-specific color and mobile light. Which approach would you test in a new production exercise?",
          "nb": "Karakterspesifikk farge og mobilt lys. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Couleurs par personnage et lumière mobile. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cores por personagem e luz móvel. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assign unrelated colors randomly to each shot",
              "nb": "Tildel tilfeldige urelaterte farger til hvert opptak",
              "fr": "Attribuer des couleurs sans rapport au hasard à chaque plan",
              "pt": "Atribuir cores desconexas ao acaso a cada plano"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Grade all characters with exactly the same palette",
              "nb": "Fargekorriger alle karakterer med nøyaktig samme palett",
              "fr": "Étalonner tous les personnages avec la même palette",
              "pt": "Graduar todas as personagens com exatamente a mesma paleta"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop individual palettes and test transitions between them",
              "nb": "Utvikle individuelle paletter og test overgangene mellom dem",
              "fr": "Développer des palettes individuelles et tester leurs transitions",
              "pt": "Desenvolver paletas individuais e testar transições entre elas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Character-specific color and mobile light. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Develop individual palettes and test transitions between them.",
          "nb": "Karakterspesifikk farge og mobilt lys. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Utvikle individuelle paletter og test overgangene mellom dem.",
          "fr": "Couleurs par personnage et lumière mobile. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Développer des palettes individuelles et tester leurs transitions.",
          "pt": "Cores por personagem e luz móvel. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Desenvolver paletas individuais e testar transições entre elas."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "the-brand-new-testament-nested",
        "area": "editing",
        "prompt": {
          "en": "Nested episodic structure and refined rhythm. Which approach would you test in a new production exercise?",
          "nb": "Innvevd episodestruktur og raffinert rytme. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Structure épisodique imbriquée et rythme affiné. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Estrutura episódica encaixada e ritmo refinado. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore rhythm after assembling the planned sequence",
              "nb": "Ignorer rytmen etter sammenstilling av planlagt sekvens",
              "fr": "Ignorer le rythme après assemblage de la séquence prévue",
              "pt": "Ignorar ritmo após montar sequência planeada"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare small timing changes at episode transitions",
              "nb": "Sammenlign små timingendringer ved episodeoverganger",
              "fr": "Comparer de petits changements de rythme aux transitions",
              "pt": "Comparar pequenas mudanças de ritmo nas transições"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use fixed transition lengths for every episode",
              "nb": "Bruk faste overgangslengder for alle episoder",
              "fr": "Utiliser des durées de transition fixes pour chaque épisode",
              "pt": "Usar durações fixas de transição em cada episódio"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nested episodic structure and refined rhythm. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare small timing changes at episode transitions.",
          "nb": "Innvevd episodestruktur og raffinert rytme. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign små timingendringer ved episodeoverganger.",
          "fr": "Structure épisodique imbriquée et rythme affiné. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer de petits changements de rythme aux transitions.",
          "pt": "Estrutura episódica encaixada e ritmo refinado. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar pequenas mudanças de ritmo nas transições."
        },
        "sourceIds": [
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_in_the_name_of_the_father_1993",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Historical adaptation, legal drama and family performance",
      "nb": "Historisk adaptasjon, rettsdrama og familiespill",
      "fr": "Adaptation historique, drame judiciaire et jeu familial",
      "pt": "Adaptação histórica, drama judicial e atuação familiar"
    },
    "sources": [
      {
        "id": "s0",
        "title": "In the Name of the Father (1993)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/87147aca-1354-58dd-b620-af74a93ab4da/in-the-name-of-the-father"
      },
      {
        "id": "s1",
        "title": "10 great films about the Troubles",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-films-about-troubles"
      },
      {
        "id": "s2",
        "title": "In the Name of the Father",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/name-father"
      },
      {
        "id": "s3",
        "title": "In the Name of the Father",
        "publisher": "Festival Premiers Plans d'Angers",
        "url": "https://www.premiersplans.org/en/film/in-the-name-of-the-father"
      },
      {
        "id": "s4",
        "title": "1994 Academy Awards",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/oscars/ceremonies/1994/P?qt-honorees=1"
      },
      {
        "id": "s5",
        "title": "1994 Film Awards results",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/awards/film/?award-year=1994"
      }
    ],
    "questions": [
      {
        "id": "in-the-name-of-the-father-history",
        "area": "research",
        "prompt": {
          "en": "Dramatization of documented wrongful convictions. Which approach would you test in a new production exercise?",
          "nb": "Dramatisering av dokumenterte uriktige domfellelser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Dramatisation de condamnations injustifiées documentées. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Dramatização de condenações injustas documentadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Present composite scenes as verbatim historical records",
              "nb": "Presenter sammensatte scener som ordrette historiske kilder",
              "fr": "Présenter des scènes composites comme archives littérales",
              "pt": "Apresentar cenas compostas como registos históricos literais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore disputed details in the adaptation notes",
              "nb": "Ignorer omstridte detaljer i adaptasjonsnotatene",
              "fr": "Ignorer les détails contestés dans les notes d'adaptation",
              "pt": "Ignorar detalhes contestados nas notas de adaptação"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Separate verified legal events from dramatic inventions",
              "nb": "Skill dokumenterte rettshendelser fra dramatiske oppdiktninger",
              "fr": "Distinguer les événements judiciaires vérifiés des inventions dramatiques",
              "pt": "Distinguir acontecimentos judiciais verificados de invenções dramáticas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dramatization of documented wrongful convictions. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Separate verified legal events from dramatic inventions.",
          "nb": "Dramatisering av dokumenterte uriktige domfellelser. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Skill dokumenterte rettshendelser fra dramatiske oppdiktninger.",
          "fr": "Dramatisation de condamnations injustifiées documentées. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Distinguer les événements judiciaires vérifiés des inventions dramatiques.",
          "pt": "Dramatização de condenações injustas documentadas. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Distinguir acontecimentos judiciais verificados de invenções dramáticas."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "in-the-name-of-the-father-pair",
        "area": "camera",
        "prompt": {
          "en": "Father-son relationship within prison scenes. Which approach would you test in a new production exercise?",
          "nb": "Far–sønn-forhold i fengselsscener. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Relation père-fils dans les scènes de prison. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Relação pai-filho nas cenas de prisão. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Exclude all reactions from the listening character",
              "nb": "Utelat alle reaksjoner fra den lyttende karakteren",
              "fr": "Exclure toutes les réactions du personnage qui écoute",
              "pt": "Excluir todas as reações da personagem que escuta"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test changing interpersonal distance within a shared confined set",
              "nb": "Test skiftende mellommenneskelig avstand i et felles avgrenset sett",
              "fr": "Tester la distance interpersonnelle changeante dans un décor confiné commun",
              "pt": "Testar distância interpessoal variável num cenário confinado comum"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical framing for every stage of the relationship",
              "nb": "Bruk identisk utsnitt i alle faser av forholdet",
              "fr": "Utiliser le même cadre à chaque étape de la relation",
              "pt": "Usar enquadramento idêntico em cada fase da relação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Father-son relationship within prison scenes. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Test changing interpersonal distance within a shared confined set.",
          "nb": "Far–sønn-forhold i fengselsscener. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Test skiftende mellommenneskelig avstand i et felles avgrenset sett.",
          "fr": "Relation père-fils dans les scènes de prison. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Tester la distance interpersonnelle changeante dans un décor confiné commun.",
          "pt": "Relação pai-filho nas cenas de prisão. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Testar distância interpessoal variável num cenário confinado comum."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "in-the-name-of-the-father-legal",
        "area": "editing",
        "prompt": {
          "en": "Expanded dramatic role of the lawyer. Which approach would you test in a new production exercise?",
          "nb": "Utvidet dramatisk rolle for advokaten. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Rôle dramatique élargi de l'avocate. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Papel dramático ampliado da advogada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare edited narrative clarity with documented attribution",
              "nb": "Sammenlign klippet fortellerklarhet med dokumentert ansvarsfordeling",
              "fr": "Comparer clarté narrative du montage et attribution documentée",
              "pt": "Comparar clareza narrativa da montagem com atribuição documentada"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Attribute every historical contribution to one fictionalized person",
              "nb": "Tilskriv alle historiske bidrag én fiksjonalisert person",
              "fr": "Attribuer chaque contribution historique à une seule personne fictionnalisée",
              "pt": "Atribuir toda contribuição histórica a uma pessoa ficcionalizada"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all acknowledgement of narrative compression",
              "nb": "Fjern all omtale av narrativ komprimering",
              "fr": "Supprimer toute mention de la compression narrative",
              "pt": "Eliminar toda menção de compressão narrativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Expanded dramatic role of the lawyer. The cited dossier documents this aspect. In an original scene, compare the result of this choice with the alternatives: Compare edited narrative clarity with documented attribution.",
          "nb": "Utvidet dramatisk rolle for advokaten. Kildedokumentasjonen beskriver dette aspektet. Sammenlign resultatet av dette valget med alternativene i en original scene: Sammenlign klippet fortellerklarhet med dokumentert ansvarsfordeling.",
          "fr": "Rôle dramatique élargi de l'avocate. Le dossier cité documente cet aspect. Dans une scène originale, comparer ce choix aux alternatives : Comparer clarté narrative du montage et attribution documentée.",
          "pt": "Papel dramático ampliado da advogada. O dossiê citado documenta este aspeto. Numa cena original, comparar esta escolha com as alternativas: Comparar clareza narrativa da montagem com atribuição documentada."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_out_of_the_past_1947",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Noir shadows, retrospective narrative and understated performance",
      "nb": "Noirskygger, retrospektiv fortelling og nøkternt spill",
      "fr": "Ombres du film noir, récit rétrospectif et jeu retenu",
      "pt": "Sombras noir, narrativa retrospetiva e atuação contida"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Out of the Past",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/25288-OUT-OF-THE-PAST"
      },
      {
        "id": "s1",
        "title": "Far from Home: Three Noirs by Jacques Tourneur",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/9137-far-from-home-three-noirs-by-jacques-tourneur"
      },
      {
        "id": "s2",
        "title": "Out of the Past (1947)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/e41020a5-6a3f-5d9e-b95a-22e63a358ed1/out-of-the-past"
      },
      {
        "id": "s3",
        "title": "Complete National Film Registry Listing",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/programs/national-film-preservation-board/film-registry/complete-national-film-registry-listing/"
      }
    ],
    "questions": [
      {
        "id": "out-of-the-past-shadows",
        "area": "camera",
        "prompt": {
          "en": "Controlled shadows in monochrome photography. Which approach would you test in a new production exercise?",
          "nb": "Kontrollerte skygger i svart-hvitt-foto. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ombres contrôlées en photographie monochrome. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Sombras controladas na fotografia monocromática. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test shadow placement against the actor's changing position",
              "nb": "Test skyggeplassering mot skuespillerens skiftende posisjon",
              "fr": "Tester la position des ombres selon les déplacements de l'acteur",
              "pt": "Testar posição das sombras conforme deslocações do ator"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce every interior to an equally dark silhouette",
              "nb": "Reduser alle interiører til like mørke silhuetter",
              "fr": "Réduire tous les intérieurs à des silhouettes également sombres",
              "pt": "Reduzir todos os interiores a silhuetas igualmente escuras"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use flat lighting without examining the dramatic space",
              "nb": "Bruk flatt lys uten å undersøke det dramatiske rommet",
              "fr": "Utiliser un éclairage plat sans examiner l'espace dramatique",
              "pt": "Usar luz plana sem examinar espaço dramático"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Controlled shadows in monochrome photography. In an original scene, compare the effect of this choice against the alternatives: Test shadow placement against the actor's changing position.",
          "nb": "Kontrollerte skygger i svart-hvitt-foto. I en original scene, sammenlign effekten av dette valget med alternativene: Test skyggeplassering mot skuespillerens skiftende posisjon.",
          "fr": "Ombres contrôlées en photographie monochrome. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Tester la position des ombres selon les déplacements de l'acteur.",
          "pt": "Sombras controladas na fotografia monocromática. Numa cena original, comparar o efeito desta escolha com as alternativas: Testar posição das sombras conforme deslocações do ator."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "out-of-the-past-memory",
        "area": "editing",
        "prompt": {
          "en": "Nonchronological private-eye narrative. Which approach would you test in a new production exercise?",
          "nb": "Ikke-kronologisk detektivfortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Récit policier non chronologique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narrativa policial não cronológica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal all past events before the first present-day scene",
              "nb": "Avslør alle tidligere hendelser før første nåtidsscene",
              "fr": "Révéler tout le passé avant la première scène au présent",
              "pt": "Revelar todo o passado antes da primeira cena no presente"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Repeat the same information in every flashback",
              "nb": "Gjenta samme informasjon i hvert tilbakeblikk",
              "fr": "Répéter la même information dans chaque flashback",
              "pt": "Repetir a mesma informação em cada flashback"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Place a flashback where it changes the meaning of an earlier clue",
              "nb": "Plasser et tilbakeblikk der det endrer betydningen av et tidligere spor",
              "fr": "Placer un retour en arrière qui modifie le sens d'un indice antérieur",
              "pt": "Colocar um flashback que altere o sentido de um indício anterior"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nonchronological private-eye narrative. In an original scene, compare the effect of this choice against the alternatives: Place a flashback where it changes the meaning of an earlier clue.",
          "nb": "Ikke-kronologisk detektivfortelling. I en original scene, sammenlign effekten av dette valget med alternativene: Plasser et tilbakeblikk der det endrer betydningen av et tidligere spor.",
          "fr": "Récit policier non chronologique. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Placer un retour en arrière qui modifie le sens d'un indice antérieur.",
          "pt": "Narrativa policial não cronológica. Numa cena original, comparar o efeito desta escolha com as alternativas: Colocar um flashback que altere o sentido de um indício anterior."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "out-of-the-past-delivery",
        "area": "sound",
        "prompt": {
          "en": "Layered dialogue and delayed delivery. Which approach would you test in a new production exercise?",
          "nb": "Lagdelt dialog og forsinket replikkføring. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Dialogue à plusieurs niveaux et diction retardée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Diálogo em camadas e dicção retardada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Add narration that explains every implied motive",
              "nb": "Legg til fortellerstemme som forklarer alle underforståtte motiver",
              "fr": "Ajouter une narration expliquant chaque motif implicite",
              "pt": "Adicionar narração que explique cada motivo implícito"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record alternate pauses to test subtext without additional exposition",
              "nb": "Ta opp alternative pauser for å teste undertekst uten ekstra forklaring",
              "fr": "Enregistrer plusieurs pauses pour tester le sous-texte sans exposition supplémentaire",
              "pt": "Gravar pausas alternativas para testar subtexto sem exposição adicional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Eliminate all silence between lines",
              "nb": "Fjern all stillhet mellom replikkene",
              "fr": "Éliminer tout silence entre les répliques",
              "pt": "Eliminar todo silêncio entre falas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Layered dialogue and delayed delivery. In an original scene, compare the effect of this choice against the alternatives: Record alternate pauses to test subtext without additional exposition.",
          "nb": "Lagdelt dialog og forsinket replikkføring. I en original scene, sammenlign effekten av dette valget med alternativene: Ta opp alternative pauser for å teste undertekst uten ekstra forklaring.",
          "fr": "Dialogue à plusieurs niveaux et diction retardée. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Enregistrer plusieurs pauses pour tester le sous-texte sans exposition supplémentaire.",
          "pt": "Diálogo em camadas e dicção retardada. Numa cena original, comparar o efeito desta escolha com as alternativas: Gravar pausas alternativas para testar subtexto sem exposição adicional."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_band_of_outsiders_1964",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Playful genre adaptation, performance rhythm and sound",
      "nb": "Leken sjangeradaptasjon, spillerytme og lyd",
      "fr": "Adaptation ludique du genre, rythme du jeu et son",
      "pt": "Adaptação lúdica de género, ritmo da atuação e som"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Band of Outsiders",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/291-band-of-outsiders"
      },
      {
        "id": "s1",
        "title": "Bande à part",
        "publisher": "La Cinémathèque française",
        "url": "https://www.cinematheque.fr/film/48838.html"
      },
      {
        "id": "s2",
        "title": "Bande à part (1964)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/3db2a35f-aa01-5b9e-a6d8-2ab5a148a5bc/bande-a-part"
      },
      {
        "id": "s3",
        "title": "Jean-Luc Godard. Bande à part (Band of Outsiders). 1964",
        "publisher": "Museum of Modern Art",
        "url": "https://www.moma.org/collection/works/302538"
      }
    ],
    "questions": [
      {
        "id": "band-of-outsiders-detour",
        "area": "editing",
        "prompt": {
          "en": "Playful departures from classical plot economy. Which approach would you test in a new production exercise?",
          "nb": "Lekne avstikkere fra klassisk fortellerøkonomi. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Digressions ludiques hors de l'économie narrative classique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Desvios lúdicos da economia narrativa clássica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every digression regardless of character development",
              "nb": "Fjern alle avstikkere uansett karakterutvikling",
              "fr": "Supprimer chaque digression malgré l'évolution des personnages",
              "pt": "Eliminar cada desvio apesar da evolução das personagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Insert arbitrary unrelated scenes to increase running time",
              "nb": "Sett inn vilkårlige urelaterte scener for å øke spilletiden",
              "fr": "Insérer des scènes arbitraires pour allonger la durée",
              "pt": "Inserir cenas arbitrárias para aumentar duração"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test whether a digression reveals character relationships through behavior",
              "nb": "Test om en avstikker avdekker karakterrelasjoner gjennom atferd",
              "fr": "Tester si une digression révèle les relations par le comportement",
              "pt": "Testar se um desvio revela relações através do comportamento"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Playful departures from classical plot economy. In an original scene, compare the effect of this choice against the alternatives: Test whether a digression reveals character relationships through behavior.",
          "nb": "Lekne avstikkere fra klassisk fortellerøkonomi. I en original scene, sammenlign effekten av dette valget med alternativene: Test om en avstikker avdekker karakterrelasjoner gjennom atferd.",
          "fr": "Digressions ludiques hors de l'économie narrative classique. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Tester si une digression révèle les relations par le comportement.",
          "pt": "Desvios lúdicos da economia narrativa clássica. Numa cena original, comparar o efeito desta escolha com as alternativas: Testar se um desvio revela relações através do comportamento."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "band-of-outsiders-adapt",
        "area": "research",
        "prompt": {
          "en": "Literary source reworked into a New Wave film. Which approach would you test in a new production exercise?",
          "nb": "Litterær kilde omarbeidet til nybølgefilm. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Source littéraire retravaillée en film de la Nouvelle Vague. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Fonte literária reformulada em filme da Nouvelle Vague. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove genre context before writing the adaptation",
              "nb": "Fjern sjangerkontekst før adaptasjonen skrives",
              "fr": "Supprimer le contexte de genre avant l'adaptation",
              "pt": "Eliminar contexto de género antes da adaptação"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Identify conventions to preserve and conventions to playfully transform",
              "nb": "Identifiser konvensjoner som skal bevares og konvensjoner som lekent kan forvandles",
              "fr": "Identifier les conventions à préserver et celles à transformer librement",
              "pt": "Identificar convenções a preservar e convenções a transformar ludicamente"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Copy all source scenes without considering film rhythm",
              "nb": "Kopier alle kildescener uten å vurdere filmrytmen",
              "fr": "Copier toutes les scènes sources sans considérer le rythme",
              "pt": "Copiar todas as cenas fonte sem considerar ritmo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Literary source reworked into a New Wave film. In an original scene, compare the effect of this choice against the alternatives: Identify conventions to preserve and conventions to playfully transform.",
          "nb": "Litterær kilde omarbeidet til nybølgefilm. I en original scene, sammenlign effekten av dette valget med alternativene: Identifiser konvensjoner som skal bevares og konvensjoner som lekent kan forvandles.",
          "fr": "Source littéraire retravaillée en film de la Nouvelle Vague. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Identifier les conventions à préserver et celles à transformer librement.",
          "pt": "Fonte literária reformulada em filme da Nouvelle Vague. Numa cena original, comparar o efeito desta escolha com as alternativas: Identificar convenções a preservar e convenções a transformar ludicamente."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "band-of-outsiders-narration",
        "area": "sound",
        "prompt": {
          "en": "Narration and musical collaboration. Which approach would you test in a new production exercise?",
          "nb": "Fortellerstemme og musikalsk samarbeid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Narration et collaboration musicale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Narração e colaboração musical. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare original narration and musical pauses that complement visible action",
              "nb": "Sammenlign original fortellerstemme og musikkpauser som utfyller synlig handling",
              "fr": "Comparer narration originale et pauses musicales complétant l'action visible",
              "pt": "Comparar narração original e pausas musicais que complementem ação visível"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Describe every visible movement in the narration",
              "nb": "Beskriv alle synlige bevegelser i fortellerstemmen",
              "fr": "Décrire chaque mouvement visible dans la narration",
              "pt": "Descrever cada movimento visível na narração"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Fill every silent interval with continuous music",
              "nb": "Fyll alle stille intervaller med kontinuerlig musikk",
              "fr": "Remplir chaque intervalle silencieux de musique continue",
              "pt": "Preencher cada intervalo silencioso com música contínua"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Narration and musical collaboration. In an original scene, compare the effect of this choice against the alternatives: Compare original narration and musical pauses that complement visible action.",
          "nb": "Fortellerstemme og musikalsk samarbeid. I en original scene, sammenlign effekten av dette valget med alternativene: Sammenlign original fortellerstemme og musikkpauser som utfyller synlig handling.",
          "fr": "Narration et collaboration musicale. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Comparer narration originale et pauses musicales complétant l'action visible.",
          "pt": "Narração e colaboração musical. Numa cena original, comparar o efeito desta escolha com as alternativas: Comparar narração original e pausas musicais que complementem ação visível."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_lawrence_of_arabia_1962",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Large-format landscapes, graphic transitions and logistics",
      "nb": "Storformatlandskap, grafiske overganger og logistikk",
      "fr": "Paysages grand format, transitions graphiques et logistique",
      "pt": "Paisagens em grande formato, transições gráficas e logística"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Lawrence of Arabia",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/23993-LAWRENCE-OF-ARABIA"
      },
      {
        "id": "s1",
        "title": "Lawrence of Arabia: credits and production materials",
        "publisher": "British Film Institute",
        "url": "https://old.bfi.org.uk/lean/material.php?theme=1&title=lawrence&type=Credits"
      },
      {
        "id": "s2",
        "title": "10 great films shot in 70mm",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-films-shot-70mm"
      },
      {
        "id": "s3",
        "title": "The 35th Academy Awards",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/oscars/ceremonies/1963"
      }
    ],
    "questions": [
      {
        "id": "lawrence-of-arabia-scale",
        "area": "camera",
        "prompt": {
          "en": "Large-format desert landscape photography. Which approach would you test in a new production exercise?",
          "nb": "Storformatfotografi av ørkenlandskap. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Photographie grand format du désert. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Fotografia de deserto em grande formato. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore atmospheric conditions during landscape tests",
              "nb": "Ignorer atmosfæriske forhold under landskapstester",
              "fr": "Ignorer les conditions atmosphériques lors des essais",
              "pt": "Ignorar condições atmosféricas nos testes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test distant silhouettes against the horizon at different times of day",
              "nb": "Test fjerne silhuetter mot horisonten på ulike tider av dagen",
              "fr": "Tester les silhouettes lointaines sur l'horizon à diverses heures",
              "pt": "Testar silhuetas distantes contra horizonte em diferentes horas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Frame every location as a tight portrait",
              "nb": "Komponer alle steder som tette portretter",
              "fr": "Cadrer chaque lieu en portrait serré",
              "pt": "Enquadrar cada local como retrato apertado"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Large-format desert landscape photography. In an original scene, compare the effect of this choice against the alternatives: Test distant silhouettes against the horizon at different times of day.",
          "nb": "Storformatfotografi av ørkenlandskap. I en original scene, sammenlign effekten av dette valget med alternativene: Test fjerne silhuetter mot horisonten på ulike tider av dagen.",
          "fr": "Photographie grand format du désert. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Tester les silhouettes lointaines sur l'horizon à diverses heures.",
          "pt": "Fotografia de deserto em grande formato. Numa cena original, comparar o efeito desta escolha com as alternativas: Testar silhuetas distantes contra horizonte em diferentes horas."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "lawrence-of-arabia-match",
        "area": "editing",
        "prompt": {
          "en": "Graphic match cut between contrasting images. Which approach would you test in a new production exercise?",
          "nb": "Grafisk matchklipp mellom kontrasterende bilder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Raccord graphique entre images contrastées. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Corte gráfico entre imagens contrastantes. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Design two original shots linked by shape and contrasting scale",
              "nb": "Utform to originale opptak knyttet sammen av form og kontrasterende skala",
              "fr": "Concevoir deux plans originaux liés par la forme et une échelle contrastée",
              "pt": "Conceber dois planos originais ligados por forma e escala contrastante"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Match unrelated images solely by duration",
              "nb": "Koble urelaterte bilder bare etter varighet",
              "fr": "Raccorder des images sans rapport uniquement par durée",
              "pt": "Ligar imagens desconexas apenas pela duração"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Add an explanatory title between each visual transition",
              "nb": "Legg inn forklarende tekst mellom alle visuelle overganger",
              "fr": "Ajouter un carton explicatif entre chaque transition visuelle",
              "pt": "Adicionar letreiro explicativo entre transições visuais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Graphic match cut between contrasting images. In an original scene, compare the effect of this choice against the alternatives: Design two original shots linked by shape and contrasting scale.",
          "nb": "Grafisk matchklipp mellom kontrasterende bilder. I en original scene, sammenlign effekten av dette valget med alternativene: Utform to originale opptak knyttet sammen av form og kontrasterende skala.",
          "fr": "Raccord graphique entre images contrastées. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Concevoir deux plans originaux liés par la forme et une échelle contrastée.",
          "pt": "Corte gráfico entre imagens contrastantes. Numa cena original, comparar o efeito desta escolha com as alternativas: Conceber dois planos originais ligados por forma e escala contrastante."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "lawrence-of-arabia-logistics",
        "area": "research",
        "prompt": {
          "en": "International location and studio organization. Which approach would you test in a new production exercise?",
          "nb": "Internasjonal steds- og studioorganisering. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Organisation internationale des lieux et studios. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Organização internacional de locais e estúdios. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume remote sites provide the same facilities as studios",
              "nb": "Anta at avsides steder har samme fasiliteter som studioer",
              "fr": "Supposer que les sites isolés offrent les mêmes moyens que les studios",
              "pt": "Supor que locais remotos oferecem os mesmos meios que estúdios"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Schedule complex outdoor scenes without weather reserves",
              "nb": "Planlegg krevende utescener uten værreserve",
              "fr": "Planifier des scènes extérieures complexes sans marge météo",
              "pt": "Planear cenas exteriores complexas sem margem climática"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Coordinate transport, water, weather windows and crew welfare before scheduling",
              "nb": "Samordne transport, vann, værvinduer og teamvelferd før opptaksplanlegging",
              "fr": "Coordonner transport, eau, météo et bien-être des équipes avant le planning",
              "pt": "Coordenar transporte, água, clima e bem-estar da equipa antes do calendário"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "International location and studio organization. In an original scene, compare the effect of this choice against the alternatives: Coordinate transport, water, weather windows and crew welfare before scheduling.",
          "nb": "Internasjonal steds- og studioorganisering. I en original scene, sammenlign effekten av dette valget med alternativene: Samordne transport, vann, værvinduer og teamvelferd før opptaksplanlegging.",
          "fr": "Organisation internationale des lieux et studios. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Coordonner transport, eau, météo et bien-être des équipes avant le planning.",
          "pt": "Organização internacional de locais e estúdios. Numa cena original, comparar o efeito desta escolha com as alternativas: Coordenar transporte, água, clima e bem-estar da equipa antes do calendário."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_breakfast_at_tiffany_s_1961",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Literary adaptation, urban locations and musical identity",
      "nb": "Litterær adaptasjon, bylokasjoner og musikalsk identitet",
      "fr": "Adaptation littéraire, décors urbains et identité musicale",
      "pt": "Adaptação literária, locais urbanos e identidade musical"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Breakfast at Tiffany's",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/22674-BREAKFAST-ATTIFFANYS"
      },
      {
        "id": "s1",
        "title": "Breakfast at Tiffany's (1961)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/aecc4cb7-a9e7-5db6-9028-ac98ae07f1fd/breakfast-at-tiffanys"
      },
      {
        "id": "s2",
        "title": "Brief Descriptions and Expanded Essays of National Film Registry Titles",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"
      },
      {
        "id": "s3",
        "title": "The 34th Academy Awards",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/oscars/ceremonies/1962"
      }
    ],
    "questions": [
      {
        "id": "breakfast-at-tiffany-s-adapt",
        "area": "research",
        "prompt": {
          "en": "Changes from novella to screen narrative. Which approach would you test in a new production exercise?",
          "nb": "Endringer fra novelle til filmfortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Changements de la nouvelle au récit filmique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Mudanças da novela para narrativa cinematográfica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Document how a changed ending affects earlier character choices",
              "nb": "Dokumenter hvordan en endret slutt påvirker tidligere karaktervalg",
              "fr": "Documenter comment une fin modifiée affecte les choix antérieurs",
              "pt": "Documentar como um final alterado afeta escolhas anteriores"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Change the ending without reviewing the preceding scenes",
              "nb": "Endre slutten uten å gjennomgå foregående scener",
              "fr": "Modifier la fin sans revoir les scènes précédentes",
              "pt": "Alterar o final sem rever cenas anteriores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat adaptation changes as facts about the source text",
              "nb": "Behandle adaptasjonsendringer som fakta om kildeteksten",
              "fr": "Traiter les changements comme des faits du texte source",
              "pt": "Tratar alterações como factos do texto fonte"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Changes from novella to screen narrative. In an original scene, compare the effect of this choice against the alternatives: Document how a changed ending affects earlier character choices.",
          "nb": "Endringer fra novelle til filmfortelling. I en original scene, sammenlign effekten av dette valget med alternativene: Dokumenter hvordan en endret slutt påvirker tidligere karaktervalg.",
          "fr": "Changements de la nouvelle au récit filmique. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Documenter comment une fin modifiée affecte les choix antérieurs.",
          "pt": "Mudanças da novela para narrativa cinematográfica. Numa cena original, comparar o efeito desta escolha com as alternativas: Documentar como um final alterado afeta escolhas anteriores."
        },
        "sourceIds": [
          "s2"
        ]
      },
      {
        "id": "breakfast-at-tiffany-s-city",
        "area": "camera",
        "prompt": {
          "en": "New York locations and studio interiors. Which approach would you test in a new production exercise?",
          "nb": "New York-lokasjoner og studiointeriører. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lieux new-yorkais et intérieurs de studio. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Locais de Nova Iorque e interiores de estúdio. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Design studio interiors without checking location references",
              "nb": "Utform studiointeriører uten å sjekke stedsreferanser",
              "fr": "Concevoir les intérieurs sans vérifier les références des lieux",
              "pt": "Conceber interiores sem verificar referências dos locais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore the direction of daylight across connected shots",
              "nb": "Ignorer dagslysretningen mellom sammenhengende opptak",
              "fr": "Ignorer la direction du jour entre plans raccordés",
              "pt": "Ignorar direção da luz entre planos consecutivos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Match window light, street orientation and set details across units",
              "nb": "Samordne vinduslys, gateorientering og scenografidetaljer mellom enheter",
              "fr": "Raccorder lumière des fenêtres, orientation des rues et détails des décors",
              "pt": "Combinar luz de janelas, orientação das ruas e detalhes dos cenários"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "New York locations and studio interiors. In an original scene, compare the effect of this choice against the alternatives: Match window light, street orientation and set details across units.",
          "nb": "New York-lokasjoner og studiointeriører. I en original scene, sammenlign effekten av dette valget med alternativene: Samordne vinduslys, gateorientering og scenografidetaljer mellom enheter.",
          "fr": "Lieux new-yorkais et intérieurs de studio. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Raccorder lumière des fenêtres, orientation des rues et détails des décors.",
          "pt": "Locais de Nova Iorque e interiores de estúdio. Numa cena original, comparar o efeito desta escolha com as alternativas: Combinar luz de janelas, orientação das ruas e detalhes dos cenários."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "breakfast-at-tiffany-s-theme",
        "area": "sound",
        "prompt": {
          "en": "Original song and score as musical identity. Which approach would you test in a new production exercise?",
          "nb": "Original sang og filmmusikk som musikalsk identitet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Chanson originale et musique comme identité sonore. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Canção original e banda sonora como identidade musical. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Give every scene an unrelated musical theme",
              "nb": "Gi alle scener et urelatert musikktema",
              "fr": "Donner à chaque scène un thème musical sans rapport",
              "pt": "Dar a cada cena tema musical desconexo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compose a short original motif and test contrasting instrumental versions",
              "nb": "Komponer et kort originalmotiv og test kontrasterende instrumentalversjoner",
              "fr": "Composer un motif original bref et tester des versions instrumentales contrastées",
              "pt": "Compor motivo original breve e testar versões instrumentais contrastantes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reuse the existing film song without clearing rights",
              "nb": "Gjenbruk filmens eksisterende sang uten å klarere rettigheter",
              "fr": "Réutiliser la chanson du film sans autorisation",
              "pt": "Reutilizar canção do filme sem autorização"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Original song and score as musical identity. In an original scene, compare the effect of this choice against the alternatives: Compose a short original motif and test contrasting instrumental versions.",
          "nb": "Original sang og filmmusikk som musikalsk identitet. I en original scene, sammenlign effekten av dette valget med alternativene: Komponer et kort originalmotiv og test kontrasterende instrumentalversjoner.",
          "fr": "Chanson originale et musique comme identité sonore. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Composer un motif original bref et tester des versions instrumentales contrastées.",
          "pt": "Canção original e banda sonora como identidade musical. Numa cena original, comparar o efeito desta escolha com as alternativas: Compor motivo original breve e testar versões instrumentais contrastantes."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_frankenstein_1931",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Expressionist studio design, makeup and sound",
      "nb": "Ekspresjonistisk studioscenografi, sminke og lyd",
      "fr": "Décors expressionnistes de studio, maquillage et son",
      "pt": "Cenografia expressionista de estúdio, maquilhagem e som"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Frankenstein (1931)",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Catalog/moviedetails/3925"
      },
      {
        "id": "s1",
        "title": "10 great horror films of the 1930s",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-horror-films-1930s"
      },
      {
        "id": "s2",
        "title": "Where to begin with the Universal horror cycle",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/where-begin-universal-horror-cycle"
      },
      {
        "id": "s3",
        "title": "Frankenstein (1931)",
        "publisher": "AFI Silver Theatre and Cultural Center",
        "url": "https://silver.afi.com/movies/detail/0100000350/"
      },
      {
        "id": "s4",
        "title": "Complete National Film Registry Listing",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/programs/national-film-preservation-board/film-registry/complete-national-film-registry-listing/"
      }
    ],
    "questions": [
      {
        "id": "frankenstein-design",
        "area": "camera",
        "prompt": {
          "en": "Moving camera and expressionist design. Which approach would you test in a new production exercise?",
          "nb": "Bevegelig kamera og ekspresjonistisk scenografi. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Caméra mobile et décors expressionnistes. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Câmara móvel e cenografia expressionista. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Rehearse camera movement through a stylized set using safe inert props",
              "nb": "Øv kamerabevegelser gjennom et stilisert sett med trygge, inaktive rekvisitter",
              "fr": "Répéter les mouvements de caméra dans un décor stylisé avec des accessoires inertes et sûrs",
              "pt": "Ensaiar movimentos de câmara num cenário estilizado com adereços inertes e seguros"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Light every surface evenly regardless of dramatic geometry",
              "nb": "Lyssett alle flater jevnt uansett dramatisk geometri",
              "fr": "Éclairer toutes les surfaces uniformément sans considérer la géométrie dramatique",
              "pt": "Iluminar todas as superfícies uniformemente sem considerar a geometria dramática"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Plan camera paths without checking the physical set",
              "nb": "Planlegg kameraruter uten å kontrollere det fysiske settet",
              "fr": "Planifier les déplacements de caméra sans examiner le décor réel",
              "pt": "Planear percursos de câmara sem verificar o cenário físico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Moving camera and expressionist design. In an original scene, compare the effect of this choice against the alternatives: Rehearse camera movement through a stylized set using safe inert props.",
          "nb": "Bevegelig kamera og ekspresjonistisk scenografi. I en original scene, sammenlign effekten av dette valget med alternativene: Øv kamerabevegelser gjennom et stilisert sett med trygge, inaktive rekvisitter.",
          "fr": "Caméra mobile et décors expressionnistes. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Répéter les mouvements de caméra dans un décor stylisé avec des accessoires inertes et sûrs.",
          "pt": "Câmara móvel e cenografia expressionista. Numa cena original, comparar o efeito desta escolha com as alternativas: Ensaiar movimentos de câmara num cenário estilizado com adereços inertes e seguros."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "frankenstein-makeup",
        "area": "research",
        "prompt": {
          "en": "Makeup and physical interpretation as a combined character system. Which approach would you test in a new production exercise?",
          "nb": "Sminke og fysisk tolkning som et samlet karaktersystem. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Maquillage et interprétation physique comme système de personnage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Maquilhagem e interpretação física como sistema de personagem. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose makeup that prevents the performer from expressing emotion",
              "nb": "Velg sminke som hindrer utøveren i å uttrykke følelser",
              "fr": "Choisir un maquillage empêchant l'interprète d'exprimer des émotions",
              "pt": "Escolher maquilhagem que impeça o intérprete de expressar emoções"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the design without consulting the performer",
              "nb": "Godkjenn designet uten å rådføre deg med utøveren",
              "fr": "Approuver le design sans consulter l'interprète",
              "pt": "Aprovar o design sem consultar o intérprete"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a comfortable makeup design together with gesture and facial expression",
              "nb": "Test en komfortabel sminkedesign sammen med gester og ansiktsuttrykk",
              "fr": "Tester un maquillage confortable avec les gestes et expressions du visage",
              "pt": "Testar maquilhagem confortável com gestos e expressões faciais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Makeup and physical interpretation as a combined character system. In an original scene, compare the effect of this choice against the alternatives: Test a comfortable makeup design together with gesture and facial expression.",
          "nb": "Sminke og fysisk tolkning som et samlet karaktersystem. I en original scene, sammenlign effekten av dette valget med alternativene: Test en komfortabel sminkedesign sammen med gester og ansiktsuttrykk.",
          "fr": "Maquillage et interprétation physique comme système de personnage. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Tester un maquillage confortable avec les gestes et expressions du visage.",
          "pt": "Maquilhagem e interpretação física como sistema de personagem. Numa cena original, comparar o efeito desta escolha com as alternativas: Testar maquilhagem confortável com gestos e expressões faciais."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "frankenstein-sound",
        "area": "sound",
        "prompt": {
          "en": "Early studio sound and laboratory apparatus. Which approach would you test in a new production exercise?",
          "nb": "Tidlig studiolyd og laboratorierekvisitter. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Son de studio des débuts et accessoires de laboratoire. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Som de estúdio inicial e adereços de laboratório. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Add effects without checking dialogue intelligibility",
              "nb": "Legg til effekter uten å kontrollere dialogens tydelighet",
              "fr": "Ajouter les effets sans vérifier l'intelligibilité des dialogues",
              "pt": "Adicionar efeitos sem verificar inteligibilidade do diálogo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create safe original Foley and compare its rhythm with the performer's actions",
              "nb": "Lag trygg original Foley og sammenlign rytmen med utøverens handlinger",
              "fr": "Créer des bruitages originaux sûrs et comparer leur rythme aux gestes de l'interprète",
              "pt": "Criar efeitos Foley originais seguros e comparar ritmo com ações do intérprete"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use one continuous sound effect at the same level",
              "nb": "Bruk én kontinuerlig lydeffekt på samme lydnivå",
              "fr": "Utiliser un seul effet sonore continu au même niveau",
              "pt": "Usar um único efeito sonoro contínuo ao mesmo nível"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Early studio sound and laboratory apparatus. In an original scene, compare the effect of this choice against the alternatives: Create safe original Foley and compare its rhythm with the performer's actions.",
          "nb": "Tidlig studiolyd og laboratorierekvisitter. I en original scene, sammenlign effekten av dette valget med alternativene: Lag trygg original Foley og sammenlign rytmen med utøverens handlinger.",
          "fr": "Son de studio des débuts et accessoires de laboratoire. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Créer des bruitages originaux sûrs et comparer leur rythme aux gestes de l'interprète.",
          "pt": "Som de estúdio inicial e adereços de laboratório. Numa cena original, comparar o efeito desta escolha com as alternativas: Criar efeitos Foley originais seguros e comparar ritmo com ações do intérprete."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_broken_circle_breakdown_2012",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Nonlinear family drama, stage adaptation and bluegrass performance",
      "nb": "Ikke-lineært familiedrama, teateradaptasjon og bluegrassfremføring",
      "fr": "Drame familial non linéaire, adaptation théâtrale et bluegrass",
      "pt": "Drama familiar não linear, adaptação teatral e atuação bluegrass"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Broken Circle Breakdown",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/the-broken-circle-breakdown/"
      },
      {
        "id": "s1",
        "title": "The Broken Circle Breakdown",
        "publisher": "Flanders Image",
        "url": "https://www.flandersimage.com/titles/the-broken-circle-breakdown"
      },
      {
        "id": "s2",
        "title": "The Broken Circle Breakdown",
        "publisher": "Belgian Society of Cinematographers",
        "url": "https://www.sbcine.be/?p=5652"
      },
      {
        "id": "s3",
        "title": "Film of the week: The Broken Circle Breakdown",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-broken-circle-breakdown"
      }
    ],
    "questions": [
      {
        "id": "the-broken-circle-breakdown-adapt",
        "area": "research",
        "prompt": {
          "en": "Rewriting theatrical material for a fragmented screenplay. Which approach would you test in a new production exercise?",
          "nb": "Omskriving av teatermateriale til et fragmentert manus. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Réécriture d'un matériau théâtral en scénario fragmenté. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Reescrita de material teatral para guião fragmentado. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep every theatrical monologue unchanged regardless of cinematic rhythm",
              "nb": "Behold hver teatermonolog uendret uansett filmrytme",
              "fr": "Conserver chaque monologue théâtral sans égard au rythme filmique",
              "pt": "Manter cada monólogo teatral sem considerar o ritmo cinematográfico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Remove all temporal markers to make the film difficult to follow",
              "nb": "Fjern alle tidsmarkører for å gjøre filmen vanskelig å følge",
              "fr": "Supprimer tous les repères temporels pour rendre le film difficile à suivre",
              "pt": "Eliminar marcas temporais para tornar o filme difícil de seguir"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Turn selected spoken memories into original playable scenes with clear temporal anchors",
              "nb": "Gjør utvalgte fortalte minner til originale spillbare scener med tydelige tidsmarkører",
              "fr": "Transformer des souvenirs racontés en scènes originales jouables avec des repères temporels clairs",
              "pt": "Transformar memórias narradas em cenas originais representáveis com marcas temporais claras"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Rewriting theatrical material for a fragmented screenplay. In an original scene, compare the effect of this choice against the alternatives: Turn selected spoken memories into original playable scenes with clear temporal anchors.",
          "nb": "Omskriving av teatermateriale til et fragmentert manus. I en original scene, sammenlign effekten av dette valget med alternativene: Gjør utvalgte fortalte minner til originale spillbare scener med tydelige tidsmarkører.",
          "fr": "Réécriture d'un matériau théâtral en scénario fragmenté. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Transformer des souvenirs racontés en scènes originales jouables avec des repères temporels clairs.",
          "pt": "Reescrita de material teatral para guião fragmentado. Numa cena original, comparar o efeito desta escolha com as alternativas: Transformar memórias narradas em cenas originais representáveis com marcas temporais claras."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "the-broken-circle-breakdown-memory",
        "area": "editing",
        "prompt": {
          "en": "Nonlinear grief and bluegrass structure. Which approach would you test in a new production exercise?",
          "nb": "Ikke-lineær sorg- og bluegrassstruktur. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Structure non linéaire du deuil et du bluegrass. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Estrutura não linear de luto e bluegrass. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use identical emotional intensity for every time period",
              "nb": "Bruk identisk følelsesintensitet i alle tidsperioder",
              "fr": "Employer une intensité émotionnelle identique à chaque époque",
              "pt": "Usar intensidade emocional idêntica em todos os períodos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare chronological and emotionally associative edits of the same original scenes",
              "nb": "Sammenlign kronologisk og følelsesassosiativ klipp av de samme originalscenene",
              "fr": "Comparer montages chronologiques et associatifs des mêmes scènes originales",
              "pt": "Comparar montagens cronológicas e emocionalmente associativas das mesmas cenas originais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Shuffle the scenes randomly without tracking character development",
              "nb": "Bland scenene tilfeldig uten å følge karakterutviklingen",
              "fr": "Mélanger les scènes au hasard sans suivre l'évolution des personnages",
              "pt": "Misturar cenas ao acaso sem acompanhar a evolução das personagens"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nonlinear grief and bluegrass structure. In an original scene, compare the effect of this choice against the alternatives: Compare chronological and emotionally associative edits of the same original scenes.",
          "nb": "Ikke-lineær sorg- og bluegrassstruktur. I en original scene, sammenlign effekten av dette valget med alternativene: Sammenlign kronologisk og følelsesassosiativ klipp av de samme originalscenene.",
          "fr": "Structure non linéaire du deuil et du bluegrass. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Comparer montages chronologiques et associatifs des mêmes scènes originales.",
          "pt": "Estrutura não linear de luto e bluegrass. Numa cena original, comparar o efeito desta escolha com as alternativas: Comparar montagens cronológicas e emocionalmente associativas das mesmas cenas originais."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "the-broken-circle-breakdown-music",
        "area": "sound",
        "prompt": {
          "en": "Bluegrass ensemble and credited sound collaboration. Which approach would you test in a new production exercise?",
          "nb": "Bluegrassensemble og dokumentert lydsamarbeid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ensemble bluegrass et collaboration sonore créditée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Grupo bluegrass e colaboração sonora creditada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Rehearse a cleared or original song with musicians and test dialogue and instrument balance",
              "nb": "Øv en klarert eller original låt med musikere og test balansen mellom dialog og instrumenter",
              "fr": "Répéter une chanson autorisée ou originale avec les musiciens et tester l'équilibre des dialogues et instruments",
              "pt": "Ensaiar uma canção autorizada ou original com músicos e testar equilíbrio entre diálogo e instrumentos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a generic soundtrack without considering the musicians on screen",
              "nb": "Bruk et generisk lydspor uten å vurdere musikerne i bildet",
              "fr": "Utiliser une bande sonore générique sans considérer les musiciens à l'écran",
              "pt": "Usar banda sonora genérica sem considerar músicos no ecrã"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose all songs after the final edit without checking rights",
              "nb": "Velg alle låter etter sluttklipp uten å sjekke rettigheter",
              "fr": "Choisir toutes les chansons après le montage final sans vérifier les droits",
              "pt": "Escolher todas as canções após montagem final sem verificar direitos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Bluegrass ensemble and credited sound collaboration. In an original scene, compare the effect of this choice against the alternatives: Rehearse a cleared or original song with musicians and test dialogue and instrument balance.",
          "nb": "Bluegrassensemble og dokumentert lydsamarbeid. I en original scene, sammenlign effekten av dette valget med alternativene: Øv en klarert eller original låt med musikere og test balansen mellom dialog og instrumenter.",
          "fr": "Ensemble bluegrass et collaboration sonore créditée. Dans une scène originale, comparer l'effet de ce choix aux alternatives : Répéter une chanson autorisée ou originale avec les musiciens et tester l'équilibre des dialogues et instruments.",
          "pt": "Grupo bluegrass e colaboração sonora creditada. Numa cena original, comparar o efeito desta escolha com as alternativas: Ensaiar uma canção autorizada ou original com músicos e testar equilíbrio entre diálogo e instrumentos."
        },
        "sourceIds": [
          "s1"
        ]
      }
    ]
  },
  ...coreCompletionSourceWorkshops
] as const satisfies readonly SourceBackedCaseWorkshop[];
