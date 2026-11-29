import type { SourceBackedCaseWorkshop } from "./scenarioProductionSourceWorkshops.js";
import { worldCinemaSourceWorkshopsPartThree } from "./scenarioProductionSourceWorkshopsWorldCinemaPartThree.js";

export const worldCinemaSourceWorkshopsPartTwo = [
  {
    "scenarioId": "scenario_leviathan_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Northern landscape, constructed spaces and literary adaptation",
      "nb": "Nordlig landskap, konstruerte miljøer og litterær adaptasjon",
      "fr": "Paysage nordique, décors construits et adaptation littéraire",
      "pt": "Paisagem nórdica, cenários construídos e adaptação literária"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Leviathan",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/leviathan/"
      },
      {
        "id": "s1",
        "title": "A Little Person Against the Government Machine: Andrey Zvyagintsev on Leviathan",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/88764-a-little-person-against-the-government-machine-andrey-zvyagintsev-on-leviathan/"
      },
      {
        "id": "s2",
        "title": "Interview with Russian Production Designer Andrey Ponkratov",
        "publisher": "Australian Production Design Guild",
        "url": "https://apdg.org.au/2018/07/interview-with-russian-production-designer-andrey-ponkratov"
      },
      {
        "id": "s4",
        "title": "Leviathan review: Andrey Zvyagintsev gives us a worm's-eye view of Russian monsters",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/leviathan-review-andrey-zvyagintsev-gives-us-worms-eye-view-russian-monsters"
      },
      {
        "id": "s5",
        "title": "Leviathan Director on His Dark Look at Russia",
        "publisher": "TheWrap",
        "url": "https://www.thewrap.com/leviathan-director-on-his-dark-look-at-russia-were-not-moving-forward-were-walking-in-circles/"
      },
      {
        "id": "s7",
        "title": "Andrey Zvyagintsev: Leviathan grew on the shore of the Barents Sea",
        "publisher": "Rossiyskaya Gazeta",
        "url": "https://rg.ru/2014/07/10/dz-site.html"
      }
    ],
    "questions": [
      {
        "id": "leviathan-landscape",
        "area": "camera",
        "prompt": {
          "en": "The film’s visual preparation and northern landscape connect domestic space to institutional power. Which approach would you choose in a new production exercise?",
          "nb": "Filmens visuelle forberedelser og nordlige landskap knytter hjemmet til institusjonell makt. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La préparation visuelle et le paysage nordique relient le foyer au pouvoir institutionnel. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A preparação visual e a paisagem nórdica ligam o lar ao poder institucional. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare landscape framing with intimate domestic compositions",
              "nb": "Sammenlign landskapsutsnitt med intime hjemmekomposisjoner",
              "fr": "Comparer cadres paysagers et compositions domestiques intimes",
              "pt": "Comparar enquadramentos de paisagem e composições domésticas íntimas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the same shot scale for every dramatic situation",
              "nb": "Bruk samme bildestørrelse i enhver dramatisk situasjon",
              "fr": "Utiliser la même échelle pour chaque situation dramatique",
              "pt": "Usar a mesma escala em todas as situações dramáticas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select landscapes without considering the narrative",
              "nb": "Velg landskap uten å vurdere fortellingen",
              "fr": "Choisir les paysages sans considérer le récit",
              "pt": "Escolher paisagens sem considerar a narrativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film’s visual preparation and northern landscape connect domestic space to institutional power. In a new exercise, test this approach: Compare landscape framing with intimate domestic compositions.",
          "nb": "Filmens visuelle forberedelser og nordlige landskap knytter hjemmet til institusjonell makt. Prøv denne tilnærmingen i en ny øvelse: Sammenlign landskapsutsnitt med intime hjemmekomposisjoner.",
          "fr": "La préparation visuelle et le paysage nordique relient le foyer au pouvoir institutionnel. Dans un nouvel exercice, tester cette approche : Comparer cadres paysagers et compositions domestiques intimes.",
          "pt": "A preparação visual e a paisagem nórdica ligam o lar ao poder institucional. Num novo exercício, testar esta abordagem: Comparar enquadramentos de paisagem e composições domésticas íntimas."
        },
        "sourceIds": [
          "s1",
          "s4"
        ]
      },
      {
        "id": "leviathan-design",
        "area": "research",
        "prompt": {
          "en": "Ponkratov describes a constructed family home and fabricated landscape elements. Which approach would you choose in a new production exercise?",
          "nb": "Ponkratov beskriver et bygget familiehjem og fremstilte landskapselementer. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Ponkratov décrit une maison familiale construite et des éléments paysagers fabriqués. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Ponkratov descreve uma casa familiar construída e elementos paisagísticos fabricados. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Design each element without considering the surrounding terrain",
              "nb": "Utform hvert element uten å vurdere terrenget rundt",
              "fr": "Concevoir chaque élément sans considérer le terrain",
              "pt": "Conceber cada elemento sem considerar o terreno"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop scale models and assess sightlines before building",
              "nb": "Utvikle skalamodeller og vurder siktlinjer før bygging",
              "fr": "Développer des maquettes et vérifier les axes avant construction",
              "pt": "Desenvolver maquetes e avaliar linhas de visão antes da construção"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume constructed scenery is authentic historical evidence",
              "nb": "Anta at bygde kulisser er autentiske historiske bevis",
              "fr": "Supposer que les décors construits sont des preuves historiques",
              "pt": "Supor que cenários construídos são provas históricas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ponkratov describes a constructed family home and fabricated landscape elements. In a new exercise, test this approach: Develop scale models and assess sightlines before building.",
          "nb": "Ponkratov beskriver et bygget familiehjem og fremstilte landskapselementer. Prøv denne tilnærmingen i en ny øvelse: Utvikle skalamodeller og vurder siktlinjer før bygging.",
          "fr": "Ponkratov décrit une maison familiale construite et des éléments paysagers fabriqués. Dans un nouvel exercice, tester cette approche : Développer des maquettes et vérifier les axes avant construction.",
          "pt": "Ponkratov descreve uma casa familiar construída e elementos paisagísticos fabricados. Num novo exercício, testar esta abordagem: Desenvolver maquetes e avaliar linhas de visão antes da construção."
        },
        "sourceIds": [
          "s2",
          "s7"
        ]
      },
      {
        "id": "leviathan-adapt",
        "area": "research",
        "prompt": {
          "en": "The screenplay combines several literary and contemporary sources into a local fictional drama. Which approach would you choose in a new production exercise?",
          "nb": "Manuset kombinerer flere litterære og samtidige kilder til et lokalt fiktivt drama. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le scénario combine plusieurs sources littéraires et contemporaines dans un drame local fictif. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O argumento combina fontes literárias e contemporâneas num drama local ficcional. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Present the fictional screenplay as a single factual account",
              "nb": "Presenter det fiktive manuset som én faktisk beretning",
              "fr": "Présenter le scénario fictif comme un seul récit factuel",
              "pt": "Apresentar o argumento ficcional como um único relato factual"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy every source plot without adapting the setting",
              "nb": "Kopier alle kildehandlingene uten å tilpasse miljøet",
              "fr": "Copier chaque intrigue sans adapter le cadre",
              "pt": "Copiar cada enredo sem adaptar o ambiente"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map which themes and conflicts each source contributes",
              "nb": "Kartlegg hvilke temaer og konflikter hver kilde bidrar med",
              "fr": "Cartographier les thèmes et conflits apportés par chaque source",
              "pt": "Mapear temas e conflitos que cada fonte acrescenta"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The screenplay combines several literary and contemporary sources into a local fictional drama. In a new exercise, test this approach: Map which themes and conflicts each source contributes.",
          "nb": "Manuset kombinerer flere litterære og samtidige kilder til et lokalt fiktivt drama. Prøv denne tilnærmingen i en ny øvelse: Kartlegg hvilke temaer og konflikter hver kilde bidrar med.",
          "fr": "Le scénario combine plusieurs sources littéraires et contemporaines dans un drame local fictif. Dans un nouvel exercice, tester cette approche : Cartographier les thèmes et conflits apportés par chaque source.",
          "pt": "O argumento combina fontes literárias e contemporâneas num drama local ficcional. Num novo exercício, testar esta abordagem: Mapear temas e conflitos que cada fonte acrescenta."
        },
        "sourceIds": [
          "s5",
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Deep-focus tableaux, handmade perspective and recurring motifs",
      "nb": "Dypfokustabåer, håndlaget perspektiv og gjentatte motiver",
      "fr": "Tableaux en profondeur, perspective artisanale et motifs récurrents",
      "pt": "Tableaux em profundidade, perspetiva artesanal e motivos recorrentes"
    },
    "sources": [
      {
        "id": "s4",
        "title": "Nordisk Film & TV Fond Backs Palme, Putin, Purge, Pigeon And Egyptian Revolution",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/nordisk-film-and-tv-fond-backs-palme-putin-purge-pigeon-and-egyptian-revolution"
      },
      {
        "id": "s5",
        "title": "Roy Andersson: Films that are universal and timeless",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/262571/"
      },
      {
        "id": "s6",
        "title": "Film of the week: A Pigeon Sat on a Branch Reflecting on Existence",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-pigeon-sat-branch-reflecting-existence"
      },
      {
        "id": "s7",
        "title": "Roy Andersson: I'm trying to show what it's like to be human",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2014/aug/28/roy-andersson-pigeon-sat-branch-reflecting-existence"
      },
      {
        "id": "s8",
        "title": "A Pigeon Sat on a Branch Reflecting on Existence – An Interview with Cinematographer István Borbás",
        "publisher": "4:3",
        "url": "https://fourthreefilm.com/2015/06/a-pigeon-sat-on-a-branch-reflecting-on-existence-an-interview-with-cinematographer-istvan-borbas/"
      }
    ],
    "questions": [
      {
        "id": "pigeon-tableau",
        "area": "camera",
        "prompt": {
          "en": "The Studio 24 method uses deep focus, fixed framing and carefully coordinated set design. Which approach would you choose in a new production exercise?",
          "nb": "Studio 24-metoden bruker dypfokus, fast utsnitt og nøye samordnet scenografi. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La méthode Studio 24 utilise profondeur de champ, cadre fixe et décor coordonné. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O método Studio 24 usa profundidade de campo, quadro fixo e cenografia coordenada. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Stage foreground and background actions in one sustained frame",
              "nb": "Iscenesett forgrunns- og bakgrunnshandling i ett vedvarende utsnitt",
              "fr": "Mettre en scène avant-plan et arrière-plan dans un cadre prolongé",
              "pt": "Encenar ações de primeiro plano e fundo num quadro prolongado"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut to a close-up for each minor movement",
              "nb": "Klipp til nærbilde ved hver liten bevegelse",
              "fr": "Couper vers un gros plan à chaque petit mouvement",
              "pt": "Cortar para grande plano a cada pequeno movimento"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Blur all background action before evaluating the scene",
              "nb": "Gjør all bakgrunnshandling uskarp før scenen vurderes",
              "fr": "Flouter toute action en arrière-plan avant évaluation",
              "pt": "Desfocar toda ação de fundo antes da avaliação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The Studio 24 method uses deep focus, fixed framing and carefully coordinated set design. In a new exercise, test this approach: Stage foreground and background actions in one sustained frame.",
          "nb": "Studio 24-metoden bruker dypfokus, fast utsnitt og nøye samordnet scenografi. Prøv denne tilnærmingen i en ny øvelse: Iscenesett forgrunns- og bakgrunnshandling i ett vedvarende utsnitt.",
          "fr": "La méthode Studio 24 utilise profondeur de champ, cadre fixe et décor coordonné. Dans un nouvel exercice, tester cette approche : Mettre en scène avant-plan et arrière-plan dans un cadre prolongé.",
          "pt": "O método Studio 24 usa profundidade de campo, quadro fixo e cenografia coordenada. Num novo exercício, testar esta abordagem: Encenar ações de primeiro plano e fundo num quadro prolongado."
        },
        "sourceIds": [
          "s5",
          "s8"
        ]
      },
      {
        "id": "pigeon-perspective",
        "area": "research",
        "prompt": {
          "en": "The studio accounts describe handmade trompe-l’oeil environments coordinated with the lens. Which approach would you choose in a new production exercise?",
          "nb": "Studiokildene beskriver håndlagde illusjonsmiljøer samordnet med objektivet. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent des trompe-l’œil artisanaux coordonnés avec l’objectif. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "As fontes descrevem ambientes de ilusão artesanais coordenados com a objetiva. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Design perspective without testing the intended lens",
              "nb": "Utform perspektivet uten å prøve planlagt objektiv",
              "fr": "Concevoir la perspective sans tester l’objectif prévu",
              "pt": "Conceber perspetiva sem testar a objetiva prevista"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a painted miniature extension from a fixed viewing position",
              "nb": "Prøv en malt miniatyrutvidelse fra en fast synsposisjon",
              "fr": "Tester une extension miniature peinte depuis un point fixe",
              "pt": "Testar extensão miniatura pintada a partir de um ponto fixo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume the illusion works from every camera position",
              "nb": "Anta at illusjonen virker fra alle kameraposisjoner",
              "fr": "Supposer que l’illusion fonctionne depuis chaque position",
              "pt": "Supor que a ilusão funciona de todas as posições"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The studio accounts describe handmade trompe-l’oeil environments coordinated with the lens. In a new exercise, test this approach: Test a painted miniature extension from a fixed viewing position.",
          "nb": "Studiokildene beskriver håndlagde illusjonsmiljøer samordnet med objektivet. Prøv denne tilnærmingen i en ny øvelse: Prøv en malt miniatyrutvidelse fra en fast synsposisjon.",
          "fr": "Les sources décrivent des trompe-l’œil artisanaux coordonnés avec l’objectif. Dans un nouvel exercice, tester cette approche : Tester une extension miniature peinte depuis un point fixe.",
          "pt": "As fontes descrevem ambientes de ilusão artesanais coordenados com a objetiva. Num novo exercício, testar esta abordagem: Testar extensão miniatura pintada a partir de um ponto fixo."
        },
        "sourceIds": [
          "s7",
          "s8"
        ]
      },
      {
        "id": "pigeon-motifs",
        "area": "sound",
        "prompt": {
          "en": "Recurring phrases and tunes connect the film’s discrete vignettes. Which approach would you choose in a new production exercise?",
          "nb": "Gjentatte fraser og melodier forbinder filmens adskilte vignetter. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Des phrases et mélodies récurrentes relient les vignettes distinctes. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Frases e melodias recorrentes ligam as vinhetas distintas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a different unrelated theme for every recurrence",
              "nb": "Bruk et nytt uvedkommende tema ved hver gjentakelse",
              "fr": "Utiliser un thème sans rapport à chaque reprise",
              "pt": "Usar tema sem relação em cada repetição"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Explain every repeated motif explicitly in dialogue",
              "nb": "Forklar hvert gjentatte motiv eksplisitt i dialog",
              "fr": "Expliquer explicitement chaque motif répété dans le dialogue",
              "pt": "Explicar explicitamente cada motivo repetido no diálogo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Track a recurring original sound motif across contrasting scenes",
              "nb": "Følg et gjentatt originalt lydmotiv gjennom kontrasterende scener",
              "fr": "Suivre un motif sonore original récurrent dans des scènes contrastées",
              "pt": "Acompanhar motivo sonoro original recorrente em cenas contrastantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Recurring phrases and tunes connect the film’s discrete vignettes. In a new exercise, test this approach: Track a recurring original sound motif across contrasting scenes.",
          "nb": "Gjentatte fraser og melodier forbinder filmens adskilte vignetter. Prøv denne tilnærmingen i en ny øvelse: Følg et gjentatt originalt lydmotiv gjennom kontrasterende scener.",
          "fr": "Des phrases et mélodies récurrentes relient les vignettes distinctes. Dans un nouvel exercice, tester cette approche : Suivre un motif sonore original récurrent dans des scènes contrastées.",
          "pt": "Frases e melodias recorrentes ligam as vinhetas distintas. Num novo exercício, testar esta abordagem: Acompanhar motivo sonoro original recorrente em cenas contrastantes."
        },
        "sourceIds": [
          "s6",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_guilty_2018",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Confined drama, live voice performance and unseen sound space",
      "nb": "Avgrenset drama, direkte stemmespill og usynlig lydrom",
      "fr": "Drame confiné, voix en direct et espace sonore invisible",
      "pt": "Drama confinado, voz em direto e espaço sonoro invisível"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Playing with Audiences' imagination",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/english/news/playing-audiences-imagination"
      },
      {
        "id": "s1",
        "title": "Lighting for Three Different Angles at the Same Time: DP Jasper J. Spanning on The Guilty",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/104746-lighting-for-three-different-angles-at-the-same-time-dp-jasper-j-spanning-on-the-guilty/"
      },
      {
        "id": "s2",
        "title": "Gustav Möller: D'habitude, le son ajoute au film, dans The Guilty, le son peint le film",
        "publisher": "AlloCiné",
        "url": "https://www.allocine.fr/article/fichearticle_gen_carticle=18673980.html"
      },
      {
        "id": "s3",
        "title": "Gustav Möller • Director of The Guilty",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/355506/"
      }
    ],
    "questions": [
      {
        "id": "theguilty-realtime",
        "area": "research",
        "prompt": {
          "en": "The production used a single location, chronological filming and extended takes. Which approach would you choose in a new production exercise?",
          "nb": "Produksjonen brukte ett sted, kronologisk filming og lange tagninger. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La production utilisait un lieu unique, un tournage chronologique et des prises longues. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A produção usou um local, filmagem cronológica e planos longos. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Rehearse a real-time scene with continuous emotional development",
              "nb": "Øv en sanntidsscene med sammenhengende følelsesutvikling",
              "fr": "Répéter une scène en temps réel avec évolution émotionnelle continue",
              "pt": "Ensaiar cena em tempo real com evolução emocional contínua"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Break every line into isolated takes without rehearsing transitions",
              "nb": "Del hver replikk i isolerte opptak uten å øve overgangene",
              "fr": "Diviser chaque réplique en prises isolées sans répéter les transitions",
              "pt": "Dividir cada fala em tomadas isoladas sem ensaiar transições"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume one location removes all scheduling constraints",
              "nb": "Anta at ett sted fjerner alle tidsplanbegrensninger",
              "fr": "Supposer qu’un seul lieu supprime toutes les contraintes",
              "pt": "Supor que um local elimina todas as restrições"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production used a single location, chronological filming and extended takes. In a new exercise, test this approach: Rehearse a real-time scene with continuous emotional development.",
          "nb": "Produksjonen brukte ett sted, kronologisk filming og lange tagninger. Prøv denne tilnærmingen i en ny øvelse: Øv en sanntidsscene med sammenhengende følelsesutvikling.",
          "fr": "La production utilisait un lieu unique, un tournage chronologique et des prises longues. Dans un nouvel exercice, tester cette approche : Répéter une scène en temps réel avec évolution émotionnelle continue.",
          "pt": "A produção usou um local, filmagem cronológica e planos longos. Num novo exercício, testar esta abordagem: Ensaiar cena em tempo real com evolução emocional contínua."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "theguilty-voice",
        "area": "sound",
        "prompt": {
          "en": "Live telephone performers supported the lead’s reactions to unseen events. Which approach would you choose in a new production exercise?",
          "nb": "Direkte telefonspill støttet hovedrollens reaksjoner på usette hendelser. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les voix téléphoniques en direct soutenaient les réactions du protagoniste. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Vozes telefónicas em direto apoiavam reações do protagonista. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse a fictional call with responsive offscreen performers",
              "nb": "Øv en fiktiv samtale med responsive utøvere utenfor bildet",
              "fr": "Répéter un appel fictif avec des interprètes réactifs hors champ",
              "pt": "Ensaiar chamada fictícia com intérpretes responsivos fora de campo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Play identical prerecorded pauses regardless of the lead’s timing",
              "nb": "Spill identiske forhåndsinnspilte pauser uansett hovedrollens timing",
              "fr": "Diffuser des pauses identiques quel que soit le rythme du protagoniste",
              "pt": "Reproduzir pausas idênticas independentemente do ritmo do protagonista"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Live telephone performers supported the lead’s reactions to unseen events. In a new exercise, test this approach: Rehearse a fictional call with responsive offscreen performers.",
          "nb": "Direkte telefonspill støttet hovedrollens reaksjoner på usette hendelser. Prøv denne tilnærmingen i en ny øvelse: Øv en fiktiv samtale med responsive utøvere utenfor bildet.",
          "fr": "Les voix téléphoniques en direct soutenaient les réactions du protagoniste. Dans un nouvel exercice, tester cette approche : Répéter un appel fictif avec des interprètes réactifs hors champ.",
          "pt": "Vozes telefónicas em direto apoiavam reações do protagonista. Num novo exercício, testar esta abordagem: Ensaiar chamada fictícia com intérpretes responsivos fora de campo."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      },
      {
        "id": "theguilty-space",
        "area": "sound",
        "prompt": {
          "en": "The filmmakers describe environmental sound constructing an unseen dramatic world. Which approach would you choose in a new production exercise?",
          "nb": "Filmskaperne beskriver miljølyd som bygger en usett dramatisk verden. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les cinéastes décrivent un univers dramatique invisible construit par le son. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os cineastas descrevem um mundo dramático invisível construído pelo som. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical room ambience for every fictional location",
              "nb": "Bruk identisk romlyd for alle fiktive steder",
              "fr": "Utiliser la même ambiance pour chaque lieu fictif",
              "pt": "Usar ambiente idêntico para todos os locais fictícios"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build distinct fictional environments through perspective and ambience",
              "nb": "Bygg ulike fiktive miljøer gjennom lydperspektiv og atmosfære",
              "fr": "Construire des environnements fictifs par perspective et ambiance",
              "pt": "Construir ambientes fictícios através de perspetiva e ambiência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The filmmakers describe environmental sound constructing an unseen dramatic world. In a new exercise, test this approach: Build distinct fictional environments through perspective and ambience.",
          "nb": "Filmskaperne beskriver miljølyd som bygger en usett dramatisk verden. Prøv denne tilnærmingen i en ny øvelse: Bygg ulike fiktive miljøer gjennom lydperspektiv og atmosfære.",
          "fr": "Les cinéastes décrivent un univers dramatique invisible construit par le son. Dans un nouvel exercice, tester cette approche : Construire des environnements fictifs par perspective et ambiance.",
          "pt": "Os cineastas descrevem um mundo dramático invisível construído pelo som. Num novo exercício, testar esta abordagem: Construir ambientes fictícios através de perspetiva e ambiência."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_rams_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Rural research, animal welfare and landscape rhythm",
      "nb": "Bygderesearch, dyrevelferd og landskapsrytme",
      "fr": "Recherche rurale, bien-être animal et rythme paysager",
      "pt": "Pesquisa rural, bem-estar animal e ritmo da paisagem"
    },
    "sources": [
      {
        "id": "s0",
        "title": "UN CERTAIN REGARD – Hrútar (Rams), interview with Grímur Hákonarson",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/2015/un-certain-regard-hrutar-rams-interview-with-grimur-hakonarson/"
      },
      {
        "id": "s5",
        "title": "Beards, sheep and brotherly hate: All in a day's work for 'Rams' pair",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/la-et-mn-rams-actors-20160205-story.html"
      },
      {
        "id": "s6",
        "title": "Interview: Grímur Hákonarson on Leading the Pack with Rams",
        "publisher": "The Moveable Fest",
        "url": "https://moveablefest.com/grimur-hakonarson-rams/"
      },
      {
        "id": "s7",
        "title": "TheWrap Screening Series: Rams Director Grímur Hákonarson Talks Decision to Focus on the Sheep",
        "publisher": "TheWrap",
        "url": "https://www.thewrap.com/thewrap-screening-series-rams-director-grimur-hakonarson-talks-decision-to-focus-on-the-sheep/"
      },
      {
        "id": "s9",
        "title": "Sturla Brandth Grøvlen – Cinematographer",
        "publisher": "Team Deakins",
        "url": "https://teamdeakins.libsyn.com/sturla-brandth-grvlen-cinematographer"
      }
    ],
    "questions": [
      {
        "id": "rams-research",
        "area": "research",
        "prompt": {
          "en": "Hákonarson describes farmer interviews and practical preparation for the actors. Which approach would you choose in a new production exercise?",
          "nb": "Hákonarson beskriver bondeintervjuer og praktiske forberedelser for skuespillerne. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Hákonarson décrit des entretiens agricoles et une préparation pratique des acteurs. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Hákonarson descreve entrevistas a agricultores e preparação prática dos atores. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Consult experienced farmers and rehearse ordinary work routines",
              "nb": "Rådfør deg med erfarne bønder og øv vanlige arbeidsrutiner",
              "fr": "Consulter des agriculteurs expérimentés et répéter les gestes quotidiens",
              "pt": "Consultar agricultores experientes e ensaiar rotinas de trabalho"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Invent agricultural routines without checking local knowledge",
              "nb": "Finn på landbruksrutiner uten å sjekke lokal kunnskap",
              "fr": "Inventer les gestes agricoles sans vérifier les savoirs locaux",
              "pt": "Inventar rotinas agrícolas sem verificar saberes locais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Hákonarson describes farmer interviews and practical preparation for the actors. In a new exercise, test this approach: Consult experienced farmers and rehearse ordinary work routines.",
          "nb": "Hákonarson beskriver bondeintervjuer og praktiske forberedelser for skuespillerne. Prøv denne tilnærmingen i en ny øvelse: Rådfør deg med erfarne bønder og øv vanlige arbeidsrutiner.",
          "fr": "Hákonarson décrit des entretiens agricoles et une préparation pratique des acteurs. Dans un nouvel exercice, tester cette approche : Consulter des agriculteurs expérimentés et répéter les gestes quotidiens.",
          "pt": "Hákonarson descreve entrevistas a agricultores e preparação prática dos atores. Num novo exercício, testar esta abordagem: Consultar agricultores experientes e ensaiar rotinas de trabalho."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "rams-animals",
        "area": "research",
        "prompt": {
          "en": "The director describes sheep rehearsals and the animals’ narrative importance. Which approach would you choose in a new production exercise?",
          "nb": "Regissøren beskriver prøver med sauer og dyrenes fortellingsmessige betydning. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le réalisateur décrit les répétitions avec les moutons et leur importance narrative. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O realizador descreve ensaios com ovelhas e a sua importância narrativa. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan low-stress animal scenes with qualified handlers and breaks",
              "nb": "Planlegg dyrescener med lav belastning, kvalifiserte dyrepassere og pauser",
              "fr": "Prévoir des scènes peu stressantes avec soigneurs qualifiés et pauses",
              "pt": "Planear cenas de baixo stress com tratadores qualificados e pausas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Require animals to repeat movements until every take is identical",
              "nb": "Krev at dyr gjentar bevegelser til alle opptak er identiske",
              "fr": "Exiger des mouvements répétés jusqu’à des prises identiques",
              "pt": "Exigir movimentos repetidos até tomadas idênticas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director describes sheep rehearsals and the animals’ narrative importance. In a new exercise, test this approach: Plan low-stress animal scenes with qualified handlers and breaks.",
          "nb": "Regissøren beskriver prøver med sauer og dyrenes fortellingsmessige betydning. Prøv denne tilnærmingen i en ny øvelse: Planlegg dyrescener med lav belastning, kvalifiserte dyrepassere og pauser.",
          "fr": "Le réalisateur décrit les répétitions avec les moutons et leur importance narrative. Dans un nouvel exercice, tester cette approche : Prévoir des scènes peu stressantes avec soigneurs qualifiés et pauses.",
          "pt": "O realizador descreve ensaios com ovelhas e a sua importância narrativa. Num novo exercício, testar esta abordagem: Planear cenas de baixo stress com tratadores qualificados e pausas."
        },
        "sourceIds": [
          "s0",
          "s5",
          "s7"
        ]
      },
      {
        "id": "rams-rhythm",
        "area": "camera",
        "prompt": {
          "en": "The film’s wide compositions and patient rhythm reflect rural work and weather. Which approach would you choose in a new production exercise?",
          "nb": "Filmens brede komposisjoner og tålmodige rytme gjenspeiler gårdsarbeid og vær. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les plans larges et le rythme patient reflètent travail rural et météo. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Planos amplos e ritmo paciente refletem trabalho rural e clima. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Accelerate every routine regardless of dramatic purpose",
              "nb": "Øk tempoet i alle rutiner uansett dramatisk hensikt",
              "fr": "Accélérer chaque routine sans considérer sa fonction",
              "pt": "Acelerar todas as rotinas sem considerar a função"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare sustained observation with rapid coverage of the same routine",
              "nb": "Sammenlign vedvarende observasjon med rask dekning av samme rutine",
              "fr": "Comparer observation prolongée et couverture rapide d’une même routine",
              "pt": "Comparar observação prolongada e cobertura rápida da mesma rotina"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film’s wide compositions and patient rhythm reflect rural work and weather. In a new exercise, test this approach: Compare sustained observation with rapid coverage of the same routine.",
          "nb": "Filmens brede komposisjoner og tålmodige rytme gjenspeiler gårdsarbeid og vær. Prøv denne tilnærmingen i en ny øvelse: Sammenlign vedvarende observasjon med rask dekning av samme rutine.",
          "fr": "Les plans larges et le rythme patient reflètent travail rural et météo. Dans un nouvel exercice, tester cette approche : Comparer observation prolongée et couverture rapide d’une même routine.",
          "pt": "Planos amplos e ritmo paciente refletem trabalho rural e clima. Num novo exercício, testar esta abordagem: Comparar observação prolongada e cobertura rápida da mesma rotina."
        },
        "sourceIds": [
          "s6",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_on_body_and_soul_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Dream structure, restrained performance and transparent sound",
      "nb": "Drømmestruktur, tilbakeholdent spill og transparent lyd",
      "fr": "Structure onirique, jeu retenu et son transparent",
      "pt": "Estrutura onírica, atuação contida e som transparente"
    },
    "sources": [
      {
        "id": "s0",
        "title": "We All Carry Wounds",
        "publisher": "National Film Institute Hungary",
        "url": "https://nfi.hu/en/national-film-institute/news/we-all-carry-wounds.html"
      },
      {
        "id": "s1",
        "title": "Ildikó Enyedi is back with On Body and Soul",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/newsdetail/294490/"
      },
      {
        "id": "s2",
        "title": "Interview: Ildiko Enyedi",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-ildiko-enyedi/"
      },
      {
        "id": "s4",
        "title": "Foreign Contenders: Ildikó Enyedi Aligns Framing and Sound for the Dreamy Romance in Hungary's On Body and Soul",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/foreign-contender-ildiko-enyedi-aligns-framing-sound-dreamy-romance-hungarys-body-soul/"
      },
      {
        "id": "s5",
        "title": "Oscar-nominated 'On Body and Soul' wonders if love in a dream can survive the real world",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/la-ca-ildiko-enyedi-film-20180208-story.html"
      },
      {
        "id": "s6",
        "title": "ON BODY AND SOUL",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/on-body-and-soul/"
      }
    ],
    "questions": [
      {
        "id": "bodyandsoul-dream",
        "area": "research",
        "prompt": {
          "en": "Enyedi describes the shared dream as a reversal of waking isolation. Which approach would you choose in a new production exercise?",
          "nb": "Enyedi beskriver den felles drømmen som en omvending av våken isolasjon. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Enyedi décrit le rêve partagé comme inversion de l’isolement éveillé. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Enyedi descreve sonho partilhado como inversão do isolamento desperto. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map contrasts and recurring motifs across waking and dream scenes",
              "nb": "Kartlegg kontraster og gjentatte motiver mellom våkne scener og drømmer",
              "fr": "Cartographier contrastes et motifs entre éveil et rêve",
              "pt": "Mapear contrastes e motivos entre vigília e sonho"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain each dream through an immediate voice-over",
              "nb": "Forklar hver drøm med umiddelbar fortellerstemme",
              "fr": "Expliquer chaque rêve par une voix hors champ immédiate",
              "pt": "Explicar cada sonho através de narração imediata"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Enyedi describes the shared dream as a reversal of waking isolation. In a new exercise, test this approach: Map contrasts and recurring motifs across waking and dream scenes.",
          "nb": "Enyedi beskriver den felles drømmen som en omvending av våken isolasjon. Prøv denne tilnærmingen i en ny øvelse: Kartlegg kontraster og gjentatte motiver mellom våkne scener og drømmer.",
          "fr": "Enyedi décrit le rêve partagé comme inversion de l’isolement éveillé. Dans un nouvel exercice, tester cette approche : Cartographier contrastes et motifs entre éveil et rêve.",
          "pt": "Enyedi descreve sonho partilhado como inversão do isolamento desperto. Num novo exercício, testar esta abordagem: Mapear contrastes e motivos entre vigília e sonho."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "bodyandsoul-performance",
        "area": "camera",
        "prompt": {
          "en": "The filmmakers describe patient attention to small physical moments and character behaviour. Which approach would you choose in a new production exercise?",
          "nb": "Filmskaperne beskriver tålmodig oppmerksomhet på små fysiske øyeblikk og karakteratferd. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les cinéastes décrivent une attention patiente aux petits gestes et comportements. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os cineastas descrevem atenção paciente a pequenos gestos e comportamentos. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse a silent exchange and compare subtle framing changes",
              "nb": "Øv en stille utveksling og sammenlign diskrete utsnittsendringer",
              "fr": "Répéter un échange silencieux et comparer des variations de cadre",
              "pt": "Ensaiar troca silenciosa e comparar variações subtis de enquadramento"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Require exaggerated gestures to communicate every feeling",
              "nb": "Krev overdrevne gester for å formidle alle følelser",
              "fr": "Exiger des gestes exagérés pour chaque émotion",
              "pt": "Exigir gestos exagerados para cada emoção"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The filmmakers describe patient attention to small physical moments and character behaviour. In a new exercise, test this approach: Rehearse a silent exchange and compare subtle framing changes.",
          "nb": "Filmskaperne beskriver tålmodig oppmerksomhet på små fysiske øyeblikk og karakteratferd. Prøv denne tilnærmingen i en ny øvelse: Øv en stille utveksling og sammenlign diskrete utsnittsendringer.",
          "fr": "Les cinéastes décrivent une attention patiente aux petits gestes et comportements. Dans un nouvel exercice, tester cette approche : Répéter un échange silencieux et comparer des variations de cadre.",
          "pt": "Os cineastas descrevem atenção paciente a pequenos gestos e comportamentos. Num novo exercício, testar esta abordagem: Ensaiar troca silenciosa e comparar variações subtis de enquadramento."
        },
        "sourceIds": [
          "s2",
          "s5"
        ]
      },
      {
        "id": "bodyandsoul-sound",
        "area": "sound",
        "prompt": {
          "en": "Enyedi describes realistic wind, birds and distant city sound with dramatic functions. Which approach would you choose in a new production exercise?",
          "nb": "Enyedi beskriver realistisk vind, fugler og fjern bylyd med dramatiske funksjoner. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Enyedi décrit vent, oiseaux et ville lointaine à fonction dramatique. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Enyedi descreve vento, aves e cidade distante com funções dramáticas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Fill every quiet moment with unrelated music",
              "nb": "Fyll alle stille øyeblikk med uvedkommende musikk",
              "fr": "Remplir chaque silence de musique sans rapport",
              "pt": "Preencher cada silêncio com música sem relação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a restrained soundscape from specific environmental details",
              "nb": "Bygg et tilbakeholdent lydbilde av bestemte miljødetaljer",
              "fr": "Construire un paysage sonore retenu à partir de détails précis",
              "pt": "Construir paisagem sonora contida a partir de detalhes específicos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Enyedi describes realistic wind, birds and distant city sound with dramatic functions. In a new exercise, test this approach: Build a restrained soundscape from specific environmental details.",
          "nb": "Enyedi beskriver realistisk vind, fugler og fjern bylyd med dramatiske funksjoner. Prøv denne tilnærmingen i en ny øvelse: Bygg et tilbakeholdent lydbilde av bestemte miljødetaljer.",
          "fr": "Enyedi décrit vent, oiseaux et ville lointaine à fonction dramatique. Dans un nouvel exercice, tester cette approche : Construire un paysage sonore retenu à partir de détails précis.",
          "pt": "Enyedi descreve vento, aves e cidade distante com funções dramáticas. Num novo exercício, testar esta abordagem: Construir paisagem sonora contida a partir de detalhes específicos."
        },
        "sourceIds": [
          "s4",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_loveless_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Built interiors, actor trajectories and winter sound",
      "nb": "Bygde interiører, skuespillerbaner og vinterlyd",
      "fr": "Décors construits, trajectoires et sons hivernaux",
      "pt": "Cenários construídos, trajetos e sons de inverno"
    },
    "sources": [
      {
        "id": "s2",
        "title": "Interview with Russian production designer Andrey Ponkratov, of the Andrey Zvyagintsev films",
        "publisher": "Australian Production Design Guild",
        "url": "https://apdg.org.au/2018/07/interview-with-russian-production-designer-andrey-ponkratov"
      },
      {
        "id": "s3",
        "title": "Anamorphic/i S35",
        "publisher": "Cooke Optics",
        "url": "https://cookeoptics.com/lens/anamorphic-i-s35/"
      },
      {
        "id": "s4",
        "title": "Loveless review: Andrey Zvyagintsev finds resonances in a Russian family falling apart",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/loveless-review-andrey-zvyagintsev-finds-resonances-russian-family-falling-apart"
      },
      {
        "id": "s7",
        "title": "30th European Film Awards",
        "publisher": "European Film Academy",
        "url": "https://vod.europeanfilmacademy.org/2017-films"
      },
      {
        "id": "s9",
        "title": "Interview: Andrey Zvyagintsev - Loveless",
        "publisher": "IONCINEMA",
        "url": "https://www.ioncinema.com/interviews/interview-andrei-zvyagintsev-loveless"
      }
    ],
    "questions": [
      {
        "id": "loveless-apartment",
        "area": "camera",
        "prompt": {
          "en": "The apartment was built on a soundstage with planned interior axes. Which approach would you choose in a new production exercise?",
          "nb": "Leiligheten ble bygget i studio med planlagte siktlinjer. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "L’appartement fut construit en studio avec des axes intérieurs prévus. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O apartamento foi construído em estúdio com eixos interiores planeados. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test sightlines through a scale floor plan",
              "nb": "Prøv siktlinjer i en plantegning i målestokk",
              "fr": "Tester les axes sur un plan à l’échelle",
              "pt": "Testar linhas de visão numa planta à escala"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose wall positions after blocking is locked",
              "nb": "Velg veggplassering etter at skuespillerbanene er låst",
              "fr": "Choisir les murs après avoir fixé les déplacements",
              "pt": "Escolher paredes após fixar os movimentos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat the built apartment as an existing location",
              "nb": "Behandle den bygde leiligheten som et eksisterende sted",
              "fr": "Traiter le décor construit comme un lieu existant",
              "pt": "Tratar o cenário construído como local existente"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The apartment was built on a soundstage with planned interior axes. In a new exercise, test this approach: Test sightlines through a scale floor plan.",
          "nb": "Leiligheten ble bygget i studio med planlagte siktlinjer. Prøv denne tilnærmingen i en ny øvelse: Prøv siktlinjer i en plantegning i målestokk.",
          "fr": "L’appartement fut construit en studio avec des axes intérieurs prévus. Dans un nouvel exercice, tester cette approche : Tester les axes sur un plan à l’échelle.",
          "pt": "O apartamento foi construído em estúdio com eixos interiores planeados. Num novo exercício, testar esta abordagem: Testar linhas de visão numa planta à escala."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      },
      {
        "id": "loveless-blocking",
        "area": "research",
        "prompt": {
          "en": "The director and designer describe predetermined actor trajectories and precise preparation. Which approach would you choose in a new production exercise?",
          "nb": "Regissøren og scenografen beskriver planlagte skuespillerbaner og presise forberedelser. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le réalisateur et le décorateur décrivent des trajectoires prévues et une préparation précise. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O realizador e o cenógrafo descrevem trajetos previstos e preparação precisa. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Select camera angles before considering movement",
              "nb": "Velg kameravinkler før bevegelse vurderes",
              "fr": "Choisir les angles avant de considérer les mouvements",
              "pt": "Escolher ângulos antes de considerar movimentos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse intersecting paths and emotional distance",
              "nb": "Øv kryssende bevegelser og følelsesmessig avstand",
              "fr": "Répéter les trajectoires croisées et la distance émotionnelle",
              "pt": "Ensaiar trajetos cruzados e distância emocional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Place all actors together regardless of conflict",
              "nb": "Plasser alle skuespillere sammen uansett konflikt",
              "fr": "Placer tous les acteurs ensemble malgré le conflit",
              "pt": "Colocar todos os atores juntos independentemente do conflito"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director and designer describe predetermined actor trajectories and precise preparation. In a new exercise, test this approach: Rehearse intersecting paths and emotional distance.",
          "nb": "Regissøren og scenografen beskriver planlagte skuespillerbaner og presise forberedelser. Prøv denne tilnærmingen i en ny øvelse: Øv kryssende bevegelser og følelsesmessig avstand.",
          "fr": "Le réalisateur et le décorateur décrivent des trajectoires prévues et une préparation précise. Dans un nouvel exercice, tester cette approche : Répéter les trajectoires croisées et la distance émotionnelle.",
          "pt": "O realizador e o cenógrafo descrevem trajetos previstos e preparação precisa. Num novo exercício, testar esta abordagem: Ensaiar trajetos cruzados e distância emocional."
        },
        "sourceIds": [
          "s2",
          "s9"
        ]
      },
      {
        "id": "loveless-winter",
        "area": "sound",
        "prompt": {
          "en": "Critical analysis identifies suggestive environmental sound alongside precise winter imagery. Which approach would you choose in a new production exercise?",
          "nb": "Kritisk analyse identifiserer antydende miljølyd sammen med presise vinterbilder. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "L’analyse relève des sons ambiants suggestifs avec des images hivernales précises. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A análise identifica som ambiente sugestivo junto de imagens de inverno precisas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical room tone indoors and outdoors",
              "nb": "Bruk identisk romlyd inne og ute",
              "fr": "Utiliser la même ambiance dedans et dehors",
              "pt": "Usar ambiente idêntico dentro e fora"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Cover all environmental sounds with continuous music",
              "nb": "Dekk all miljølyd med kontinuerlig musikk",
              "fr": "Couvrir tous les sons ambiants de musique continue",
              "pt": "Cobrir todos os sons ambientes com música contínua"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare quiet exterior ambience with interior room tone",
              "nb": "Sammenlign stille utendørslyd med innendørs romlyd",
              "fr": "Comparer ambiance extérieure calme et ambiance intérieure",
              "pt": "Comparar ambiente exterior calmo e som ambiente interior"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Critical analysis identifies suggestive environmental sound alongside precise winter imagery. In a new exercise, test this approach: Compare quiet exterior ambience with interior room tone.",
          "nb": "Kritisk analyse identifiserer antydende miljølyd sammen med presise vinterbilder. Prøv denne tilnærmingen i en ny øvelse: Sammenlign stille utendørslyd med innendørs romlyd.",
          "fr": "L’analyse relève des sons ambiants suggestifs avec des images hivernales précises. Dans un nouvel exercice, tester cette approche : Comparer ambiance extérieure calme et ambiance intérieure.",
          "pt": "A análise identifica som ambiente sugestivo junto de imagens de inverno precisas. Num novo exercício, testar esta abordagem: Comparar ambiente exterior calmo e som ambiente interior."
        },
        "sourceIds": [
          "s4",
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_happy_as_lazzaro_2018",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Super 16 texture, nonprofessional casting and fable structure",
      "nb": "Super 16-tekstur, ikke-profesjonell casting og fabelstruktur",
      "fr": "Texture Super 16, casting amateur et structure de fable",
      "pt": "Textura Super 16, casting não profissional e estrutura de fábula"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Lenses of emotion",
        "publisher": "Cinematography World",
        "url": "https://www.cinematography.world/lenses-of-emotion/"
      },
      {
        "id": "s1",
        "title": "Alice Rohrwacher • Director",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/354534/"
      },
      {
        "id": "s3",
        "title": "Magical realism in Alice Rohrwacher’s Happy as Lazzaro",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/happy-lazzaro-alice-rohrwacher-magical-realism"
      },
      {
        "id": "s4",
        "title": "A Second Look at Happy as Lazzaro",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/6024-a-second-look-at-happy-as-lazzaro"
      },
      {
        "id": "s5",
        "title": "Happy as Lazzaro",
        "publisher": "Film at Lincoln Center",
        "url": "https://www.filmlinc.org/nyff2018/films/happy-as-lazzaro/"
      }
    ],
    "questions": [
      {
        "id": "lazzaro-texture",
        "area": "camera",
        "prompt": {
          "en": "Louvart documents Super 16 capture and a warm-grained visual approach. Which approach would you choose in a new production exercise?",
          "nb": "Louvart dokumenterer Super 16-opptak og et varmt, kornet bildeuttrykk. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Louvart documente la capture Super 16 et un rendu chaud et granuleux. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Louvart documenta captação Super 16 e visual quente e granulado. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare grain and exposure in contrasting seasonal light",
              "nb": "Sammenlign korn og eksponering i kontrasterende årstidslys",
              "fr": "Comparer grain et exposition sous des lumières saisonnières",
              "pt": "Comparar grão e exposição sob luz sazonal contrastante"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose texture solely by the camera brand",
              "nb": "Velg tekstur utelukkende etter kameramerket",
              "fr": "Choisir la texture uniquement selon la marque caméra",
              "pt": "Escolher textura apenas pela marca da câmara"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Louvart documents Super 16 capture and a warm-grained visual approach. In a new exercise, test this approach: Compare grain and exposure in contrasting seasonal light.",
          "nb": "Louvart dokumenterer Super 16-opptak og et varmt, kornet bildeuttrykk. Prøv denne tilnærmingen i en ny øvelse: Sammenlign korn og eksponering i kontrasterende årstidslys.",
          "fr": "Louvart documente la capture Super 16 et un rendu chaud et granuleux. Dans un nouvel exercice, tester cette approche : Comparer grain et exposition sous des lumières saisonnières.",
          "pt": "Louvart documenta captação Super 16 e visual quente e granulado. Num novo exercício, testar esta abordagem: Comparar grão e exposição sob luz sazonal contrastante."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "lazzaro-casting",
        "area": "research",
        "prompt": {
          "en": "The production combined amateur performers and researched rural life. Which approach would you choose in a new production exercise?",
          "nb": "Produksjonen kombinerte amatørutøvere og research på bygdeliv. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La production associait amateurs et recherche sur la vie rurale. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A produção combinou amadores e pesquisa da vida rural. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use voluntary rehearsals that respect performers’ real experience",
              "nb": "Bruk frivillige prøver som respekterer utøvernes faktiske erfaring",
              "fr": "Utiliser des répétitions volontaires respectant l’expérience des interprètes",
              "pt": "Usar ensaios voluntários que respeitem a experiência dos intérpretes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat all rural performers as interchangeable",
              "nb": "Behandle alle utøvere fra bygda som utskiftbare",
              "fr": "Traiter les interprètes ruraux comme interchangeables",
              "pt": "Tratar intérpretes rurais como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production combined amateur performers and researched rural life. In a new exercise, test this approach: Use voluntary rehearsals that respect performers’ real experience.",
          "nb": "Produksjonen kombinerte amatørutøvere og research på bygdeliv. Prøv denne tilnærmingen i en ny øvelse: Bruk frivillige prøver som respekterer utøvernes faktiske erfaring.",
          "fr": "La production associait amateurs et recherche sur la vie rurale. Dans un nouvel exercice, tester cette approche : Utiliser des répétitions volontaires respectant l’expérience des interprètes.",
          "pt": "A produção combinou amadores e pesquisa da vida rural. Num novo exercício, testar esta abordagem: Usar ensaios voluntários que respeitem a experiência dos intérpretes."
        },
        "sourceIds": [
          "s1",
          "s4"
        ]
      },
      {
        "id": "lazzaro-fable",
        "area": "research",
        "prompt": {
          "en": "The film combines a structural rupture with myth and everyday realism. Which approach would you choose in a new production exercise?",
          "nb": "Filmen kombinerer et strukturelt brudd med myte og hverdagsrealisme. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le film combine rupture structurelle, mythe et réalisme quotidien. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O filme combina rutura estrutural, mito e realismo quotidiano. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain the time shift with a lengthy technical exposition",
              "nb": "Forklar tidsskiftet med en lang teknisk utredning",
              "fr": "Expliquer la rupture par un long exposé technique",
              "pt": "Explicar a mudança com longa exposição técnica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map recurring motifs on both sides of a fictional time shift",
              "nb": "Kartlegg gjentatte motiver på begge sider av et fiktivt tidsskifte",
              "fr": "Cartographier les motifs de part et d’autre d’une rupture temporelle fictive",
              "pt": "Mapear motivos dos dois lados de uma mudança temporal fictícia"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film combines a structural rupture with myth and everyday realism. In a new exercise, test this approach: Map recurring motifs on both sides of a fictional time shift.",
          "nb": "Filmen kombinerer et strukturelt brudd med myte og hverdagsrealisme. Prøv denne tilnærmingen i en ny øvelse: Kartlegg gjentatte motiver på begge sider av et fiktivt tidsskifte.",
          "fr": "Le film combine rupture structurelle, mythe et réalisme quotidien. Dans un nouvel exercice, tester cette approche : Cartographier les motifs de part et d’autre d’une rupture temporelle fictive.",
          "pt": "O filme combina rutura estrutural, mito e realismo quotidiano. Num novo exercício, testar esta abordagem: Mapear motivos dos dois lados de uma mudança temporal fictícia."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_terrified_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Connected locations, depth of field and offscreen suspense",
      "nb": "Sammenhengende steder, dybdeskarphet og spenning utenfor bildet",
      "fr": "Lieux reliés, profondeur de champ et suspense hors champ",
      "pt": "Locais ligados, profundidade de campo e suspense fora de campo"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Aterrados: la luz al servicio del horror",
        "publisher": "ADF – Autores de Fotografía Cinematográfica Argentina",
        "url": "https://adfcine.org/aterrados-la-luz-al-servicio-del-horror/"
      },
      {
        "id": "s1",
        "title": "Entrevista a Demián Rugna",
        "publisher": "CineFreaks",
        "url": "https://cinefreaks.net/2018/05/07/entrevista-a-demian-rugna-mi-camino-hacia-la-comedia-fantastica-fue-consecuencia-de-que-no-pasaba-nada-con-mis-proyectos-de-terror/"
      },
      {
        "id": "s2",
        "title": "Entrevista a Demian Rugna, director de Aterrados",
        "publisher": "Perro Blanco",
        "url": "https://www.perroblanco.net/entrevista-a-demian-rugna-director-de-aterrados/"
      },
      {
        "id": "s3",
        "title": "Especial Argentina Comic Con: entrevista a Demián Rugna, director de Aterrados",
        "publisher": "NegroWhite",
        "url": "https://negrowhite.net/especial-argentina-comic-con-entrevista-a-demian-rugna-director-de-aterrados/"
      }
    ],
    "questions": [
      {
        "id": "terrified-street",
        "area": "research",
        "prompt": {
          "en": "The crew describes the challenge of finding connected houses for the fictional neighbourhood. Which approach would you choose in a new production exercise?",
          "nb": "Teamet beskriver utfordringen med å finne sammenhengende hus til det fiktive nabolaget. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "L’équipe décrit la difficulté de trouver des maisons reliées pour le quartier fictif. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A equipa descreve a dificuldade de encontrar casas ligadas para o bairro fictício. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Draw a location map and check continuity of sightlines",
              "nb": "Tegn et stedskart og sjekk kontinuitet i siktlinjene",
              "fr": "Dessiner un plan des lieux et vérifier les axes de regard",
              "pt": "Desenhar um mapa dos locais e verificar linhas de visão"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select each house independently without checking geography",
              "nb": "Velg hvert hus separat uten å sjekke geografien",
              "fr": "Choisir chaque maison sans vérifier la géographie",
              "pt": "Escolher cada casa sem verificar geografia"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The crew describes the challenge of finding connected houses for the fictional neighbourhood. In a new exercise, test this approach: Draw a location map and check continuity of sightlines.",
          "nb": "Teamet beskriver utfordringen med å finne sammenhengende hus til det fiktive nabolaget. Prøv denne tilnærmingen i en ny øvelse: Tegn et stedskart og sjekk kontinuitet i siktlinjene.",
          "fr": "L’équipe décrit la difficulté de trouver des maisons reliées pour le quartier fictif. Dans un nouvel exercice, tester cette approche : Dessiner un plan des lieux et vérifier les axes de regard.",
          "pt": "A equipa descreve a dificuldade de encontrar casas ligadas para o bairro fictício. Num novo exercício, testar esta abordagem: Desenhar um mapa dos locais e verificar linhas de visão."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      },
      {
        "id": "terrified-focus",
        "area": "camera",
        "prompt": {
          "en": "The director discusses depth of field and defocus as expressive tools. Which approach would you choose in a new production exercise?",
          "nb": "Regissøren omtaler dybdeskarphet og uskarphet som uttrykksmidler. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le réalisateur évoque profondeur de champ et flou comme outils expressifs. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O realizador descreve profundidade de campo e desfocagem como ferramentas expressivas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test an innocuous background object at different focus distances",
              "nb": "Prøv en ufarlig bakgrunnsgjenstand med ulike fokusavstander",
              "fr": "Tester un objet banal en arrière-plan à différentes distances de mise au point",
              "pt": "Testar um objeto inofensivo no fundo a diferentes distâncias de foco"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make every background detail equally sharp regardless of intention",
              "nb": "Gjør alle bakgrunnsdetaljer like skarpe uansett hensikt",
              "fr": "Rendre tous les détails également nets quelle que soit l’intention",
              "pt": "Tornar todos os detalhes igualmente nítidos independentemente da intenção"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director discusses depth of field and defocus as expressive tools. In a new exercise, test this approach: Test an innocuous background object at different focus distances.",
          "nb": "Regissøren omtaler dybdeskarphet og uskarphet som uttrykksmidler. Prøv denne tilnærmingen i en ny øvelse: Prøv en ufarlig bakgrunnsgjenstand med ulike fokusavstander.",
          "fr": "Le réalisateur évoque profondeur de champ et flou comme outils expressifs. Dans un nouvel exercice, tester cette approche : Tester un objet banal en arrière-plan à différentes distances de mise au point.",
          "pt": "O realizador descreve profundidade de campo e desfocagem como ferramentas expressivas. Num novo exercício, testar esta abordagem: Testar um objeto inofensivo no fundo a diferentes distâncias de foco."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "terrified-sound",
        "area": "sound",
        "prompt": {
          "en": "The director describes tension and offscreen ambient sound rather than exhaustive explanation. Which approach would you choose in a new production exercise?",
          "nb": "Regissøren beskriver spenning og miljølyd utenfor bildet fremfor uttømmende forklaring. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le réalisateur décrit tension et ambiance hors champ plutôt qu’une explication exhaustive. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O realizador descreve tensão e ambiente fora de campo em vez de explicação exaustiva. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain every unseen event with dialogue immediately",
              "nb": "Forklar hver usett hendelse med dialog umiddelbart",
              "fr": "Expliquer immédiatement chaque événement invisible par dialogue",
              "pt": "Explicar imediatamente cada evento invisível por diálogo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare ordinary domestic sounds with silence and uncertain timing",
              "nb": "Sammenlign vanlige hjemmelyder med stillhet og uforutsigbar timing",
              "fr": "Comparer sons domestiques ordinaires, silence et rythme incertain",
              "pt": "Comparar sons domésticos comuns, silêncio e ritmo incerto"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director describes tension and offscreen ambient sound rather than exhaustive explanation. In a new exercise, test this approach: Compare ordinary domestic sounds with silence and uncertain timing.",
          "nb": "Regissøren beskriver spenning og miljølyd utenfor bildet fremfor uttømmende forklaring. Prøv denne tilnærmingen i en ny øvelse: Sammenlign vanlige hjemmelyder med stillhet og uforutsigbar timing.",
          "fr": "Le réalisateur décrit tension et ambiance hors champ plutôt qu’une explication exhaustive. Dans un nouvel exercice, tester cette approche : Comparer sons domestiques ordinaires, silence et rythme incertain.",
          "pt": "O realizador descreve tensão e ambiente fora de campo em vez de explicação exaustiva. Num novo exercício, testar esta abordagem: Comparar sons domésticos comuns, silêncio e ritmo incerto."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_tangerines_2013",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Chamber drama, location substitution and restrained musical cues",
      "nb": "Kammerdrama, stedserstatning og tilbakeholdne musikkinnslag",
      "fr": "Drame de chambre, substitution de lieux et musique retenue",
      "pt": "Drama de câmara, substituição de locais e música contida"
    },
    "sources": [
      {
        "id": "s4",
        "title": "Tangerines Producer Ivo Felt on the Film's Anti-War Message",
        "publisher": "TheWrap",
        "url": "https://www.thewrap.com/thewrap-screening-series-tangerines-producer-ivo-felt-on-the-films-anti-war-message/"
      },
      {
        "id": "s6",
        "title": "Tangerines: Review",
        "publisher": "Screen International",
        "url": "https://www.screendaily.com/reviews/tangerines-review/5085829.article"
      },
      {
        "id": "s7",
        "title": "Georgian on My Mind: Tangerines",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/93834-georgian-on-my-mind-tangerines/"
      }
    ],
    "questions": [
      {
        "id": "tangerines-chamber",
        "area": "research",
        "prompt": {
          "en": "The screenplay concentrates the antiwar drama around a shared house. Which approach would you choose in a new production exercise?",
          "nb": "Manuset konsentrerer antikrigsdramaet rundt et felles hus. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le scénario concentre le drame pacifiste autour d’une maison partagée. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O argumento concentra o drama pacifista numa casa partilhada. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map changes in relationships through shared spaces and routines",
              "nb": "Kartlegg endringer i relasjoner gjennom felles rom og rutiner",
              "fr": "Cartographier les relations à travers espaces et routines partagés",
              "pt": "Mapear mudanças nas relações por espaços e rotinas partilhados"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Expand every conflict into a large exterior spectacle",
              "nb": "Utvid hver konflikt til et stort utendørsspektakel",
              "fr": "Transformer chaque conflit en grand spectacle extérieur",
              "pt": "Transformar cada conflito em grande espetáculo exterior"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The screenplay concentrates the antiwar drama around a shared house. In a new exercise, test this approach: Map changes in relationships through shared spaces and routines.",
          "nb": "Manuset konsentrerer antikrigsdramaet rundt et felles hus. Prøv denne tilnærmingen i en ny øvelse: Kartlegg endringer i relasjoner gjennom felles rom og rutiner.",
          "fr": "Le scénario concentre le drame pacifiste autour d’une maison partagée. Dans un nouvel exercice, tester cette approche : Cartographier les relations à travers espaces et routines partagés.",
          "pt": "O argumento concentra o drama pacifista numa casa partilhada. Num novo exercício, testar esta abordagem: Mapear mudanças nas relações por espaços e rotinas partilhados."
        },
        "sourceIds": [
          "s4",
          "s6"
        ]
      },
      {
        "id": "tangerines-location",
        "area": "camera",
        "prompt": {
          "en": "The production used Guria as a substitute for the story’s setting. Which approach would you choose in a new production exercise?",
          "nb": "Produksjonen brukte Guria som erstatning for historiens miljø. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La production a utilisé la Gourie pour remplacer le cadre narratif. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A produção usou Guria como substituto do ambiente narrativo. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare regional architecture, vegetation and light before choosing a substitute",
              "nb": "Sammenlign regional arkitektur, vegetasjon og lys før stedserstatning velges",
              "fr": "Comparer architecture, végétation et lumière avant de choisir un lieu de substitution",
              "pt": "Comparar arquitetura, vegetação e luz antes de escolher um substituto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all rural locations are culturally equivalent",
              "nb": "Anta at alle landlige steder er kulturelt likeverdige",
              "fr": "Supposer que tous les lieux ruraux sont culturellement équivalents",
              "pt": "Supor que todos os locais rurais são culturalmente equivalentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production used Guria as a substitute for the story’s setting. In a new exercise, test this approach: Compare regional architecture, vegetation and light before choosing a substitute.",
          "nb": "Produksjonen brukte Guria som erstatning for historiens miljø. Prøv denne tilnærmingen i en ny øvelse: Sammenlign regional arkitektur, vegetasjon og lys før stedserstatning velges.",
          "fr": "La production a utilisé la Gourie pour remplacer le cadre narratif. Dans un nouvel exercice, tester cette approche : Comparer architecture, végétation et lumière avant de choisir un lieu de substitution.",
          "pt": "A produção usou Guria como substituto do ambiente narrativo. Num novo exercício, testar esta abordagem: Comparar arquitetura, vegetação e luz antes de escolher um substituto."
        },
        "sourceIds": [
          "s4",
          "s7"
        ]
      },
      {
        "id": "tangerines-music",
        "area": "sound",
        "prompt": {
          "en": "Craft analysis identifies restrained recurring strings within the chamber structure. Which approach would you choose in a new production exercise?",
          "nb": "Faganalysen identifiserer tilbakeholdne gjentatte strykere i kammerstrukturen. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "L’analyse relève des cordes récurrentes et retenues dans la structure de chambre. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A análise identifica cordas recorrentes e contidas na estrutura de câmara. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Add music to force a single emotional interpretation",
              "nb": "Legg til musikk for å tvinge frem én følelsestolkning",
              "fr": "Ajouter une musique pour imposer une seule interprétation",
              "pt": "Adicionar música para impor uma única interpretação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare sparse original musical cues with unscored dialogue",
              "nb": "Sammenlign sparsomme originale musikkinnslag med dialog uten musikk",
              "fr": "Comparer de rares motifs originaux à des dialogues sans musique",
              "pt": "Comparar motivos originais esparsos com diálogo sem música"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Craft analysis identifies restrained recurring strings within the chamber structure. In a new exercise, test this approach: Compare sparse original musical cues with unscored dialogue.",
          "nb": "Faganalysen identifiserer tilbakeholdne gjentatte strykere i kammerstrukturen. Prøv denne tilnærmingen i en ny øvelse: Sammenlign sparsomme originale musikkinnslag med dialog uten musikk.",
          "fr": "L’analyse relève des cordes récurrentes et retenues dans la structure de chambre. Dans un nouvel exercice, tester cette approche : Comparer de rares motifs originaux à des dialogues sans musique.",
          "pt": "A análise identifica cordas recorrentes e contidas na estrutura de câmara. Num novo exercício, testar esta abordagem: Comparar motivos originais esparsos com diálogo sem música."
        },
        "sourceIds": [
          "s7",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_paterson_2016",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Everyday repetition, poetry montage and transit locations",
      "nb": "Hverdagsgjentakelse, poesimontasje og kollektivsteder",
      "fr": "Répétition quotidienne, montage poétique et lieux de transport",
      "pt": "Repetição quotidiana, montagem poética e locais de transporte"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Amazon Studios Announces Jim Jarmusch's Paterson to be Next Amazon Original Movie",
        "publisher": "Amazon Studios",
        "url": "https://press.aboutamazon.com/2016/1/amazon-studios-announces-jim-jarmuschs-paterson-to-be-next-amazon-original-movie"
      },
      {
        "id": "s2",
        "title": "Jim Jarmusch on Paterson and Gimme Danger",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/article/jim-jarmusch-paterson-gimme-danger-interview/"
      },
      {
        "id": "s3",
        "title": "Poetry in motion: Fred Elmes ASC / Paterson",
        "publisher": "British Cinematographer",
        "url": "https://britishcinematographer.co.uk/fred-elmes-asc-paterson/"
      },
      {
        "id": "s5",
        "title": "Paterson – first look",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/paterson-first-look"
      },
      {
        "id": "s7",
        "title": "The Hardest Parts About Producing Jim Jarmusch's Paterson? The Bus and That Very Special Dog",
        "publisher": "No Film School",
        "url": "https://nofilmschool.com/2016/05/paterson-producers-jim-jarmusch-nellie-palm-dog-award-cannes-2016"
      }
    ],
    "questions": [
      {
        "id": "paterson-routine",
        "area": "camera",
        "prompt": {
          "en": "Repeated shots vary subtly within the daily routine. Which approach would you choose in a new production exercise?",
          "nb": "Gjentatte bilder varierer subtilt innenfor hverdagsrutinen. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les plans répétés varient subtilement dans la routine quotidienne. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Planos repetidos variam subtilmente na rotina quotidiana. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Film the same routine twice with a meaningful change in composition",
              "nb": "Film samme rutine to ganger med en meningsfull komposisjonsendring",
              "fr": "Filmer la même routine deux fois avec une variation significative du cadre",
              "pt": "Filmar a mesma rotina duas vezes com mudança significativa de composição"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Repeat identical footage without regard to dramatic changes",
              "nb": "Gjenta identiske opptak uten hensyn til dramatiske endringer",
              "fr": "Répéter les mêmes images sans considérer les changements dramatiques",
              "pt": "Repetir imagens idênticas sem considerar mudanças dramáticas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Repeated shots vary subtly within the daily routine. In a new exercise, test this approach: Film the same routine twice with a meaningful change in composition.",
          "nb": "Gjentatte bilder varierer subtilt innenfor hverdagsrutinen. Prøv denne tilnærmingen i en ny øvelse: Film samme rutine to ganger med en meningsfull komposisjonsendring.",
          "fr": "Les plans répétés varient subtilement dans la routine quotidienne. Dans un nouvel exercice, tester cette approche : Filmer la même routine deux fois avec une variation significative du cadre.",
          "pt": "Planos repetidos variam subtilmente na rotina quotidiana. Num novo exercício, testar esta abordagem: Filmar a mesma rotina duas vezes com mudança significativa de composição."
        },
        "sourceIds": [
          "s3",
          "s5"
        ]
      },
      {
        "id": "paterson-poetry",
        "area": "research",
        "prompt": {
          "en": "The filmmaker and cinematographer describe poetry and montage as part of the structure. Which approach would you choose in a new production exercise?",
          "nb": "Filmskaperen og fotografen beskriver poesi og montasje som del av strukturen. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le cinéaste et le directeur photo décrivent poésie et montage comme éléments structurels. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O cineasta e o diretor de fotografia descrevem poesia e montagem como parte da estrutura. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop an original poem and compare its placement against everyday images",
              "nb": "Utvikle et originalt dikt og sammenlign plassering mot hverdagsbilder",
              "fr": "Développer un poème original et comparer sa place face aux images quotidiennes",
              "pt": "Criar poema original e comparar colocação perante imagens quotidianas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Illustrate every line literally without testing rhythm",
              "nb": "Illustrer hver linje bokstavelig uten å prøve rytmen",
              "fr": "Illustrer chaque vers littéralement sans tester le rythme",
              "pt": "Ilustrar cada verso literalmente sem testar ritmo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The filmmaker and cinematographer describe poetry and montage as part of the structure. In a new exercise, test this approach: Develop an original poem and compare its placement against everyday images.",
          "nb": "Filmskaperen og fotografen beskriver poesi og montasje som del av strukturen. Prøv denne tilnærmingen i en ny øvelse: Utvikle et originalt dikt og sammenlign plassering mot hverdagsbilder.",
          "fr": "Le cinéaste et le directeur photo décrivent poésie et montage comme éléments structurels. Dans un nouvel exercice, tester cette approche : Développer un poème original et comparer sa place face aux images quotidiennes.",
          "pt": "O cineasta e o diretor de fotografia descrevem poesia e montagem como parte da estrutura. Num novo exercício, testar esta abordagem: Criar poema original e comparar colocação perante imagens quotidianas."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      },
      {
        "id": "paterson-transit",
        "area": "research",
        "prompt": {
          "en": "The producers describe transit negotiations and practical location constraints. Which approach would you choose in a new production exercise?",
          "nb": "Produsentene beskriver forhandlinger med kollektivtransport og praktiske stedsbegrensninger. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les producteurs décrivent négociations avec les transports et contraintes pratiques. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os produtores descrevem negociações com transportes e restrições práticas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume public services can be interrupted for any shot",
              "nb": "Anta at offentlig transport kan avbrytes for ethvert opptak",
              "fr": "Supposer que le service public peut être interrompu pour chaque plan",
              "pt": "Supor que serviços públicos podem ser interrompidos para qualquer plano"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan authorised access and continuity around service schedules",
              "nb": "Planlegg godkjent tilgang og kontinuitet rundt rutetider",
              "fr": "Prévoir accès autorisé et raccords selon les horaires de service",
              "pt": "Planear acesso autorizado e continuidade segundo horários de serviço"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The producers describe transit negotiations and practical location constraints. In a new exercise, test this approach: Plan authorised access and continuity around service schedules.",
          "nb": "Produsentene beskriver forhandlinger med kollektivtransport og praktiske stedsbegrensninger. Prøv denne tilnærmingen i en ny øvelse: Planlegg godkjent tilgang og kontinuitet rundt rutetider.",
          "fr": "Les producteurs décrivent négociations avec les transports et contraintes pratiques. Dans un nouvel exercice, tester cette approche : Prévoir accès autorisé et raccords selon les horaires de service.",
          "pt": "Os produtores descrevem negociações com transportes e restrições práticas. Num novo exercício, testar esta abordagem: Planear acesso autorizado e continuidade segundo horários de serviço."
        },
        "sourceIds": [
          "s7",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_before_sunrise_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Collaborative dialogue, walking locations and rehearsal",
      "nb": "Samarbeid om dialog, vandresteder og prøver",
      "fr": "Dialogue collaboratif, lieux de promenade et répétitions",
      "pt": "Diálogo colaborativo, locais de passeio e ensaios"
    },
    "sources": [
      {
        "id": "s1",
        "title": "The first kiss takes so long: Richard Linklater on Before Sunrise",
        "publisher": "BFI Sight and Sound",
        "url": "https://www.bfi.org.uk/sight-and-sound/features/first-kiss-takes-so-long-richard-linklater-before-sunrise"
      },
      {
        "id": "s2",
        "title": "Julie Delpy and Ethan Hawke: how we made the Before Sunrise trilogy",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2019/nov/04/julie-delpy-ethan-hawke-how-we-made-before-sunrise-trilogy-sunset-midnight"
      },
      {
        "id": "s3",
        "title": "Romancing a Trilogy: Sandra Adair Edits Before Midnight",
        "publisher": "CineMontage",
        "url": "https://cinemontage.org/sandra-adair-before-midnight/"
      },
      {
        "id": "s5",
        "title": "30 years of Before Sunrise: retracing Celine and Jesse's footsteps in Vienna",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/before-sunrise-richard-linklater-vienna-locations"
      },
      {
        "id": "s7",
        "title": "Richard Linklater, Julie Delpy and Ethan Hawke on Their Before Trilogy",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2014/01/richard-linklater-julie-delpy-ethan-hawke-on-their-before-trilogy/"
      }
    ],
    "questions": [
      {
        "id": "sunrise-writing",
        "area": "research",
        "prompt": {
          "en": "The actors describe collaborative rewriting from the audition process onward. Which approach would you choose in a new production exercise?",
          "nb": "Skuespillerne beskriver felles manusrevisjon fra castingprosessen av. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les acteurs décrivent une réécriture collective dès les auditions. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os atores descrevem reescrita colaborativa desde o casting. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Workshop a conversation and preserve both characters’ viewpoints",
              "nb": "Utvikle en samtale i fellesskap og bevar begge karakterenes perspektiver",
              "fr": "Travailler une conversation en préservant les deux points de vue",
              "pt": "Trabalhar uma conversa preservando ambos os pontos de vista"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give all narrative initiative to one character",
              "nb": "Gi alt fortellermessig initiativ til én karakter",
              "fr": "Donner toute l’initiative narrative à un seul personnage",
              "pt": "Dar toda a iniciativa narrativa a uma personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat rehearsed dialogue as necessarily spontaneous improvisation",
              "nb": "Behandle innøvd dialog som nødvendigvis spontan improvisasjon",
              "fr": "Traiter le dialogue répété comme improvisation nécessairement spontanée",
              "pt": "Tratar diálogo ensaiado como improvisação necessariamente espontânea"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The actors describe collaborative rewriting from the audition process onward. In a new exercise, test this approach: Workshop a conversation and preserve both characters’ viewpoints.",
          "nb": "Skuespillerne beskriver felles manusrevisjon fra castingprosessen av. Prøv denne tilnærmingen i en ny øvelse: Utvikle en samtale i fellesskap og bevar begge karakterenes perspektiver.",
          "fr": "Les acteurs décrivent une réécriture collective dès les auditions. Dans un nouvel exercice, tester cette approche : Travailler une conversation en préservant les deux points de vue.",
          "pt": "Os atores descrevem reescrita colaborativa desde o casting. Num novo exercício, testar esta abordagem: Trabalhar uma conversa preservando ambos os pontos de vista."
        },
        "sourceIds": [
          "s2",
          "s7"
        ]
      },
      {
        "id": "sunrise-city",
        "area": "camera",
        "prompt": {
          "en": "Vienna’s real streets and meeting places support walking and conversation. Which approach would you choose in a new production exercise?",
          "nb": "Wiens virkelige gater og møtesteder støtter vandring og samtale. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les rues et lieux réels de Vienne soutiennent la marche et la conversation. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "As ruas e locais reais de Viena sustentam caminhada e conversa. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Scout a walkable route with varied backgrounds and sound conditions",
              "nb": "Befar en gangrute med varierte bakgrunner og lydforhold",
              "fr": "Repérer un itinéraire piéton aux fonds et conditions sonores variés",
              "pt": "Reconhecer um percurso pedonal com fundos e condições sonoras variados"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose every location solely for scenic beauty",
              "nb": "Velg alle steder utelukkende etter visuell skjønnhet",
              "fr": "Choisir chaque lieu uniquement pour sa beauté",
              "pt": "Escolher cada local apenas pela beleza"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vienna’s real streets and meeting places support walking and conversation. In a new exercise, test this approach: Scout a walkable route with varied backgrounds and sound conditions.",
          "nb": "Wiens virkelige gater og møtesteder støtter vandring og samtale. Prøv denne tilnærmingen i en ny øvelse: Befar en gangrute med varierte bakgrunner og lydforhold.",
          "fr": "Les rues et lieux réels de Vienne soutiennent la marche et la conversation. Dans un nouvel exercice, tester cette approche : Repérer un itinéraire piéton aux fonds et conditions sonores variés.",
          "pt": "As ruas e locais reais de Viena sustentam caminhada e conversa. Num novo exercício, testar esta abordagem: Reconhecer um percurso pedonal com fundos e condições sonoras variados."
        },
        "sourceIds": [
          "s5",
          "s1"
        ]
      },
      {
        "id": "sunrise-rhythm",
        "area": "research",
        "prompt": {
          "en": "Adair describes shaping dense dialogue through rehearsal and editorial timing. Which approach would you choose in a new production exercise?",
          "nb": "Adair beskriver utforming av tett dialog gjennom prøver og klippetiming. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Adair décrit le façonnage du dialogue dense par répétitions et montage. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Adair descreve construção de diálogo denso por ensaios e montagem. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every pause irrespective of emotional meaning",
              "nb": "Fjern alle pauser uansett følelsesmessig betydning",
              "fr": "Supprimer chaque pause quelle que soit sa signification",
              "pt": "Eliminar todas as pausas independentemente do significado"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare pauses and reaction shots while retaining conversational flow",
              "nb": "Sammenlign pauser og reaksjonsbilder mens samtaleflyten bevares",
              "fr": "Comparer pauses et réactions en préservant le flux de conversation",
              "pt": "Comparar pausas e reações preservando fluxo da conversa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Adair describes shaping dense dialogue through rehearsal and editorial timing. In a new exercise, test this approach: Compare pauses and reaction shots while retaining conversational flow.",
          "nb": "Adair beskriver utforming av tett dialog gjennom prøver og klippetiming. Prøv denne tilnærmingen i en ny øvelse: Sammenlign pauser og reaksjonsbilder mens samtaleflyten bevares.",
          "fr": "Adair décrit le façonnage du dialogue dense par répétitions et montage. Dans un nouvel exercice, tester cette approche : Comparer pauses et réactions en préservant le flux de conversation.",
          "pt": "Adair descreve construção de diálogo denso por ensaios e montagem. Num novo exercício, testar esta abordagem: Comparar pausas e reações preservando fluxo da conversa."
        },
        "sourceIds": [
          "s3",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_before_sunset_2004",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Real-time structure, moving camera and continuity",
      "nb": "Sanntidsstruktur, bevegelig kamera og kontinuitet",
      "fr": "Structure en temps réel, caméra mobile et raccords",
      "pt": "Estrutura em tempo real, câmara móvel e continuidade"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Richard Linklater's Before Sunset",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/archives/issues/spring2004/features/paris_day.php"
      },
      {
        "id": "s1",
        "title": "Love has to be about more than commitment",
        "publisher": "Salon",
        "url": "https://www.salon.com/2004/07/02/linklater_2/"
      },
      {
        "id": "s3",
        "title": "Richard Linklater on His Before Trilogy",
        "publisher": "Directors Guild of America",
        "url": "https://www.dga.org/craft/dgaq/issues/1501-winter-2015/before-trilogy"
      },
      {
        "id": "s7",
        "title": "Gee, long time no see",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2004-jun-20-ca-verini20-story.html"
      },
      {
        "id": "s9",
        "title": "Film Independent: Richard Linklater",
        "publisher": "RogerEbert.com",
        "url": "https://www.rogerebert.com/far-flung-correspondents/film-independent-richard-linklater"
      }
    ],
    "questions": [
      {
        "id": "sunset-clock",
        "area": "research",
        "prompt": {
          "en": "Linklater describes fully scripted dialogue shaped to an eighty-minute real-time structure. Which approach would you choose in a new production exercise?",
          "nb": "Linklater beskriver ferdigskrevet dialog formet til en åtti minutters sanntidsstruktur. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Linklater décrit un dialogue écrit selon une structure de quatre-vingts minutes en temps réel. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Linklater descreve diálogo escrito numa estrutura de oitenta minutos em tempo real. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Time a fictional conversation and its transitions during rehearsal",
              "nb": "Mål varigheten av en fiktiv samtale og overgangene under prøver",
              "fr": "Chronométrer une conversation fictive et ses transitions en répétition",
              "pt": "Cronometrar uma conversa fictícia e transições durante ensaios"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume real-time drama requires unscripted dialogue",
              "nb": "Anta at sanntidsdrama krever dialog uten manus",
              "fr": "Supposer que le temps réel exige un dialogue improvisé",
              "pt": "Supor que drama em tempo real exige diálogo improvisado"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Linklater describes fully scripted dialogue shaped to an eighty-minute real-time structure. In a new exercise, test this approach: Time a fictional conversation and its transitions during rehearsal.",
          "nb": "Linklater beskriver ferdigskrevet dialog formet til en åtti minutters sanntidsstruktur. Prøv denne tilnærmingen i en ny øvelse: Mål varigheten av en fiktiv samtale og overgangene under prøver.",
          "fr": "Linklater décrit un dialogue écrit selon une structure de quatre-vingts minutes en temps réel. Dans un nouvel exercice, tester cette approche : Chronométrer une conversation fictive et ses transitions en répétition.",
          "pt": "Linklater descreve diálogo escrito numa estrutura de oitenta minutos em tempo real. Num novo exercício, testar esta abordagem: Cronometrar uma conversa fictícia e transições durante ensaios."
        },
        "sourceIds": [
          "s1",
          "s7"
        ]
      },
      {
        "id": "sunset-movement",
        "area": "camera",
        "prompt": {
          "en": "The director describes long moving shots and tightly coordinated choreography. Which approach would you choose in a new production exercise?",
          "nb": "Regissøren beskriver lange bevegelige opptak og tett koordinert koreografi. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le réalisateur décrit des plans mobiles longs et une chorégraphie coordonnée. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O realizador descreve planos móveis longos e coreografia coordenada. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse walking pace, camera path and stopping points together",
              "nb": "Øv gangtempo, kamerabane og stoppunkter samlet",
              "fr": "Répéter ensemble allure, trajet caméra et points d’arrêt",
              "pt": "Ensaiar juntos ritmo de marcha, trajeto de câmara e paragens"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let the camera operator discover every obstacle during recording",
              "nb": "La fotografen oppdage alle hindringer under opptak",
              "fr": "Laisser le cadreur découvrir tous les obstacles pendant la prise",
              "pt": "Deixar operador descobrir todos os obstáculos durante gravação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director describes long moving shots and tightly coordinated choreography. In a new exercise, test this approach: Rehearse walking pace, camera path and stopping points together.",
          "nb": "Regissøren beskriver lange bevegelige opptak og tett koordinert koreografi. Prøv denne tilnærmingen i en ny øvelse: Øv gangtempo, kamerabane og stoppunkter samlet.",
          "fr": "Le réalisateur décrit des plans mobiles longs et une chorégraphie coordonnée. Dans un nouvel exercice, tester cette approche : Répéter ensemble allure, trajet caméra et points d’arrêt.",
          "pt": "O realizador descreve planos móveis longos e coreografia coordenada. Num novo exercício, testar esta abordagem: Ensaiar juntos ritmo de marcha, trajeto de câmara e paragens."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      },
      {
        "id": "sunset-continuity",
        "area": "camera",
        "prompt": {
          "en": "The taxi scene required matching changing traffic and natural light across takes. Which approach would you choose in a new production exercise?",
          "nb": "Drosjescenen krevde samsvar mellom skiftende trafikk og naturlig lys på tvers av opptak. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La scène du taxi exigeait des raccords de circulation et de lumière changeantes. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A cena do táxi exigiu continuidade de trânsito e luz variável entre tomadas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Join takes solely according to dialogue wording",
              "nb": "Sett sammen opptak utelukkende etter replikkordlyd",
              "fr": "Assembler les prises uniquement selon les paroles",
              "pt": "Juntar tomadas apenas pela formulação do diálogo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare takes for light and reaction continuity in a stationary mock-up",
              "nb": "Sammenlign opptak for lys- og reaksjonskontinuitet i en stillestående modell",
              "fr": "Comparer prises pour raccords lumineux et réactions dans une maquette fixe",
              "pt": "Comparar tomadas por continuidade de luz e reação numa maquete fixa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The taxi scene required matching changing traffic and natural light across takes. In a new exercise, test this approach: Compare takes for light and reaction continuity in a stationary mock-up.",
          "nb": "Drosjescenen krevde samsvar mellom skiftende trafikk og naturlig lys på tvers av opptak. Prøv denne tilnærmingen i en ny øvelse: Sammenlign opptak for lys- og reaksjonskontinuitet i en stillestående modell.",
          "fr": "La scène du taxi exigeait des raccords de circulation et de lumière changeantes. Dans un nouvel exercice, tester cette approche : Comparer prises pour raccords lumineux et réactions dans une maquette fixe.",
          "pt": "A cena do táxi exigiu continuidade de trânsito e luz variável entre tomadas. Num novo exercício, testar esta abordagem: Comparar tomadas por continuidade de luz e reação numa maquete fixa."
        },
        "sourceIds": [
          "s9",
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_clerks_1994",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Microbudget planning, monochrome photography and location writing",
      "nb": "Mikrobudsjett, svart-hvitt-fotografi og stedsbasert manus",
      "fr": "Microbudget, photographie monochrome et écriture de lieu",
      "pt": "Micro-orçamento, fotografia monocromática e escrita de local"
    },
    "sources": [
      {
        "id": "s3",
        "title": "As Clerks Turns 30, Look Back at Kevin Smith's Iconic Fest Appearances",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/as-clerks-turns-30-look-back-at-kevin-smiths-iconic-fest-appearances/"
      },
      {
        "id": "s4",
        "title": "How Kevin Smith Made and Distributed Red State His Own Way",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/how-kevin-smith-made-and-distributed-red-state-his-own-way-3/"
      },
      {
        "id": "s5",
        "title": "Women Rule 2019 National Film Registry",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/item/prn-19-116/women-rule-2019-national-film-registry/2019-12-11/"
      },
      {
        "id": "s6",
        "title": "Kevin and David Make a Porno",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/kevin-smith-david-klein-zack-and-miri-make-a-porno-20081014/"
      },
      {
        "id": "s7",
        "title": "Kevin Smith Breaks Down His Most Iconic Films",
        "publisher": "GQ",
        "url": "https://www.gq.com/video/watch/iconic-characters-kevin-smith-breaks-down-his-most-iconic-films"
      }
    ],
    "questions": [
      {
        "id": "clerks-budget",
        "area": "research",
        "prompt": {
          "en": "Smith reports a microbudget for the store-based independent production. Which approach would you choose in a new production exercise?",
          "nb": "Smith oppgir et mikrobudsjett for den uavhengige butikkproduksjonen. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Smith rapporte un microbudget pour la production indépendante en magasin. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Smith refere um micro-orçamento para a produção independente numa loja. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Separate production costs, later distribution and revenues in a sample ledger",
              "nb": "Skill produksjonskostnader, senere distribusjon og inntekter i et eksempelregnskap",
              "fr": "Séparer coûts, distribution ultérieure et recettes dans un exemple",
              "pt": "Separar custos, distribuição posterior e receitas num exemplo contabilístico"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat theatrical gross as the filmmaker’s net profit",
              "nb": "Behandle kinoinntektene som filmskaperens nettofortjeneste",
              "fr": "Traiter les recettes brutes comme bénéfice net du cinéaste",
              "pt": "Tratar receita bruta como lucro líquido do cineasta"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Smith reports a microbudget for the store-based independent production. In a new exercise, test this approach: Separate production costs, later distribution and revenues in a sample ledger.",
          "nb": "Smith oppgir et mikrobudsjett for den uavhengige butikkproduksjonen. Prøv denne tilnærmingen i en ny øvelse: Skill produksjonskostnader, senere distribusjon og inntekter i et eksempelregnskap.",
          "fr": "Smith rapporte un microbudget pour la production indépendante en magasin. Dans un nouvel exercice, tester cette approche : Séparer coûts, distribution ultérieure et recettes dans un exemple.",
          "pt": "Smith refere um micro-orçamento para a produção independente numa loja. Num novo exercício, testar esta abordagem: Separar custos, distribuição posterior e receitas num exemplo contabilístico."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      },
      {
        "id": "clerks-monochrome",
        "area": "camera",
        "prompt": {
          "en": "Smith describes fluorescent store lighting and limited resources informing monochrome capture. Which approach would you choose in a new production exercise?",
          "nb": "Smith beskriver butikkens lysrør og begrensede ressurser som grunnlag for svart-hvitt-opptak. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Smith décrit les fluorescents et ressources limitées motivant la capture monochrome. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Smith descreve fluorescentes e recursos limitados motivando captação monocromática. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare monochrome and colour tests under existing practical lights",
              "nb": "Sammenlign svart-hvitt- og fargeprøver under eksisterende praktisk lys",
              "fr": "Comparer essais monochromes et couleur sous l’éclairage existant",
              "pt": "Comparar testes monocromáticos e a cores sob luz existente"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume monochrome eliminates all lighting decisions",
              "nb": "Anta at svart-hvitt fjerner alle lysvalg",
              "fr": "Supposer que le monochrome supprime toute décision d’éclairage",
              "pt": "Supor que monocromia elimina todas as decisões de luz"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Smith describes fluorescent store lighting and limited resources informing monochrome capture. In a new exercise, test this approach: Compare monochrome and colour tests under existing practical lights.",
          "nb": "Smith beskriver butikkens lysrør og begrensede ressurser som grunnlag for svart-hvitt-opptak. Prøv denne tilnærmingen i en ny øvelse: Sammenlign svart-hvitt- og fargeprøver under eksisterende praktisk lys.",
          "fr": "Smith décrit les fluorescents et ressources limitées motivant la capture monochrome. Dans un nouvel exercice, tester cette approche : Comparer essais monochromes et couleur sous l’éclairage existant.",
          "pt": "Smith descreve fluorescentes e recursos limitados motivando captação monocromática. Num novo exercício, testar esta abordagem: Comparar testes monocromáticos e a cores sob luz existente."
        },
        "sourceIds": [
          "s6",
          "s7"
        ]
      },
      {
        "id": "clerks-store",
        "area": "research",
        "prompt": {
          "en": "Smith wrote from experience working in a convenience store. Which approach would you choose in a new production exercise?",
          "nb": "Smith skrev med utgangspunkt i erfaring fra butikkarbeid. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Smith écrivait à partir de son expérience en supérette. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Smith escreveu a partir da experiência numa loja de conveniência. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Copy identifiable customer conversations without consent",
              "nb": "Kopier identifiserbare kundesamtaler uten samtykke",
              "fr": "Copier des conversations identifiables sans consentement",
              "pt": "Copiar conversas identificáveis sem consentimento"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop fictional dialogue around observed work routines",
              "nb": "Utvikle fiktiv dialog rundt observerte arbeidsrutiner",
              "fr": "Développer des dialogues fictifs autour de routines observées",
              "pt": "Desenvolver diálogo ficcional em torno de rotinas observadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Smith wrote from experience working in a convenience store. In a new exercise, test this approach: Develop fictional dialogue around observed work routines.",
          "nb": "Smith skrev med utgangspunkt i erfaring fra butikkarbeid. Prøv denne tilnærmingen i en ny øvelse: Utvikle fiktiv dialog rundt observerte arbeidsrutiner.",
          "fr": "Smith écrivait à partir de son expérience en supérette. Dans un nouvel exercice, tester cette approche : Développer des dialogues fictifs autour de routines observées.",
          "pt": "Smith escreveu a partir da experiência numa loja de conveniência. Num novo exercício, testar esta abordagem: Desenvolver diálogo ficcional em torno de rotinas observadas."
        },
        "sourceIds": [
          "s6",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_fargo_1996",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Snow compositions, regional performance and fictional provenance",
      "nb": "Snøkomposisjoner, regionalt skuespillerarbeid og fiktiv proveniens",
      "fr": "Compositions enneigées, jeu régional et provenance fictionnelle",
      "pt": "Composições nevadas, atuação regional e proveniência ficcional"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Fargo: Cold-Blooded Scheming",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/articles/fargo-cold-blooded-scheming"
      },
      {
        "id": "s1",
        "title": "Hell freezes over: the Coen brothers on Fargo",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/features/joel-ethan-coen-brothers-fargo-1996"
      },
      {
        "id": "s2",
        "title": "Fargo",
        "publisher": "American Film Institute",
        "url": "https://catalog.afi.com/Film/60219-FARGO"
      },
      {
        "id": "s4",
        "title": "Closer to the Life Than the Conventions of Cinema: Interview with the Coen Brothers",
        "publisher": "Cambridge University Press",
        "url": "https://www.cambridge.org/core/books/abs/coen-brothers-fargo/closer-to-the-life-than-the-conventions-of-cinema-interview-with-the-coen-brothers-conducted-in-cannes-on-may-16-1996/0ED806DBF86325321DD9F95D58B88AB5"
      },
      {
        "id": "s6",
        "title": "Fargo",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/fargo/"
      },
      {
        "id": "s9",
        "title": "Interview: Roger and James Deakins on Cinematography and Navigating a Changing Film World",
        "publisher": "The Reveal",
        "url": "https://thereveal.film/interview-roger-and-james-deakins-on-cinematography-and-navigating-a-changing-film-world/"
      }
    ],
    "questions": [
      {
        "id": "fargo-snow",
        "area": "camera",
        "prompt": {
          "en": "Deakins describes revising a planned composition in response to the actual snowy location. Which approach would you choose in a new production exercise?",
          "nb": "Deakins beskriver revisjon av en planlagt komposisjon i møte med det faktiske snølandskapet. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Deakins décrit une composition modifiée selon le lieu enneigé réel. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Deakins descreve composição revista segundo o local nevado real. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare storyboard intent with a location framing test",
              "nb": "Sammenlign storyboardets hensikt med en utsnittsprøve på stedet",
              "fr": "Comparer intention du storyboard et essai de cadre sur place",
              "pt": "Comparar intenção do storyboard e teste de enquadramento no local"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Follow the storyboard regardless of what the location offers",
              "nb": "Følg storyboardet uansett hva stedet tilbyr",
              "fr": "Suivre le storyboard indépendamment des possibilités du lieu",
              "pt": "Seguir storyboard independentemente do que o local oferece"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Deakins describes revising a planned composition in response to the actual snowy location. In a new exercise, test this approach: Compare storyboard intent with a location framing test.",
          "nb": "Deakins beskriver revisjon av en planlagt komposisjon i møte med det faktiske snølandskapet. Prøv denne tilnærmingen i en ny øvelse: Sammenlign storyboardets hensikt med en utsnittsprøve på stedet.",
          "fr": "Deakins décrit une composition modifiée selon le lieu enneigé réel. Dans un nouvel exercice, tester cette approche : Comparer intention du storyboard et essai de cadre sur place.",
          "pt": "Deakins descreve composição revista segundo o local nevado real. Num novo exercício, testar esta abordagem: Comparar intenção do storyboard e teste de enquadramento no local."
        },
        "sourceIds": [
          "s0",
          "s9"
        ]
      },
      {
        "id": "fargo-regional",
        "area": "research",
        "prompt": {
          "en": "The filmmakers discuss regional speech, casting and everyday detail. Which approach would you choose in a new production exercise?",
          "nb": "Filmskaperne omtaler regional tale, casting og hverdagsdetaljer. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les cinéastes évoquent parole régionale, casting et détails quotidiens. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os cineastas discutem fala regional, casting e detalhes quotidianos. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Work with regional advisers to test dialogue without caricature",
              "nb": "Arbeid med regionale rådgivere for å prøve dialog uten karikatur",
              "fr": "Travailler avec des conseillers régionaux pour tester le dialogue sans caricature",
              "pt": "Trabalhar com consultores regionais para testar diálogo sem caricatura"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Exaggerate every accent independently of character",
              "nb": "Overdriv alle aksenter uavhengig av karakter",
              "fr": "Exagérer chaque accent indépendamment du personnage",
              "pt": "Exagerar cada sotaque independentemente da personagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The filmmakers discuss regional speech, casting and everyday detail. In a new exercise, test this approach: Work with regional advisers to test dialogue without caricature.",
          "nb": "Filmskaperne omtaler regional tale, casting og hverdagsdetaljer. Prøv denne tilnærmingen i en ny øvelse: Arbeid med regionale rådgivere for å prøve dialog uten karikatur.",
          "fr": "Les cinéastes évoquent parole régionale, casting et détails quotidiens. Dans un nouvel exercice, tester cette approche : Travailler avec des conseillers régionaux pour tester le dialogue sans caricature.",
          "pt": "Os cineastas discutem fala regional, casting e detalhes quotidianos. Num novo exercício, testar esta abordagem: Trabalhar com consultores regionais para testar diálogo sem caricatura."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "fargo-fiction",
        "area": "research",
        "prompt": {
          "en": "The filmmakers distinguish invented characters from the claim of factual inspiration. Which approach would you choose in a new production exercise?",
          "nb": "Filmskaperne skiller oppdiktede karakterer fra påstanden om faktisk inspirasjon. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les cinéastes distinguent personnages inventés et affirmation d’inspiration factuelle. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os cineastas distinguem personagens inventadas da alegação de inspiração factual. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat a film’s opening claim as sufficient historical evidence",
              "nb": "Behandle filmens åpningspåstand som tilstrekkelig historisk bevis",
              "fr": "Traiter l’affirmation initiale comme preuve historique suffisante",
              "pt": "Tratar afirmação inicial como prova histórica suficiente"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Clearly label fictional material in research and teaching notes",
              "nb": "Merk fiktivt materiale tydelig i research- og undervisningsnotater",
              "fr": "Identifier clairement la fiction dans les notes de recherche et pédagogie",
              "pt": "Identificar claramente ficção nas notas de pesquisa e ensino"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The filmmakers distinguish invented characters from the claim of factual inspiration. In a new exercise, test this approach: Clearly label fictional material in research and teaching notes.",
          "nb": "Filmskaperne skiller oppdiktede karakterer fra påstanden om faktisk inspirasjon. Prøv denne tilnærmingen i en ny øvelse: Merk fiktivt materiale tydelig i research- og undervisningsnotater.",
          "fr": "Les cinéastes distinguent personnages inventés et affirmation d’inspiration factuelle. Dans un nouvel exercice, tester cette approche : Identifier clairement la fiction dans les notes de recherche et pédagogie.",
          "pt": "Os cineastas distinguem personagens inventadas da alegação de inspiração factual. Num novo exercício, testar esta abordagem: Identificar claramente ficção nas notas de pesquisa e ensino."
        },
        "sourceIds": [
          "s4",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_big_lebowski_1998",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Dream transitions, costume performance and source music",
      "nb": "Drømmeoverganger, kostymespill og kildemusikk",
      "fr": "Transitions oniriques, jeu costumé et musique de source",
      "pt": "Transições oníricas, figurino e música de fonte"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Sleeping and Severed Toes: Ethan Coen & Joel Coen on the Art of Screenwriting",
        "publisher": "Focus Features",
        "url": "https://www.focusfeatures.com/article/sleeping_and_severed_toes__ethan_coen___joel_coen_on_the_art_o"
      },
      {
        "id": "s5",
        "title": "Mary Zophres — Costume Designer",
        "publisher": "Team Deakins",
        "url": "https://teamdeakins.libsyn.com/mary-zophres-costume-designer"
      },
      {
        "id": "s6",
        "title": "The Big Lebowski",
        "publisher": "Carter Burwell",
        "url": "https://www.carterburwell.com/projects/Big_Lebowski.shtml"
      },
      {
        "id": "s7",
        "title": "The Perfect Match — Hollywood Costume Collaborations",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/events/perfect-match-hollywood-costume-collaborations"
      },
      {
        "id": "s8",
        "title": "Michael Barry on His Career in Film Sound",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/35311-michael-barry-talks-about-sound-in-film/"
      },
      {
        "id": "s9",
        "title": "Jeff Bridges: The Wanderer",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/jeff-bridges-the-wanderer/"
      }
    ],
    "questions": [
      {
        "id": "lebowski-dream",
        "area": "research",
        "prompt": {
          "en": "The writers describe elaborate dream sequences as expressions of character viewpoint. Which approach would you choose in a new production exercise?",
          "nb": "Manusforfatterne beskriver omfattende drømmesekvenser som uttrykk for karakterperspektiv. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les auteurs décrivent des séquences oniriques exprimant le point de vue. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os autores descrevem sequências oníricas como expressão do ponto de vista. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Develop an original dream sequence from established character motifs",
              "nb": "Utvikle en original drømmesekvens fra etablerte karaktermotiver",
              "fr": "Développer un rêve original à partir de motifs du personnage",
              "pt": "Desenvolver sonho original a partir de motivos da personagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Add spectacle unrelated to the character’s experience",
              "nb": "Legg til spektakel uten sammenheng med karakterens opplevelse",
              "fr": "Ajouter un spectacle sans rapport avec l’expérience du personnage",
              "pt": "Adicionar espetáculo sem relação com experiência da personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The writers describe elaborate dream sequences as expressions of character viewpoint. In a new exercise, test this approach: Develop an original dream sequence from established character motifs.",
          "nb": "Manusforfatterne beskriver omfattende drømmesekvenser som uttrykk for karakterperspektiv. Prøv denne tilnærmingen i en ny øvelse: Utvikle en original drømmesekvens fra etablerte karaktermotiver.",
          "fr": "Les auteurs décrivent des séquences oniriques exprimant le point de vue. Dans un nouvel exercice, tester cette approche : Développer un rêve original à partir de motifs du personnage.",
          "pt": "Os autores descrevem sequências oníricas como expressão do ponto de vista. Num novo exercício, testar esta abordagem: Desenvolver sonho original a partir de motivos da personagem."
        },
        "sourceIds": [
          "s1",
          "s7"
        ]
      },
      {
        "id": "lebowski-costume",
        "area": "research",
        "prompt": {
          "en": "Zophres describes fittings and costume’s influence on posture and performance. Which approach would you choose in a new production exercise?",
          "nb": "Zophres beskriver kostymeprøver og kostymets innflytelse på kroppsholdning og spill. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Zophres décrit les essayages et l’influence du costume sur posture et jeu. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Zophres descreve provas e influência do figurino na postura e atuação. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare movement and silhouette in actor-led costume tests",
              "nb": "Sammenlign bevegelse og silhuett i skuespillerstyrte kostymeprøver",
              "fr": "Comparer mouvement et silhouette lors d’essais avec les acteurs",
              "pt": "Comparar movimento e silhueta em testes de figurino com atores"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Approve costume from a hanger without testing movement",
              "nb": "Godkjenn kostyme på kleshenger uten å prøve bevegelse",
              "fr": "Valider le costume sur cintre sans tester les mouvements",
              "pt": "Aprovar figurino no cabide sem testar movimento"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Zophres describes fittings and costume’s influence on posture and performance. In a new exercise, test this approach: Compare movement and silhouette in actor-led costume tests.",
          "nb": "Zophres beskriver kostymeprøver og kostymets innflytelse på kroppsholdning og spill. Prøv denne tilnærmingen i en ny øvelse: Sammenlign bevegelse og silhuett i skuespillerstyrte kostymeprøver.",
          "fr": "Zophres décrit les essayages et l’influence du costume sur posture et jeu. Dans un nouvel exercice, tester cette approche : Comparer mouvement et silhouette lors d’essais avec les acteurs.",
          "pt": "Zophres descreve provas e influência do figurino na postura e atuação. Num novo exercício, testar esta abordagem: Comparar movimento e silhueta em testes de figurino com atores."
        },
        "sourceIds": [
          "s5",
          "s9"
        ]
      },
      {
        "id": "lebowski-music",
        "area": "sound",
        "prompt": {
          "en": "Burwell describes transitions between score and music heard within the story world. Which approach would you choose in a new production exercise?",
          "nb": "Burwell beskriver overganger mellom filmmusikk og musikk hørt i fortellingens verden. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Burwell décrit les transitions entre musique de fosse et musique diégétique. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Burwell descreve transições entre música de acompanhamento e música diegética. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Mix source music and score identically regardless of perspective",
              "nb": "Miks kildemusikk og filmmusikk identisk uansett perspektiv",
              "fr": "Mixer source et musique de fosse sans distinction de perspective",
              "pt": "Misturar fonte e música de acompanhamento sem distinguir perspetiva"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the result without comparing alternative approaches",
              "nb": "Godkjenn resultatet uten å sammenligne alternative tilnærminger",
              "fr": "Valider le résultat sans comparer les approches alternatives",
              "pt": "Aprovar o resultado sem comparar abordagens alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test an original cue moving between radio source and score",
              "nb": "Prøv et originalt musikkinnslag som går mellom radiokilde og filmmusikk",
              "fr": "Tester un motif original passant de la radio à la musique de fosse",
              "pt": "Testar motivo original passando de fonte rádio à música de acompanhamento"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Burwell describes transitions between score and music heard within the story world. In a new exercise, test this approach: Test an original cue moving between radio source and score.",
          "nb": "Burwell beskriver overganger mellom filmmusikk og musikk hørt i fortellingens verden. Prøv denne tilnærmingen i en ny øvelse: Prøv et originalt musikkinnslag som går mellom radiokilde og filmmusikk.",
          "fr": "Burwell décrit les transitions entre musique de fosse et musique diégétique. Dans un nouvel exercice, tester cette approche : Tester un motif original passant de la radio à la musique de fosse.",
          "pt": "Burwell descreve transições entre música de acompanhamento e música diegética. Num novo exercício, testar esta abordagem: Testar motivo original passando de fonte rádio à música de acompanhamento."
        },
        "sourceIds": [
          "s6",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_trainspotting_1996",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Adaptation, subjective imagery and archival versions",
      "nb": "Adaptasjon, subjektivt bildespråk og arkivversjoner",
      "fr": "Adaptation, images subjectives et versions archivées",
      "pt": "Adaptação, imagens subjetivas e versões de arquivo"
    },
    "sources": [
      {
        "id": "s1",
        "title": "The Trainspotting phenomenon... 20 years on",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/trainspotting-phenomenon-20-years"
      },
      {
        "id": "s2",
        "title": "Trainspotting",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/29627-trainspotting"
      },
      {
        "id": "s3",
        "title": "Trainspotting: behind the scenes by Danny Boyle, Ewan McGregor, Irvine Welsh and more",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/gallery/2021/oct/25/trainspotting-behind-the-scenes-danny-boyle-ewan-mcgregor-irvine-welsh-harvey-weinstein"
      },
      {
        "id": "s4",
        "title": "Well spotted",
        "publisher": "The Irish Times",
        "url": "https://www.irishtimes.com/news/well-spotted-1.30690"
      },
      {
        "id": "s5",
        "title": "Typescript screenplay of Trainspotting by John Hodge",
        "publisher": "University of Edinburgh",
        "url": "https://archives.collections.ed.ac.uk/repositories/2/resources/85641"
      },
      {
        "id": "s9",
        "title": "Trainspotting",
        "publisher": "British Board of Film Classification",
        "url": "https://www.bbfc.co.uk/release/trainspotting-q29sbgvjdglvbjpwwc0zndmxmdu"
      }
    ],
    "questions": [
      {
        "id": "trainspotting-voice",
        "area": "research",
        "prompt": {
          "en": "Hodge describes reorganising linked stories around Renton’s voice. Which approach would you choose in a new production exercise?",
          "nb": "Hodge beskriver omorganisering av sammenknyttede historier rundt Rentons stemme. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Hodge décrit la réorganisation de récits liés autour de la voix de Renton. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Hodge descreve reorganização de histórias ligadas em torno da voz de Renton. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map an original ensemble story through one selected narrative voice",
              "nb": "Kartlegg en original ensemblefortelling gjennom én valgt fortellerstemme",
              "fr": "Cartographier un récit choral original autour d’une voix choisie",
              "pt": "Mapear narrativa coral original através de uma voz escolhida"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Copy the literary structure without testing cinematic clarity",
              "nb": "Kopier litterær struktur uten å prøve filmatisk klarhet",
              "fr": "Copier la structure littéraire sans tester sa clarté filmique",
              "pt": "Copiar estrutura literária sem testar clareza cinematográfica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Give every character identical narration",
              "nb": "Gi alle karakterer identisk fortellerstemme",
              "fr": "Donner à chaque personnage une narration identique",
              "pt": "Dar narração idêntica a cada personagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Hodge describes reorganising linked stories around Renton’s voice. In a new exercise, test this approach: Map an original ensemble story through one selected narrative voice.",
          "nb": "Hodge beskriver omorganisering av sammenknyttede historier rundt Rentons stemme. Prøv denne tilnærmingen i en ny øvelse: Kartlegg en original ensemblefortelling gjennom én valgt fortellerstemme.",
          "fr": "Hodge décrit la réorganisation de récits liés autour de la voix de Renton. Dans un nouvel exercice, tester cette approche : Cartographier un récit choral original autour d’une voix choisie.",
          "pt": "Hodge descreve reorganização de histórias ligadas em torno da voz de Renton. Num novo exercício, testar esta abordagem: Mapear narrativa coral original através de uma voz escolhida."
        },
        "sourceIds": [
          "s3",
          "s4",
          "s5"
        ]
      },
      {
        "id": "trainspotting-subjective",
        "area": "camera",
        "prompt": {
          "en": "Production materials document practical construction of subjective sequences. Which approach would you choose in a new production exercise?",
          "nb": "Produksjonsmaterialet dokumenterer fysisk konstruksjon av subjektive sekvenser. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les archives documentent la construction pratique de séquences subjectives. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Os arquivos documentam construção prática de sequências subjetivas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume spectacle alone communicates inner experience",
              "nb": "Anta at spektakel alene formidler indre opplevelse",
              "fr": "Supposer que le spectacle seul communique l’expérience intérieure",
              "pt": "Supor que espetáculo por si comunica experiência interior"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a safe miniature and storyboard for an original subjective scene",
              "nb": "Prøv en trygg miniatyr og storyboard til en original subjektiv scene",
              "fr": "Tester une maquette sûre et un storyboard pour une scène subjective originale",
              "pt": "Testar maquete segura e storyboard para cena subjetiva original"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose effects without considering character perspective",
              "nb": "Velg effekter uten å vurdere karakterperspektiv",
              "fr": "Choisir les effets sans considérer le point de vue",
              "pt": "Escolher efeitos sem considerar perspetiva"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Production materials document practical construction of subjective sequences. In a new exercise, test this approach: Test a safe miniature and storyboard for an original subjective scene.",
          "nb": "Produksjonsmaterialet dokumenterer fysisk konstruksjon av subjektive sekvenser. Prøv denne tilnærmingen i en ny øvelse: Prøv en trygg miniatyr og storyboard til en original subjektiv scene.",
          "fr": "Les archives documentent la construction pratique de séquences subjectives. Dans un nouvel exercice, tester cette approche : Tester une maquette sûre et un storyboard pour une scène subjective originale.",
          "pt": "Os arquivos documentam construção prática de sequências subjetivas. Num novo exercício, testar esta abordagem: Testar maquete segura e storyboard para cena subjetiva original."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "id": "trainspotting-versions",
        "area": "research",
        "prompt": {
          "en": "The sources distinguish classified releases and a later uncut restoration. Which approach would you choose in a new production exercise?",
          "nb": "Kildene skiller klassifiserte utgivelser og en senere uklippet restaurering. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les sources distinguent sorties classifiées et restauration intégrale ultérieure. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "As fontes distinguem versões classificadas e restauro integral posterior. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat every release as an identical master",
              "nb": "Behandle alle utgivelser som identisk master",
              "fr": "Traiter chaque sortie comme master identique",
              "pt": "Tratar cada lançamento como master idêntico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Infer deleted material solely from runtime differences",
              "nb": "Utled slettet materiale bare fra forskjeller i spilletid",
              "fr": "Déduire les suppressions de la seule durée",
              "pt": "Deduzir cortes apenas por diferenças de duração"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record each version’s source and documented differences",
              "nb": "Registrer hver versjons kilde og dokumenterte forskjeller",
              "fr": "Consigner la source et les différences documentées de chaque version",
              "pt": "Registar fonte e diferenças documentadas de cada versão"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources distinguish classified releases and a later uncut restoration. In a new exercise, test this approach: Record each version’s source and documented differences.",
          "nb": "Kildene skiller klassifiserte utgivelser og en senere uklippet restaurering. Prøv denne tilnærmingen i en ny øvelse: Registrer hver versjons kilde og dokumenterte forskjeller.",
          "fr": "Les sources distinguent sorties classifiées et restauration intégrale ultérieure. Dans un nouvel exercice, tester cette approche : Consigner la source et les différences documentées de chaque version.",
          "pt": "As fontes distinguem versões classificadas e restauro integral posterior. Num novo exercício, testar esta abordagem: Registar fonte e diferenças documentadas de cada versão."
        },
        "sourceIds": [
          "s2",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_being_john_malkovich_1999",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Script development, practical puppetry and emotional music",
      "nb": "Manusutvikling, praktisk dukkespill og emosjonell musikk",
      "fr": "Développement du scénario, marionnettes et musique émotionnelle",
      "pt": "Desenvolvimento do argumento, marionetas e música emocional"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Being John Malkovich",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/60900-BEING-JOHN-MALKOVICH"
      },
      {
        "id": "s1",
        "title": "Being John Malkovich",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28055-being-john-malkovich"
      },
      {
        "id": "s5",
        "title": "Charlie Kaufman: how to write",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2011/oct/03/charlie-kaufman-how-to-write"
      },
      {
        "id": "s6",
        "title": "The Rough Draft: Charlie Kaufman",
        "publisher": "WIRED",
        "url": "https://www.wired.com/2008/09/the-rough-draft"
      },
      {
        "id": "s8",
        "title": "Being John Malkovich — Puppetry Journal interview",
        "publisher": "Puppetry Journal",
        "url": "https://www.hubermarionettes.com/bjm/bjminterview.html"
      },
      {
        "id": "s9",
        "title": "Being John Malkovich",
        "publisher": "Carter Burwell",
        "url": "https://www.carterburwell.com/projects/Being_John_Malkovich.shtml"
      }
    ],
    "questions": [
      {
        "id": "malkovich-rewrite",
        "area": "research",
        "prompt": {
          "en": "Jonze and Kaufman revised the script to prioritise emotional consequences over a larger confrontation. Which approach would you choose in a new production exercise?",
          "nb": "Jonze og Kaufman reviderte manuset for å prioritere emosjonelle konsekvenser fremfor en større konfrontasjon. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Jonze et Kaufman ont privilégié les conséquences émotionnelles à une confrontation plus vaste. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Jonze e Kaufman privilegiaram consequências emocionais sobre confronto maior. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare endings by their effect on character relationships",
              "nb": "Sammenlign avslutninger etter virkningen på karakterrelasjonene",
              "fr": "Comparer les fins selon leur effet sur les relations",
              "pt": "Comparar finais pelo efeito nas relações"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the largest ending solely by spectacle",
              "nb": "Velg største avslutning bare etter spektakel",
              "fr": "Choisir la fin la plus spectaculaire uniquement",
              "pt": "Escolher final maior apenas pelo espetáculo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Retain every early draft scene regardless of purpose",
              "nb": "Behold alle scener fra tidlige utkast uansett funksjon",
              "fr": "Conserver chaque scène des premiers jets sans considérer sa fonction",
              "pt": "Manter todas as cenas iniciais independentemente da função"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jonze and Kaufman revised the script to prioritise emotional consequences over a larger confrontation. In a new exercise, test this approach: Compare endings by their effect on character relationships.",
          "nb": "Jonze og Kaufman reviderte manuset for å prioritere emosjonelle konsekvenser fremfor en større konfrontasjon. Prøv denne tilnærmingen i en ny øvelse: Sammenlign avslutninger etter virkningen på karakterrelasjonene.",
          "fr": "Jonze et Kaufman ont privilégié les conséquences émotionnelles à une confrontation plus vaste. Dans un nouvel exercice, tester cette approche : Comparer les fins selon leur effet sur les relations.",
          "pt": "Jonze e Kaufman privilegiaram consequências emocionais sobre confronto maior. Num novo exercício, testar esta abordagem: Comparar finais pelo efeito nas relações."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      },
      {
        "id": "malkovich-puppet",
        "area": "camera",
        "prompt": {
          "en": "The puppetry account describes camera-specific choreography and adjustments to the marionettes. Which approach would you choose in a new production exercise?",
          "nb": "Dukkespillkilden beskriver kameratilpasset koreografi og justeringer av marionettene. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le témoignage décrit chorégraphie adaptée à la caméra et ajustements des marionnettes. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O relato descreve coreografia adaptada à câmara e ajustes das marionetas. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Assume stage puppetry and screen framing have identical requirements",
              "nb": "Anta at scenedukkespill og filmutsnitt har identiske krav",
              "fr": "Supposer que scène et cadrage ont les mêmes exigences",
              "pt": "Supor que palco e enquadramento têm requisitos idênticos"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse an original puppet gesture at the intended camera angle",
              "nb": "Øv en original dukkebevegelse fra planlagt kameravinkel",
              "fr": "Répéter un geste original de marionnette selon l’angle prévu",
              "pt": "Ensaiar gesto original de marioneta no ângulo previsto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Approve all gestures without viewing them through the camera",
              "nb": "Godkjenn alle gester uten å se dem gjennom kameraet",
              "fr": "Valider tous les gestes sans les voir à la caméra",
              "pt": "Aprovar gestos sem os ver pela câmara"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The puppetry account describes camera-specific choreography and adjustments to the marionettes. In a new exercise, test this approach: Rehearse an original puppet gesture at the intended camera angle.",
          "nb": "Dukkespillkilden beskriver kameratilpasset koreografi og justeringer av marionettene. Prøv denne tilnærmingen i en ny øvelse: Øv en original dukkebevegelse fra planlagt kameravinkel.",
          "fr": "Le témoignage décrit chorégraphie adaptée à la caméra et ajustements des marionnettes. Dans un nouvel exercice, tester cette approche : Répéter un geste original de marionnette selon l’angle prévu.",
          "pt": "O relato descreve coreografia adaptada à câmara e ajustes das marionetas. Num novo exercício, testar esta abordagem: Ensaiar gesto original de marioneta no ângulo previsto."
        },
        "sourceIds": [
          "s8",
          "s1"
        ]
      },
      {
        "id": "malkovich-score",
        "area": "sound",
        "prompt": {
          "en": "Burwell describes a warm circular score intended to ground the unusual story emotionally. Which approach would you choose in a new production exercise?",
          "nb": "Burwell beskriver en varm sirkulær filmmusikk som skulle forankre den uvanlige historien emosjonelt. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Burwell décrit une musique chaleureuse et circulaire qui ancre émotionnellement le récit étrange. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Burwell descreve música calorosa e circular para ancorar emocionalmente a história invulgar. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use music only to signal that an event is strange",
              "nb": "Bruk musikk bare for å signalisere at en hendelse er merkelig",
              "fr": "Utiliser la musique uniquement pour signaler l’étrangeté",
              "pt": "Usar música apenas para sinalizar estranheza"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose a cue without considering the character’s emotion",
              "nb": "Velg musikkinnslag uten å vurdere karakterens følelser",
              "fr": "Choisir un motif sans considérer l’émotion du personnage",
              "pt": "Escolher motivo sem considerar emoção da personagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a warm original motif with an explicitly comic musical treatment",
              "nb": "Sammenlign et varmt originalmotiv med en tydelig komisk musikkbehandling",
              "fr": "Comparer un motif original chaleureux à un traitement ouvertement comique",
              "pt": "Comparar motivo original caloroso com tratamento musical explicitamente cómico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Burwell describes a warm circular score intended to ground the unusual story emotionally. In a new exercise, test this approach: Compare a warm original motif with an explicitly comic musical treatment.",
          "nb": "Burwell beskriver en varm sirkulær filmmusikk som skulle forankre den uvanlige historien emosjonelt. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et varmt originalmotiv med en tydelig komisk musikkbehandling.",
          "fr": "Burwell décrit une musique chaleureuse et circulaire qui ancre émotionnellement le récit étrange. Dans un nouvel exercice, tester cette approche : Comparer un motif original chaleureux à un traitement ouvertement comique.",
          "pt": "Burwell descreve música calorosa e circular para ancorar emocionalmente a história invulgar. Num novo exercício, testar esta abordagem: Comparar motivo original caloroso com tratamento musical explicitamente cómico."
        },
        "sourceIds": [
          "s9",
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_requiem_for_a_dream_2000",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Rhythmic montage, colour dramaturgy and early sound design",
      "nb": "Rytmisk montasje, fargedramaturgi og tidlig lyddesign",
      "fr": "Montage rythmique, dramaturgie chromatique et conception sonore précoce",
      "pt": "Montagem rítmica, dramaturgia da cor e desenho sonoro inicial"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Requiem for a Dream: Downward Spiral",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/article/requiem-for-a-dream-downward-spiral/"
      },
      {
        "id": "s2",
        "title": "Coney Island baby",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/culture/2000/oct/30/artsfeatures"
      },
      {
        "id": "s3",
        "title": "We'll Fix It in Post",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/archives/issues/winter2003/line_items/fix_it.php"
      },
      {
        "id": "s4",
        "title": "Requiem for a Dream",
        "publisher": "James Chinlund",
        "url": "https://www.jameschinlund.com/features/requiem-for-a-dream"
      },
      {
        "id": "s5",
        "title": "The Sound of Requiem for a Dream",
        "publisher": "The Awl",
        "url": "https://www.theawl.com/2012/07/the-sound-of-requiem-for-a-dream/"
      },
      {
        "id": "s6",
        "title": "Film: Addicted to Noise",
        "publisher": "Live Design",
        "url": "https://www.livedesignonline.com/film-0"
      },
      {
        "id": "s7",
        "title": "Method Man: Jay Rabinowitz Finds that the Film Tells Him How to Edit It",
        "publisher": "CineMontage",
        "url": "https://cinemontage.org/method-man-jay-rabinowitz/"
      }
    ],
    "questions": [
      {
        "id": "requiem-montage",
        "area": "research",
        "prompt": {
          "en": "The director and editor describe rhythmic contrast and performance shaping within heightened montage. Which approach would you choose in a new production exercise?",
          "nb": "Regissøren og klipperen beskriver rytmisk kontrast og utforming av spill i intensiv montasje. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le réalisateur et le monteur décrivent contraste rythmique et travail du jeu dans un montage intense. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O realizador e o montador descrevem contraste rítmico e atuação em montagem intensa. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare rapid and restrained cuts of an ordinary daily routine",
              "nb": "Sammenlign rask og tilbakeholden klipp av en vanlig hverdagsrutine",
              "fr": "Comparer montages rapide et retenu d’une routine quotidienne",
              "pt": "Comparar cortes rápidos e contidos de uma rotina quotidiana"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the fastest possible cut for every emotion",
              "nb": "Bruk raskest mulig klipp for alle følelser",
              "fr": "Utiliser le montage le plus rapide pour chaque émotion",
              "pt": "Usar o corte mais rápido para cada emoção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose rhythm without reviewing the actor’s reactions",
              "nb": "Velg rytme uten å gjennomgå skuespillerens reaksjoner",
              "fr": "Choisir le rythme sans examiner les réactions",
              "pt": "Escolher ritmo sem rever reações do ator"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director and editor describe rhythmic contrast and performance shaping within heightened montage. In a new exercise, test this approach: Compare rapid and restrained cuts of an ordinary daily routine.",
          "nb": "Regissøren og klipperen beskriver rytmisk kontrast og utforming av spill i intensiv montasje. Prøv denne tilnærmingen i en ny øvelse: Sammenlign rask og tilbakeholden klipp av en vanlig hverdagsrutine.",
          "fr": "Le réalisateur et le monteur décrivent contraste rythmique et travail du jeu dans un montage intense. Dans un nouvel exercice, tester cette approche : Comparer montages rapide et retenu d’une routine quotidienne.",
          "pt": "O realizador e o montador descrevem contraste rítmico e atuação em montagem intensa. Num novo exercício, testar esta abordagem: Comparar cortes rápidos e contidos de uma rotina quotidiana."
        },
        "sourceIds": [
          "s2",
          "s3",
          "s7"
        ]
      },
      {
        "id": "requiem-palette",
        "area": "camera",
        "prompt": {
          "en": "Chinlund describes reserving red as a specific dramatic marker. Which approach would you choose in a new production exercise?",
          "nb": "Chinlund beskriver å reservere rødt som en bestemt dramatisk markør. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Chinlund décrit le rouge réservé comme marqueur dramatique précis. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Chinlund descreve vermelho reservado como marcador dramático específico. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat production design and photography as unrelated palettes",
              "nb": "Behandle scenografi og foto som uavhengige paletter",
              "fr": "Traiter décor et photographie comme palettes indépendantes",
              "pt": "Tratar cenografia e fotografia como paletas independentes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create a colour progression tied to a fictional character arc",
              "nb": "Lag en fargeprogresjon knyttet til et fiktivt karakterforløp",
              "fr": "Créer une progression chromatique liée à un arc fictionnel",
              "pt": "Criar progressão cromática ligada a arco ficcional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the reserved colour in every scene from the start",
              "nb": "Bruk den reserverte fargen i alle scener fra starten",
              "fr": "Utiliser la couleur réservée dès le début dans chaque scène",
              "pt": "Usar cor reservada em todas as cenas desde o início"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Chinlund describes reserving red as a specific dramatic marker. In a new exercise, test this approach: Create a colour progression tied to a fictional character arc.",
          "nb": "Chinlund beskriver å reservere rødt som en bestemt dramatisk markør. Prøv denne tilnærmingen i en ny øvelse: Lag en fargeprogresjon knyttet til et fiktivt karakterforløp.",
          "fr": "Chinlund décrit le rouge réservé comme marqueur dramatique précis. Dans un nouvel exercice, tester cette approche : Créer une progression chromatique liée à un arc fictionnel.",
          "pt": "Chinlund descreve vermelho reservado como marcador dramático específico. Num novo exercício, testar esta abordagem: Criar progressão cromática ligada a arco ficcional."
        },
        "sourceIds": [
          "s1",
          "s4"
        ]
      },
      {
        "id": "requiem-sound",
        "area": "sound",
        "prompt": {
          "en": "Emrich developed recurring montage sounds during production and picture editing. Which approach would you choose in a new production exercise?",
          "nb": "Emrich utviklet gjentatte montasjelyder under produksjon og bildeklipp. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Emrich a développé des sons récurrents pendant tournage et montage image. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Emrich desenvolveu sons recorrentes durante produção e montagem de imagem. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Wait until picture lock to consider every rhythmic sound cue",
              "nb": "Vent til bildeklippen er låst før alle rytmiske lydsignaler vurderes",
              "fr": "Attendre le montage verrouillé pour considérer tout repère rythmique",
              "pt": "Esperar montagem fechada para considerar todos os sinais rítmicos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use identical sound dynamics regardless of changes in pacing",
              "nb": "Bruk identisk lyddynamikk uansett tempoendringer",
              "fr": "Utiliser la même dynamique malgré les variations de rythme",
              "pt": "Usar dinâmica idêntica apesar de mudanças de ritmo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build temporary sounds for a harmless repetitive activity and refine them with the edit",
              "nb": "Bygg midlertidige lyder til en ufarlig gjentatt aktivitet og finjuster dem med klippen",
              "fr": "Créer des sons provisoires pour une activité anodine et les affiner au montage",
              "pt": "Criar sons provisórios para atividade inofensiva e refiná-los na montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Emrich developed recurring montage sounds during production and picture editing. In a new exercise, test this approach: Build temporary sounds for a harmless repetitive activity and refine them with the edit.",
          "nb": "Emrich utviklet gjentatte montasjelyder under produksjon og bildeklipp. Prøv denne tilnærmingen i en ny øvelse: Bygg midlertidige lyder til en ufarlig gjentatt aktivitet og finjuster dem med klippen.",
          "fr": "Emrich a développé des sons récurrents pendant tournage et montage image. Dans un nouvel exercice, tester cette approche : Créer des sons provisoires pour une activité anodine et les affiner au montage.",
          "pt": "Emrich desenvolveu sons recorrentes durante produção e montagem de imagem. Num novo exercício, testar esta abordagem: Criar sons provisórios para atividade inofensiva e refiná-los na montagem."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_buffalo_66_1998",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Reversal film, controlled performance and regional location",
      "nb": "Reverseringsfilm, kontrollert spill og regionale steder",
      "fr": "Pellicule inversible, jeu contrôlé et lieux régionaux",
      "pt": "Película reversível, atuação controlada e locais regionais"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Buffalo '66",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/60657-BUFFALO-%2766"
      },
      {
        "id": "s1",
        "title": "Behind the Mask: Cinematography in Buffalo 66",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/stories/behind-mask-cinematography-buffalo-66/"
      },
      {
        "id": "s6",
        "title": "From the Vaults: Vincent Gallo on Buffalo and Buffalo 66",
        "publisher": "The Public",
        "url": "https://www.dailypublic.com/articles/03302015/vaults-vincent-gallo-buffalo-and-buffalo-66"
      },
      {
        "id": "s7",
        "title": "Things you didn't know about Vincent Gallo's Buffalo '66",
        "publisher": "i-D",
        "url": "https://i-d.co/article/vincent-gallo-buffalo-66/"
      },
      {
        "id": "s9",
        "title": "Buffalo '66",
        "publisher": "MUBI",
        "url": "https://mubi.com/en/do/films/buffalo-66"
      }
    ],
    "questions": [
      {
        "id": "buffalo66-reversal",
        "area": "camera",
        "prompt": {
          "en": "The production used reversal stock with particular exposure and colour demands. Which approach would you choose in a new production exercise?",
          "nb": "Produksjonen brukte reverseringsfilm med særskilte krav til eksponering og farge. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La production utilisait une pellicule inversible aux exigences particulières de couleur et exposition. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A produção usou película reversível com exigências específicas de cor e exposição. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test exposure and costume colours before choosing a final capture approach",
              "nb": "Prøv eksponering og kostymefarger før endelig opptaksmetode velges",
              "fr": "Tester exposition et couleurs des costumes avant le choix de capture",
              "pt": "Testar exposição e cores dos figurinos antes de escolher captação"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all film stocks respond identically to exposure",
              "nb": "Anta at alle filmtyper reagerer identisk på eksponering",
              "fr": "Supposer que toutes les pellicules réagissent pareil à l’exposition",
              "pt": "Supor que todas as películas reagem igualmente à exposição"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose colours without reviewing how the medium renders them",
              "nb": "Velg farger uten å se hvordan mediet gjengir dem",
              "fr": "Choisir les couleurs sans vérifier leur rendu",
              "pt": "Escolher cores sem rever como o suporte as reproduz"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production used reversal stock with particular exposure and colour demands. In a new exercise, test this approach: Test exposure and costume colours before choosing a final capture approach.",
          "nb": "Produksjonen brukte reverseringsfilm med særskilte krav til eksponering og farge. Prøv denne tilnærmingen i en ny øvelse: Prøv eksponering og kostymefarger før endelig opptaksmetode velges.",
          "fr": "La production utilisait une pellicule inversible aux exigences particulières de couleur et exposition. Dans un nouvel exercice, tester cette approche : Tester exposition et couleurs des costumes avant le choix de capture.",
          "pt": "A produção usou película reversível com exigências específicas de cor e exposição. Num novo exercício, testar esta abordagem: Testar exposição e cores dos figurinos antes de escolher captação."
        },
        "sourceIds": [
          "s1",
          "s6",
          "s7"
        ]
      },
      {
        "id": "buffalo66-performance",
        "area": "research",
        "prompt": {
          "en": "The production interview distinguishes carefully controlled performances from improvisation. Which approach would you choose in a new production exercise?",
          "nb": "Produksjonsintervjuet skiller nøye kontrollert spill fra improvisasjon. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "L’entretien distingue jeu précisément contrôlé et improvisation. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A entrevista distingue atuação cuidadosamente controlada de improvisação. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat rehearsal as incompatible with emotional accuracy",
              "nb": "Behandle prøver som uforenlige med emosjonell presisjon",
              "fr": "Traiter les répétitions comme incompatibles avec la justesse émotionnelle",
              "pt": "Tratar ensaios como incompatíveis com precisão emocional"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare tightly rehearsed and exploratory takes of the same fictional scene",
              "nb": "Sammenlign nøye innøvde og utforskende opptak av samme fiktive scene",
              "fr": "Comparer prises répétées et exploratoires d’une même scène fictive",
              "pt": "Comparar tomadas ensaiadas e exploratórias da mesma cena ficcional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume naturalistic dialogue must be improvised",
              "nb": "Anta at naturalistisk dialog må improviseres",
              "fr": "Supposer que le dialogue naturaliste doit être improvisé",
              "pt": "Supor que diálogo naturalista tem de ser improvisado"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production interview distinguishes carefully controlled performances from improvisation. In a new exercise, test this approach: Compare tightly rehearsed and exploratory takes of the same fictional scene.",
          "nb": "Produksjonsintervjuet skiller nøye kontrollert spill fra improvisasjon. Prøv denne tilnærmingen i en ny øvelse: Sammenlign nøye innøvde og utforskende opptak av samme fiktive scene.",
          "fr": "L’entretien distingue jeu précisément contrôlé et improvisation. Dans un nouvel exercice, tester cette approche : Comparer prises répétées et exploratoires d’une même scène fictive.",
          "pt": "A entrevista distingue atuação cuidadosamente controlada de improvisação. Num novo exercício, testar esta abordagem: Comparar tomadas ensaiadas e exploratórias da mesma cena ficcional."
        },
        "sourceIds": [
          "s6",
          "s0"
        ]
      },
      {
        "id": "buffalo66-place",
        "area": "research",
        "prompt": {
          "en": "The film uses local Buffalo environments and a distinctive regional visual identity. Which approach would you choose in a new production exercise?",
          "nb": "Filmen bruker lokale Buffalo-miljøer og en egen regional visuell identitet. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Le film utilise des lieux de Buffalo et une identité visuelle régionale singulière. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "O filme usa locais de Buffalo e identidade visual regional distinta. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace every ordinary location with generic luxury scenery",
              "nb": "Erstatt alle vanlige steder med generiske luksuskulisser",
              "fr": "Remplacer chaque lieu ordinaire par un décor luxueux générique",
              "pt": "Substituir todos os locais comuns por cenários luxuosos genéricos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore local details that support character and mood",
              "nb": "Ignorer lokale detaljer som støtter karakter og stemning",
              "fr": "Ignorer les détails locaux qui soutiennent personnage et ambiance",
              "pt": "Ignorar detalhes locais que apoiam personagem e ambiente"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Scout ordinary local interiors and document their visual character",
              "nb": "Befar vanlige lokale interiører og dokumenter deres visuelle særpreg",
              "fr": "Repérer des intérieurs ordinaires et documenter leur caractère visuel",
              "pt": "Reconhecer interiores comuns locais e documentar caráter visual"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film uses local Buffalo environments and a distinctive regional visual identity. In a new exercise, test this approach: Scout ordinary local interiors and document their visual character.",
          "nb": "Filmen bruker lokale Buffalo-miljøer og en egen regional visuell identitet. Prøv denne tilnærmingen i en ny øvelse: Befar vanlige lokale interiører og dokumenter deres visuelle særpreg.",
          "fr": "Le film utilise des lieux de Buffalo et une identité visuelle régionale singulière. Dans un nouvel exercice, tester cette approche : Repérer des intérieurs ordinaires et documenter leur caractère visuel.",
          "pt": "O filme usa locais de Buffalo e identidade visual regional distinta. Num novo exercício, testar esta abordagem: Reconhecer interiores comuns locais e documentar caráter visual."
        },
        "sourceIds": [
          "s6",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_down_by_law_1986",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Monochrome locations, narrative ellipsis and musical identity",
      "nb": "Svart-hvitt-steder, narrativ ellipse og musikalsk identitet",
      "fr": "Lieux monochromes, ellipse narrative et identité musicale",
      "pt": "Locais monocromáticos, elipse narrativa e identidade musical"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Down by Law",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/719-down-by-law"
      },
      {
        "id": "s1",
        "title": "Jim Jarmusch: Down By Law",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/events/jim-jarmusch-down-law"
      },
      {
        "id": "s2",
        "title": "Remembering Robby Müller",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/articles/remembering-robby-m%C3%BCller"
      },
      {
        "id": "s3",
        "title": "AFI Catalog: Down by Law",
        "publisher": "American Film Institute",
        "url": "https://catalog.afi.com/Film/57310-DOWN-BY-LAW"
      },
      {
        "id": "s4",
        "title": "Jim Jarmusch Is the God of Small Things",
        "publisher": "GQ",
        "url": "https://www.gq.com/story/jim-jarmusch-is-the-god-of-small-things"
      }
    ],
    "questions": [
      {
        "id": "downbylaw-monochrome",
        "area": "camera",
        "prompt": {
          "en": "Müller’s monochrome photography responds to the Louisiana environments and unhurried rhythm. Which approach would you choose in a new production exercise?",
          "nb": "Müllers svart-hvitt-fotografi svarer på Louisiana-miljøene og den rolige rytmen. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "La photographie monochrome de Müller répond aux lieux de Louisiane et au rythme paisible. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "A fotografia monocromática de Müller responde aos locais da Louisiana e ritmo tranquilo. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare tonal separation and texture in sustained location shots",
              "nb": "Sammenlign toneseparasjon og tekstur i vedvarende stedsopptak",
              "fr": "Comparer séparation tonale et texture dans des plans de lieu prolongés",
              "pt": "Comparar separação tonal e textura em planos prolongados de locais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all colour scenes translate equally into monochrome",
              "nb": "Anta at alle fargescener fungerer likt i svart-hvitt",
              "fr": "Supposer que chaque scène couleur se transpose pareil en monochrome",
              "pt": "Supor que todas as cenas a cores passam igualmente a monocromia"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use high contrast indiscriminately in every location",
              "nb": "Bruk høy kontrast ukritisk på alle steder",
              "fr": "Utiliser un fort contraste indistinctement partout",
              "pt": "Usar alto contraste indiscriminadamente em todos os locais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Müller’s monochrome photography responds to the Louisiana environments and unhurried rhythm. In a new exercise, test this approach: Compare tonal separation and texture in sustained location shots.",
          "nb": "Müllers svart-hvitt-fotografi svarer på Louisiana-miljøene og den rolige rytmen. Prøv denne tilnærmingen i en ny øvelse: Sammenlign toneseparasjon og tekstur i vedvarende stedsopptak.",
          "fr": "La photographie monochrome de Müller répond aux lieux de Louisiane et au rythme paisible. Dans un nouvel exercice, tester cette approche : Comparer séparation tonale et texture dans des plans de lieu prolongés.",
          "pt": "A fotografia monocromática de Müller responde aos locais da Louisiana e ritmo tranquilo. Num novo exercício, testar esta abordagem: Comparar separação tonal e textura em planos prolongados de locais."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "id": "downbylaw-ellipsis",
        "area": "research",
        "prompt": {
          "en": "Jarmusch describes deliberately omitting expected dramatic peaks. Which approach would you choose in a new production exercise?",
          "nb": "Jarmusch beskriver bevisst utelatelse av forventede dramatiske høydepunkter. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Jarmusch décrit l’omission volontaire de sommets dramatiques attendus. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "Jarmusch descreve omissão deliberada de picos dramáticos esperados. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Omit scenes randomly without checking viewer understanding",
              "nb": "Utelat scener tilfeldig uten å sjekke seerens forståelse",
              "fr": "Omettre les scènes au hasard sans vérifier la compréhension",
              "pt": "Omitir cenas ao acaso sem verificar compreensão"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a fictional transition shown directly and conveyed through aftermath",
              "nb": "Sammenlign en fiktiv overgang vist direkte og formidlet gjennom ettervirkninger",
              "fr": "Comparer une transition fictive montrée directement ou par ses conséquences",
              "pt": "Comparar transição fictícia mostrada diretamente ou pelas consequências"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain every omitted event in a long exposition",
              "nb": "Forklar alle utelatte hendelser i en lang utredning",
              "fr": "Expliquer chaque événement omis dans un long exposé",
              "pt": "Explicar todos os eventos omitidos em longa exposição"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jarmusch describes deliberately omitting expected dramatic peaks. In a new exercise, test this approach: Compare a fictional transition shown directly and conveyed through aftermath.",
          "nb": "Jarmusch beskriver bevisst utelatelse av forventede dramatiske høydepunkter. Prøv denne tilnærmingen i en ny øvelse: Sammenlign en fiktiv overgang vist direkte og formidlet gjennom ettervirkninger.",
          "fr": "Jarmusch décrit l’omission volontaire de sommets dramatiques attendus. Dans un nouvel exercice, tester cette approche : Comparer une transition fictive montrée directement ou par ses conséquences.",
          "pt": "Jarmusch descreve omissão deliberada de picos dramáticos esperados. Num novo exercício, testar esta abordagem: Comparar transição fictícia mostrada diretamente ou pelas consequências."
        },
        "sourceIds": [
          "s4",
          "s0"
        ]
      },
      {
        "id": "downbylaw-music",
        "area": "sound",
        "prompt": {
          "en": "The sources identify music and songs as part of the film’s independent identity. Which approach would you choose in a new production exercise?",
          "nb": "Kildene identifiserer musikk og sanger som del av filmens uavhengige identitet. Hvilken tilnærming ville du valgt i en ny produksjonsøvelse?",
          "fr": "Les sources identifient musique et chansons comme éléments de l’identité indépendante du film. Quelle approche choisiriez-vous pour un nouvel exercice de production ?",
          "pt": "As fontes identificam música e canções como parte da identidade independente do filme. Que abordagem escolheria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Select a song solely because it is commercially familiar",
              "nb": "Velg en sang bare fordi den er kommersielt kjent",
              "fr": "Choisir une chanson uniquement parce qu’elle est connue",
              "pt": "Escolher canção apenas por ser comercialmente conhecida"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Ignore the contrast between music and silence",
              "nb": "Ignorer kontrasten mellom musikk og stillhet",
              "fr": "Ignorer le contraste entre musique et silence",
              "pt": "Ignorar contraste entre música e silêncio"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a cleared or original musical cue against a quiet landscape sequence",
              "nb": "Prøv et klarert eller originalt musikkinnslag mot en stille landskapssekvens",
              "fr": "Tester un motif autorisé ou original sur une séquence paysagère calme",
              "pt": "Testar motivo autorizado ou original numa sequência calma de paisagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources identify music and songs as part of the film’s independent identity. In a new exercise, test this approach: Test a cleared or original musical cue against a quiet landscape sequence.",
          "nb": "Kildene identifiserer musikk og sanger som del av filmens uavhengige identitet. Prøv denne tilnærmingen i en ny øvelse: Prøv et klarert eller originalt musikkinnslag mot en stille landskapssekvens.",
          "fr": "Les sources identifient musique et chansons comme éléments de l’identité indépendante du film. Dans un nouvel exercice, tester cette approche : Tester un motif autorisé ou original sur une séquence paysagère calme.",
          "pt": "As fontes identificam música e canções como parte da identidade independente do filme. Num novo exercício, testar esta abordagem: Testar motivo autorizado ou original numa sequência calma de paisagem."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_adam_s_apples_2005",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Ensemble rehearsal and ironic dialogue in widescreen",
      "nb": "Ensembleprøver og ironisk dialog i bredformat",
      "fr": "Répétitions collectives et dialogue ironique en format large",
      "pt": "Ensaios coletivos e diálogo irónico em formato panorâmico"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Adam's Apples",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/adams-aebler"
      },
      {
        "id": "s1",
        "title": "Adams Äpfel",
        "publisher": "filmportal.de",
        "url": "https://www.filmportal.de/en/movie/adams-apfel_e9ee9dcec2144aadac2f1d5c830fef84"
      },
      {
        "id": "s3",
        "title": "Anders Thomas Jensen - Director: Fun with cruelty",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/64596/"
      },
      {
        "id": "s4",
        "title": "Succes for Adams æbler",
        "publisher": "Filmmagasinet Ekko",
        "url": "https://www.ekkofilm.dk/artikler/succes-for-adams-aebler/"
      }
    ],
    "questions": [
      {
        "id": "adams-rehearsal",
        "area": "research",
        "prompt": {
          "en": "Jensen wrote for his intended actors and rehearsed repeatedly. Which approach would you test in a new production exercise?",
          "nb": "Jensen skrev for de tiltenkte skuespillerne og gjennomførte gjentatte prøver. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jensen écrivait pour ses acteurs et répétait plusieurs fois. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Jensen escreveu para os atores escolhidos e ensaiou repetidamente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Rehearse precise dramatic beats before testing controlled improvisation",
              "nb": "Øv på presise dramatiske vendepunkter før kontrollert improvisasjon",
              "fr": "Répéter les moments dramatiques avant une improvisation contrôlée",
              "pt": "Ensaiar momentos dramáticos antes de testar improvisação controlada"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Adopt a familiar convention without researching this specific context",
              "nb": "Bruk en kjent konvensjon uten å undersøke denne konkrete konteksten",
              "fr": "Adopter une convention familière sans étudier ce contexte précis",
              "pt": "Adotar uma convenção familiar sem investigar este contexto específico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix the creative decision before testing it with the team",
              "nb": "Lås det kreative valget før det testes med teamet",
              "fr": "Fixer la décision créative avant de la tester avec l'équipe",
              "pt": "Fixar a decisão criativa antes de a testar com a equipa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jensen wrote for his intended actors and rehearsed repeatedly. In a new exercise, test this approach: Rehearse precise dramatic beats before testing controlled improvisation.",
          "nb": "Jensen skrev for de tiltenkte skuespillerne og gjennomførte gjentatte prøver. Prøv denne tilnærmingen i en ny øvelse: Øv på presise dramatiske vendepunkter før kontrollert improvisasjon.",
          "fr": "Jensen écrivait pour ses acteurs et répétait plusieurs fois. Dans un nouvel exercice, tester cette approche : Répéter les moments dramatiques avant une improvisation contrôlée.",
          "pt": "Jensen escreveu para os atores escolhidos e ensaiou repetidamente. Num novo exercício, testar esta abordagem: Ensaiar momentos dramáticos antes de testar improvisação controlada."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "adams-irony",
        "area": "editing",
        "prompt": {
          "en": "Jensen removed ironic lines that undermined emotional truth. Which approach would you test in a new production exercise?",
          "nb": "Jensen fjernet ironiske replikker som undergravde emosjonell troverdighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jensen supprimait les répliques ironiques nuisibles à la vérité émotionnelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Jensen retirava falas irónicas que prejudicavam a verdade emocional. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first assembly without testing narrative meaning",
              "nb": "Velg første sammenklipp uten å teste fortellermessig mening",
              "fr": "Choisir le premier assemblage sans tester le sens narratif",
              "pt": "Escolher a primeira montagem sem testar o sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare cuts with and without a joke that breaks the scene's tone",
              "nb": "Sammenlign klipp med og uten en vits som bryter scenens tone",
              "fr": "Comparer des montages avec et sans une plaisanterie qui brise le ton",
              "pt": "Comparar montagens com e sem uma piada que quebra o tom"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut solely according to a fixed shot duration",
              "nb": "Klipp utelukkende etter en fast innstillingslengde",
              "fr": "Monter uniquement selon une durée fixe des plans",
              "pt": "Montar apenas segundo uma duração fixa dos planos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jensen removed ironic lines that undermined emotional truth. In a new exercise, test this approach: Compare cuts with and without a joke that breaks the scene's tone.",
          "nb": "Jensen fjernet ironiske replikker som undergravde emosjonell troverdighet. Prøv denne tilnærmingen i en ny øvelse: Sammenlign klipp med og uten en vits som bryter scenens tone.",
          "fr": "Jensen supprimait les répliques ironiques nuisibles à la vérité émotionnelle. Dans un nouvel exercice, tester cette approche : Comparer des montages avec et sans une plaisanterie qui brise le ton.",
          "pt": "Jensen retirava falas irónicas que prejudicavam a verdade emocional. Num novo exercício, testar esta abordagem: Comparar montagens com e sem uma piada que quebra o tom."
        },
        "sourceIds": [
          "s4"
        ]
      },
      {
        "id": "adams-scope",
        "area": "camera",
        "prompt": {
          "en": "The Danish and German records identify a 35 mm CinemaScope format. Which approach would you test in a new production exercise?",
          "nb": "Danske og tyske filmregistre oppgir 35 mm CinemaScope-format. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les archives danoises et allemandes indiquent le format CinemaScope 35 mm. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os arquivos dinamarquês e alemão registam CinemaScope em 35 mm. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the look without comparing test footage",
              "nb": "Velg det visuelle uttrykket uten å sammenligne testopptak",
              "fr": "Choisir le rendu sans comparer les essais filmés",
              "pt": "Escolher o visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change the framing or exposure arbitrarily between takes",
              "nb": "Endre utsnitt eller eksponering vilkårlig mellom tagninger",
              "fr": "Modifier arbitrairement le cadrage ou l'exposition entre les prises",
              "pt": "Alterar arbitrariamente o enquadramento ou a exposição entre tomadas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Storyboard ensemble blocking across a wide frame",
              "nb": "Lag storyboard for ensembleplassering i et bredt bilde",
              "fr": "Dessiner le placement collectif dans un cadre large",
              "pt": "Criar storyboard da disposição coletiva num quadro largo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The Danish and German records identify a 35 mm CinemaScope format. In a new exercise, test this approach: Storyboard ensemble blocking across a wide frame.",
          "nb": "Danske og tyske filmregistre oppgir 35 mm CinemaScope-format. Prøv denne tilnærmingen i en ny øvelse: Lag storyboard for ensembleplassering i et bredt bilde.",
          "fr": "Les archives danoises et allemandes indiquent le format CinemaScope 35 mm. Dans un nouvel exercice, tester cette approche : Dessiner le placement collectif dans un cadre large.",
          "pt": "Os arquivos dinamarquês e alemão registam CinemaScope em 35 mm. Num novo exercício, testar esta abordagem: Criar storyboard da disposição coletiva num quadro largo."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_antonia_s_line_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Cyclical time, ageing and rural ensemble geography",
      "nb": "Syklisk tid, aldring og landsbyens geografi",
      "fr": "Temps cyclique, vieillissement et géographie rurale",
      "pt": "Tempo cíclico, envelhecimento e geografia rural"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Marleen Gorris over Antonia",
        "publisher": "Filmkrant",
        "url": "https://filmkrant.nl/interview/marleen-gorris-over-antonia/"
      },
      {
        "id": "s1",
        "title": "Antonia",
        "publisher": "Nederlands Film Festival",
        "url": "https://www.filmfestival.nl/en/film/antonia-2"
      },
      {
        "id": "s2",
        "title": "Antonia's Line",
        "publisher": "Flanders Image",
        "url": "https://www.flandersimage.com/titles/antonias-line"
      },
      {
        "id": "s5",
        "title": "Antonia's Line",
        "publisher": "Turner Classic Movies",
        "url": "https://www.tcm.com/articles/1379685/antonias-line"
      }
    ],
    "questions": [
      {
        "id": "antonia-cycle",
        "area": "editing",
        "prompt": {
          "en": "Gorris describes cyclical time in a multigenerational chronicle. Which approach would you test in a new production exercise?",
          "nb": "Gorris beskriver syklisk tid i en flergenerasjonskrønike. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Gorris décrit un temps cyclique dans une chronique familiale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Gorris descreve tempo cíclico numa crónica familiar. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Repeat a visual motif with changed meaning across generations",
              "nb": "Gjenta et visuelt motiv med endret mening mellom generasjoner",
              "fr": "Répéter un motif visuel dont le sens change entre générations",
              "pt": "Repetir um motivo visual cujo sentido muda entre gerações"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut solely according to a fixed shot duration",
              "nb": "Klipp utelukkende etter en fast innstillingslengde",
              "fr": "Monter uniquement selon une durée fixe des plans",
              "pt": "Montar apenas segundo uma duração fixa dos planos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first assembly without testing narrative meaning",
              "nb": "Velg første sammenklipp uten å teste fortellermessig mening",
              "fr": "Choisir le premier assemblage sans tester le sens narratif",
              "pt": "Escolher a primeira montagem sem testar o sentido narrativo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Gorris describes cyclical time in a multigenerational chronicle. In a new exercise, test this approach: Repeat a visual motif with changed meaning across generations.",
          "nb": "Gorris beskriver syklisk tid i en flergenerasjonskrønike. Prøv denne tilnærmingen i en ny øvelse: Gjenta et visuelt motiv med endret mening mellom generasjoner.",
          "fr": "Gorris décrit un temps cyclique dans une chronique familiale. Dans un nouvel exercice, tester cette approche : Répéter un motif visuel dont le sens change entre générations.",
          "pt": "Gorris descreve tempo cíclico numa crónica familiar. Num novo exercício, testar esta abordagem: Repetir um motivo visual cujo sentido muda entre gerações."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "antonia-ageing",
        "area": "research",
        "prompt": {
          "en": "The director discusses restrained makeup and performance-led ageing. Which approach would you test in a new production exercise?",
          "nb": "Regissøren beskriver diskret sminke og aldring gjennom skuespill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La réalisatrice décrit le maquillage discret et le vieillissement par le jeu. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A realizadora descreve maquilhagem discreta e envelhecimento pela atuação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix the creative decision before testing it with the team",
              "nb": "Lås det kreative valget før det testes med teamet",
              "fr": "Fixer la décision créative avant de la tester avec l'équipe",
              "pt": "Fixar a decisão criativa antes de a testar com a equipa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test changes in posture, tempo and subtle makeup together",
              "nb": "Prøv endringer i holdning, tempo og diskret sminke sammen",
              "fr": "Tester ensemble posture, rythme et maquillage discret",
              "pt": "Testar postura, ritmo e maquilhagem discreta em conjunto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Adopt a familiar convention without researching this specific context",
              "nb": "Bruk en kjent konvensjon uten å undersøke denne konkrete konteksten",
              "fr": "Adopter une convention familière sans étudier ce contexte précis",
              "pt": "Adotar uma convenção familiar sem investigar este contexto específico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director discusses restrained makeup and performance-led ageing. In a new exercise, test this approach: Test changes in posture, tempo and subtle makeup together.",
          "nb": "Regissøren beskriver diskret sminke og aldring gjennom skuespill. Prøv denne tilnærmingen i en ny øvelse: Prøv endringer i holdning, tempo og diskret sminke sammen.",
          "fr": "La réalisatrice décrit le maquillage discret et le vieillissement par le jeu. Dans un nouvel exercice, tester cette approche : Tester ensemble posture, rythme et maquillage discret.",
          "pt": "A realizadora descreve maquilhagem discreta e envelhecimento pela atuação. Num novo exercício, testar esta abordagem: Testar postura, ritmo e maquilhagem discreta em conjunto."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "antonia-village",
        "area": "camera",
        "prompt": {
          "en": "The film uses rural village settings and widescreen photography. Which approach would you test in a new production exercise?",
          "nb": "Filmen bruker landsbymiljø og bredformatfoto. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le film utilise un village rural et un cadre large. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O filme utiliza uma aldeia rural e fotografia panorâmica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the look without comparing test footage",
              "nb": "Velg det visuelle uttrykket uten å sammenligne testopptak",
              "fr": "Choisir le rendu sans comparer les essais filmés",
              "pt": "Escolher o visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change the framing or exposure arbitrarily between takes",
              "nb": "Endre utsnitt eller eksponering vilkårlig mellom tagninger",
              "fr": "Modifier arbitrairement le cadrage ou l'exposition entre les prises",
              "pt": "Alterar arbitrariamente o enquadramento ou a exposição entre tomadas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map recurring village spaces and vary ensemble arrangements over time",
              "nb": "Kartlegg gjentakende landsbyrom og varier ensembleplasseringen over tid",
              "fr": "Cartographier les lieux récurrents et varier les placements au fil du temps",
              "pt": "Mapear espaços recorrentes e variar a disposição coletiva ao longo do tempo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film uses rural village settings and widescreen photography. In a new exercise, test this approach: Map recurring village spaces and vary ensemble arrangements over time.",
          "nb": "Filmen bruker landsbymiljø og bredformatfoto. Prøv denne tilnærmingen i en ny øvelse: Kartlegg gjentakende landsbyrom og varier ensembleplasseringen over tid.",
          "fr": "Le film utilise un village rural et un cadre large. Dans un nouvel exercice, tester cette approche : Cartographier les lieux récurrents et varier les placements au fil du temps.",
          "pt": "O filme utiliza uma aldeia rural e fotografia panorâmica. Num novo exercício, testar esta abordagem: Mapear espaços recorrentes e variar a disposição coletiva ao longo do tempo."
        },
        "sourceIds": [
          "s0",
          "s1",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_blue_jasmine_2013",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Associative flashbacks, wardrobe continuity and jazz",
      "nb": "Assosiative tilbakeblikk, kostymekontinuitet og jazz",
      "fr": "Flashbacks associatifs, continuité des costumes et jazz",
      "pt": "Flashbacks associativos, continuidade dos figurinos e jazz"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Blue Jasmine press kit",
        "publisher": "Sony Pictures Classics",
        "url": "https://www.sonyclassics.com/bluejasmine/bluejasmine_presskit.pdf"
      },
      {
        "id": "s2",
        "title": "Film of the week: Blue Jasmine",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-blue-jasmine"
      },
      {
        "id": "s3",
        "title": "Interview: Woody Allen on Blue Jasmine",
        "publisher": "Time Out",
        "url": "https://www.timeout.com/film/interview-woody-allen-on-blue-jasmine"
      },
      {
        "id": "s5",
        "title": "Cate Blanchett's Blue Jasmine wardrobe",
        "publisher": "British Vogue",
        "url": "https://www.vogue.co.uk/article/cate-blanchett-blue-jasmine-karl-lagerfeld-costumes"
      },
      {
        "id": "s6",
        "title": "Blue Jasmine costume designer interview",
        "publisher": "Town & Country",
        "url": "https://www.townandcountrymag.com/style/fashion-trends/g578/blue-jasmine-cate-blanchett-costume-designer-interview/"
      },
      {
        "id": "s7",
        "title": "The story behind Cate Blanchett's Blue Jasmine costumes",
        "publisher": "Allure",
        "url": "https://www.allure.com/story/cate-blanchett-blue-jasmine-costume-designer"
      }
    ],
    "questions": [
      {
        "id": "jasmine-memory",
        "area": "editing",
        "prompt": {
          "en": "Production notes describe an associative New York past and San Francisco present. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsnotatene beskriver en assosiativ fortid i New York og nåtid i San Francisco. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les notes décrivent un passé new-yorkais et un présent à San Francisco liés par association. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As notas descrevem um passado em Nova Iorque e um presente em São Francisco ligados por associação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Cut from a present stimulus to a related memory and test clarity",
              "nb": "Klipp fra en impuls i nåtiden til et tilknyttet minne og test tydeligheten",
              "fr": "Monter un stimulus présent vers un souvenir associé et tester la clarté",
              "pt": "Montar de um estímulo presente para uma memória associada e testar a clareza"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut solely according to a fixed shot duration",
              "nb": "Klipp utelukkende etter en fast innstillingslengde",
              "fr": "Monter uniquement selon une durée fixe des plans",
              "pt": "Montar apenas segundo uma duração fixa dos planos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first assembly without testing narrative meaning",
              "nb": "Velg første sammenklipp uten å teste fortellermessig mening",
              "fr": "Choisir le premier assemblage sans tester le sens narratif",
              "pt": "Escolher a primeira montagem sem testar o sentido narrativo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Production notes describe an associative New York past and San Francisco present. In a new exercise, test this approach: Cut from a present stimulus to a related memory and test clarity.",
          "nb": "Produksjonsnotatene beskriver en assosiativ fortid i New York og nåtid i San Francisco. Prøv denne tilnærmingen i en ny øvelse: Klipp fra en impuls i nåtiden til et tilknyttet minne og test tydeligheten.",
          "fr": "Les notes décrivent un passé new-yorkais et un présent à San Francisco liés par association. Dans un nouvel exercice, tester cette approche : Monter un stimulus présent vers un souvenir associé et tester la clarté.",
          "pt": "As notas descrevem um passado em Nova Iorque e um presente em São Francisco ligados por associação. Num novo exercício, testar esta abordagem: Montar de um estímulo presente para uma memória associada e testar a clareza."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "jasmine-wardrobe",
        "area": "research",
        "prompt": {
          "en": "The costume designer describes repeated luxury remnants and their changing condition. Which approach would you test in a new production exercise?",
          "nb": "Kostymedesigneren beskriver gjentatte luksusplagg og endringer i tilstanden deres. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La costumière décrit des pièces de luxe récurrentes dont l'état évolue. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A figurinista descreve peças de luxo recorrentes e a evolução do seu estado. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix the creative decision before testing it with the team",
              "nb": "Lås det kreative valget før det testes med teamet",
              "fr": "Fixer la décision créative avant de la tester avec l'équipe",
              "pt": "Fixar a decisão criativa antes de a testar com a equipa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a wardrobe continuity chart tracking wear and social meaning",
              "nb": "Lag et kostymeskjema som følger slitasje og sosial betydning",
              "fr": "Créer un tableau de continuité suivant l'usure et le sens social",
              "pt": "Criar um mapa de continuidade de desgaste e significado social"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Adopt a familiar convention without researching this specific context",
              "nb": "Bruk en kjent konvensjon uten å undersøke denne konkrete konteksten",
              "fr": "Adopter une convention familière sans étudier ce contexte précis",
              "pt": "Adotar uma convenção familiar sem investigar este contexto específico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The costume designer describes repeated luxury remnants and their changing condition. In a new exercise, test this approach: Build a wardrobe continuity chart tracking wear and social meaning.",
          "nb": "Kostymedesigneren beskriver gjentatte luksusplagg og endringer i tilstanden deres. Prøv denne tilnærmingen i en ny øvelse: Lag et kostymeskjema som følger slitasje og sosial betydning.",
          "fr": "La costumière décrit des pièces de luxe récurrentes dont l'état évolue. Dans un nouvel exercice, tester cette approche : Créer un tableau de continuité suivant l'usure et le sens social.",
          "pt": "A figurinista descreve peças de luxo recorrentes e a evolução do seu estado. Num novo exercício, testar esta abordagem: Criar um mapa de continuidade de desgaste e significado social."
        },
        "sourceIds": [
          "s5",
          "s6",
          "s7"
        ]
      },
      {
        "id": "jasmine-jazz",
        "area": "sound",
        "prompt": {
          "en": "The director discusses jazz records and production notes identify title music. Which approach would you test in a new production exercise?",
          "nb": "Regissøren omtaler jazzplater og produksjonsnotatene identifiserer tittelmusikken. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le réalisateur évoque les disques de jazz et les notes identifient la musique du titre. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O realizador aborda discos de jazz e as notas identificam a música do título. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose music solely by tempo without considering character",
              "nb": "Velg musikk bare etter tempo uten å vurdere karakteren",
              "fr": "Choisir la musique uniquement selon le tempo sans considérer le personnage",
              "pt": "Escolher música só pelo tempo sem considerar a personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Fill every quiet passage with continuous background music",
              "nb": "Fyll alle stille partier med kontinuerlig bakgrunnsmusikk",
              "fr": "Remplir tous les silences avec une musique de fond continue",
              "pt": "Preencher todos os silêncios com música de fundo contínua"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test an original or cleared musical cue as an associative character motif",
              "nb": "Test et originalt eller klarert musikkmotiv knyttet til karakterens assosiasjoner",
              "fr": "Tester un motif musical original ou autorisé associé au personnage",
              "pt": "Testar um motivo musical original ou licenciado associado à personagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director discusses jazz records and production notes identify title music. In a new exercise, test this approach: Test an original or cleared musical cue as an associative character motif.",
          "nb": "Regissøren omtaler jazzplater og produksjonsnotatene identifiserer tittelmusikken. Prøv denne tilnærmingen i en ny øvelse: Test et originalt eller klarert musikkmotiv knyttet til karakterens assosiasjoner.",
          "fr": "Le réalisateur évoque les disques de jazz et les notes identifient la musique du titre. Dans un nouvel exercice, tester cette approche : Tester un motif musical original ou autorisé associé au personnage.",
          "pt": "O realizador aborda discos de jazz e as notas identificam a música do título. Num novo exercício, testar esta abordagem: Testar um motivo musical original ou licenciado associado à personagem."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_call_me_by_your_name_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Single-stock photography, period costumes and musical performance",
      "nb": "Én filmtype, periodekostymer og musikalsk fremføring",
      "fr": "Pellicule unique, costumes d'époque et interprétation musicale",
      "pt": "Película única, figurinos de época e interpretação musical"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Call Me by Your Name – a sun-drenched masterpiece made with one filmstock and one lens in heavy rain",
        "publisher": "Kodak",
        "url": "https://www.kodak.com/en/motion/blog-post/call-me-by-your-name/"
      },
      {
        "id": "s3",
        "title": "Vogue Meets Costume Designer Giulia Piersanti",
        "publisher": "British Vogue",
        "url": "https://www.vogue.co.uk/article/call-me-by-your-name-costume-designer-giulia-piersanti-interview"
      },
      {
        "id": "s4",
        "title": "Luca Guadagnino on the Music of His Movies, and Why He Had to Have Sufjan Stevens for Call Me by Your Name",
        "publisher": "Pitchfork",
        "url": "https://pitchfork.com/thepitch/luca-guadagnino-interview-call-me-by-your-name-sufjan-stevens-music-of-his-movies/"
      },
      {
        "id": "s5",
        "title": "AFI Movie Club: Call Me by Your Name",
        "publisher": "American Film Institute",
        "url": "https://www.afi.com/news/afi-movie-club-call-me-by-your-name/"
      }
    ],
    "questions": [
      {
        "id": "cmbyn-stock",
        "area": "camera",
        "prompt": {
          "en": "Kodak documents a single 35 mm stock and a single lens. Which approach would you test in a new production exercise?",
          "nb": "Kodak dokumenterer én 35 mm-filmtype og ett objektiv. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Kodak documente une seule pellicule 35 mm et un seul objectif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A Kodak documenta uma única película de 35 mm e uma única objetiva. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test one stock and lens across varied natural lighting conditions",
              "nb": "Test én filmtype og ett objektiv under varierte naturlige lysforhold",
              "fr": "Tester une pellicule et un objectif sous diverses lumières naturelles",
              "pt": "Testar uma película e uma objetiva em condições variadas de luz natural"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the look without comparing test footage",
              "nb": "Velg det visuelle uttrykket uten å sammenligne testopptak",
              "fr": "Choisir le rendu sans comparer les essais filmés",
              "pt": "Escolher o visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change the framing or exposure arbitrarily between takes",
              "nb": "Endre utsnitt eller eksponering vilkårlig mellom tagninger",
              "fr": "Modifier arbitrairement le cadrage ou l'exposition entre les prises",
              "pt": "Alterar arbitrariamente o enquadramento ou a exposição entre tomadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Kodak documents a single 35 mm stock and a single lens. In a new exercise, test this approach: Test one stock and lens across varied natural lighting conditions.",
          "nb": "Kodak dokumenterer én 35 mm-filmtype og ett objektiv. Prøv denne tilnærmingen i en ny øvelse: Test én filmtype og ett objektiv under varierte naturlige lysforhold.",
          "fr": "Kodak documente une seule pellicule 35 mm et un seul objectif. Dans un nouvel exercice, tester cette approche : Tester une pellicule et un objectif sous diverses lumières naturelles.",
          "pt": "A Kodak documenta uma única película de 35 mm e uma única objetiva. Num novo exercício, testar esta abordagem: Testar uma película e uma objetiva em condições variadas de luz natural."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "cmbyn-costume",
        "area": "research",
        "prompt": {
          "en": "Piersanti describes understated period clothing informed by family photographs. Which approach would you test in a new production exercise?",
          "nb": "Piersanti beskriver nedtonede periodeklær basert på familiefotografier. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Piersanti décrit des vêtements d'époque discrets inspirés de photos familiales. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Piersanti descreve roupa de época discreta inspirada em fotografias familiares. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix the creative decision before testing it with the team",
              "nb": "Lås det kreative valget før det testes med teamet",
              "fr": "Fixer la décision créative avant de la tester avec l'équipe",
              "pt": "Fixar a decisão criativa antes de a testar com a equipa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build character wardrobe boards from local period archives",
              "nb": "Lag karakterspesifikke kostymetavler fra lokale periodearkiver",
              "fr": "Créer des planches de costumes à partir d'archives locales d'époque",
              "pt": "Criar painéis de figurinos a partir de arquivos locais da época"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Adopt a familiar convention without researching this specific context",
              "nb": "Bruk en kjent konvensjon uten å undersøke denne konkrete konteksten",
              "fr": "Adopter une convention familière sans étudier ce contexte précis",
              "pt": "Adotar uma convenção familiar sem investigar este contexto específico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Piersanti describes understated period clothing informed by family photographs. In a new exercise, test this approach: Build character wardrobe boards from local period archives.",
          "nb": "Piersanti beskriver nedtonede periodeklær basert på familiefotografier. Prøv denne tilnærmingen i en ny øvelse: Lag karakterspesifikke kostymetavler fra lokale periodearkiver.",
          "fr": "Piersanti décrit des vêtements d'époque discrets inspirés de photos familiales. Dans un nouvel exercice, tester cette approche : Créer des planches de costumes à partir d'archives locales d'époque.",
          "pt": "Piersanti descreve roupa de época discreta inspirada em fotografias familiares. Num novo exercício, testar esta abordagem: Criar painéis de figurinos a partir de arquivos locais da época."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "cmbyn-music",
        "area": "sound",
        "prompt": {
          "en": "Guadagnino describes piano as part of Elio's inner and outer dialogue. Which approach would you test in a new production exercise?",
          "nb": "Guadagnino beskriver pianoet som del av Elios indre og ytre dialog. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Guadagnino décrit le piano comme partie du dialogue intérieur et extérieur d'Elio. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Guadagnino descreve o piano como parte do diálogo interior e exterior de Elio. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose music solely by tempo without considering character",
              "nb": "Velg musikk bare etter tempo uten å vurdere karakteren",
              "fr": "Choisir la musique uniquement selon le tempo sans considérer le personnage",
              "pt": "Escolher música só pelo tempo sem considerar a personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Fill every quiet passage with continuous background music",
              "nb": "Fyll alle stille partier med kontinuerlig bakgrunnsmusikk",
              "fr": "Remplir tous les silences avec une musique de fond continue",
              "pt": "Preencher todos os silêncios com música de fundo contínua"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse a playable original musical phrase as character expression",
              "nb": "Øv inn en spillbar original musikalsk frase som karakteruttrykk",
              "fr": "Répéter une phrase musicale originale jouable comme expression du personnage",
              "pt": "Ensaiar uma frase musical original executável como expressão da personagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Guadagnino describes piano as part of Elio's inner and outer dialogue. In a new exercise, test this approach: Rehearse a playable original musical phrase as character expression.",
          "nb": "Guadagnino beskriver pianoet som del av Elios indre og ytre dialog. Prøv denne tilnærmingen i en ny øvelse: Øv inn en spillbar original musikalsk frase som karakteruttrykk.",
          "fr": "Guadagnino décrit le piano comme partie du dialogue intérieur et extérieur d'Elio. Dans un nouvel exercice, tester cette approche : Répéter une phrase musicale originale jouable comme expression du personnage.",
          "pt": "Guadagnino descreve o piano como parte do diálogo interior e exterior de Elio. Num novo exercício, testar esta abordagem: Ensaiar uma frase musical original executável como expressão da personagem."
        },
        "sourceIds": [
          "s4",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_clockers_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Adaptation focus, location research and photographic stock tests",
      "nb": "Adaptasjonsfokus, stedsresearch og fotografiske filmtester",
      "fr": "Focalisation de l'adaptation, repérages et essais de pellicule",
      "pt": "Foco da adaptação, pesquisa de locais e testes de película"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Clockers: Between ‘Rock’ and a Hard Place",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/article/clockers-lee-sayeed/"
      },
      {
        "id": "s1",
        "title": "Clockers — BFI Southbank Programme Notes",
        "publisher": "British Film Institute",
        "url": "https://bfidatadigipres.github.io/moviedrome%3Cbr%3Ebringing%20the%20cult%20tv%20series%20to%20the%20big%20screen/2025/07/26/clockers/"
      },
      {
        "id": "s2",
        "title": "Clockers",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/clockers"
      },
      {
        "id": "s9",
        "title": "Richard Price's Street Life",
        "publisher": "The New Yorker",
        "url": "https://www.newyorker.com/culture/persons-of-interest/richard-prices-street-life"
      }
    ],
    "questions": [
      {
        "id": "clockers-adaptation",
        "area": "research",
        "prompt": {
          "en": "Lee and Price reworked the novel and narrowed its narrative focus. Which approach would you test in a new production exercise?",
          "nb": "Lee og Price omarbeidet romanen og snevret inn perspektivet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lee et Price ont réécrit le roman et recentré le récit. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Lee e Price reescreveram o romance e concentraram o foco narrativo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map an original ensemble narrative through a selected viewpoint and test omissions",
              "nb": "Kartlegg en ensemblefortelling gjennom ett valgt perspektiv og test utelatelser",
              "fr": "Cartographier un récit choral selon un point de vue et tester les omissions",
              "pt": "Mapear uma narrativa coral por um ponto de vista e testar omissões"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Adopt a familiar convention without researching this specific context",
              "nb": "Bruk en kjent konvensjon uten å undersøke denne konkrete konteksten",
              "fr": "Adopter une convention familière sans étudier ce contexte précis",
              "pt": "Adotar uma convenção familiar sem investigar este contexto específico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix the creative decision before testing it with the team",
              "nb": "Lås det kreative valget før det testes med teamet",
              "fr": "Fixer la décision créative avant de la tester avec l'équipe",
              "pt": "Fixar a decisão criativa antes de a testar com a equipa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Lee and Price reworked the novel and narrowed its narrative focus. In a new exercise, test this approach: Map an original ensemble narrative through a selected viewpoint and test omissions.",
          "nb": "Lee og Price omarbeidet romanen og snevret inn perspektivet. Prøv denne tilnærmingen i en ny øvelse: Kartlegg en ensemblefortelling gjennom ett valgt perspektiv og test utelatelser.",
          "fr": "Lee et Price ont réécrit le roman et recentré le récit. Dans un nouvel exercice, tester cette approche : Cartographier un récit choral selon un point de vue et tester les omissions.",
          "pt": "Lee e Price reescreveram o romance e concentraram o foco narrativo. Num novo exercício, testar esta abordagem: Mapear uma narrativa coral por um ponto de vista e testar omissões."
        },
        "sourceIds": [
          "s0",
          "s9"
        ]
      },
      {
        "id": "clockers-location",
        "area": "research",
        "prompt": {
          "en": "Contemporary cinematography reporting documents location research in Brooklyn. Which approach would you test in a new production exercise?",
          "nb": "Samtidig filmfotografisk dokumentasjon beskriver stedsresearch i Brooklyn. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Un reportage contemporain documente les repérages à Brooklyn. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Uma reportagem contemporânea documenta a pesquisa de locais em Brooklyn. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix the creative decision before testing it with the team",
              "nb": "Lås det kreative valget før det testes med teamet",
              "fr": "Fixer la décision créative avant de la tester avec l'équipe",
              "pt": "Fixar a decisão criativa antes de a testar com a equipa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Scout with permission and map everyday movement through the location",
              "nb": "Befar med tillatelse og kartlegg daglig bevegelse gjennom stedet",
              "fr": "Repérer avec autorisation et cartographier les déplacements quotidiens",
              "pt": "Visitar com autorização e mapear deslocações quotidianas no local"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Adopt a familiar convention without researching this specific context",
              "nb": "Bruk en kjent konvensjon uten å undersøke denne konkrete konteksten",
              "fr": "Adopter une convention familière sans étudier ce contexte précis",
              "pt": "Adotar uma convenção familiar sem investigar este contexto específico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Contemporary cinematography reporting documents location research in Brooklyn. In a new exercise, test this approach: Scout with permission and map everyday movement through the location.",
          "nb": "Samtidig filmfotografisk dokumentasjon beskriver stedsresearch i Brooklyn. Prøv denne tilnærmingen i en ny øvelse: Befar med tillatelse og kartlegg daglig bevegelse gjennom stedet.",
          "fr": "Un reportage contemporain documente les repérages à Brooklyn. Dans un nouvel exercice, tester cette approche : Repérer avec autorisation et cartographier les déplacements quotidiens.",
          "pt": "Uma reportagem contemporânea documenta a pesquisa de locais em Brooklyn. Num novo exercício, testar esta abordagem: Visitar com autorização e mapear deslocações quotidianas no local."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "clockers-stock",
        "area": "camera",
        "prompt": {
          "en": "American Cinematographer documents extensive stock tests and cross-processing. Which approach would you test in a new production exercise?",
          "nb": "American Cinematographer dokumenterer omfattende filmtester og kryssprosessering. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "American Cinematographer documente de nombreux essais et le traitement croisé. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "American Cinematographer documenta testes extensos e processamento cruzado. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the look without comparing test footage",
              "nb": "Velg det visuelle uttrykket uten å sammenligne testopptak",
              "fr": "Choisir le rendu sans comparer les essais filmés",
              "pt": "Escolher o visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change the framing or exposure arbitrarily between takes",
              "nb": "Endre utsnitt eller eksponering vilkårlig mellom tagninger",
              "fr": "Modifier arbitrairement le cadrage ou l'exposition entre les prises",
              "pt": "Alterar arbitrariamente o enquadramento ou a exposição entre tomadas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare normal and experimental processing using controlled test footage",
              "nb": "Sammenlign normal og eksperimentell fremkalling med kontrollerte testopptak",
              "fr": "Comparer traitement normal et expérimental avec des prises contrôlées",
              "pt": "Comparar processamento normal e experimental com imagens de teste controladas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "American Cinematographer documents extensive stock tests and cross-processing. In a new exercise, test this approach: Compare normal and experimental processing using controlled test footage.",
          "nb": "American Cinematographer dokumenterer omfattende filmtester og kryssprosessering. Prøv denne tilnærmingen i en ny øvelse: Sammenlign normal og eksperimentell fremkalling med kontrollerte testopptak.",
          "fr": "American Cinematographer documente de nombreux essais et le traitement croisé. Dans un nouvel exercice, tester cette approche : Comparer traitement normal et expérimental avec des prises contrôlées.",
          "pt": "American Cinematographer documenta testes extensos e processamento cruzado. Num novo exercício, testar esta abordagem: Comparar processamento normal e experimental com imagens de teste controladas."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_blindness_2008",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Sensory imagery, international locations and grading",
      "nb": "Sanselig bildebruk, internasjonale opptakssteder og gradering",
      "fr": "Images sensorielles, lieux internationaux et étalonnage",
      "pt": "Imagens sensoriais, locais internacionais e gradação"
    },
    "sources": [
      {
        "id": "s2",
        "title": "Second sight",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2008/nov/14/fernando-meirelles-interview"
      },
      {
        "id": "s3",
        "title": "Scene Stealer: Blindness",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2008-oct-09-et-scene9-story.html"
      },
      {
        "id": "s4",
        "title": "Canada - Blindness In sight",
        "publisher": "Screen Daily",
        "url": "https://www.screendaily.com/canada-blindness-in-sight/4034595.article"
      }
    ],
    "questions": [
      {
        "id": "blindness-city",
        "area": "research",
        "prompt": {
          "en": "Meirelles describes building a nameless city from international locations. Which approach would you test in a new production exercise?",
          "nb": "Meirelles beskriver en navnløs by bygget av internasjonale opptakssteder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Meirelles décrit une ville sans nom construite à partir de lieux internationaux. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Meirelles descreve uma cidade sem nome construída a partir de locais internacionais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Create a location bible matching architecture and signs across units",
              "nb": "Lag en stedsbibel som samordner arkitektur og skilt mellom opptaksenhetene",
              "fr": "Créer un dossier harmonisant architecture et signalétique entre équipes",
              "pt": "Criar um dossiê que harmonize arquitetura e sinalização entre equipas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Leave recognizable city names in every establishing shot",
              "nb": "Behold gjenkjennelige bynavn i alle etableringsbilder",
              "fr": "Conserver les noms de villes dans chaque plan d'ensemble",
              "pt": "Manter nomes de cidades em cada plano geral"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first available solution without comparing evidence",
              "nb": "Velg første tilgjengelige løsning uten å sammenligne dokumentasjonen",
              "fr": "Choisir la première solution disponible sans comparer les preuves",
              "pt": "Escolher a primeira solução disponível sem comparar evidências"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Meirelles describes building a nameless city from international locations. Test this approach in a new exercise: Create a location bible matching architecture and signs across units.",
          "nb": "Meirelles beskriver en navnløs by bygget av internasjonale opptakssteder. Prøv denne tilnærmingen i en ny øvelse: Lag en stedsbibel som samordner arkitektur og skilt mellom opptaksenhetene.",
          "fr": "Meirelles décrit une ville sans nom construite à partir de lieux internationaux. Tester cette approche dans un nouvel exercice : Créer un dossier harmonisant architecture et signalétique entre équipes.",
          "pt": "Meirelles descreve uma cidade sem nome construída a partir de locais internacionais. Testar esta abordagem num novo exercício: Criar um dossiê que harmonize arquitetura e sinalização entre equipas."
        },
        "sourceIds": [
          "s2",
          "s4"
        ]
      },
      {
        "id": "blindness-white",
        "area": "camera",
        "prompt": {
          "en": "Charlone tested milk, paint and water to develop the washed-out image. Which approach would you test in a new production exercise?",
          "nb": "Charlone testet melk, maling og vann for å utvikle det utvaskede bildet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Charlone a testé lait, peinture et eau pour développer l'image délavée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Charlone testou leite, tinta e água para desenvolver a imagem deslavada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Leave visual consistency tests until after principal photography",
              "nb": "Vent med visuelle kontinuitetstester til etter hovedopptaket",
              "fr": "Attendre la fin du tournage principal pour tester la cohérence visuelle",
              "pt": "Adiar testes de coerência visual até depois da rodagem principal"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare controlled diffusion tests for visibility and expression",
              "nb": "Sammenlign kontrollerte diffusjonstester for synlighet og uttrykk",
              "fr": "Comparer des essais de diffusion pour la visibilité et l'expression",
              "pt": "Comparar testes de difusão para visibilidade e expressão"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Apply maximum overexposure without testing legibility",
              "nb": "Bruk maksimal overeksponering uten å teste lesbarheten",
              "fr": "Surexposer au maximum sans vérifier la lisibilité",
              "pt": "Aplicar sobre-exposição máxima sem testar legibilidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Charlone tested milk, paint and water to develop the washed-out image. Test this approach in a new exercise: Compare controlled diffusion tests for visibility and expression.",
          "nb": "Charlone testet melk, maling og vann for å utvikle det utvaskede bildet. Prøv denne tilnærmingen i en ny øvelse: Sammenlign kontrollerte diffusjonstester for synlighet og uttrykk.",
          "fr": "Charlone a testé lait, peinture et eau pour développer l'image délavée. Tester cette approche dans un nouvel exercice : Comparer des essais de diffusion pour la visibilité et l'expression.",
          "pt": "Charlone testou leite, tinta e água para desenvolver a imagem deslavada. Testar esta abordagem num novo exercício: Comparar testes de difusão para visibilidade e expressão."
        },
        "sourceIds": [
          "s3"
        ]
      },
      {
        "id": "blindness-grade",
        "area": "editing",
        "prompt": {
          "en": "The craft report describes a grading adjustment after Cannes. Which approach would you test in a new production exercise?",
          "nb": "Fagartikkelen beskriver en justering av fargegraderingen etter Cannes. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'article technique décrit un ajustement de l'étalonnage après Cannes. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O artigo técnico descreve um ajuste da gradação após Cannes. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Judge the grade only from isolated bright frames",
              "nb": "Vurder graderingen bare fra isolerte lyse bilder",
              "fr": "Juger l'étalonnage uniquement sur des images lumineuses isolées",
              "pt": "Avaliar a gradação apenas por fotogramas claros isolados"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly before screening the whole sequence",
              "nb": "Lås første sammenklipp før hele sekvensen vises",
              "fr": "Verrouiller le premier assemblage avant de projeter toute la séquence",
              "pt": "Bloquear a primeira montagem antes de exibir toda a sequência"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Screen two graded versions and compare emotional readability",
              "nb": "Vis to graderte versjoner og sammenlign emosjonell lesbarhet",
              "fr": "Projeter deux versions étalonnées et comparer la lisibilité émotionnelle",
              "pt": "Exibir duas versões graduadas e comparar a legibilidade emocional"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The craft report describes a grading adjustment after Cannes. Test this approach in a new exercise: Screen two graded versions and compare emotional readability.",
          "nb": "Fagartikkelen beskriver en justering av fargegraderingen etter Cannes. Prøv denne tilnærmingen i en ny øvelse: Vis to graderte versjoner og sammenlign emosjonell lesbarhet.",
          "fr": "L'article technique décrit un ajustement de l'étalonnage après Cannes. Tester cette approche dans un nouvel exercice : Projeter deux versions étalonnées et comparer la lisibilité émotionnelle.",
          "pt": "O artigo técnico descreve um ajuste da gradação após Cannes. Testar esta abordagem num novo exercício: Exibir duas versões graduadas e comparar a legibilidade emocional."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_dheepan_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Multilingual dialogue, handheld photography and genre transitions",
      "nb": "Flerspråklig dialog, håndholdt foto og sjangeroverganger",
      "fr": "Dialogue multilingue, caméra portée et transitions de genre",
      "pt": "Diálogo multilingue, câmara à mão e transições de género"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Dheepan, shot on Sony CineAlta F55 camera, wins the Palme d'Or",
        "publisher": "Sony",
        "url": "https://www.sony.eu/presscentre/1237493701239"
      },
      {
        "id": "s3",
        "title": "Jacques Audiard • Director",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/293140/"
      },
      {
        "id": "s6",
        "title": "Film of the Week: Dheepan",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/film-week-dheepan/"
      },
      {
        "id": "s7",
        "title": "TIFF 2015 Interview: Antonythasan Jesuthasan",
        "publisher": "NOW Magazine",
        "url": "https://nowtoronto.com/movies/dheepan_1/"
      },
      {
        "id": "s8",
        "title": "Jacques Audiard: I wanted to give migrants a name, a shape, a violence of their own",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2016/apr/03/jacques-audiard-interview-dheepan-prophet-rust-done-director"
      },
      {
        "id": "s9",
        "title": "Dheepan Cannes Palme d'Or",
        "publisher": "Film and Digital Times",
        "url": "https://www.fdtimes.com/2015/05/25/dheepan-cannes-palme-dor/"
      }
    ],
    "questions": [
      {
        "id": "dheepan-dialogue",
        "area": "research",
        "prompt": {
          "en": "Jesuthasan describes refining dialogue to fit Tamil speech and experience. Which approach would you test in a new production exercise?",
          "nb": "Jesuthasan beskriver bearbeiding av dialog til tamilsk språkbruk og erfaring. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jesuthasan décrit l'adaptation des dialogues au parler tamoul et à l'expérience vécue. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Jesuthasan descreve a adaptação dos diálogos à fala tâmil e à experiência vivida. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Invite language collaborators to revise dialogue and verify meaning",
              "nb": "Inviter språkmedarbeidere til å bearbeide dialog og kontrollere mening",
              "fr": "Inviter des collaborateurs linguistiques à réviser les dialogues et vérifier le sens",
              "pt": "Convidar colaboradores linguísticos a rever diálogos e verificar o sentido"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Translate dialogue literally without checking idiom",
              "nb": "Oversett dialogen bokstavelig uten å sjekke idiomer",
              "fr": "Traduire littéralement sans vérifier les idiomes",
              "pt": "Traduzir literalmente sem verificar expressões idiomáticas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first available solution without comparing evidence",
              "nb": "Velg første tilgjengelige løsning uten å sammenligne dokumentasjonen",
              "fr": "Choisir la première solution disponible sans comparer les preuves",
              "pt": "Escolher a primeira solução disponível sem comparar evidências"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jesuthasan describes refining dialogue to fit Tamil speech and experience. Test this approach in a new exercise: Invite language collaborators to revise dialogue and verify meaning.",
          "nb": "Jesuthasan beskriver bearbeiding av dialog til tamilsk språkbruk og erfaring. Prøv denne tilnærmingen i en ny øvelse: Inviter språkmedarbeidere til å bearbeide dialog og kontrollere mening.",
          "fr": "Jesuthasan décrit l'adaptation des dialogues au parler tamoul et à l'expérience vécue. Tester cette approche dans un nouvel exercice : Inviter des collaborateurs linguistiques à réviser les dialogues et vérifier le sens.",
          "pt": "Jesuthasan descreve a adaptação dos diálogos à fala tâmil e à experiência vivida. Testar esta abordagem num novo exercício: Convidar colaboradores linguísticos a rever diálogos e verificar o sentido."
        },
        "sourceIds": [
          "s7",
          "s8"
        ]
      },
      {
        "id": "dheepan-camera",
        "area": "camera",
        "prompt": {
          "en": "The sources describe a compact handheld camera and lighting outside the set. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver et kompakt håndholdt kamera og lys utenfor settet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent une caméra portée compacte et un éclairage hors plateau. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem uma câmara compacta à mão e iluminação fora do cenário. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Leave visual consistency tests until after principal photography",
              "nb": "Vent med visuelle kontinuitetstester til etter hovedopptaket",
              "fr": "Attendre la fin du tournage principal pour tester la cohérence visuelle",
              "pt": "Adiar testes de coerência visual até depois da rodagem principal"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test unobstructed actor movement with a lightweight camera",
              "nb": "Test uhindret skuespillerbevegelse med lett kamera",
              "fr": "Tester les déplacements libres avec une caméra légère",
              "pt": "Testar movimentos livres com câmara leve"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Place lighting stands inside every planned movement path",
              "nb": "Plasser lysstativer i alle planlagte bevegelsesbaner",
              "fr": "Placer des pieds d'éclairage dans chaque trajectoire prévue",
              "pt": "Colocar tripés de luz em todos os percursos previstos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a compact handheld camera and lighting outside the set. Test this approach in a new exercise: Test unobstructed actor movement with a lightweight camera.",
          "nb": "Kildene beskriver et kompakt håndholdt kamera og lys utenfor settet. Prøv denne tilnærmingen i en ny øvelse: Test uhindret skuespillerbevegelse med lett kamera.",
          "fr": "Les sources décrivent une caméra portée compacte et un éclairage hors plateau. Tester cette approche dans un nouvel exercice : Tester les déplacements libres avec une caméra légère.",
          "pt": "As fontes descrevem uma câmara compacta à mão e iluminação fora do cenário. Testar esta abordagem num novo exercício: Testar movimentos livres com câmara leve."
        },
        "sourceIds": [
          "s1",
          "s9"
        ]
      },
      {
        "id": "dheepan-genre",
        "area": "editing",
        "prompt": {
          "en": "The director and critics discuss a shift from social realism toward thriller and western conventions. Which approach would you test in a new production exercise?",
          "nb": "Regissøren og kritikere beskriver et skifte fra sosialrealisme mot thriller- og westernkonvensjoner. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le réalisateur et les critiques décrivent un passage du réalisme social au thriller et au western. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O realizador e a crítica descrevem a passagem do realismo social ao thriller e western. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Switch genres without connecting earlier character choices",
              "nb": "Bytt sjanger uten forbindelse til tidligere karaktervalg",
              "fr": "Changer de genre sans lien avec les choix antérieurs du personnage",
              "pt": "Mudar de género sem ligação às escolhas anteriores da personagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly before screening the whole sequence",
              "nb": "Lås første sammenklipp før hele sekvensen vises",
              "fr": "Verrouiller le premier assemblage avant de projeter toute la séquence",
              "pt": "Bloquear a primeira montagem antes de exibir toda a sequência"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build the transition through character stakes and evolving rhythm",
              "nb": "Bygg overgangen gjennom karakterens innsats og gradvis endret rytme",
              "fr": "Construire la transition par les enjeux du personnage et un rythme évolutif",
              "pt": "Construir a transição pelos riscos da personagem e um ritmo evolutivo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director and critics discuss a shift from social realism toward thriller and western conventions. Test this approach in a new exercise: Build the transition through character stakes and evolving rhythm.",
          "nb": "Regissøren og kritikere beskriver et skifte fra sosialrealisme mot thriller- og westernkonvensjoner. Prøv denne tilnærmingen i en ny øvelse: Bygg overgangen gjennom karakterens innsats og gradvis endret rytme.",
          "fr": "Le réalisateur et les critiques décrivent un passage du réalisme social au thriller et au western. Tester cette approche dans un nouvel exercice : Construire la transition par les enjeux du personnage et un rythme évolutif.",
          "pt": "O realizador e a crítica descrevem a passagem do realismo social ao thriller e western. Testar esta abordagem num novo exercício: Construir a transição pelos riscos da personagem e um ritmo evolutivo."
        },
        "sourceIds": [
          "s3",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_45_years_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Subjective adaptation, extended takes and recurring sound",
      "nb": "Subjektiv adaptasjon, lange tagninger og gjentakende lyd",
      "fr": "Adaptation subjective, plans longs et sons récurrents",
      "pt": "Adaptação subjetiva, planos longos e sons recorrentes"
    },
    "sources": [
      {
        "id": "s0",
        "title": "45 Years: ‘The UK has a blind spot for dramas about middle-class emotions’",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/interviews/45-years-we-have-blind-spot-uk-dramas-about-middle-class-emotions"
      },
      {
        "id": "s2",
        "title": "The AFI FEST Interview: 45 YEARS Director Andrew Haigh",
        "publisher": "American Film Institute",
        "url": "https://www.afi.com/news/the-afi-fest-interview-45-years-director-andrew-haigh/"
      },
      {
        "id": "s3",
        "title": "Andrew Haigh interview on 45 Years",
        "publisher": "Seventh Row",
        "url": "https://seventh-row.com/2016/01/21/andrew-haigh-45-years/"
      },
      {
        "id": "s4",
        "title": "Natural Revelations: Andrew Haigh & Tom Courtenay on 45 Years",
        "publisher": "RogerEbert.com",
        "url": "https://www.rogerebert.com/interviews/natural-revelations-andrew-haigh-and-tom-courtenay-on-45-years"
      }
    ],
    "questions": [
      {
        "id": "45years-viewpoint",
        "area": "research",
        "prompt": {
          "en": "Haigh describes expanding the short story and shifting viewpoint to Kate. Which approach would you test in a new production exercise?",
          "nb": "Haigh beskriver utvidelsen av novellen og skiftet til Kates perspektiv. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Haigh décrit l'expansion de la nouvelle et le déplacement du point de vue vers Kate. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Haigh descreve a expansão do conto e a mudança do ponto de vista para Kate. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map information revealed through one character before expanding the source",
              "nb": "Kartlegg informasjon gjennom én karakter før kildeteksten utvides",
              "fr": "Cartographier les informations révélées par un personnage avant d'élargir la source",
              "pt": "Mapear informação revelada por uma personagem antes de ampliar a fonte"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal every character's private knowledge in each scene",
              "nb": "Avslør alle karakterenes private kunnskap i hver scene",
              "fr": "Révéler les connaissances privées de tous dans chaque scène",
              "pt": "Revelar o conhecimento privado de todos em cada cena"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first available solution without comparing evidence",
              "nb": "Velg første tilgjengelige løsning uten å sammenligne dokumentasjonen",
              "fr": "Choisir la première solution disponible sans comparer les preuves",
              "pt": "Escolher a primeira solução disponível sem comparar evidências"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Haigh describes expanding the short story and shifting viewpoint to Kate. Test this approach in a new exercise: Map information revealed through one character before expanding the source.",
          "nb": "Haigh beskriver utvidelsen av novellen og skiftet til Kates perspektiv. Prøv denne tilnærmingen i en ny øvelse: Kartlegg informasjon gjennom én karakter før kildeteksten utvides.",
          "fr": "Haigh décrit l'expansion de la nouvelle et le déplacement du point de vue vers Kate. Tester cette approche dans un nouvel exercice : Cartographier les informations révélées par un personnage avant d'élargir la source.",
          "pt": "Haigh descreve a expansão do conto e a mudança do ponto de vista para Kate. Testar esta abordagem num novo exercício: Mapear informação revelada por uma personagem antes de ampliar a fonte."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "45years-longtake",
        "area": "camera",
        "prompt": {
          "en": "Haigh explains the planned extended party take and precise blocking. Which approach would you test in a new production exercise?",
          "nb": "Haigh forklarer den planlagte lange festtagningen og presis skuespillerplassering. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Haigh explique le long plan de fête et le placement précis des acteurs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Haigh explica o plano longo da festa e o posicionamento preciso dos atores. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Leave visual consistency tests until after principal photography",
              "nb": "Vent med visuelle kontinuitetstester til etter hovedopptaket",
              "fr": "Attendre la fin du tournage principal pour tester la cohérence visuelle",
              "pt": "Adiar testes de coerência visual até depois da rodagem principal"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse camera and actor paths against emotional beats",
              "nb": "Prøv kameraets og skuespillernes baner mot emosjonelle vendepunkter",
              "fr": "Répéter les trajectoires selon les moments émotionnels",
              "pt": "Ensaiar trajetórias segundo momentos emocionais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use an extended take solely to avoid editing work",
              "nb": "Bruk en lang tagning bare for å unngå klippearbeid",
              "fr": "Utiliser un plan long uniquement pour éviter le montage",
              "pt": "Usar um plano longo apenas para evitar montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Haigh explains the planned extended party take and precise blocking. Test this approach in a new exercise: Rehearse camera and actor paths against emotional beats.",
          "nb": "Haigh forklarer den planlagte lange festtagningen og presis skuespillerplassering. Prøv denne tilnærmingen i en ny øvelse: Prøv kameraets og skuespillernes baner mot emosjonelle vendepunkter.",
          "fr": "Haigh explique le long plan de fête et le placement précis des acteurs. Tester cette approche dans un nouvel exercice : Répéter les trajectoires selon les moments émotionnels.",
          "pt": "Haigh explica o plano longo da festa e o posicionamento preciso dos atores. Testar esta abordagem num novo exercício: Ensaiar trajetórias segundo momentos emocionais."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      },
      {
        "id": "45years-carousel",
        "area": "sound",
        "prompt": {
          "en": "The editor discovered the slide-carousel sound as a recurring motif. Which approach would you test in a new production exercise?",
          "nb": "Klipperen oppdaget lyden fra lysbildekarusellen som et gjentakende motiv. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le monteur a découvert le son du carrousel de diapositives comme motif récurrent. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O montador descobriu o som do carrossel de diapositivos como motivo recorrente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Repeat the sound at uniform intervals regardless of meaning",
              "nb": "Gjenta lyden med jevne intervaller uansett mening",
              "fr": "Répéter le son à intervalles réguliers quel que soit son sens",
              "pt": "Repetir o som em intervalos regulares independentemente do sentido"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the scene before testing how sound relates to the image",
              "nb": "Ferdigstill scenen før du tester lydens samspill med bildet",
              "fr": "Finaliser la scène avant de tester le rapport entre son et image",
              "pt": "Finalizar a cena antes de testar a relação entre som e imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a recurring object sound at distinct turning points",
              "nb": "Test en gjentakende gjenstandslyd ved forskjellige vendepunkter",
              "fr": "Tester un son d'objet récurrent à différents moments charnières",
              "pt": "Testar um som recorrente de objeto em momentos decisivos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The editor discovered the slide-carousel sound as a recurring motif. Test this approach in a new exercise: Test a recurring object sound at distinct turning points.",
          "nb": "Klipperen oppdaget lyden fra lysbildekarusellen som et gjentakende motiv. Prøv denne tilnærmingen i en ny øvelse: Test en gjentakende gjenstandslyd ved forskjellige vendepunkter.",
          "fr": "Le monteur a découvert le son du carrousel de diapositives comme motif récurrent. Tester cette approche dans un nouvel exercice : Tester un son d'objet récurrent à différents moments charnières.",
          "pt": "O montador descobriu o som do carrossel de diapositivos como motivo recorrente. Testar esta abordagem num novo exercício: Testar um som recorrente de objeto em momentos decisivos."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_crash_2004",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Interlocking stories, independent financing and restrained scoring",
      "nb": "Sammenvevde fortellinger, uavhengig finansiering og tilbakeholden musikk",
      "fr": "Récits entrecroisés, financement indépendant et musique retenue",
      "pt": "Narrativas entrelaçadas, financiamento independente e música contida"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Crash",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/54472-CRASH"
      },
      {
        "id": "s2",
        "title": "Credits on a collision course",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2006-mar-04-et-crash4-story.html"
      },
      {
        "id": "s3",
        "title": "10% Help",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/archives/issues/spring2006/line_items/10_percent.php"
      },
      {
        "id": "s6",
        "title": "Angry People",
        "publisher": "The New Yorker",
        "url": "https://www.newyorker.com/magazine/2005/05/02/angry-people"
      },
      {
        "id": "s8",
        "title": "Mark Isham interview",
        "publisher": "FilmMusic.com",
        "url": "https://filmmusic.com/content/article/?id=153"
      }
    ],
    "questions": [
      {
        "id": "crash-interlock",
        "area": "editing",
        "prompt": {
          "en": "AFI and contemporary criticism describe interlocking episodes and parallel events. Which approach would you test in a new production exercise?",
          "nb": "AFI og samtidige kritikere beskriver sammenvevde episoder og parallelle hendelser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'AFI et la critique décrivent des épisodes entrecroisés et des événements parallèles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O AFI e a crítica descrevem episódios entrelaçados e eventos paralelos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Diagram intersecting events and test when each causal link becomes clear",
              "nb": "Tegn opp kryssende hendelser og test når hver årsakssammenheng blir tydelig",
              "fr": "Cartographier les événements croisés et tester la clarté des liens causaux",
              "pt": "Mapear eventos cruzados e testar a clareza das ligações causais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut between stories only at equal time intervals",
              "nb": "Klipp mellom fortellinger bare med like tidsintervaller",
              "fr": "Alterner les récits uniquement à intervalles égaux",
              "pt": "Alternar narrativas apenas em intervalos iguais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly before screening the whole sequence",
              "nb": "Lås første sammenklipp før hele sekvensen vises",
              "fr": "Verrouiller le premier assemblage avant de projeter toute la séquence",
              "pt": "Bloquear a primeira montagem antes de exibir toda a sequência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "AFI and contemporary criticism describe interlocking episodes and parallel events. Test this approach in a new exercise: Diagram intersecting events and test when each causal link becomes clear.",
          "nb": "AFI og samtidige kritikere beskriver sammenvevde episoder og parallelle hendelser. Prøv denne tilnærmingen i en ny øvelse: Tegn opp kryssende hendelser og test når hver årsakssammenheng blir tydelig.",
          "fr": "L'AFI et la critique décrivent des épisodes entrecroisés et des événements parallèles. Tester cette approche dans un nouvel exercice : Cartographier les événements croisés et tester la clarté des liens causaux.",
          "pt": "O AFI e a crítica descrevem episódios entrelaçados e eventos paralelos. Testar esta abordagem num novo exercício: Mapear eventos cruzados e testar a clareza das ligações causais."
        },
        "sourceIds": [
          "s0",
          "s6"
        ]
      },
      {
        "id": "crash-budget",
        "area": "research",
        "prompt": {
          "en": "Production records describe a reduced budget and financing difficulties. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsdokumentasjonen beskriver redusert budsjett og finansieringsproblemer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les archives décrivent un budget réduit et des difficultés de financement. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os registos descrevem orçamento reduzido e dificuldades de financiamento. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first available solution without comparing evidence",
              "nb": "Velg første tilgjengelige løsning uten å sammenligne dokumentasjonen",
              "fr": "Choisir la première solution disponible sans comparer les preuves",
              "pt": "Escolher a primeira solução disponível sem comparar evidências"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prepare contingency financing and prioritize essential locations and scenes",
              "nb": "Forbered reservefinansiering og prioriter nødvendige opptakssteder og scener",
              "fr": "Préparer un financement de secours et prioriser lieux et scènes essentiels",
              "pt": "Preparar financiamento de contingência e priorizar locais e cenas essenciais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Commit all funds before establishing a contingency reserve",
              "nb": "Bind alle midler før en reserve er etablert",
              "fr": "Engager tous les fonds avant de constituer une réserve",
              "pt": "Comprometer todos os fundos antes de estabelecer uma reserva"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Production records describe a reduced budget and financing difficulties. Test this approach in a new exercise: Prepare contingency financing and prioritize essential locations and scenes.",
          "nb": "Produksjonsdokumentasjonen beskriver redusert budsjett og finansieringsproblemer. Prøv denne tilnærmingen i en ny øvelse: Forbered reservefinansiering og prioriter nødvendige opptakssteder og scener.",
          "fr": "Les archives décrivent un budget réduit et des difficultés de financement. Tester cette approche dans un nouvel exercice : Préparer un financement de secours et prioriser lieux et scènes essentiels.",
          "pt": "Os registos descrevem orçamento reduzido e dificuldades de financiamento. Testar esta abordagem num novo exercício: Preparar financiamento de contingência e priorizar locais e cenas essenciais."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s3"
        ]
      },
      {
        "id": "crash-score",
        "area": "sound",
        "prompt": {
          "en": "The sources describe Isham's restrained score linking reflective moments. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver Ishams tilbakeholdne musikk som knytter sammen refleksive øyeblikk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent la musique retenue d'Isham reliant des moments réflexifs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem a música contida de Isham ligando momentos reflexivos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assign a loud cue to every narrative intersection",
              "nb": "Legg kraftig musikk på hvert krysningspunkt i fortellingen",
              "fr": "Placer une musique forte à chaque croisement narratif",
              "pt": "Colocar música intensa em cada cruzamento narrativo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the scene before testing how sound relates to the image",
              "nb": "Ferdigstill scenen før du tester lydens samspill med bildet",
              "fr": "Finaliser la scène avant de tester le rapport entre son et image",
              "pt": "Finalizar a cena antes de testar a relação entre som e imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare sparse original cues at emotional transitions across storylines",
              "nb": "Sammenlign sparsomme originalkomposisjoner ved emosjonelle overganger mellom fortellingene",
              "fr": "Comparer des motifs originaux discrets aux transitions émotionnelles entre récits",
              "pt": "Comparar motivos originais discretos nas transições emocionais entre narrativas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe Isham's restrained score linking reflective moments. Test this approach in a new exercise: Compare sparse original cues at emotional transitions across storylines.",
          "nb": "Kildene beskriver Ishams tilbakeholdne musikk som knytter sammen refleksive øyeblikk. Prøv denne tilnærmingen i en ny øvelse: Sammenlign sparsomme originalkomposisjoner ved emosjonelle overganger mellom fortellingene.",
          "fr": "Les sources décrivent la musique retenue d'Isham reliant des moments réflexifs. Tester cette approche dans un nouvel exercice : Comparer des motifs originaux discrets aux transitions émotionnelles entre récits.",
          "pt": "As fontes descrevem a música contida de Isham ligando momentos reflexivos. Testar esta abordagem num novo exercício: Comparar motivos originais discretos nas transições emocionais entre narrativas."
        },
        "sourceIds": [
          "s6",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_cafe_society_2016",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Digital color workflow, period design and jazz performance",
      "nb": "Digital fargeflyt, periodescenografi og jazzfremføring",
      "fr": "Flux numérique des couleurs, décors d'époque et interprétation jazz",
      "pt": "Fluxo digital de cor, cenografia de época e interpretação de jazz"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Digital Cinematography on Café Society by Vittorio Storaro",
        "publisher": "Film and Digital Times",
        "url": "https://www.fdtimes.com/2016/12/30/vittorio-storaro/"
      },
      {
        "id": "s2",
        "title": "How the 1930s Came to Life in Woody Allen's Café Society",
        "publisher": "Town & Country",
        "url": "https://www.townandcountrymag.com/leisure/arts-and-culture/a7133/cafe-society-set-design/"
      },
      {
        "id": "s3",
        "title": "Behind the Design of Woody Allen's Café Society",
        "publisher": "Architectural Digest",
        "url": "https://www.architecturaldigest.com/gallery/woody-allen-cafe-society-behind-the-design"
      },
      {
        "id": "s5",
        "title": "Café Society",
        "publisher": "American Film Institute",
        "url": "https://watch.afi.com/movie/cafe-society"
      },
      {
        "id": "s6",
        "title": "Storaro Discusses His First Digital Shoot",
        "publisher": "Digital Cinema Report",
        "url": "https://www.digitalcinemareport.com/storaro-discusses-his-first-digital-shoot/"
      },
      {
        "id": "s7",
        "title": "Stemningsrapport fra Camerimage",
        "publisher": "Foreningen Norske Filmfotografer",
        "url": "https://filmfotografer.no/2016/11/stemmningsrapport-fra-camerimage/"
      },
      {
        "id": "s8",
        "title": "Café Society Original Soundtrack",
        "publisher": "DownBeat",
        "url": "https://downbeat.com/reviews/detail/cafe-society-original-soundtrack"
      }
    ],
    "questions": [
      {
        "id": "cafe-digital",
        "area": "camera",
        "prompt": {
          "en": "Storaro describes digital acquisition and a linked color-finishing workflow. Which approach would you test in a new production exercise?",
          "nb": "Storaro beskriver digitalt opptak og sammenhengende fargeetterarbeid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Storaro décrit la captation numérique et un flux cohérent de finition couleur. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Storaro descreve captação digital e um fluxo integrado de finalização de cor. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test a shared color pipeline from camera through dailies to final grade",
              "nb": "Test en felles fargeflyt fra kamera via dagsmateriale til sluttgradering",
              "fr": "Tester un flux couleur commun de la caméra aux rushes et à l'étalonnage final",
              "pt": "Testar um fluxo de cor comum da câmara à gradação final"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose unrelated color settings at each production stage",
              "nb": "Velg urelaterte fargeinnstillinger ved hvert produksjonsledd",
              "fr": "Choisir des réglages couleur sans rapport à chaque étape",
              "pt": "Escolher definições de cor sem relação em cada etapa"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Leave visual consistency tests until after principal photography",
              "nb": "Vent med visuelle kontinuitetstester til etter hovedopptaket",
              "fr": "Attendre la fin du tournage principal pour tester la cohérence visuelle",
              "pt": "Adiar testes de coerência visual até depois da rodagem principal"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Storaro describes digital acquisition and a linked color-finishing workflow. Test this approach in a new exercise: Test a shared color pipeline from camera through dailies to final grade.",
          "nb": "Storaro beskriver digitalt opptak og sammenhengende fargeetterarbeid. Prøv denne tilnærmingen i en ny øvelse: Test en felles fargeflyt fra kamera via dagsmateriale til sluttgradering.",
          "fr": "Storaro décrit la captation numérique et un flux cohérent de finition couleur. Tester cette approche dans un nouvel exercice : Tester un flux couleur commun de la caméra aux rushes et à l'étalonnage final.",
          "pt": "Storaro descreve captação digital e um fluxo integrado de finalização de cor. Testar esta abordagem num novo exercício: Testar um fluxo de cor comum da câmara à gradação final."
        },
        "sourceIds": [
          "s1",
          "s6",
          "s7"
        ]
      },
      {
        "id": "cafe-design",
        "area": "research",
        "prompt": {
          "en": "Loquasto describes period architecture and contrasting Hollywood and New York interiors. Which approach would you test in a new production exercise?",
          "nb": "Loquasto beskriver periodearkitektur og kontrasten mellom Hollywood- og New York-interiører. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Loquasto décrit l'architecture d'époque et le contraste des intérieurs hollywoodiens et new-yorkais. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Loquasto descreve arquitetura de época e contraste entre interiores de Hollywood e Nova Iorque. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the first available solution without comparing evidence",
              "nb": "Velg første tilgjengelige løsning uten å sammenligne dokumentasjonen",
              "fr": "Choisir la première solution disponible sans comparer les preuves",
              "pt": "Escolher a primeira solução disponível sem comparar evidências"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build distinct location palettes using period photographs and surviving architecture",
              "nb": "Bygg egne stedspaletter fra periodefotografier og bevart arkitektur",
              "fr": "Construire des palettes distinctes à partir de photos d'époque et d'architecture préservée",
              "pt": "Construir paletas distintas com fotografias de época e arquitetura preservada"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical interiors for both cities without testing contrast",
              "nb": "Bruk identiske interiører for begge byer uten å teste kontrasten",
              "fr": "Utiliser des intérieurs identiques pour les deux villes sans tester le contraste",
              "pt": "Usar interiores idênticos nas duas cidades sem testar contraste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Loquasto describes period architecture and contrasting Hollywood and New York interiors. Test this approach in a new exercise: Build distinct location palettes using period photographs and surviving architecture.",
          "nb": "Loquasto beskriver periodearkitektur og kontrasten mellom Hollywood- og New York-interiører. Prøv denne tilnærmingen i en ny øvelse: Bygg egne stedspaletter fra periodefotografier og bevart arkitektur.",
          "fr": "Loquasto décrit l'architecture d'époque et le contraste des intérieurs hollywoodiens et new-yorkais. Tester cette approche dans un nouvel exercice : Construire des palettes distinctes à partir de photos d'époque et d'architecture préservée.",
          "pt": "Loquasto descreve arquitetura de época e contraste entre interiores de Hollywood e Nova Iorque. Testar esta abordagem num novo exercício: Construir paletas distintas com fotografias de época e arquitetura preservada."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      },
      {
        "id": "cafe-jazz",
        "area": "sound",
        "prompt": {
          "en": "The soundtrack combines period recordings and newly performed historical jazz repertoire. Which approach would you test in a new production exercise?",
          "nb": "Lydsporet kombinerer periodeopptak og nyinnspillinger av historisk jazzrepertoar. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La bande sonore associe enregistrements d'époque et nouvelles interprétations de jazz historique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A banda sonora combina gravações de época e novas interpretações de jazz histórico. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose music without considering the depicted period",
              "nb": "Velg musikk uten å vurdere den avbildede perioden",
              "fr": "Choisir la musique sans considérer l'époque représentée",
              "pt": "Escolher música sem considerar a época retratada"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the scene before testing how sound relates to the image",
              "nb": "Ferdigstill scenen før du tester lydens samspill med bildet",
              "fr": "Finaliser la scène avant de tester le rapport entre son et image",
              "pt": "Finalizar a cena antes de testar a relação entre som e imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan cleared or original period-informed music and synchronize visible performance",
              "nb": "Planlegg klarert eller original periodeinspirert musikk og synkroniser synlig fremføring",
              "fr": "Prévoir une musique autorisée ou originale inspirée de l'époque et synchroniser le jeu visible",
              "pt": "Planear música licenciada ou original inspirada na época e sincronizar a atuação visível"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The soundtrack combines period recordings and newly performed historical jazz repertoire. Test this approach in a new exercise: Plan cleared or original period-informed music and synchronize visible performance.",
          "nb": "Lydsporet kombinerer periodeopptak og nyinnspillinger av historisk jazzrepertoar. Prøv denne tilnærmingen i en ny øvelse: Planlegg klarert eller original periodeinspirert musikk og synkroniser synlig fremføring.",
          "fr": "La bande sonore associe enregistrements d'époque et nouvelles interprétations de jazz historique. Tester cette approche dans un nouvel exercice : Prévoir une musique autorisée ou originale inspirée de l'époque et synchroniser le jeu visible.",
          "pt": "A banda sonora combina gravações de época e novas interpretações de jazz histórico. Testar esta abordagem num novo exercício: Planear música licenciada ou original inspirada na época e sincronizar a atuação visível."
        },
        "sourceIds": [
          "s5",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_her_2013",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Emotional production design, wardrobe and voice editing",
      "nb": "Emosjonell scenografi, kostymer og stemmeklipp",
      "fr": "Décors émotionnels, costumes et montage de la voix",
      "pt": "Cenografia emocional, figurinos e montagem da voz"
    },
    "sources": [
      {
        "id": "s3",
        "title": "Production Designer K.K. Barrett on Creating Her's Beautiful Future",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2013/12/production-designer-k-k-barrett-on-creating-hers-beautiful-future/"
      },
      {
        "id": "s4",
        "title": "Five Days of Her: How to Shoot the Future",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/moviesnow/la-et-mn-her-spike-jonze-cinematography-20131226-story.html"
      },
      {
        "id": "s5",
        "title": "Five Days of Her: How Spike Jonze Created the Future",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/moviesnow/la-et-mn-her-spike-jonze-future-costumes-20131223-story.html"
      },
      {
        "id": "s6",
        "title": "Five Days of Her: Editing Samantha In and Out",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/moviesnow/la-et-mn-spike-jonze-her-movie-samantha-editor-20131230-story.html"
      },
      {
        "id": "s7",
        "title": "Spike Jonze: I Try to Make Everything I Make Personal",
        "publisher": "Little White Lies",
        "url": "https://lwlies.com/interviews/spike-jonze-her"
      },
      {
        "id": "s8",
        "title": "Spike Jonze on Jackass, Scarlett Johansson's Voice and Techno Love",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2013/nov/28/spike-jonze-her-interview-scarlett-johansson-joaquin-phoenix-jackass"
      },
      {
        "id": "s9",
        "title": "K.K. Barrett: A Vision for Her",
        "publisher": "KCRW",
        "url": "https://www.kcrw.com/shows/design-and-architecture/stories/k-k-barrett-a-vision-for-her"
      }
    ],
    "questions": [
      {
        "id": "her-design",
        "area": "research",
        "prompt": {
          "en": "Barrett describes prioritizing human experience over gadget spectacle. Which approach would you test in a new production exercise?",
          "nb": "Barrett beskriver prioritering av menneskelig erfaring fremfor teknologisk spektakel. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Barrett décrit la priorité donnée à l'expérience humaine plutôt qu'au spectacle technologique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Barrett descreve a prioridade dada à experiência humana em vez do espetáculo tecnológico. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Design everyday spaces and understated interfaces around character needs",
              "nb": "Utform hverdagsrom og nedtonede grensesnitt rundt karakterens behov",
              "fr": "Concevoir des espaces quotidiens et des interfaces discrètes selon les besoins du personnage",
              "pt": "Conceber espaços quotidianos e interfaces discretas segundo necessidades da personagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Fill each frame with conspicuous futuristic devices",
              "nb": "Fyll hvert bilde med iøynefallende futuristiske apparater",
              "fr": "Remplir chaque cadre d'appareils futuristes voyants",
              "pt": "Preencher cada quadro com aparelhos futuristas vistosos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Commit to the first idea before comparing it with evidence and rehearsals",
              "nb": "Lås første idé før den sammenlignes med dokumentasjon og prøver",
              "fr": "Retenir la première idée avant de la comparer aux sources et répétitions",
              "pt": "Fixar a primeira ideia antes de comparar com fontes e ensaios"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Barrett describes prioritizing human experience over gadget spectacle. Test this approach in a new exercise: Design everyday spaces and understated interfaces around character needs.",
          "nb": "Barrett beskriver prioritering av menneskelig erfaring fremfor teknologisk spektakel. Prøv denne tilnærmingen i en ny øvelse: Utform hverdagsrom og nedtonede grensesnitt rundt karakterens behov.",
          "fr": "Barrett décrit la priorité donnée à l'expérience humaine plutôt qu'au spectacle technologique. Tester cette approche dans un nouvel exercice : Concevoir des espaces quotidiens et des interfaces discrètes selon les besoins du personnage.",
          "pt": "Barrett descreve a prioridade dada à experiência humana em vez do espetáculo tecnológico. Testar esta abordagem num novo exercício: Conceber espaços quotidianos e interfaces discretas segundo necessidades da personagem."
        },
        "sourceIds": [
          "s3",
          "s9"
        ]
      },
      {
        "id": "her-costume",
        "area": "research",
        "prompt": {
          "en": "Storm describes historical tailoring and a shared warm color palette. Which approach would you test in a new production exercise?",
          "nb": "Storm beskriver historisk inspirert skreddersøm og en felles varm fargepalett. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Storm décrit des coupes historiques et une palette chaude commune. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Storm descreve alfaiataria histórica e uma paleta quente partilhada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Commit to the first idea before comparing it with evidence and rehearsals",
              "nb": "Lås første idé før den sammenlignes med dokumentasjon og prøver",
              "fr": "Retenir la première idée avant de la comparer aux sources et répétitions",
              "pt": "Fixar a primeira ideia antes de comparar com fontes e ensaios"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Coordinate wardrobe samples with set and camera color tests",
              "nb": "Samordne kostymeprøver med fargetester for scenografi og kamera",
              "fr": "Coordonner les échantillons de costumes avec les essais couleur des décors et de la caméra",
              "pt": "Coordenar amostras de figurinos com testes de cor dos cenários e da câmara"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose futuristic uniforms before developing character identities",
              "nb": "Velg futuristiske uniformer før karakteridentitetene utvikles",
              "fr": "Choisir des uniformes futuristes avant de définir les personnages",
              "pt": "Escolher uniformes futuristas antes de desenvolver as personagens"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Storm describes historical tailoring and a shared warm color palette. Test this approach in a new exercise: Coordinate wardrobe samples with set and camera color tests.",
          "nb": "Storm beskriver historisk inspirert skreddersøm og en felles varm fargepalett. Prøv denne tilnærmingen i en ny øvelse: Samordne kostymeprøver med fargetester for scenografi og kamera.",
          "fr": "Storm décrit des coupes historiques et une palette chaude commune. Tester cette approche dans un nouvel exercice : Coordonner les échantillons de costumes avec les essais couleur des décors et de la caméra.",
          "pt": "Storm descreve alfaiataria histórica e uma paleta quente partilhada. Testar esta abordagem num novo exercício: Coordenar amostras de figurinos com testes de cor dos cenários e da câmara."
        },
        "sourceIds": [
          "s4",
          "s5"
        ]
      },
      {
        "id": "her-voice",
        "area": "editing",
        "prompt": {
          "en": "The sources document rewriting and recording Samantha's voice during postproduction. Which approach would you test in a new production exercise?",
          "nb": "Kildene dokumenterer omskriving og innspilling av Samanthas stemme under etterarbeidet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources documentent la réécriture et l'enregistrement de la voix de Samantha en postproduction. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes documentam a reescrita e gravação da voz de Samantha na pós-produção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the voice track without revisiting picture rhythm",
              "nb": "Lås stemmesporet uten å revurdere bilderytmen",
              "fr": "Verrouiller la voix sans revoir le rythme des images",
              "pt": "Bloquear a voz sem rever o ritmo das imagens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly before screening the entire sequence",
              "nb": "Lås første sammenklipp før hele sekvensen vises",
              "fr": "Verrouiller le premier assemblage avant de projeter toute la séquence",
              "pt": "Bloquear a primeira montagem antes de exibir toda a sequência"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test revised original voice performances against reaction shots and pauses",
              "nb": "Test reviderte originale stemmeprestasjoner mot reaksjonsbilder og pauser",
              "fr": "Tester des voix originales révisées avec les plans de réaction et les silences",
              "pt": "Testar vozes originais revistas com planos de reação e pausas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources document rewriting and recording Samantha's voice during postproduction. Test this approach in a new exercise: Test revised original voice performances against reaction shots and pauses.",
          "nb": "Kildene dokumenterer omskriving og innspilling av Samanthas stemme under etterarbeidet. Prøv denne tilnærmingen i en ny øvelse: Test reviderte originale stemmeprestasjoner mot reaksjonsbilder og pauser.",
          "fr": "Les sources documentent la réécriture et l'enregistrement de la voix de Samantha en postproduction. Tester cette approche dans un nouvel exercice : Tester des voix originales révisées avec les plans de réaction et les silences.",
          "pt": "As fontes documentam a reescrita e gravação da voz de Samantha na pós-produção. Testar esta abordagem num novo exercício: Testar vozes originais revistas com planos de reação e pausas."
        },
        "sourceIds": [
          "s6",
          "s7",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_lobster_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "European coproduction, natural lighting and ensemble discipline",
      "nb": "Europeisk samproduksjon, naturlig lys og ensembledisiplin",
      "fr": "Coproduction européenne, lumière naturelle et discipline collective",
      "pt": "Coprodução europeia, luz natural e disciplina coletiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Yorgos Lanthimos: I just think it's interesting to start a dialogue",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/interviews/yorgos-lanthimos-i-just-think-interesting-to-start-dialogue"
      },
      {
        "id": "s1",
        "title": "Thimios Bakatakis / The Lobster",
        "publisher": "British Cinematographer",
        "url": "https://britishcinematographer.co.uk/thimios-bakatakis-the-lobster/"
      },
      {
        "id": "s2",
        "title": "Major Irish Film Board Supported Production Activity Taking Place Across Ireland",
        "publisher": "Screen Ireland",
        "url": "https://www.screenireland.ie/news-archive/view/2428"
      },
      {
        "id": "s5",
        "title": "The Lobster",
        "publisher": "Lemming Film",
        "url": "https://lemmingfilm.com/productions/the-lobster"
      },
      {
        "id": "s8",
        "title": "Interview: Yorgos Lanthimos and Ariane Labed discuss The Lobster",
        "publisher": "Seventh Row",
        "url": "https://seventh-row.com/2016/05/19/yorgos-lanthimos-ariane-labed/"
      },
      {
        "id": "s9",
        "title": "The Lobster",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/the-lobster/"
      }
    ],
    "questions": [
      {
        "id": "lobster-coproduction",
        "area": "research",
        "prompt": {
          "en": "The sources document financing and production work across several European countries. Which approach would you test in a new production exercise?",
          "nb": "Kildene dokumenterer finansiering og produksjonsarbeid på tvers av flere europeiske land. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources documentent le financement et le travail dans plusieurs pays européens. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes documentam financiamento e produção em vários países europeus. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map partner responsibilities and budget for cross-border handoffs",
              "nb": "Kartlegg partneransvar og budsjetter for overleveringer mellom land",
              "fr": "Cartographier les responsabilités et budgéter les transferts transfrontaliers",
              "pt": "Mapear responsabilidades e orçamentar transferências entre países"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume each partner can use incompatible delivery specifications",
              "nb": "Anta at hver partner kan bruke uforenlige leveringsspesifikasjoner",
              "fr": "Supposer que chaque partenaire peut utiliser des spécifications incompatibles",
              "pt": "Supor que cada parceiro pode usar especificações incompatíveis"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Commit to the first idea before comparing it with evidence and rehearsals",
              "nb": "Lås første idé før den sammenlignes med dokumentasjon og prøver",
              "fr": "Retenir la première idée avant de la comparer aux sources et répétitions",
              "pt": "Fixar a primeira ideia antes de comparar com fontes e ensaios"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources document financing and production work across several European countries. Test this approach in a new exercise: Map partner responsibilities and budget for cross-border handoffs.",
          "nb": "Kildene dokumenterer finansiering og produksjonsarbeid på tvers av flere europeiske land. Prøv denne tilnærmingen i en ny øvelse: Kartlegg partneransvar og budsjetter for overleveringer mellom land.",
          "fr": "Les sources documentent le financement et le travail dans plusieurs pays européens. Tester cette approche dans un nouvel exercice : Cartographier les responsabilités et budgéter les transferts transfrontaliers.",
          "pt": "As fontes documentam financiamento e produção em vários países europeus. Testar esta abordagem num novo exercício: Mapear responsabilidades e orçamentar transferências entre países."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s5"
        ]
      },
      {
        "id": "lobster-light",
        "area": "camera",
        "prompt": {
          "en": "Bakatakis describes digital capture, location shooting and mostly natural light. Which approach would you test in a new production exercise?",
          "nb": "Bakatakis beskriver digitalt opptak, stedsopptak og hovedsakelig naturlig lys. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Bakatakis décrit la captation numérique, les lieux réels et une lumière surtout naturelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Bakatakis descreve captação digital, locais reais e luz sobretudo natural. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the visual system without reviewing test footage",
              "nb": "Ferdigstill bildesystemet uten å gjennomgå testopptak",
              "fr": "Finaliser le système visuel sans visionner les essais filmés",
              "pt": "Finalizar o sistema visual sem rever imagens de teste"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Scout light at different hours and test exposure and grading together",
              "nb": "Undersøk lyset til ulike tider og test eksponering og gradering sammen",
              "fr": "Repérer la lumière à différentes heures et tester exposition et étalonnage ensemble",
              "pt": "Observar a luz em horas diferentes e testar exposição e gradação em conjunto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Depend on daylight without checking changing weather or continuity",
              "nb": "Stol på dagslys uten å sjekke værendringer eller kontinuitet",
              "fr": "Compter sur le jour sans vérifier la météo ni la continuité",
              "pt": "Depender da luz do dia sem verificar clima nem continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Bakatakis describes digital capture, location shooting and mostly natural light. Test this approach in a new exercise: Scout light at different hours and test exposure and grading together.",
          "nb": "Bakatakis beskriver digitalt opptak, stedsopptak og hovedsakelig naturlig lys. Prøv denne tilnærmingen i en ny øvelse: Undersøk lyset til ulike tider og test eksponering og gradering sammen.",
          "fr": "Bakatakis décrit la captation numérique, les lieux réels et une lumière surtout naturelle. Tester cette approche dans un nouvel exercice : Repérer la lumière à différentes heures et tester exposition et étalonnage ensemble.",
          "pt": "Bakatakis descreve captação digital, locais reais e luz sobretudo natural. Testar esta abordagem num novo exercício: Observar a luz em horas diferentes e testar exposição e gradação em conjunto."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "lobster-ensemble",
        "area": "research",
        "prompt": {
          "en": "The sources describe controlled group behavior and physical preparation. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver kontrollert gruppeatferd og fysisk forberedelse. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un comportement collectif contrôlé et une préparation physique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem comportamento coletivo controlado e preparação física. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Ask every performer to invent unrelated movement rules",
              "nb": "Be hver skuespiller finne på urelaterte bevegelsesregler",
              "fr": "Demander à chaque acteur d'inventer des règles de mouvement sans rapport",
              "pt": "Pedir a cada ator que invente regras de movimento sem relação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Commit to the first idea before comparing it with evidence and rehearsals",
              "nb": "Lås første idé før den sammenlignes med dokumentasjon og prøver",
              "fr": "Retenir la première idée avant de la comparer aux sources et répétitions",
              "pt": "Fixar a primeira ideia antes de comparar com fontes e ensaios"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse an original social ritual using repeatable gestures and spacing",
              "nb": "Prøv et originalt sosialt ritual med gjentakbare bevegelser og avstander",
              "fr": "Répéter un rituel social original avec gestes et distances reproductibles",
              "pt": "Ensaiar um ritual social original com gestos e distâncias repetíveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe controlled group behavior and physical preparation. Test this approach in a new exercise: Rehearse an original social ritual using repeatable gestures and spacing.",
          "nb": "Kildene beskriver kontrollert gruppeatferd og fysisk forberedelse. Prøv denne tilnærmingen i en ny øvelse: Prøv et originalt sosialt ritual med gjentakbare bevegelser og avstander.",
          "fr": "Les sources décrivent un comportement collectif contrôlé et une préparation physique. Tester cette approche dans un nouvel exercice : Répéter un rituel social original avec gestes et distances reproductibles.",
          "pt": "As fontes descrevem comportamento coletivo controlado e preparação física. Testar esta abordagem num novo exercício: Ensaiar um ritual social original com gestos e distâncias repetíveis."
        },
        "sourceIds": [
          "s8",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_room_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Child viewpoint, confined set design and spatial sound",
      "nb": "Barnets perspektiv, avgrenset scenografi og romlig lyd",
      "fr": "Point de vue enfantin, décor confiné et son spatial",
      "pt": "Ponto de vista infantil, cenário confinado e som espacial"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Shooting Begins on Lenny Abrahamson's Room Starring Brie Larson, Joan Allen and William H. Macy",
        "publisher": "Screen Ireland",
        "url": "https://www.screenireland.ie/news-archive/view/2597"
      },
      {
        "id": "s1",
        "title": "Room: if these walls could talk",
        "publisher": "Screen Daily",
        "url": "https://www.screendaily.com/awards/room-if-these-walls-could-talk/5097954.article"
      },
      {
        "id": "s2",
        "title": "Cinematographer Danny Cohen on Room & The Danish Girl",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2015/12/cinematographer-danny-cohen-room-danish-girl/"
      },
      {
        "id": "s3",
        "title": "INTerview: Ethan Tobman (Room)",
        "publisher": "Interiors",
        "url": "https://www.intjournal.com/interview/ethan-tobman"
      },
      {
        "id": "s4",
        "title": "Q&A: Emma Donoghue on writing the film adaptation for Room",
        "publisher": "Quill & Quire",
        "url": "https://quillandquire.com/book-culture/2015/09/15/qa-emma-donoghue-on-writing-the-film-adaptation-for-room/"
      },
      {
        "id": "s5",
        "title": "Lenny Abrahamson: It's a way of talking about childhood and parenting",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2016/jan/10/lenny-abrahamson-director-interview-room-brie-larson"
      },
      {
        "id": "s6",
        "title": "The Magic of the Space: An interview with Niall Brady and Steve Fanagan about Room (2015)",
        "publisher": "Edge Hill University",
        "url": "https://research.edgehill.ac.uk/en/publications/the-magic-of-the-space-an-interview-with-niall-brady-and-steve-fa-2/"
      }
    ],
    "questions": [
      {
        "id": "room-viewpoint",
        "area": "research",
        "prompt": {
          "en": "Donoghue and Abrahamson describe translating Jack's viewpoint into cinema. Which approach would you test in a new production exercise?",
          "nb": "Donoghue og Abrahamson beskriver overføringen av Jacks perspektiv til film. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Donoghue et Abrahamson décrivent la traduction du point de vue de Jack au cinéma. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Donoghue e Abrahamson descrevem a transposição do ponto de vista de Jack para cinema. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Storyboard an original scene around what a child notices and understands",
              "nb": "Lag storyboard for en original scene rundt det et barn legger merke til og forstår",
              "fr": "Dessiner une scène originale selon ce qu'un enfant remarque et comprend",
              "pt": "Criar storyboard de cena original segundo o que uma criança nota e entende"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain every adult motivation from an omniscient viewpoint",
              "nb": "Forklar alle voksnes motiver fra et allvitende perspektiv",
              "fr": "Expliquer chaque motivation adulte depuis un point de vue omniscient",
              "pt": "Explicar cada motivação adulta de um ponto de vista omnisciente"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Commit to the first idea before comparing it with evidence and rehearsals",
              "nb": "Lås første idé før den sammenlignes med dokumentasjon og prøver",
              "fr": "Retenir la première idée avant de la comparer aux sources et répétitions",
              "pt": "Fixar a primeira ideia antes de comparar com fontes e ensaios"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Donoghue and Abrahamson describe translating Jack's viewpoint into cinema. Test this approach in a new exercise: Storyboard an original scene around what a child notices and understands.",
          "nb": "Donoghue og Abrahamson beskriver overføringen av Jacks perspektiv til film. Prøv denne tilnærmingen i en ny øvelse: Lag storyboard for en original scene rundt det et barn legger merke til og forstår.",
          "fr": "Donoghue et Abrahamson décrivent la traduction du point de vue de Jack au cinéma. Tester cette approche dans un nouvel exercice : Dessiner une scène originale selon ce qu'un enfant remarque et comprend.",
          "pt": "Donoghue e Abrahamson descrevem a transposição do ponto de vista de Jack para cinema. Testar esta abordagem num novo exercício: Criar storyboard de cena original segundo o que uma criança nota e entende."
        },
        "sourceIds": [
          "s0",
          "s4",
          "s5"
        ]
      },
      {
        "id": "room-set",
        "area": "camera",
        "prompt": {
          "en": "Tobman and Cohen describe a real-sized modular set and an interior lens rule. Which approach would you test in a new production exercise?",
          "nb": "Tobman og Cohen beskriver et modulært sett i faktisk størrelse og en regel om objektiv innenfor rommet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Tobman et Cohen décrivent un décor modulaire grandeur réelle et une règle d'objectif intérieur. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Tobman e Cohen descrevem cenário modular em tamanho real e regra de objetiva interior. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the visual system without reviewing test footage",
              "nb": "Ferdigstill bildesystemet uten å gjennomgå testopptak",
              "fr": "Finaliser le système visuel sans visionner les essais filmés",
              "pt": "Finalizar o sistema visual sem rever imagens de teste"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a scale plan and test camera positions within the spatial constraint",
              "nb": "Lag en målestokksplan og test kameraposisjoner innenfor rombegrensningen",
              "fr": "Créer un plan à l'échelle et tester les positions caméra dans la contrainte spatiale",
              "pt": "Criar planta à escala e testar posições da câmara dentro da restrição espacial"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every wall to maximize camera distance without testing intimacy",
              "nb": "Fjern alle vegger for maksimal kameraavstand uten å teste nærhet",
              "fr": "Retirer tous les murs pour maximiser le recul sans tester l'intimité",
              "pt": "Retirar todas as paredes para maximizar distância sem testar intimidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Tobman and Cohen describe a real-sized modular set and an interior lens rule. Test this approach in a new exercise: Build a scale plan and test camera positions within the spatial constraint.",
          "nb": "Tobman og Cohen beskriver et modulært sett i faktisk størrelse og en regel om objektiv innenfor rommet. Prøv denne tilnærmingen i en ny øvelse: Lag en målestokksplan og test kameraposisjoner innenfor rombegrensningen.",
          "fr": "Tobman et Cohen décrivent un décor modulaire grandeur réelle et une règle d'objectif intérieur. Tester cette approche dans un nouvel exercice : Créer un plan à l'échelle et tester les positions caméra dans la contrainte spatiale.",
          "pt": "Tobman e Cohen descrevem cenário modular em tamanho real e regra de objetiva interior. Testar esta abordagem num novo exercício: Criar planta à escala e testar posições da câmara dentro da restrição espacial."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "id": "room-sound",
        "area": "sound",
        "prompt": {
          "en": "The sound interview documents building a credible world in a confined soundproofed space. Which approach would you test in a new production exercise?",
          "nb": "Lydintervjuet dokumenterer byggingen av en troverdig verden i et avgrenset lydisolert rom. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'entretien sonore documente la construction d'un monde crédible dans un espace insonorisé confiné. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A entrevista de som documenta a construção de um mundo credível num espaço confinado e insonorizado. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Add expansive exterior ambience to every interior moment",
              "nb": "Legg omfattende utendørslyd på alle innendørsøyeblikk",
              "fr": "Ajouter une ambiance extérieure étendue à chaque moment intérieur",
              "pt": "Adicionar ambiente exterior amplo a todos os momentos interiores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finish the picture without testing the relationship between sound and image",
              "nb": "Ferdigstill bildet uten å teste samspillet mellom lyd og bilde",
              "fr": "Finaliser l'image sans tester le rapport entre son et image",
              "pt": "Finalizar a imagem sem testar a relação entre som e imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Design a limited sound vocabulary and test plausible interior reflections",
              "nb": "Utform et avgrenset lydvokabular og test troverdige innvendige refleksjoner",
              "fr": "Concevoir un vocabulaire sonore limité et tester les réflexions intérieures plausibles",
              "pt": "Conceber vocabulário sonoro limitado e testar reflexões interiores plausíveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sound interview documents building a credible world in a confined soundproofed space. Test this approach in a new exercise: Design a limited sound vocabulary and test plausible interior reflections.",
          "nb": "Lydintervjuet dokumenterer byggingen av en troverdig verden i et avgrenset lydisolert rom. Prøv denne tilnærmingen i en ny øvelse: Utform et avgrenset lydvokabular og test troverdige innvendige refleksjoner.",
          "fr": "L'entretien sonore documente la construction d'un monde crédible dans un espace insonorisé confiné. Tester cette approche dans un nouvel exercice : Concevoir un vocabulaire sonore limité et tester les réflexions intérieures plausibles.",
          "pt": "A entrevista de som documenta a construção de um mundo credível num espaço confinado e insonorizado. Testar esta abordagem num novo exercício: Conceber vocabulário sonoro limitado e testar reflexões interiores plausíveis."
        },
        "sourceIds": [
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_mommy_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Square portrait framing, screenplay rhythm and diegetic songs",
      "nb": "Kvadratisk portrettformat, manusrytme og musikk i fortellingen",
      "fr": "Portrait carré, rythme scénaristique et chansons diégétiques",
      "pt": "Retrato quadrado, ritmo do argumento e canções diegéticas"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Mommy",
        "publisher": "Metafilms",
        "url": "https://www.metafilms.ca/en/film/mommy/"
      },
      {
        "id": "s2",
        "title": "Xavier Dolan grows up with Mommy",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/la-et-mn-ca-xavier-dolan-20150118-story.html"
      },
      {
        "id": "s3",
        "title": "Xavier Dolan talks about his Oedipal drama Mommy",
        "publisher": "LAist",
        "url": "https://laist.com/shows/the-frame/xavier-dolan-talks-about-his-oedipal-drama-mommy"
      },
      {
        "id": "s4",
        "title": "Interview: Xavier Dolan for Mommy",
        "publisher": "Movies.ie",
        "url": "https://www.movies.ie/interview-xavier-dolan-for-mommy/"
      },
      {
        "id": "s5",
        "title": "Interview: writer-director Xavier Dolan and producer Nancy Grant on Mommy",
        "publisher": "Scannain",
        "url": "https://www.scannain.com/interview/interview-writerdirector-xavier-dolan-producer-nancy-grant-on-mommy/"
      }
    ],
    "questions": [
      {
        "id": "mommy-square",
        "area": "camera",
        "prompt": {
          "en": "Dolan describes the square format as portraiture and an intimacy tool. Which approach would you test in a new production exercise?",
          "nb": "Dolan beskriver kvadratformatet som portrettfotografi og et nærhetsverktøy. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Dolan décrit le format carré comme un portrait et un outil d'intimité. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Dolan descreve o formato quadrado como retrato e ferramenta de intimidade. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare square and wide portraits using eye contact and negative space",
              "nb": "Sammenlign kvadratiske og brede portretter med blikkontakt og negativt rom",
              "fr": "Comparer portraits carrés et larges selon le regard et l'espace négatif",
              "pt": "Comparar retratos quadrados e largos segundo olhar e espaço negativo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the square format solely to imitate social media",
              "nb": "Velg kvadratformat bare for å etterligne sosiale medier",
              "fr": "Choisir le carré uniquement pour imiter les réseaux sociaux",
              "pt": "Escolher o quadrado apenas para imitar redes sociais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the visual system without reviewing test footage",
              "nb": "Ferdigstill bildesystemet uten å gjennomgå testopptak",
              "fr": "Finaliser le système visuel sans visionner les essais filmés",
              "pt": "Finalizar o sistema visual sem rever imagens de teste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dolan describes the square format as portraiture and an intimacy tool. Test this approach in a new exercise: Compare square and wide portraits using eye contact and negative space.",
          "nb": "Dolan beskriver kvadratformatet som portrettfotografi og et nærhetsverktøy. Prøv denne tilnærmingen i en ny øvelse: Sammenlign kvadratiske og brede portretter med blikkontakt og negativt rom.",
          "fr": "Dolan décrit le format carré comme un portrait et un outil d'intimité. Tester cette approche dans un nouvel exercice : Comparer portraits carrés et larges selon le regard et l'espace négatif.",
          "pt": "Dolan descreve o formato quadrado como retrato e ferramenta de intimidade. Testar esta abordagem num novo exercício: Comparar retratos quadrados e largos segundo olhar e espaço negativo."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "id": "mommy-script",
        "area": "editing",
        "prompt": {
          "en": "Dolan describes imagining the completed scene, music and edit while writing. Which approach would you test in a new production exercise?",
          "nb": "Dolan beskriver hvordan han forestiller seg ferdig scene, musikk og klipp under skrivingen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Dolan décrit comment il imagine la scène terminée, la musique et le montage en écrivant. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Dolan descreve imaginar a cena final, música e montagem durante a escrita. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly before screening the entire sequence",
              "nb": "Lås første sammenklipp før hele sekvensen vises",
              "fr": "Verrouiller le premier assemblage avant de projeter toute la séquence",
              "pt": "Bloquear a primeira montagem antes de exibir toda a sequência"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Draft a scene with timing notes and test it in a rough animatic",
              "nb": "Skriv en scene med rytmenotater og test den i en enkel animatic",
              "fr": "Écrire une scène avec notes de rythme et la tester dans un animatique",
              "pt": "Escrever cena com notas de ritmo e testar num animatic simples"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Decide all shot duration before reading the dialogue aloud",
              "nb": "Bestem alle bildelengder før dialogen leses høyt",
              "fr": "Décider toutes les durées avant de lire les dialogues à voix haute",
              "pt": "Decidir todas as durações antes de ler o diálogo em voz alta"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dolan describes imagining the completed scene, music and edit while writing. Test this approach in a new exercise: Draft a scene with timing notes and test it in a rough animatic.",
          "nb": "Dolan beskriver hvordan han forestiller seg ferdig scene, musikk og klipp under skrivingen. Prøv denne tilnærmingen i en ny øvelse: Skriv en scene med rytmenotater og test den i en enkel animatic.",
          "fr": "Dolan décrit comment il imagine la scène terminée, la musique et le montage en écrivant. Tester cette approche dans un nouvel exercice : Écrire une scène avec notes de rythme et la tester dans un animatique.",
          "pt": "Dolan descreve imaginar a cena final, música e montagem durante a escrita. Testar esta abordagem num novo exercício: Escrever cena com notas de ritmo e testar num animatic simples."
        },
        "sourceIds": [
          "s3",
          "s5"
        ]
      },
      {
        "id": "mommy-song",
        "area": "sound",
        "prompt": {
          "en": "Dolan distinguishes songs within the characters' world from conventional score. Which approach would you test in a new production exercise?",
          "nb": "Dolan skiller sanger i karakterenes verden fra konvensjonell filmmusikk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Dolan distingue les chansons dans le monde des personnages de la musique conventionnelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Dolan distingue canções no mundo das personagens da música convencional. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use music without deciding whether characters can hear it",
              "nb": "Bruk musikk uten å avgjøre om karakterene kan høre den",
              "fr": "Utiliser la musique sans décider si les personnages l'entendent",
              "pt": "Usar música sem decidir se as personagens a ouvem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finish the picture without testing the relationship between sound and image",
              "nb": "Ferdigstill bildet uten å teste samspillet mellom lyd og bilde",
              "fr": "Finaliser l'image sans tester le rapport entre son et image",
              "pt": "Finalizar a imagem sem testar a relação entre som e imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Stage an original or cleared song as an action the characters can hear",
              "nb": "Iscenesett en original eller klarert sang som en handling karakterene kan høre",
              "fr": "Mettre en scène une chanson originale ou autorisée que les personnages entendent",
              "pt": "Encenar uma canção original ou licenciada que as personagens ouvem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Dolan distinguishes songs within the characters' world from conventional score. Test this approach in a new exercise: Stage an original or cleared song as an action the characters can hear.",
          "nb": "Dolan skiller sanger i karakterenes verden fra konvensjonell filmmusikk. Prøv denne tilnærmingen i en ny øvelse: Iscenesett en original eller klarert sang som en handling karakterene kan høre.",
          "fr": "Dolan distingue les chansons dans le monde des personnages de la musique conventionnelle. Tester cette approche dans un nouvel exercice : Mettre en scène une chanson originale ou autorisée que les personnages entendent.",
          "pt": "Dolan distingue canções no mundo das personagens da música convencional. Testar esta abordagem num novo exercício: Encenar uma canção original ou licenciada que as personagens ouvem."
        },
        "sourceIds": [
          "s4",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_inside_out_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Emotion research, virtual cinematography and differentiated sound worlds",
      "nb": "Emosjonsresearch, virtuell filmfotografering og forskjellige lydverdener",
      "fr": "Recherche sur les émotions, caméra virtuelle et univers sonores distincts",
      "pt": "Pesquisa sobre emoções, câmara virtual e mundos sonoros distintos"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Inside Out",
        "publisher": "Pixar Animation Studios",
        "url": "https://www.pixar.com/inside-out"
      },
      {
        "id": "s3",
        "title": "The Science of Why Inside Out Is Just as Good as Pixar's Best Work",
        "publisher": "WIRED",
        "url": "https://www.wired.com/2015/06/pixar-inside-out/"
      },
      {
        "id": "s4",
        "title": "Inside Out Rendering",
        "publisher": "fxguide",
        "url": "https://www.fxguide.com/fxfeatured/inside-out-rendering/"
      },
      {
        "id": "s5",
        "title": "Animation: Pixar's Inside Out",
        "publisher": "Post Magazine",
        "url": "https://www.postmagazine.com/Publications/Post-Magazine/2015/June-1-2015/Animation-Pixars-Inside-Out.aspx"
      },
      {
        "id": "s6",
        "title": "Introduction to virtual cameras",
        "publisher": "Khan Academy",
        "url": "https://www.khanacademy.org/computing/pixar/virtual-cameras/virtual-cameras-1/v/virtual-cameras"
      },
      {
        "id": "s8",
        "title": "Behind the creative, clever sound of Pixar's Inside Out",
        "publisher": "A Sound Effect",
        "url": "https://www.asoundeffect.com/inside-out-sound/"
      },
      {
        "id": "s9",
        "title": "Walt Disney Records Set To Release Inside Out Original Motion Picture Soundtrack",
        "publisher": "Walt Disney Records",
        "url": "https://www.prnewswire.com/news-releases/walt-disney-records-set-to-release-inside-out-original-motion-picture-soundtrack-with-score-composed-by-michael-giacchino-300094334.html"
      }
    ],
    "questions": [
      {
        "id": "insideout-emotions",
        "area": "research",
        "prompt": {
          "en": "The production consulted emotion researchers and narrowed its cast of emotions. Which approach would you test in a new production exercise?",
          "nb": "Produksjonen rådførte seg med emosjonsforskere og begrenset antallet følelseskarakterer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La production a consulté des chercheurs et réduit le nombre de personnages émotionnels. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A produção consultou investigadores e reduziu o número de personagens emocionais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Prototype a small set of fictional emotion roles and test dramatic clarity",
              "nb": "Lag prototyper av et lite sett fiktive følelsesroller og test dramatisk tydelighet",
              "fr": "Prototyper quelques rôles émotionnels fictifs et tester la clarté dramatique",
              "pt": "Prototipar poucos papéis emocionais fictícios e testar clareza dramática"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present the fictional characters as a complete scientific model of emotions",
              "nb": "Presenter de fiktive karakterene som en fullstendig vitenskapelig følelsesmodell",
              "fr": "Présenter les personnages fictifs comme un modèle scientifique complet des émotions",
              "pt": "Apresentar personagens fictícias como modelo científico completo das emoções"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Commit to the first idea before comparing it with evidence and rehearsals",
              "nb": "Lås første idé før den sammenlignes med dokumentasjon og prøver",
              "fr": "Retenir la première idée avant de la comparer aux sources et répétitions",
              "pt": "Fixar a primeira ideia antes de comparar com fontes e ensaios"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production consulted emotion researchers and narrowed its cast of emotions. Test this approach in a new exercise: Prototype a small set of fictional emotion roles and test dramatic clarity.",
          "nb": "Produksjonen rådførte seg med emosjonsforskere og begrenset antallet følelseskarakterer. Prøv denne tilnærmingen i en ny øvelse: Lag prototyper av et lite sett fiktive følelsesroller og test dramatisk tydelighet.",
          "fr": "La production a consulté des chercheurs et réduit le nombre de personnages émotionnels. Tester cette approche dans un nouvel exercice : Prototyper quelques rôles émotionnels fictifs et tester la clarté dramatique.",
          "pt": "A produção consultou investigadores e reduziu o número de personagens emocionais. Testar esta abordagem num novo exercício: Prototipar poucos papéis emocionais fictícios e testar clareza dramática."
        },
        "sourceIds": [
          "s0",
          "s3",
          "s4"
        ]
      },
      {
        "id": "insideout-camera",
        "area": "camera",
        "prompt": {
          "en": "Pixar's camera team describes lens and framing choices serving emotional purpose. Which approach would you test in a new production exercise?",
          "nb": "Pixars kamerateam beskriver objektiv- og utsnittsvalg som tjener emosjonelle formål. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'équipe caméra de Pixar décrit des choix de focale et de cadre au service de l'émotion. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A equipa de câmara da Pixar descreve escolhas de distância focal e enquadramento ao serviço da emoção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the visual system without reviewing test footage",
              "nb": "Ferdigstill bildesystemet uten å gjennomgå testopptak",
              "fr": "Finaliser le système visuel sans visionner les essais filmés",
              "pt": "Finalizar o sistema visual sem rever imagens de teste"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test virtual focal lengths and staging against the same emotional beat",
              "nb": "Test virtuelle brennvidder og iscenesettelse mot samme emosjonelle vendepunkt",
              "fr": "Tester des focales virtuelles et la mise en scène pour un même moment émotionnel",
              "pt": "Testar distâncias focais virtuais e encenação no mesmo momento emocional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a virtual lens solely for its technical novelty",
              "nb": "Velg et virtuelt objektiv bare for dets tekniske nyhetsverdi",
              "fr": "Choisir une focale virtuelle uniquement pour sa nouveauté technique",
              "pt": "Escolher uma objetiva virtual apenas pela novidade técnica"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Pixar's camera team describes lens and framing choices serving emotional purpose. Test this approach in a new exercise: Test virtual focal lengths and staging against the same emotional beat.",
          "nb": "Pixars kamerateam beskriver objektiv- og utsnittsvalg som tjener emosjonelle formål. Prøv denne tilnærmingen i en ny øvelse: Test virtuelle brennvidder og iscenesettelse mot samme emosjonelle vendepunkt.",
          "fr": "L'équipe caméra de Pixar décrit des choix de focale et de cadre au service de l'émotion. Tester cette approche dans un nouvel exercice : Tester des focales virtuelles et la mise en scène pour un même moment émotionnel.",
          "pt": "A equipa de câmara da Pixar descreve escolhas de distância focal e enquadramento ao serviço da emoção. Testar esta abordagem num novo exercício: Testar distâncias focais virtuais e encenação no mesmo momento emocional."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      },
      {
        "id": "insideout-sound",
        "area": "sound",
        "prompt": {
          "en": "The sound team describes distinct sonic treatments for physical and mental worlds. Which approach would you test in a new production exercise?",
          "nb": "Lydteamet beskriver ulike lyduttrykk for den fysiske og mentale verdenen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'équipe son décrit des traitements distincts des mondes physique et mental. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A equipa de som descreve tratamentos distintos dos mundos físico e mental. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical ambience in both worlds without evaluating contrast",
              "nb": "Bruk identisk atmosfærelyd i begge verdener uten å vurdere kontrasten",
              "fr": "Utiliser la même ambiance dans les deux mondes sans évaluer le contraste",
              "pt": "Usar ambiente idêntico nos dois mundos sem avaliar contraste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finish the picture without testing the relationship between sound and image",
              "nb": "Ferdigstill bildet uten å teste samspillet mellom lyd og bilde",
              "fr": "Finaliser l'image sans tester le rapport entre son et image",
              "pt": "Finalizar a imagem sem testar a relação entre som e imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build two original sound palettes and test transitions between them",
              "nb": "Bygg to originale lydpaletter og test overgangene mellom dem",
              "fr": "Créer deux palettes sonores originales et tester leurs transitions",
              "pt": "Criar duas paletas sonoras originais e testar transições entre elas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sound team describes distinct sonic treatments for physical and mental worlds. Test this approach in a new exercise: Build two original sound palettes and test transitions between them.",
          "nb": "Lydteamet beskriver ulike lyduttrykk for den fysiske og mentale verdenen. Prøv denne tilnærmingen i en ny øvelse: Bygg to originale lydpaletter og test overgangene mellom dem.",
          "fr": "L'équipe son décrit des traitements distincts des mondes physique et mental. Tester cette approche dans un nouvel exercice : Créer deux palettes sonores originales et tester leurs transitions.",
          "pt": "A equipa de som descreve tratamentos distintos dos mundos físico e mental. Testar esta abordagem num novo exercício: Criar duas paletas sonoras originais e testar transições entre elas."
        },
        "sourceIds": [
          "s8",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_elephant_2003",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Observational framing, collaborative performance and environmental sound",
      "nb": "Observerende utsnitt, samarbeid om skuespill og miljølyd",
      "fr": "Cadre observationnel, jeu collaboratif et son ambiant",
      "pt": "Enquadramento observacional, atuação colaborativa e som ambiente"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Elephant",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/elephant"
      },
      {
        "id": "s3",
        "title": "Agitating the Information: Director Gus Van Sant on his Long-Take Columbine Drama, Elephant",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/105593-agitating-the-information-director-gus-van-sant-on-his-long-take-columbine-drama-elephant/"
      },
      {
        "id": "s5",
        "title": "Elephant: Interview with Gus Van Sant and Diane Keaton",
        "publisher": "AboutFilm.com",
        "url": "https://www.aboutfilm.com/features/elephant/feature.htm"
      },
      {
        "id": "s7",
        "title": "Gus Van Sant: Killers in the hallways",
        "publisher": "The Independent",
        "url": "https://www.independent.co.uk/arts-entertainment/films/features/gus-van-sant-killers-in-the-hallways-74878.html"
      },
      {
        "id": "s8",
        "title": "CREW: Steve McQueen, Kelly Reichardt and Gus Van Sant Share a Secret Weapon—Sound Design by Leslie Shatz",
        "publisher": "Fandor Keyframe",
        "url": "https://keyframe.fandor.com/crew-leslie-shatz-sound-designer/"
      }
    ],
    "questions": [
      {
        "id": "elephant-frame",
        "area": "camera",
        "prompt": {
          "en": "The film uses a near-square Academy frame. Which approach would you test in a new production exercise?",
          "nb": "Filmen bruker et nesten kvadratisk Academy-format. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le film utilise un cadre Academy presque carré. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O filme utiliza um quadro Academy quase quadrado. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare near-square and wide portraits of an original everyday activity",
              "nb": "Sammenlign nesten kvadratiske og brede portretter av en original hverdagsaktivitet",
              "fr": "Comparer des portraits presque carrés et larges d'une activité quotidienne originale",
              "pt": "Comparar retratos quase quadrados e largos de uma atividade quotidiana original"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film uses a near-square Academy frame. Test this approach in a new exercise: Compare near-square and wide portraits of an original everyday activity.",
          "nb": "Filmen bruker et nesten kvadratisk Academy-format. Prøv denne tilnærmingen i en ny øvelse: Sammenlign nesten kvadratiske og brede portretter av en original hverdagsaktivitet.",
          "fr": "Le film utilise un cadre Academy presque carré. Tester cette approche dans un nouvel exercice : Comparer des portraits presque carrés et larges d'une activité quotidienne originale.",
          "pt": "O filme utiliza um quadro Academy quase quadrado. Testar esta abordagem num novo exercício: Comparar retratos quase quadrados e largos de uma atividade quotidiana original."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "elephant-dialogue",
        "area": "research",
        "prompt": {
          "en": "The interviews describe improvisation with nonprofessional performers. Which approach would you test in a new production exercise?",
          "nb": "Intervjuene beskriver improvisasjon med ikke-profesjonelle skuespillere. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les entretiens décrivent l'improvisation avec des acteurs non professionnels. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As entrevistas descrevem improvisação com atores não profissionais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop fictional everyday dialogue collaboratively with informed consent",
              "nb": "Utvikle fiktiv hverdagsdialog i samarbeid og med informert samtykke",
              "fr": "Développer des dialogues quotidiens fictifs en collaboration et avec consentement éclairé",
              "pt": "Desenvolver diálogos quotidianos fictícios em colaboração e com consentimento informado"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The interviews describe improvisation with nonprofessional performers. Test this approach in a new exercise: Develop fictional everyday dialogue collaboratively with informed consent.",
          "nb": "Intervjuene beskriver improvisasjon med ikke-profesjonelle skuespillere. Prøv denne tilnærmingen i en ny øvelse: Utvikle fiktiv hverdagsdialog i samarbeid og med informert samtykke.",
          "fr": "Les entretiens décrivent l'improvisation avec des acteurs non professionnels. Tester cette approche dans un nouvel exercice : Développer des dialogues quotidiens fictifs en collaboration et avec consentement éclairé.",
          "pt": "As entrevistas descrevem improvisação com atores não profissionais. Testar esta abordagem num novo exercício: Desenvolver diálogos quotidianos fictícios em colaboração e com consentimento informado."
        },
        "sourceIds": [
          "s5",
          "s7"
        ]
      },
      {
        "id": "elephant-ambience",
        "area": "sound",
        "prompt": {
          "en": "Shatz's approach combines documentary recording and musique concrète. Which approach would you test in a new production exercise?",
          "nb": "Shatz kombinerer dokumentariske lydopptak og musique concrète. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Shatz associe enregistrement documentaire et musique concrète. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Shatz combina gravação documental e música concreta. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record ordinary room tone and transform selected textures for a fictional scene",
              "nb": "Ta opp vanlig romlyd og bearbeid valgte teksturer til en fiktiv scene",
              "fr": "Enregistrer une ambiance ordinaire et transformer certaines textures pour une scène fictive",
              "pt": "Gravar ambiente comum e transformar texturas selecionadas para uma cena fictícia"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Shatz's approach combines documentary recording and musique concrète. Test this approach in a new exercise: Record ordinary room tone and transform selected textures for a fictional scene.",
          "nb": "Shatz kombinerer dokumentariske lydopptak og musique concrète. Prøv denne tilnærmingen i en ny øvelse: Ta opp vanlig romlyd og bearbeid valgte teksturer til en fiktiv scene.",
          "fr": "Shatz associe enregistrement documentaire et musique concrète. Tester cette approche dans un nouvel exercice : Enregistrer une ambiance ordinaire et transformer certaines textures pour une scène fictive.",
          "pt": "Shatz combina gravação documental e música concreta. Testar esta abordagem num novo exercício: Gravar ambiente comum e transformar texturas selecionadas para uma cena fictícia."
        },
        "sourceIds": [
          "s3",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_eyes_wide_shut_1999",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Practical lighting, archival continuity and score design",
      "nb": "Praktisk lyssetting, arkivbasert kontinuitet og musikkutforming",
      "fr": "Éclairage pratique, continuité archivistique et conception musicale",
      "pt": "Iluminação prática, continuidade de arquivo e conceção musical"
    },
    "sources": [
      {
        "id": "s0",
        "title": "A Sword in the Bed: Eyes Wide Shut",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/articles/a-sword-in-the-bed-eyes-wide-shut"
      },
      {
        "id": "s3",
        "title": "Eyes Wide Shut — Production",
        "publisher": "University of the Arts London",
        "url": "https://archives.arts.ac.uk/calmview/Record.aspx?id=SK%2F17%2F3&src=CalmView.Catalog"
      },
      {
        "id": "s4",
        "title": "They Absolutely Took Their Skin Off: The Production of Eyes Wide Shut",
        "publisher": "Oxford University Press",
        "url": "https://academic.oup.com/book/35062/chapter-abstract/298998344"
      },
      {
        "id": "s5",
        "title": "Eyes Wide Shut",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/34534-eyes-wide-shut"
      },
      {
        "id": "s7",
        "title": "Film and TV — Eyes Wide Shut",
        "publisher": "Jocelyn Pook",
        "url": "https://www.jocelynpook.com/dance-theatre"
      }
    ],
    "questions": [
      {
        "id": "eyes-light",
        "area": "camera",
        "prompt": {
          "en": "Smith describes using practical lighting and force development. Which approach would you test in a new production exercise?",
          "nb": "Smith beskriver bruk av praktiske lyskilder og pressfremkalling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Smith décrit l'éclairage pratique et le développement poussé. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Smith descreve iluminação prática e revelação forçada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare practical-light exposure tests before choosing a photographic process",
              "nb": "Sammenlign eksponeringstester med praktiske lyskilder før fotoprosessen velges",
              "fr": "Comparer des essais d'exposition en lumière pratique avant de choisir un procédé",
              "pt": "Comparar testes de exposição com luz prática antes de escolher um processo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Smith describes using practical lighting and force development. Test this approach in a new exercise: Compare practical-light exposure tests before choosing a photographic process.",
          "nb": "Smith beskriver bruk av praktiske lyskilder og pressfremkalling. Prøv denne tilnærmingen i en ny øvelse: Sammenlign eksponeringstester med praktiske lyskilder før fotoprosessen velges.",
          "fr": "Smith décrit l'éclairage pratique et le développement poussé. Tester cette approche dans un nouvel exercice : Comparer des essais d'exposition en lumière pratique avant de choisir un procédé.",
          "pt": "Smith descreve iluminação prática e revelação forçada. Testar esta abordagem num novo exercício: Comparar testes de exposição com luz prática antes de escolher um processo."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "eyes-continuity",
        "area": "research",
        "prompt": {
          "en": "The Kubrick Archive preserves extensive continuity and production documentation. Which approach would you test in a new production exercise?",
          "nb": "Kubrick-arkivet bevarer omfattende kontinuitets- og produksjonsdokumentasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les archives Kubrick conservent une documentation étendue de continuité et de production. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O arquivo Kubrick preserva documentação extensa de continuidade e produção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a searchable continuity log linking props costumes and takes",
              "nb": "Bygg en søkbar kontinuitetslogg som kobler rekvisitter, kostymer og tagninger",
              "fr": "Créer un registre consultable reliant accessoires costumes et prises",
              "pt": "Criar um registo pesquisável ligando adereços figurinos e tomadas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The Kubrick Archive preserves extensive continuity and production documentation. Test this approach in a new exercise: Build a searchable continuity log linking props costumes and takes.",
          "nb": "Kubrick-arkivet bevarer omfattende kontinuitets- og produksjonsdokumentasjon. Prøv denne tilnærmingen i en ny øvelse: Bygg en søkbar kontinuitetslogg som kobler rekvisitter, kostymer og tagninger.",
          "fr": "Les archives Kubrick conservent une documentation étendue de continuité et de production. Tester cette approche dans un nouvel exercice : Créer un registre consultable reliant accessoires costumes et prises.",
          "pt": "O arquivo Kubrick preserva documentação extensa de continuidade e produção. Testar esta abordagem num novo exercício: Criar um registo pesquisável ligando adereços figurinos e tomadas."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      },
      {
        "id": "eyes-score",
        "area": "sound",
        "prompt": {
          "en": "Pook's original score and production supplements document the musical collaboration. Which approach would you test in a new production exercise?",
          "nb": "Pooks originalmusikk og produksjonsmateriale dokumenterer musikksamarbeidet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La musique originale de Pook et les suppléments documentent la collaboration musicale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A música original de Pook e os suplementos documentam a colaboração musical. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test an original recurring musical texture against contrasting fictional settings",
              "nb": "Test en original gjentakende musikktekstur mot ulike fiktive miljøer",
              "fr": "Tester une texture musicale originale récurrente dans des décors fictifs contrastés",
              "pt": "Testar textura musical original recorrente em cenários fictícios contrastantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Pook's original score and production supplements document the musical collaboration. Test this approach in a new exercise: Test an original recurring musical texture against contrasting fictional settings.",
          "nb": "Pooks originalmusikk og produksjonsmateriale dokumenterer musikksamarbeidet. Prøv denne tilnærmingen i en ny øvelse: Test en original gjentakende musikktekstur mot ulike fiktive miljøer.",
          "fr": "La musique originale de Pook et les suppléments documentent la collaboration musicale. Tester cette approche dans un nouvel exercice : Tester une texture musicale originale récurrente dans des décors fictifs contrastés.",
          "pt": "A música original de Pook e os suplementos documentam a colaboração musical. Testar esta abordagem num novo exercício: Testar textura musical original recorrente em cenários fictícios contrastantes."
        },
        "sourceIds": [
          "s5",
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_good_time_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Practical urban light, narrative compression and musical counterpoint",
      "nb": "Praktisk bylyset, narrativ fortetting og musikalsk kontrapunkt",
      "fr": "Lumière urbaine pratique, compression narrative et contrepoint musical",
      "pt": "Luz urbana prática, compressão narrativa e contraponto musical"
    },
    "sources": [
      {
        "id": "s1",
        "title": "GOOD TIME",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/good-time/"
      },
      {
        "id": "s2",
        "title": "DP Sean Williams goes gonzo with 2-perf Kodak 35mm on the Safdie Bros' psycho-crime feature Good Time",
        "publisher": "Kodak Motion Picture",
        "url": "https://www.kodak.com/en/motion/blog-post/good-time/"
      },
      {
        "id": "s3",
        "title": "All Day and a Night: Josh and Benny Safdie on Good Time",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/102710-all-day-and-a-night/"
      },
      {
        "id": "s6",
        "title": "Film of the week: Good Time takes a spin around Robert Pattinson's no-good hood",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-good-time-takes-spin-around-robert-pattinsons-no-good-hood"
      },
      {
        "id": "s8",
        "title": "Oneohtrix Point Never Has Some Cool Theories About Soundtracking Movies",
        "publisher": "Pitchfork",
        "url": "https://pitchfork.com/thepitch/oneohtrix-point-never-interview-soundtracking-movies-good-time/"
      },
      {
        "id": "s9",
        "title": "Cannes 2017: Josh and Benny Safdie's Good Time",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/current/posts/4600-the-daily-cannes-2017-josh-and-benny-safdie-s-good-time"
      }
    ],
    "questions": [
      {
        "id": "goodtime-light",
        "area": "camera",
        "prompt": {
          "en": "Williams describes practical urban lighting and contrasting vivid colors. Which approach would you test in a new production exercise?",
          "nb": "Williams beskriver praktiske lyskilder i byen og sterke fargekontraster. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Williams décrit les lumières urbaines pratiques et les contrastes de couleurs vives. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Williams descreve luzes urbanas práticas e contrastes de cores vivas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test existing fluorescent and colored light on a neutral fictional city scene",
              "nb": "Test eksisterende lysrør og farget lys på en nøytral fiktiv byscene",
              "fr": "Tester les fluorescents et lumières colorées sur une scène urbaine fictive neutre",
              "pt": "Testar fluorescentes e luzes coloridas numa cena urbana fictícia neutra"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Williams describes practical urban lighting and contrasting vivid colors. Test this approach in a new exercise: Test existing fluorescent and colored light on a neutral fictional city scene.",
          "nb": "Williams beskriver praktiske lyskilder i byen og sterke fargekontraster. Prøv denne tilnærmingen i en ny øvelse: Test eksisterende lysrør og farget lys på en nøytral fiktiv byscene.",
          "fr": "Williams décrit les lumières urbaines pratiques et les contrastes de couleurs vives. Tester cette approche dans un nouvel exercice : Tester les fluorescents et lumières colorées sur une scène urbaine fictive neutre.",
          "pt": "Williams descreve luzes urbanas práticas e contrastes de cores vivas. Testar esta abordagem num novo exercício: Testar fluorescentes e luzes coloridas numa cena urbana fictícia neutra."
        },
        "sourceIds": [
          "s2",
          "s6"
        ]
      },
      {
        "id": "goodtime-rhythm",
        "area": "editing",
        "prompt": {
          "en": "The directors describe cutting material to strengthen pulp momentum. Which approach would you test in a new production exercise?",
          "nb": "Regissørene beskriver å kutte materiale for å styrke fortellingens fremdrift. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les réalisateurs décrivent la suppression de matière pour renforcer l'élan narratif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os realizadores descrevem cortes de material para reforçar o impulso narrativo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose timings solely according to a fixed technical template",
              "nb": "Velg rytmen utelukkende etter en fast teknisk mal",
              "fr": "Choisir les durées uniquement selon un modèle technique fixe",
              "pt": "Escolher durações apenas segundo um modelo técnico fixo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a compressed assembly with a longer version for character clarity",
              "nb": "Sammenlign et fortettet sammenklipp med en lengre versjon for karaktertydelighet",
              "fr": "Comparer un montage condensé et une version longue pour la clarté des personnages",
              "pt": "Comparar montagem condensada e versão longa para clareza das personagens"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly without screening the complete sequence",
              "nb": "Lås første sammenklipp uten å vise hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans projeter toute la séquence",
              "pt": "Bloquear a primeira montagem sem exibir toda a sequência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The directors describe cutting material to strengthen pulp momentum. Test this approach in a new exercise: Compare a compressed assembly with a longer version for character clarity.",
          "nb": "Regissørene beskriver å kutte materiale for å styrke fortellingens fremdrift. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et fortettet sammenklipp med en lengre versjon for karaktertydelighet.",
          "fr": "Les réalisateurs décrivent la suppression de matière pour renforcer l'élan narratif. Tester cette approche dans un nouvel exercice : Comparer un montage condensé et une version longue pour la clarté des personnages.",
          "pt": "Os realizadores descrevem cortes de material para reforçar o impulso narrativo. Testar esta abordagem num novo exercício: Comparar montagem condensada e versão longa para clareza das personagens."
        },
        "sourceIds": [
          "s3",
          "s9"
        ]
      },
      {
        "id": "goodtime-counterpoint",
        "area": "sound",
        "prompt": {
          "en": "Lopatin discusses musical counterpoint and creative freedom. Which approach would you test in a new production exercise?",
          "nb": "Lopatin beskriver musikalsk kontrapunkt og kunstnerisk frihet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lopatin évoque le contrepoint musical et la liberté créative. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Lopatin aborda contraponto musical e liberdade criativa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare an original contrasting cue with music matching the image's mood",
              "nb": "Sammenlign et originalt kontrasterende musikkinnslag med musikk som følger bildets stemning",
              "fr": "Comparer un motif original contrastant avec une musique suivant l'ambiance de l'image",
              "pt": "Comparar motivo original contrastante com música que acompanha o ambiente da imagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Lopatin discusses musical counterpoint and creative freedom. Test this approach in a new exercise: Compare an original contrasting cue with music matching the image's mood.",
          "nb": "Lopatin beskriver musikalsk kontrapunkt og kunstnerisk frihet. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et originalt kontrasterende musikkinnslag med musikk som følger bildets stemning.",
          "fr": "Lopatin évoque le contrepoint musical et la liberté créative. Tester cette approche dans un nouvel exercice : Comparer un motif original contrastant avec une musique suivant l'ambiance de l'image.",
          "pt": "Lopatin aborda contraponto musical e liberdade criativa. Testar esta abordagem num novo exercício: Comparar motivo original contrastante com música que acompanha o ambiente da imagem."
        },
        "sourceIds": [
          "s1",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_hateful_eight_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Wide-format composition, material continuity and exhibition planning",
      "nb": "Bredformatkomposisjon, materialkontinuitet og visningsplanlegging",
      "fr": "Composition panoramique, continuité matérielle et planification de projection",
      "pt": "Composição panorâmica, continuidade material e planeamento de exibição"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Talking to Stacey Sher, Producer of Quentin Tarantino's The Hateful Eight",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2015/12/talking-stacey-sher-producer-quentin-tarantinos-hateful-eight/"
      },
      {
        "id": "s1",
        "title": "The Hateful Eight",
        "publisher": "Panavision",
        "url": "https://www.panavision.com/highlights/credits/credits-detail/the-hateful-eight"
      },
      {
        "id": "s3",
        "title": "Episode 2: Part I - The Making of The Hateful 8",
        "publisher": "Kodak",
        "url": "https://www.kodak.com/en/motion/blog-post/part-i-the-making-of-the-hateful-8/"
      },
      {
        "id": "s4",
        "title": "The Hateful Eight",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Catalog/moviedetails/70512"
      },
      {
        "id": "s8",
        "title": "The Hateful Eight costume design",
        "publisher": "Vanity Fair",
        "url": "https://www.vanityfair.com/hollywood/2015/12/quentin-tarantino-the-hateful-eight-costumes"
      },
      {
        "id": "s9",
        "title": "How The Hateful Eight Got Its Hellish Look",
        "publisher": "TheWrap",
        "url": "https://www.thewrap.com/hateful-eight-haberdashery-location-design-tarantino/"
      }
    ],
    "questions": [
      {
        "id": "hateful-format",
        "area": "camera",
        "prompt": {
          "en": "The production used Ultra Panavision optics and a large-format photochemical workflow. Which approach would you test in a new production exercise?",
          "nb": "Produksjonen brukte Ultra Panavision-optikk og en fotokjemisk storformatflyt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La production utilisait des optiques Ultra Panavision et un flux photochimique grand format. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A produção utilizou óticas Ultra Panavision e fluxo fotoquímico de grande formato. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Storyboard a wide ensemble frame with meaningful foreground and background relations",
              "nb": "Lag storyboard for et bredt ensemblebilde med meningsfulle forgrunns- og bakgrunnsrelasjoner",
              "fr": "Dessiner un cadre collectif large avec des rapports significatifs entre les plans",
              "pt": "Criar storyboard de quadro coletivo largo com relações significativas entre planos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production used Ultra Panavision optics and a large-format photochemical workflow. Test this approach in a new exercise: Storyboard a wide ensemble frame with meaningful foreground and background relations.",
          "nb": "Produksjonen brukte Ultra Panavision-optikk og en fotokjemisk storformatflyt. Prøv denne tilnærmingen i en ny øvelse: Lag storyboard for et bredt ensemblebilde med meningsfulle forgrunns- og bakgrunnsrelasjoner.",
          "fr": "La production utilisait des optiques Ultra Panavision et un flux photochimique grand format. Tester cette approche dans un nouvel exercice : Dessiner un cadre collectif large avec des rapports significatifs entre les plans.",
          "pt": "A produção utilizou óticas Ultra Panavision e fluxo fotoquímico de grande formato. Testar esta abordagem num novo exercício: Criar storyboard de quadro coletivo largo com relações significativas entre planos."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "hateful-costume",
        "area": "research",
        "prompt": {
          "en": "The sources describe textured sets and costume continuity duplicates. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver teksturrike sett og duplikater for kostymekontinuitet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent des décors texturés et des doubles pour la continuité des costumes. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem cenários texturados e duplicados para continuidade de figurinos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Track costume wear and matching duplicates in a continuity chart",
              "nb": "Registrer kostymeslitasje og samsvarende duplikater i et kontinuitetsskjema",
              "fr": "Suivre l'usure des costumes et les doubles assortis dans un tableau de continuité",
              "pt": "Registar desgaste de figurinos e duplicados correspondentes numa tabela de continuidade"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe textured sets and costume continuity duplicates. Test this approach in a new exercise: Track costume wear and matching duplicates in a continuity chart.",
          "nb": "Kildene beskriver teksturrike sett og duplikater for kostymekontinuitet. Prøv denne tilnærmingen i en ny øvelse: Registrer kostymeslitasje og samsvarende duplikater i et kontinuitetsskjema.",
          "fr": "Les sources décrivent des décors texturés et des doubles pour la continuité des costumes. Tester cette approche dans un nouvel exercice : Suivre l'usure des costumes et les doubles assortis dans un tableau de continuité.",
          "pt": "As fontes descrevem cenários texturados e duplicados para continuidade de figurinos. Testar esta abordagem num novo exercício: Registar desgaste de figurinos e duplicados correspondentes numa tabela de continuidade."
        },
        "sourceIds": [
          "s8",
          "s9"
        ]
      },
      {
        "id": "hateful-exhibition",
        "area": "research",
        "prompt": {
          "en": "The sources document 70 mm roadshow presentation and projection preparation. Which approach would you test in a new production exercise?",
          "nb": "Kildene dokumenterer 70 mm-roadshowvisning og klargjøring av projeksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources documentent la présentation itinérante en 70 mm et la préparation de projection. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes documentam exibição itinerante em 70 mm e preparação da projeção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan venue-compatible masters and test presentation before a screening tour",
              "nb": "Planlegg visningskompatible mastere og test presentasjonen før en visningsturné",
              "fr": "Prévoir des masters compatibles avec les salles et tester la présentation avant la tournée",
              "pt": "Planear masters compatíveis com salas e testar a apresentação antes da digressão"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources document 70 mm roadshow presentation and projection preparation. Test this approach in a new exercise: Plan venue-compatible masters and test presentation before a screening tour.",
          "nb": "Kildene dokumenterer 70 mm-roadshowvisning og klargjøring av projeksjon. Prøv denne tilnærmingen i en ny øvelse: Planlegg visningskompatible mastere og test presentasjonen før en visningsturné.",
          "fr": "Les sources documentent la présentation itinérante en 70 mm et la préparation de projection. Tester cette approche dans un nouvel exercice : Prévoir des masters compatibles avec les salles et tester la présentation avant la tournée.",
          "pt": "As fontes documentam exibição itinerante em 70 mm e preparação da projeção. Testar esta abordagem num novo exercício: Planear masters compatíveis com salas e testar a apresentação antes da digressão."
        },
        "sourceIds": [
          "s0",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_nerve_2016",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Screen interface design, graphic continuity and electronic scoring",
      "nb": "Skjermgrensesnitt, grafisk kontinuitet og elektronisk filmmusikk",
      "fr": "Interface écran, continuité graphique et musique électronique",
      "pt": "Interface de ecrã, continuidade gráfica e música eletrónica"
    },
    "sources": [
      {
        "id": "s3",
        "title": "Nerve (2016)",
        "publisher": "Art of the Title",
        "url": "https://www.artofthetitle.com/title/nerve/"
      },
      {
        "id": "s4",
        "title": "Nerve",
        "publisher": "CHIPS NY",
        "url": "https://chips.nyc/work/nerve/"
      },
      {
        "id": "s8",
        "title": "The Nerve of Rob Simonsen: The Lauded Composer Goes Synth and Triumphs Massively",
        "publisher": "Vehlinggo",
        "url": "https://vehlinggo.com/2016/08/04/rob-simonsen-nerve-score-interview/"
      },
      {
        "id": "s10",
        "title": "Nerve movie review & film summary",
        "publisher": "RogerEbert.com",
        "url": "https://www.rogerebert.com/reviews/nerve-2016"
      }
    ],
    "questions": [
      {
        "id": "nerve-interface",
        "area": "research",
        "prompt": {
          "en": "Blanks describes a unified app and title design system. Which approach would you test in a new production exercise?",
          "nb": "Blanks beskriver et felles designsystem for app og tittelsekvens. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Blanks décrit un système unifié pour l'application et les titres. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Blanks descreve um sistema unificado para aplicação e títulos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Design a fictional interface style guide linking type color and information hierarchy",
              "nb": "Utform en fiktiv grensesnittmanual som kobler typografi, farge og informasjonshierarki",
              "fr": "Créer un guide d'interface fictive reliant typographie couleur et hiérarchie",
              "pt": "Criar guia de interface fictícia ligando tipografia cor e hierarquia"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Blanks describes a unified app and title design system. Test this approach in a new exercise: Design a fictional interface style guide linking type color and information hierarchy.",
          "nb": "Blanks beskriver et felles designsystem for app og tittelsekvens. Prøv denne tilnærmingen i en ny øvelse: Utform en fiktiv grensesnittmanual som kobler typografi, farge og informasjonshierarki.",
          "fr": "Blanks décrit un système unifié pour l'application et les titres. Tester cette approche dans un nouvel exercice : Créer un guide d'interface fictive reliant typographie couleur et hiérarchie.",
          "pt": "Blanks descreve um sistema unificado para aplicação e títulos. Testar esta abordagem num novo exercício: Criar guia de interface fictícia ligando tipografia cor e hierarquia."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      },
      {
        "id": "nerve-post",
        "area": "editing",
        "prompt": {
          "en": "The design account describes rebuilding tracked screen graphics in postproduction. Which approach would you test in a new production exercise?",
          "nb": "Designintervjuet beskriver gjenoppbygging av sporede skjermgrafikker i etterarbeidet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le témoignage décrit la reconstruction des graphismes suivis en postproduction. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O relato descreve reconstrução de grafismos rastreados na pós-produção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose timings solely according to a fixed technical template",
              "nb": "Velg rytmen utelukkende etter en fast teknisk mal",
              "fr": "Choisir les durées uniquement selon un modèle technique fixe",
              "pt": "Escolher durações apenas segundo um modelo técnico fixo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prototype replaceable screen graphics with consistent readable timing",
              "nb": "Lag prototyper av utskiftbar skjermgrafikk med konsekvent lesbar visningstid",
              "fr": "Prototyper des graphismes remplaçables avec une durée lisible cohérente",
              "pt": "Prototipar grafismos substituíveis com duração legível consistente"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly without screening the complete sequence",
              "nb": "Lås første sammenklipp uten å vise hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans projeter toute la séquence",
              "pt": "Bloquear a primeira montagem sem exibir toda a sequência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The design account describes rebuilding tracked screen graphics in postproduction. Test this approach in a new exercise: Prototype replaceable screen graphics with consistent readable timing.",
          "nb": "Designintervjuet beskriver gjenoppbygging av sporede skjermgrafikker i etterarbeidet. Prøv denne tilnærmingen i en ny øvelse: Lag prototyper av utskiftbar skjermgrafikk med konsekvent lesbar visningstid.",
          "fr": "Le témoignage décrit la reconstruction des graphismes suivis en postproduction. Tester cette approche dans un nouvel exercice : Prototyper des graphismes remplaçables avec une durée lisible cohérente.",
          "pt": "O relato descreve reconstrução de grafismos rastreados na pós-produção. Testar esta abordagem num novo exercício: Prototipar grafismos substituíveis com duração legível consistente."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      },
      {
        "id": "nerve-score",
        "area": "sound",
        "prompt": {
          "en": "The sources describe the film's synthesizer-heavy electronic score. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver filmens synthesizertunge elektroniske musikk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent la musique électronique riche en synthétiseurs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem música eletrónica rica em sintetizadores. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test original electronic motifs with a fictional interface's changes in mood",
              "nb": "Test originale elektroniske motiver mot stemningsendringer i et fiktivt grensesnitt",
              "fr": "Tester des motifs électroniques originaux avec les changements d'ambiance d'une interface fictive",
              "pt": "Testar motivos eletrónicos originais com mudanças de ambiente de uma interface fictícia"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe the film's synthesizer-heavy electronic score. Test this approach in a new exercise: Test original electronic motifs with a fictional interface's changes in mood.",
          "nb": "Kildene beskriver filmens synthesizertunge elektroniske musikk. Prøv denne tilnærmingen i en ny øvelse: Test originale elektroniske motiver mot stemningsendringer i et fiktivt grensesnitt.",
          "fr": "Les sources décrivent la musique électronique riche en synthétiseurs. Tester cette approche dans un nouvel exercice : Tester des motifs électroniques originaux avec les changements d'ambiance d'une interface fictive.",
          "pt": "As fontes descrevem música eletrónica rica em sintetizadores. Testar esta abordagem num novo exercício: Testar motivos eletrónicos originais com mudanças de ambiente de uma interface fictícia."
        },
        "sourceIds": [
          "s8",
          "s10"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_nightcrawler_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Mixed capture formats, editorial rhythm and subjective scoring",
      "nb": "Blandede opptaksformater, klipperytme og subjektiv filmmusikk",
      "fr": "Formats de captation mixtes, rythme du montage et musique subjective",
      "pt": "Formatos de captação mistos, ritmo de montagem e música subjetiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Breaking the News in Nightcrawler",
        "publisher": "American Society of Cinematographers",
        "url": "https://theasc.com/article/breaking-news-nightcrawler/"
      },
      {
        "id": "s1",
        "title": "Dan Gilroy: Nightcrawler",
        "publisher": "Directors Guild of America",
        "url": "https://www.dga.org/events/2014/dec2014/nightcrawler-qna"
      },
      {
        "id": "s2",
        "title": "Interview: Dan Gilroy",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-dan-gilroy-nightcrawler-dan-gilroy/"
      },
      {
        "id": "s4",
        "title": "Nightcrawler",
        "publisher": "American Film Institute",
        "url": "https://watch.afi.com/movie/nightcrawler"
      },
      {
        "id": "s5",
        "title": "Hula Post supports editorial on Nightcrawler",
        "publisher": "Post Magazine",
        "url": "https://www.postmagazine.com/Press-Center/Daily-News/2014/Hula-Post-supports-editorial-on-Nightcrawler.aspx"
      },
      {
        "id": "s8",
        "title": "Nightcrawler a different look at Gyllenhaal and L.A.",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/la-et-mn-ca-sneaks-nightcrawler-20140907-story.html"
      }
    ],
    "questions": [
      {
        "id": "nightcrawler-format",
        "area": "camera",
        "prompt": {
          "en": "Elswit used digital night photography and 35 mm day photography. Which approach would you test in a new production exercise?",
          "nb": "Elswit brukte digitalt nattfoto og 35 mm-foto på dagtid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Elswit utilisait la captation numérique de nuit et le 35 mm de jour. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Elswit utilizava captação digital noturna e 35 mm diurno. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare day and night test footage for texture and color continuity",
              "nb": "Sammenlign dag- og nattopptak for tekstur og fargekontinuitet",
              "fr": "Comparer des essais de jour et de nuit pour la texture et la continuité couleur",
              "pt": "Comparar testes diurnos e noturnos para textura e continuidade de cor"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Elswit used digital night photography and 35 mm day photography. Test this approach in a new exercise: Compare day and night test footage for texture and color continuity.",
          "nb": "Elswit brukte digitalt nattfoto og 35 mm-foto på dagtid. Prøv denne tilnærmingen i en ny øvelse: Sammenlign dag- og nattopptak for tekstur og fargekontinuitet.",
          "fr": "Elswit utilisait la captation numérique de nuit et le 35 mm de jour. Tester cette approche dans un nouvel exercice : Comparer des essais de jour et de nuit pour la texture et la continuité couleur.",
          "pt": "Elswit utilizava captação digital noturna e 35 mm diurno. Testar esta abordagem num novo exercício: Comparar testes diurnos e noturnos para textura e continuidade de cor."
        },
        "sourceIds": [
          "s0",
          "s8"
        ]
      },
      {
        "id": "nightcrawler-rhythm",
        "area": "editing",
        "prompt": {
          "en": "The editor describes the film's taut and aggressive editorial requirement. Which approach would you test in a new production exercise?",
          "nb": "Klipperen beskriver behovet for en stram og pågående klipperytme. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le monteur décrit l'exigence d'un montage tendu et incisif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O montador descreve a exigência de montagem tensa e incisiva. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose timings solely according to a fixed technical template",
              "nb": "Velg rytmen utelukkende etter en fast teknisk mal",
              "fr": "Choisir les durées uniquement selon un modèle technique fixe",
              "pt": "Escolher durações apenas segundo um modelo técnico fixo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare two rhythms in an original newsroom dialogue without changing its meaning",
              "nb": "Sammenlign to rytmer i en original redaksjonsdialog uten å endre meningen",
              "fr": "Comparer deux rythmes dans un dialogue original de rédaction sans changer son sens",
              "pt": "Comparar dois ritmos num diálogo original de redação sem alterar o sentido"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly without screening the complete sequence",
              "nb": "Lås første sammenklipp uten å vise hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans projeter toute la séquence",
              "pt": "Bloquear a primeira montagem sem exibir toda a sequência"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The editor describes the film's taut and aggressive editorial requirement. Test this approach in a new exercise: Compare two rhythms in an original newsroom dialogue without changing its meaning.",
          "nb": "Klipperen beskriver behovet for en stram og pågående klipperytme. Prøv denne tilnærmingen i en ny øvelse: Sammenlign to rytmer i en original redaksjonsdialog uten å endre meningen.",
          "fr": "Le monteur décrit l'exigence d'un montage tendu et incisif. Tester cette approche dans un nouvel exercice : Comparer deux rythmes dans un dialogue original de rédaction sans changer son sens.",
          "pt": "O montador descreve a exigência de montagem tensa e incisiva. Testar esta abordagem num novo exercício: Comparar dois ritmos num diálogo original de redação sem alterar o sentido."
        },
        "sourceIds": [
          "s2",
          "s5"
        ]
      },
      {
        "id": "nightcrawler-score",
        "area": "sound",
        "prompt": {
          "en": "The DGA discussion links image and music to the protagonist's self-image. Which approach would you test in a new production exercise?",
          "nb": "DGA-samtalen knytter bilde og musikk til hovedpersonens selvbilde. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La discussion de la DGA relie image et musique à l'image de soi du protagoniste. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A discussão da DGA liga imagem e música à autoimagem do protagonista. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test an original cue that contrasts a fictional character's self-image with audience perception",
              "nb": "Test et originalt musikkmotiv som kontrasterer en fiktiv karakters selvbilde med publikums oppfatning",
              "fr": "Tester un motif original opposant l'image de soi d'un personnage fictif à la perception du public",
              "pt": "Testar motivo original que contrasta a autoimagem de personagem fictícia com a perceção do público"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The DGA discussion links image and music to the protagonist's self-image. Test this approach in a new exercise: Test an original cue that contrasts a fictional character's self-image with audience perception.",
          "nb": "DGA-samtalen knytter bilde og musikk til hovedpersonens selvbilde. Prøv denne tilnærmingen i en ny øvelse: Test et originalt musikkmotiv som kontrasterer en fiktiv karakters selvbilde med publikums oppfatning.",
          "fr": "La discussion de la DGA relie image et musique à l'image de soi du protagoniste. Tester cette approche dans un nouvel exercice : Tester un motif original opposant l'image de soi d'un personnage fictif à la perception du public.",
          "pt": "A discussão da DGA liga imagem e música à autoimagem do protagonista. Testar esta abordagem num novo exercício: Testar motivo original que contrasta a autoimagem de personagem fictícia com a perceção do público."
        },
        "sourceIds": [
          "s1",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_pianist_2002",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Historical production design, location continuity and piano performance",
      "nb": "Historisk scenografi, stedskontinuitet og pianofremføring",
      "fr": "Décors historiques, continuité des lieux et interprétation pianistique",
      "pt": "Cenografia histórica, continuidade de locais e interpretação ao piano"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Der Pianist",
        "publisher": "filmportal.de",
        "url": "https://www.filmportal.de/en/movie/der-pianist_ea43d4a7267a5006e03053d50b37753d"
      },
      {
        "id": "s2",
        "title": "The Pianist",
        "publisher": "FilmPolski.pl",
        "url": "https://filmpolski.pl/fp/index.php?film=129379"
      },
      {
        "id": "s4",
        "title": "Allan Starski",
        "publisher": "Culture.pl",
        "url": "https://culture.pl/en/artist/allan-starski"
      },
      {
        "id": "s5",
        "title": "The Pianist: Production Notes",
        "publisher": "Cinema.com",
        "url": "https://cinema.com/articles/1594/pianist-the-production-notes.phtml"
      },
      {
        "id": "s9",
        "title": "Q & A with Re-recording Mixer Dean Humphreys",
        "publisher": "SoundArk",
        "url": "https://www.soundarkstudios.com/blog/2014/10/10/q-a-with-dean-humphreys"
      }
    ],
    "questions": [
      {
        "id": "pianist-archive",
        "area": "research",
        "prompt": {
          "en": "The sources describe historical research and reconstruction of wartime Warsaw. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver historisk research og rekonstruksjon av Warszawa under krigen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent les recherches historiques et la reconstruction de Varsovie en guerre. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem pesquisa histórica e reconstrução de Varsóvia durante a guerra. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Document archival references and distinguish surviving buildings from reconstructed sets",
              "nb": "Dokumenter arkivreferanser og skill bevarte bygninger fra rekonstruerte sett",
              "fr": "Documenter les références d'archives et distinguer bâtiments préservés et décors reconstruits",
              "pt": "Documentar referências de arquivo e distinguir edifícios preservados de cenários reconstruídos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe historical research and reconstruction of wartime Warsaw. Test this approach in a new exercise: Document archival references and distinguish surviving buildings from reconstructed sets.",
          "nb": "Kildene beskriver historisk research og rekonstruksjon av Warszawa under krigen. Prøv denne tilnærmingen i en ny øvelse: Dokumenter arkivreferanser og skill bevarte bygninger fra rekonstruerte sett.",
          "fr": "Les sources décrivent les recherches historiques et la reconstruction de Varsovie en guerre. Tester cette approche dans un nouvel exercice : Documenter les références d'archives et distinguer bâtiments préservés et décors reconstruits.",
          "pt": "As fontes descrevem pesquisa histórica e reconstrução de Varsóvia durante a guerra. Testar esta abordagem num novo exercício: Documentar referências de arquivo e distinguir edifícios preservados de cenários reconstruídos."
        },
        "sourceIds": [
          "s4",
          "s5"
        ]
      },
      {
        "id": "pianist-location",
        "area": "camera",
        "prompt": {
          "en": "Production records identify locations in Poland and Germany. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsdokumentene identifiserer opptakssteder i Polen og Tyskland. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les archives de production identifient des lieux en Pologne et en Allemagne. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os registos de produção identificam locais na Polónia e Alemanha. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use matched reference photographs to preserve fictional street geography across locations",
              "nb": "Bruk samsvarende referansefotografier for å bevare fiktiv gategeografi på tvers av opptakssteder",
              "fr": "Utiliser des photos de référence assorties pour préserver la géographie fictive entre lieux",
              "pt": "Usar fotografias de referência correspondentes para preservar geografia fictícia entre locais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Production records identify locations in Poland and Germany. Test this approach in a new exercise: Use matched reference photographs to preserve fictional street geography across locations.",
          "nb": "Produksjonsdokumentene identifiserer opptakssteder i Polen og Tyskland. Prøv denne tilnærmingen i en ny øvelse: Bruk samsvarende referansefotografier for å bevare fiktiv gategeografi på tvers av opptakssteder.",
          "fr": "Les archives de production identifient des lieux en Pologne et en Allemagne. Tester cette approche dans un nouvel exercice : Utiliser des photos de référence assorties pour préserver la géographie fictive entre lieux.",
          "pt": "Os registos de produção identificam locais na Polónia e Alemanha. Testar esta abordagem num novo exercício: Usar fotografias de referência correspondentes para preservar geografia fictícia entre locais."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s5"
        ]
      },
      {
        "id": "pianist-music",
        "area": "sound",
        "prompt": {
          "en": "The credits identify a pianist and the mixer describes balancing musical and environmental layers. Which approach would you test in a new production exercise?",
          "nb": "Kredittene identifiserer en pianist, og lydmikseren beskriver balansen mellom musikk og miljølyd. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le générique identifie un pianiste et le mixeur décrit l'équilibre entre musique et ambiances. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os créditos identificam um pianista e o misturador descreve equilíbrio entre música e ambientes. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan synchronized piano performance and compare mixes that preserve natural dynamics",
              "nb": "Planlegg synkronisert pianofremføring og sammenlign mikser som bevarer naturlig dynamikk",
              "fr": "Prévoir une interprétation au piano synchronisée et comparer des mixages préservant la dynamique",
              "pt": "Planear interpretação ao piano sincronizada e comparar misturas que preservem dinâmica natural"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The credits identify a pianist and the mixer describes balancing musical and environmental layers. Test this approach in a new exercise: Plan synchronized piano performance and compare mixes that preserve natural dynamics.",
          "nb": "Kredittene identifiserer en pianist, og lydmikseren beskriver balansen mellom musikk og miljølyd. Prøv denne tilnærmingen i en ny øvelse: Planlegg synkronisert pianofremføring og sammenlign mikser som bevarer naturlig dynamikk.",
          "fr": "Le générique identifie un pianiste et le mixeur décrit l'équilibre entre musique et ambiances. Tester cette approche dans un nouvel exercice : Prévoir une interprétation au piano synchronisée et comparer des mixages préservant la dynamique.",
          "pt": "Os créditos identificam um pianista e o misturador descreve equilíbrio entre música e ambientes. Testar esta abordagem num novo exercício: Planear interpretação ao piano sincronizada e comparar misturas que preservem dinâmica natural."
        },
        "sourceIds": [
          "s2",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_big_sick_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Autobiographical adaptation, location substitution and restrained music",
      "nb": "Selvbiografisk adaptasjon, stedserstatning og tilbakeholden musikk",
      "fr": "Adaptation autobiographique, substitution de lieux et musique retenue",
      "pt": "Adaptação autobiográfica, substituição de locais e música contida"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Emily V. Gordon & Kumail Nanjiani (THE BIG SICK) | OnWriting",
        "publisher": "Writers Guild of America East",
        "url": "https://www.wgaeast.org/onwriting/emily-v-gordon-kumail-nanjiani-the-big-sick/"
      },
      {
        "id": "s1",
        "title": "Q&A with Kumail Nanjiani, Emily Gordon, and Zoe Kazan",
        "publisher": "National Board of Review",
        "url": "https://nationalboardofreview.org/2017/08/qa-kumail-nanjiani-emily-gordon-zoe-kazan/"
      },
      {
        "id": "s2",
        "title": "Michael Showalter on Working with Kumail Nanjiani and Judd Apatow on The Big Sick",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/102788-michael-showalter-on-working-with-kumail-nanjiani-and-judd-apatow-on-the-big-sick/"
      },
      {
        "id": "s3",
        "title": "The A-List: The Big Sick director Michael Showalter",
        "publisher": "postPerspective",
        "url": "https://postperspective.com/list-big-sick-director-michael-showalter/"
      },
      {
        "id": "s4",
        "title": "Peaks and Valleys",
        "publisher": "ICG Magazine",
        "url": "https://www.icgmagazine.com/web/peaks-and-valleys/"
      },
      {
        "id": "s5",
        "title": "THE BIG SICK – Original Motion Picture Soundtrack",
        "publisher": "Kinetophone",
        "url": "https://kinetophone.com/news/the-big-sick-original-motion-picture-soundtrack/"
      }
    ],
    "questions": [
      {
        "id": "bigsick-writing",
        "area": "research",
        "prompt": {
          "en": "Gordon and Nanjiani describe years of rewriting remembered events into fiction. Which approach would you test in a new production exercise?",
          "nb": "Gordon og Nanjiani beskriver flere år med omskriving av erindringer til fiksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Gordon et Nanjiani décrivent des années de réécriture de souvenirs en fiction. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Gordon e Nanjiani descrevem anos de reescrita de memórias em ficção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Separate remembered events from fictional changes in an original adaptation journal",
              "nb": "Skill erindrede hendelser fra fiktive endringer i en original adaptasjonslogg",
              "fr": "Distinguer souvenirs et changements fictifs dans un journal d'adaptation original",
              "pt": "Distinguir memórias e mudanças fictícias num diário de adaptação original"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Gordon and Nanjiani describe years of rewriting remembered events into fiction. Test this approach in a new exercise: Separate remembered events from fictional changes in an original adaptation journal.",
          "nb": "Gordon og Nanjiani beskriver flere år med omskriving av erindringer til fiksjon. Prøv denne tilnærmingen i en ny øvelse: Skill erindrede hendelser fra fiktive endringer i en original adaptasjonslogg.",
          "fr": "Gordon et Nanjiani décrivent des années de réécriture de souvenirs en fiction. Tester cette approche dans un nouvel exercice : Distinguer souvenirs et changements fictifs dans un journal d'adaptation original.",
          "pt": "Gordon e Nanjiani descrevem anos de reescrita de memórias em ficção. Testar esta abordagem num novo exercício: Distinguir memórias e mudanças fictícias num diário de adaptação original."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "bigsick-location",
        "area": "camera",
        "prompt": {
          "en": "Showalter describes filming largely in New York with selected Chicago exteriors. Which approach would you test in a new production exercise?",
          "nb": "Showalter beskriver hovedsakelig opptak i New York med utvalgte eksteriører i Chicago. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Showalter décrit un tournage surtout à New York avec quelques extérieurs de Chicago. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Showalter descreve filmagem sobretudo em Nova Iorque com alguns exteriores de Chicago. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Match architecture and daylight across substitute locations using reference frames",
              "nb": "Samordne arkitektur og dagslys mellom erstatningssteder ved hjelp av referansebilder",
              "fr": "Harmoniser architecture et lumière entre lieux de substitution avec des images de référence",
              "pt": "Harmonizar arquitetura e luz entre locais substitutos com imagens de referência"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Showalter describes filming largely in New York with selected Chicago exteriors. Test this approach in a new exercise: Match architecture and daylight across substitute locations using reference frames.",
          "nb": "Showalter beskriver hovedsakelig opptak i New York med utvalgte eksteriører i Chicago. Prøv denne tilnærmingen i en ny øvelse: Samordne arkitektur og dagslys mellom erstatningssteder ved hjelp av referansebilder.",
          "fr": "Showalter décrit un tournage surtout à New York avec quelques extérieurs de Chicago. Tester cette approche dans un nouvel exercice : Harmoniser architecture et lumière entre lieux de substitution avec des images de référence.",
          "pt": "Showalter descreve filmagem sobretudo em Nova Iorque com alguns exteriores de Chicago. Testar esta abordagem num novo exercício: Harmonizar arquitetura e luz entre locais substitutos com imagens de referência."
        },
        "sourceIds": [
          "s2",
          "s4"
        ]
      },
      {
        "id": "bigsick-score",
        "area": "sound",
        "prompt": {
          "en": "Andrews describes restrained scoring and removing cultural signifiers that felt inauthentic. Which approach would you test in a new production exercise?",
          "nb": "Andrews beskriver tilbakeholden musikk og fjerning av kulturelle markører som virket uekte. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Andrews décrit une musique retenue et le retrait de marqueurs culturels jugés inauthentiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Andrews descreve música contida e remoção de marcadores culturais considerados inautênticos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Consult collaborators and test original cues for emotional rather than stereotyped meaning",
              "nb": "Rådfør deg med samarbeidspartnere og test originale motiver for emosjonell fremfor stereotyp mening",
              "fr": "Consulter les collaborateurs et tester des motifs originaux pour leur sens émotionnel plutôt que stéréotypé",
              "pt": "Consultar colaboradores e testar motivos originais pelo sentido emocional em vez de estereótipos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Andrews describes restrained scoring and removing cultural signifiers that felt inauthentic. Test this approach in a new exercise: Consult collaborators and test original cues for emotional rather than stereotyped meaning.",
          "nb": "Andrews beskriver tilbakeholden musikk og fjerning av kulturelle markører som virket uekte. Prøv denne tilnærmingen i en ny øvelse: Rådfør deg med samarbeidspartnere og test originale motiver for emosjonell fremfor stereotyp mening.",
          "fr": "Andrews décrit une musique retenue et le retrait de marqueurs culturels jugés inauthentiques. Tester cette approche dans un nouvel exercice : Consulter les collaborateurs et tester des motifs originaux pour leur sens émotionnel plutôt que stéréotypé.",
          "pt": "Andrews descreve música contida e remoção de marcadores culturais considerados inautênticos. Testar esta abordagem num novo exercício: Consultar colaboradores e testar motivos originais pelo sentido emocional em vez de estereótipos."
        },
        "sourceIds": [
          "s3",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_game_1997",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Practical locations, subjective framing and archival sound versions",
      "nb": "Praktiske opptakssteder, subjektive utsnitt og arkiverte lydversjoner",
      "fr": "Lieux réels, cadrage subjectif et versions sonores archivées",
      "pt": "Locais reais, enquadramento subjetivo e versões sonoras arquivadas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "AC Gallery: The Game",
        "publisher": "American Society of Cinematographers",
        "url": "https://theasc.com/article/ac-gallery-the-game/"
      },
      {
        "id": "s1",
        "title": "The Game",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28058-the-game"
      },
      {
        "id": "s5",
        "title": "Filmed at Filoli",
        "publisher": "Filoli",
        "url": "https://filoli.org/filmed-at-filoli/"
      },
      {
        "id": "s8",
        "title": "The Game",
        "publisher": "BBFC",
        "url": "https://www.bbfc.co.uk/release/the-game-q29sbgvjdglvbjpwwc0zmda4otk"
      },
      {
        "id": "s9",
        "title": "The Game movie review",
        "publisher": "RogerEbert.com",
        "url": "https://www.rogerebert.com/reviews/the-game-1997"
      }
    ],
    "questions": [
      {
        "id": "game-location",
        "area": "research",
        "prompt": {
          "en": "Filoli documents cooperation to protect and restore its historic property during production. Which approach would you test in a new production exercise?",
          "nb": "Filoli dokumenterer samarbeid om beskyttelse og tilbakeføring av historisk eiendom under produksjonen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Filoli documente la coopération pour protéger et restaurer son domaine historique pendant le tournage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Filoli documenta cooperação para proteger e restaurar a propriedade histórica durante a produção. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Plan reversible set dressing with written permissions and restoration checks",
              "nb": "Planlegg reversibel scenedekor med skriftlige tillatelser og tilbakeføringskontroller",
              "fr": "Prévoir des décors réversibles avec autorisations écrites et contrôles de remise en état",
              "pt": "Planear decoração reversível com autorizações escritas e verificações de restauro"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Filoli documents cooperation to protect and restore its historic property during production. Test this approach in a new exercise: Plan reversible set dressing with written permissions and restoration checks.",
          "nb": "Filoli dokumenterer samarbeid om beskyttelse og tilbakeføring av historisk eiendom under produksjonen. Prøv denne tilnærmingen i en ny øvelse: Planlegg reversibel scenedekor med skriftlige tillatelser og tilbakeføringskontroller.",
          "fr": "Filoli documente la coopération pour protéger et restaurer son domaine historique pendant le tournage. Tester cette approche dans un nouvel exercice : Prévoir des décors réversibles avec autorisations écrites et contrôles de remise en état.",
          "pt": "Filoli documenta cooperação para proteger e restaurar a propriedade histórica durante a produção. Testar esta abordagem num novo exercício: Planear decoração reversível com autorizações escritas e verificações de restauro."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "game-viewpoint",
        "area": "camera",
        "prompt": {
          "en": "The sources describe a photographic approach linked to the character's loss of control. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver et fotografisk uttrykk knyttet til karakterens tap av kontroll. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent une approche photographique liée à la perte de contrôle du personnage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem abordagem fotográfica ligada à perda de controlo da personagem. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare framing and negative space as an original character's confidence changes",
              "nb": "Sammenlign utsnitt og negativt rom når en original karakters selvtillit endres",
              "fr": "Comparer cadrage et espace négatif lorsque la confiance d'un personnage original change",
              "pt": "Comparar enquadramento e espaço negativo quando a confiança de personagem original muda"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a photographic approach linked to the character's loss of control. Test this approach in a new exercise: Compare framing and negative space as an original character's confidence changes.",
          "nb": "Kildene beskriver et fotografisk uttrykk knyttet til karakterens tap av kontroll. Prøv denne tilnærmingen i en ny øvelse: Sammenlign utsnitt og negativt rom når en original karakters selvtillit endres.",
          "fr": "Les sources décrivent une approche photographique liée à la perte de contrôle du personnage. Tester cette approche dans un nouvel exercice : Comparer cadrage et espace négatif lorsque la confiance d'un personnage original change.",
          "pt": "As fontes descrevem abordagem fotográfica ligada à perda de controlo da personagem. Testar esta abordagem num novo exercício: Comparar enquadramento e espaço negativo quando a confiança de personagem original muda."
        },
        "sourceIds": [
          "s0",
          "s9"
        ]
      },
      {
        "id": "game-mix",
        "area": "sound",
        "prompt": {
          "en": "The sources distinguish theatrical sound and an alternate supervised mix. Which approach would you test in a new production exercise?",
          "nb": "Kildene skiller mellom kinolyd og en alternativ overvåket miks. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources distinguent le son cinéma et un mixage alternatif supervisé. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes distinguem som de cinema e mistura alternativa supervisionada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their narrative relationship to the image",
              "nb": "Velg lyder uten å vurdere deres fortellermessige forhold til bildet",
              "fr": "Choisir les sons sans considérer leur rapport narratif à l'image",
              "pt": "Escolher sons sem considerar a relação narrativa com a imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Label alternate mixes and compare playback on documented speaker configurations",
              "nb": "Merk alternative mikser og sammenlign avspilling på dokumenterte høyttalerkonfigurasjoner",
              "fr": "Étiqueter les mixages alternatifs et comparer sur des configurations d'enceintes documentées",
              "pt": "Identificar misturas alternativas e comparar reprodução em configurações de altifalantes documentadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources distinguish theatrical sound and an alternate supervised mix. Test this approach in a new exercise: Label alternate mixes and compare playback on documented speaker configurations.",
          "nb": "Kildene skiller mellom kinolyd og en alternativ overvåket miks. Prøv denne tilnærmingen i en ny øvelse: Merk alternative mikser og sammenlign avspilling på dokumenterte høyttalerkonfigurasjoner.",
          "fr": "Les sources distinguent le son cinéma et un mixage alternatif supervisé. Tester cette approche dans un nouvel exercice : Étiqueter les mixages alternatifs et comparer sur des configurations d'enceintes documentées.",
          "pt": "As fontes distinguem som de cinema e mistura alternativa supervisionada. Testar esta abordagem num novo exercício: Identificar misturas alternativas e comparar reprodução em configurações de altifalantes documentadas."
        },
        "sourceIds": [
          "s1",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_square_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Installation research, evolving camera language and situation-led editing",
      "nb": "Installasjonsresearch, utvikling av kameraspråk og situasjonsstyrt klipping",
      "fr": "Recherche par installation, langage caméra évolutif et montage situationnel",
      "pt": "Pesquisa por instalação, linguagem de câmara evolutiva e montagem situacional"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Ruben Östlund's The Square competes for the Palme d'Or",
        "publisher": "Swedish Film Institute",
        "url": "https://www.filminstitutet.se/en/about-us/press-service/press-archive-old/2017/the-square/"
      },
      {
        "id": "s3",
        "title": "Ruben Östlund & Kalle Boman — The Square",
        "publisher": "Vandalorum",
        "url": "https://www.vandalorum.se/en/utstallningar/ruben-ostlund-kalle-boman-3"
      },
      {
        "id": "s4",
        "title": "Fredrik Wenzel – Guldbaggeintervju",
        "publisher": "Föreningen Sveriges Filmfotografer",
        "url": "https://fsfsweden.se/fredrik-wenzel-guldbaggeintervju/"
      },
      {
        "id": "s5",
        "title": "Eye Piece: Fredrik Wenzel Battled Uncooperative Technology and a Ticking Clock on the First Day Shooting The Square",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/eye-piece-fredrik-wenzel-the-square/"
      },
      {
        "id": "s7",
        "title": "Talking With the Editor of the Cannes Palme d'Or-Winning The Square",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2017/10/talking-editor-cannes-palme-dor-winning-square/"
      },
      {
        "id": "s8",
        "title": "The Square Brims with Talent On and Off Screen",
        "publisher": "Adobe",
        "url": "https://blog.adobe.com/en/publish/2018/02/09/square-brims-talent-off-screen"
      }
    ],
    "questions": [
      {
        "id": "square-installation",
        "area": "research",
        "prompt": {
          "en": "Vandalorum documents a physical installation as a preliminary study for the film. Which approach would you test in a new production exercise?",
          "nb": "Vandalorum dokumenterer en fysisk installasjon som forstudie til filmen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Vandalorum documente une installation physique comme étude préalable au film. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Vandalorum documenta uma instalação física como estudo preliminar do filme. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Prototype a voluntary fictional social exercise and record participant feedback with consent",
              "nb": "Lag prototype på en frivillig fiktiv sosial øvelse og registrer deltakerrespons med samtykke",
              "fr": "Prototyper un exercice social fictif volontaire et recueillir les réactions avec consentement",
              "pt": "Prototipar exercício social fictício voluntário e registar reações com consentimento"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first familiar approach without checking the production evidence",
              "nb": "Velg første kjente tilnærming uten å sjekke produksjonsdokumentasjonen",
              "fr": "Choisir la première approche familière sans vérifier les sources de production",
              "pt": "Escolher a primeira abordagem familiar sem verificar a documentação de produção"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock all decisions before consulting the relevant collaborators",
              "nb": "Lås alle beslutninger før relevante samarbeidspartnere konsulteres",
              "fr": "Fixer toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Fixar todas as decisões antes de consultar os colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vandalorum documents a physical installation as a preliminary study for the film. Test this approach in a new exercise: Prototype a voluntary fictional social exercise and record participant feedback with consent.",
          "nb": "Vandalorum dokumenterer en fysisk installasjon som forstudie til filmen. Prøv denne tilnærmingen i en ny øvelse: Lag prototype på en frivillig fiktiv sosial øvelse og registrer deltakerrespons med samtykke.",
          "fr": "Vandalorum documente une installation physique comme étude préalable au film. Tester cette approche dans un nouvel exercice : Prototyper un exercice social fictif volontaire et recueillir les réactions avec consentement.",
          "pt": "Vandalorum documenta uma instalação física como estudo preliminar do filme. Testar esta abordagem num novo exercício: Prototipar exercício social fictício voluntário e registar reações com consentimento."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      },
      {
        "id": "square-lens",
        "area": "camera",
        "prompt": {
          "en": "Wenzel describes lens experiments that informed the developing camera language. Which approach would you test in a new production exercise?",
          "nb": "Wenzel beskriver objektiveksperimenter som formet det videre kameraspråket. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Wenzel décrit des essais de focales qui ont façonné le langage caméra. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Wenzel descreve experiências de objetivas que moldaram a linguagem da câmara. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare several focal lengths on the same ensemble blocking before selecting a style",
              "nb": "Sammenlign flere brennvidder på samme ensembleplassering før en stil velges",
              "fr": "Comparer plusieurs focales sur un même placement collectif avant de choisir un style",
              "pt": "Comparar várias distâncias focais no mesmo posicionamento coletivo antes de escolher estilo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select the visual approach without comparing any test images",
              "nb": "Velg bildeuttrykket uten å sammenligne testbilder",
              "fr": "Choisir l'approche visuelle sans comparer les images d'essai",
              "pt": "Escolher a abordagem visual sem comparar imagens de teste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Wenzel describes lens experiments that informed the developing camera language. Test this approach in a new exercise: Compare several focal lengths on the same ensemble blocking before selecting a style.",
          "nb": "Wenzel beskriver objektiveksperimenter som formet det videre kameraspråket. Prøv denne tilnærmingen i en ny øvelse: Sammenlign flere brennvidder på samme ensembleplassering før en stil velges.",
          "fr": "Wenzel décrit des essais de focales qui ont façonné le langage caméra. Tester cette approche dans un nouvel exercice : Comparer plusieurs focales sur un même placement collectif avant de choisir un style.",
          "pt": "Wenzel descreve experiências de objetivas que moldaram a linguagem da câmara. Testar esta abordagem num novo exercício: Comparar várias distâncias focais no mesmo posicionamento coletivo antes de escolher estilo."
        },
        "sourceIds": [
          "s4",
          "s5"
        ]
      },
      {
        "id": "square-edit",
        "area": "editing",
        "prompt": {
          "en": "Schulsinger describes editing around situations and withheld reactions. Which approach would you test in a new production exercise?",
          "nb": "Schulsinger beskriver klipping basert på situasjoner og tilbakeholdte reaksjoner. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Schulsinger décrit un montage autour des situations et des réactions différées. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Schulsinger descreve montagem centrada em situações e reações adiadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly without screening the complete sequence",
              "nb": "Lås første sammenklipp uten å vise hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans projeter toute la séquence",
              "pt": "Bloquear a primeira montagem sem exibir toda a sequência"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose timings solely according to a fixed technical template",
              "nb": "Velg rytmen utelukkende etter en fast teknisk mal",
              "fr": "Choisir les durées uniquement selon un modèle technique fixe",
              "pt": "Escolher durações apenas segundo um modelo técnico fixo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare reaction timing in an original awkward social encounter",
              "nb": "Sammenlign reaksjonstidspunkt i et originalt pinlig sosialt møte",
              "fr": "Comparer le moment des réactions dans une rencontre sociale gênante originale",
              "pt": "Comparar o momento das reações num encontro social constrangedor original"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Schulsinger describes editing around situations and withheld reactions. Test this approach in a new exercise: Compare reaction timing in an original awkward social encounter.",
          "nb": "Schulsinger beskriver klipping basert på situasjoner og tilbakeholdte reaksjoner. Prøv denne tilnærmingen i en ny øvelse: Sammenlign reaksjonstidspunkt i et originalt pinlig sosialt møte.",
          "fr": "Schulsinger décrit un montage autour des situations et des réactions différées. Tester cette approche dans un nouvel exercice : Comparer le moment des réactions dans une rencontre sociale gênante originale.",
          "pt": "Schulsinger descreve montagem centrada em situações e reações adiadas. Testar esta abordagem num novo exercício: Comparar o momento das reações num encontro social constrangedor original."
        },
        "sourceIds": [
          "s7",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_return_2003",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Restricted mystery, landscape composition and ambiguous performance",
      "nb": "Avgrenset mysterium, landskapskomposisjon og tvetydig skuespill",
      "fr": "Mystère restreint, composition paysagère et jeu ambigu",
      "pt": "Mistério restrito, composição paisagística e atuação ambígua"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Vozvraschenie",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/return-0"
      },
      {
        "id": "s3",
        "title": "The Return. 2003. Directed by Andrey Zvyagintsev",
        "publisher": "Museum of Modern Art",
        "url": "https://www.moma.org/calendar/events/3828"
      },
      {
        "id": "s5",
        "title": "The Return",
        "publisher": "Nederlands Film Festival",
        "url": "https://www.filmfestival.nl/en/film/the-return"
      },
      {
        "id": "s8",
        "title": "Men's Secrets",
        "publisher": "The New Yorker",
        "url": "https://www.newyorker.com/magazine/2004/03/15/mens-secrets"
      }
    ],
    "questions": [
      {
        "id": "return-information",
        "area": "research",
        "prompt": {
          "en": "Critical accounts emphasize restricted information and unresolved mystery. Which approach would you test in a new production exercise?",
          "nb": "Kritiske kilder fremhever begrenset informasjon og uavklart mysterium. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les analyses soulignent l'information restreinte et le mystère non résolu. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As análises destacam informação restrita e mistério não resolvido. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map what each character and viewer knows at each fictional scene",
              "nb": "Kartlegg hva hver karakter og tilskueren vet i hver fiktive scene",
              "fr": "Cartographier ce que chacun sait dans chaque scène fictive",
              "pt": "Mapear o que cada personagem e espectador sabe em cada cena fictícia"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain every mystery through an opening monologue",
              "nb": "Forklar alle mysterier gjennom en innledende monolog",
              "fr": "Expliquer chaque mystère dans un monologue initial",
              "pt": "Explicar cada mistério num monólogo inicial"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct settings and characters as interchangeable",
              "nb": "Behandle ulike miljøer og karakterer som utskiftbare",
              "fr": "Traiter les lieux et personnages distincts comme interchangeables",
              "pt": "Tratar ambientes e personagens distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Critical accounts emphasize restricted information and unresolved mystery. Test this approach in a new exercise: Map what each character and viewer knows at each fictional scene.",
          "nb": "Kritiske kilder fremhever begrenset informasjon og uavklart mysterium. Prøv denne tilnærmingen i en ny øvelse: Kartlegg hva hver karakter og tilskueren vet i hver fiktive scene.",
          "fr": "Les analyses soulignent l'information restreinte et le mystère non résolu. Tester cette approche dans un nouvel exercice : Cartographier ce que chacun sait dans chaque scène fictive.",
          "pt": "As análises destacam informação restrita e mistério não resolvido. Testar esta abordagem num novo exercício: Mapear o que cada personagem e espectador sabe em cada cena fictícia."
        },
        "sourceIds": [
          "s3",
          "s8"
        ]
      },
      {
        "id": "return-landscape",
        "area": "camera",
        "prompt": {
          "en": "The journey and island landscape are central to the film's visual tension. Which approach would you test in a new production exercise?",
          "nb": "Reisen og øylandskapet er sentrale for filmens visuelle spenning. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le voyage et le paysage insulaire sont essentiels à la tension visuelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A viagem e a paisagem insular são centrais para a tensão visual. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test horizon placement and character scale in contrasting landscape frames",
              "nb": "Test horisontplassering og karakterskala i ulike landskapsbilder",
              "fr": "Tester la position de l'horizon et l'échelle des personnages dans différents paysages",
              "pt": "Testar posição do horizonte e escala das personagens em paisagens distintas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical close-ups regardless of the surrounding landscape",
              "nb": "Bruk identiske nærbilder uavhengig av landskapet rundt",
              "fr": "Utiliser les mêmes gros plans quel que soit le paysage",
              "pt": "Usar os mesmos grandes planos independentemente da paisagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The journey and island landscape are central to the film's visual tension. Test this approach in a new exercise: Test horizon placement and character scale in contrasting landscape frames.",
          "nb": "Reisen og øylandskapet er sentrale for filmens visuelle spenning. Prøv denne tilnærmingen i en ny øvelse: Test horisontplassering og karakterskala i ulike landskapsbilder.",
          "fr": "Le voyage et le paysage insulaire sont essentiels à la tension visuelle. Tester cette approche dans un nouvel exercice : Tester la position de l'horizon et l'échelle des personnages dans différents paysages.",
          "pt": "A viagem e a paisagem insular são centrais para a tensão visual. Testar esta abordagem num novo exercício: Testar posição do horizonte e escala das personagens em paisagens distintas."
        },
        "sourceIds": [
          "s1",
          "s5",
          "s8"
        ]
      },
      {
        "id": "return-performance",
        "area": "editing",
        "prompt": {
          "en": "The sources describe shifting emotions and an ambiguous father figure. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver skiftende følelser og en tvetydig farsfigur. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent des émotions changeantes et une figure paternelle ambiguë. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem emoções variáveis e uma figura paterna ambígua. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Insert explanatory dialogue after every ambiguous reaction",
              "nb": "Sett inn forklarende dialog etter hver tvetydige reaksjon",
              "fr": "Insérer un dialogue explicatif après chaque réaction ambiguë",
              "pt": "Inserir diálogo explicativo após cada reação ambígua"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose timing solely by a fixed technical template",
              "nb": "Velg timing utelukkende etter en fast teknisk mal",
              "fr": "Choisir les durées uniquement selon un modèle technique fixe",
              "pt": "Escolher durações apenas segundo um modelo técnico fixo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare reaction-shot timing without resolving an original character's motives",
              "nb": "Sammenlign tidspunkt for reaksjonsbilder uten å avklare en original karakters motiver",
              "fr": "Comparer le moment des réactions sans résoudre les motivations d'un personnage original",
              "pt": "Comparar o momento das reações sem resolver motivações de uma personagem original"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe shifting emotions and an ambiguous father figure. Test this approach in a new exercise: Compare reaction-shot timing without resolving an original character's motives.",
          "nb": "Kildene beskriver skiftende følelser og en tvetydig farsfigur. Prøv denne tilnærmingen i en ny øvelse: Sammenlign tidspunkt for reaksjonsbilder uten å avklare en original karakters motiver.",
          "fr": "Les sources décrivent des émotions changeantes et une figure paternelle ambiguë. Tester cette approche dans un nouvel exercice : Comparer le moment des réactions sans résoudre les motivations d'un personnage original.",
          "pt": "As fontes descrevem emoções variáveis e uma figura paterna ambígua. Testar esta abordagem num novo exercício: Comparar o momento das reações sem resolver motivações de uma personagem original."
        },
        "sourceIds": [
          "s3",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_straight_story_1999",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Chronological location work, encounter structure and expressive silence",
      "nb": "Kronologiske stedsopptak, møtedramaturgi og uttrykksfull stillhet",
      "fr": "Tournage chronologique, structure des rencontres et silence expressif",
      "pt": "Rodagem cronológica, estrutura de encontros e silêncio expressivo"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Straight Story",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/the-straight-story/"
      },
      {
        "id": "s2",
        "title": "David Lean Lecture: David Lynch",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/media-centre/press-releases/david-lean-lecture-david-lynch/"
      },
      {
        "id": "s4",
        "title": "Paesaggi sonori: The Straight Story – Una storia vera",
        "publisher": "Cineteca di Bologna",
        "url": "https://cinetecadibologna.it/distribuzione/approfondimento/paesaggi-sonori-the-straight-story-una-storia-vera/"
      },
      {
        "id": "s5",
        "title": "The Straight Story press kit",
        "publisher": "LynchNet",
        "url": "https://www.lynchnet.com/sstory/press.html"
      },
      {
        "id": "s6",
        "title": "The story behind The Straight Story",
        "publisher": "Texas Public Radio",
        "url": "https://www.tpr.org/arts-culture/2020-08-26/the-story-behind-the-straight-story"
      }
    ],
    "questions": [
      {
        "id": "straight-route",
        "area": "research",
        "prompt": {
          "en": "Production notes describe chronological filming along the real route during harvest. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsnotatene beskriver kronologiske opptak langs den virkelige ruten under innhøstingen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les notes décrivent un tournage chronologique sur le trajet réel pendant les récoltes. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As notas descrevem rodagem cronológica no percurso real durante a colheita. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Plan a route-based schedule with weather and continuity contingencies",
              "nb": "Planlegg en rutebasert opptaksplan med reserver for vær og kontinuitet",
              "fr": "Prévoir un calendrier par trajet avec solutions météo et continuité",
              "pt": "Planear calendário por percurso com contingências de clima e continuidade"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Schedule locations without considering seasonal changes",
              "nb": "Planlegg opptakssteder uten å vurdere sesongendringer",
              "fr": "Planifier les lieux sans considérer les changements saisonniers",
              "pt": "Planear locais sem considerar mudanças sazonais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct settings and characters as interchangeable",
              "nb": "Behandle ulike miljøer og karakterer som utskiftbare",
              "fr": "Traiter les lieux et personnages distincts comme interchangeables",
              "pt": "Tratar ambientes e personagens distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Production notes describe chronological filming along the real route during harvest. Test this approach in a new exercise: Plan a route-based schedule with weather and continuity contingencies.",
          "nb": "Produksjonsnotatene beskriver kronologiske opptak langs den virkelige ruten under innhøstingen. Prøv denne tilnærmingen i en ny øvelse: Planlegg en rutebasert opptaksplan med reserver for vær og kontinuitet.",
          "fr": "Les notes décrivent un tournage chronologique sur le trajet réel pendant les récoltes. Tester cette approche dans un nouvel exercice : Prévoir un calendrier par trajet avec solutions météo et continuité.",
          "pt": "As notas descrevem rodagem cronológica no percurso real durante a colheita. Testar esta abordagem num novo exercício: Planear calendário por percurso com contingências de clima e continuidade."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "straight-encounters",
        "area": "editing",
        "prompt": {
          "en": "Roach describes roadside encounters organized around connection and reconciliation. Which approach would you test in a new production exercise?",
          "nb": "Roach beskriver møter langs veien organisert rundt kontakt og forsoning. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Roach décrit des rencontres routières autour du lien et de la réconciliation. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Roach descreve encontros na estrada organizados em torno de ligação e reconciliação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose timing solely by a fixed technical template",
              "nb": "Velg timing utelukkende etter en fast teknisk mal",
              "fr": "Choisir les durées uniquement selon un modèle technique fixe",
              "pt": "Escolher durações apenas segundo um modelo técnico fixo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Arrange original encounters so each changes the emotional meaning of the journey",
              "nb": "Ordne originale møter slik at hvert endrer reisens emosjonelle betydning",
              "fr": "Organiser des rencontres originales qui modifient le sens émotionnel du voyage",
              "pt": "Organizar encontros originais que mudem o sentido emocional da viagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat all roadside encounters as interchangeable filler",
              "nb": "Behandle alle møter langs veien som utskiftbart fyllstoff",
              "fr": "Traiter toutes les rencontres comme remplissage interchangeable",
              "pt": "Tratar todos os encontros como preenchimento intercambiável"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Roach describes roadside encounters organized around connection and reconciliation. Test this approach in a new exercise: Arrange original encounters so each changes the emotional meaning of the journey.",
          "nb": "Roach beskriver møter langs veien organisert rundt kontakt og forsoning. Prøv denne tilnærmingen i en ny øvelse: Ordne originale møter slik at hvert endrer reisens emosjonelle betydning.",
          "fr": "Roach décrit des rencontres routières autour du lien et de la réconciliation. Tester cette approche dans un nouvel exercice : Organiser des rencontres originales qui modifient le sens émotionnel du voyage.",
          "pt": "Roach descreve encontros na estrada organizados em torno de ligação e reconciliação. Testar esta abordagem num novo exercício: Organizar encontros originais que mudem o sentido emocional da viagem."
        },
        "sourceIds": [
          "s2",
          "s6"
        ]
      },
      {
        "id": "straight-silence",
        "area": "sound",
        "prompt": {
          "en": "Lynch and Sweeney balanced silence, practical sound, music and image duration. Which approach would you test in a new production exercise?",
          "nb": "Lynch og Sweeney balanserte stillhet, praktisk lyd, musikk og bildenes varighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lynch et Sweeney équilibraient silence, sons pratiques, musique et durée des images. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Lynch e Sweeney equilibravam silêncio, sons práticos, música e duração das imagens. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Fill every pause with continuous background music",
              "nb": "Fyll alle pauser med kontinuerlig bakgrunnsmusikk",
              "fr": "Remplir chaque pause de musique continue",
              "pt": "Preencher cada pausa com música contínua"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose sound textures without considering narrative meaning",
              "nb": "Velg lydteksturer uten å vurdere fortellermessig betydning",
              "fr": "Choisir les textures sonores sans considérer le sens narratif",
              "pt": "Escolher texturas sonoras sem considerar sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a quiet cut with one using a sparse original score and allow space for sound",
              "nb": "Sammenlign et stille klipp med et sparsomt originalt lydspor og gi lyden plass",
              "fr": "Comparer un montage silencieux à une musique originale discrète et laisser de la place au son",
              "pt": "Comparar montagem silenciosa com música original discreta e dar espaço ao som"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Lynch and Sweeney balanced silence, practical sound, music and image duration. Test this approach in a new exercise: Compare a quiet cut with one using a sparse original score and allow space for sound.",
          "nb": "Lynch og Sweeney balanserte stillhet, praktisk lyd, musikk og bildenes varighet. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et stille klipp med et sparsomt originalt lydspor og gi lyden plass.",
          "fr": "Lynch et Sweeney équilibraient silence, sons pratiques, musique et durée des images. Tester cette approche dans un nouvel exercice : Comparer un montage silencieux à une musique originale discrète et laisser de la place au son.",
          "pt": "Lynch e Sweeney equilibravam silêncio, sons práticos, música e duração das imagens. Testar esta abordagem num novo exercício: Comparar montagem silenciosa com música original discreta e dar espaço ao som."
        },
        "sourceIds": [
          "s2",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_noi_the_albino_2003",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Snow-dependent production, local casting and minimalist music",
      "nb": "Snøavhengig produksjon, lokal casting og minimalistisk musikk",
      "fr": "Production dépendante de la neige, casting local et musique minimaliste",
      "pt": "Produção dependente de neve, elenco local e música minimalista"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Nói Albínói",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/noi-albinoi/"
      },
      {
        "id": "s2",
        "title": "Fjord fiesta",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2003/nov/11/features.steverose"
      },
      {
        "id": "s4",
        "title": "Interviews: Noi the Albino",
        "publisher": "AboutFilm.com",
        "url": "https://www.aboutfilm.com/features/noialbinoi/interviews.htm"
      },
      {
        "id": "s7",
        "title": "Noi Albinoi",
        "publisher": "AFI FEST",
        "url": "https://fest.afi.com/2003/european-showcase-2003/noi-albinoi/"
      }
    ],
    "questions": [
      {
        "id": "noi-weather",
        "area": "research",
        "prompt": {
          "en": "The director describes the production's dependence on snow and challenging weather. Which approach would you test in a new production exercise?",
          "nb": "Regissøren beskriver produksjonens avhengighet av snø og krevende vær. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le réalisateur décrit la dépendance à la neige et les conditions météo difficiles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O realizador descreve dependência de neve e condições meteorológicas difíceis. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Prepare weather cover scenes and safe alternatives before remote exterior work",
              "nb": "Forbered reservescener og trygge alternativer før utendørsopptak på avsides steder",
              "fr": "Préparer des scènes de repli et des alternatives sûres avant les extérieurs isolés",
              "pt": "Preparar cenas de reserva e alternativas seguras antes de exteriores remotos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Commit every scene to a single inflexible weather window",
              "nb": "Bind alle scener til ett ufleksibelt værvindu",
              "fr": "Engager toutes les scènes dans une seule fenêtre météo rigide",
              "pt": "Comprometer todas as cenas com uma única janela meteorológica rígida"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct settings and characters as interchangeable",
              "nb": "Behandle ulike miljøer og karakterer som utskiftbare",
              "fr": "Traiter les lieux et personnages distincts comme interchangeables",
              "pt": "Tratar ambientes e personagens distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director describes the production's dependence on snow and challenging weather. Test this approach in a new exercise: Prepare weather cover scenes and safe alternatives before remote exterior work.",
          "nb": "Regissøren beskriver produksjonens avhengighet av snø og krevende vær. Prøv denne tilnærmingen i en ny øvelse: Forbered reservescener og trygge alternativer før utendørsopptak på avsides steder.",
          "fr": "Le réalisateur décrit la dépendance à la neige et les conditions météo difficiles. Tester cette approche dans un nouvel exercice : Préparer des scènes de repli et des alternatives sûres avant les extérieurs isolés.",
          "pt": "O realizador descreve dependência de neve e condições meteorológicas difíceis. Testar esta abordagem num novo exercício: Preparar cenas de reserva e alternativas seguras antes de exteriores remotos."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "noi-casting",
        "area": "research",
        "prompt": {
          "en": "The interviews distinguish the trained lead from a locally recruited ensemble. Which approach would you test in a new production exercise?",
          "nb": "Intervjuene skiller mellom den utdannede hovedrolleinnehaveren og et lokalt rekruttert ensemble. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les entretiens distinguent le premier rôle formé et un ensemble recruté localement. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As entrevistas distinguem o protagonista formado de um elenco recrutado localmente. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct settings and characters as interchangeable",
              "nb": "Behandle ulike miljøer og karakterer som utskiftbare",
              "fr": "Traiter les lieux et personnages distincts comme interchangeables",
              "pt": "Tratar ambientes e personagens distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use accessible workshops to find compatible performers and agree on rehearsal needs",
              "nb": "Bruk tilgjengelige verksteder for å finne passende skuespillere og avklare prøvebehov",
              "fr": "Utiliser des ateliers accessibles pour trouver des acteurs compatibles et convenir des répétitions",
              "pt": "Usar oficinas acessíveis para encontrar atores compatíveis e combinar ensaios"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume local casting eliminates the need for consent and preparation",
              "nb": "Anta at lokal casting fjerner behovet for samtykke og forberedelse",
              "fr": "Supposer que le casting local dispense de consentement et de préparation",
              "pt": "Supor que elenco local dispensa consentimento e preparação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The interviews distinguish the trained lead from a locally recruited ensemble. Test this approach in a new exercise: Use accessible workshops to find compatible performers and agree on rehearsal needs.",
          "nb": "Intervjuene skiller mellom den utdannede hovedrolleinnehaveren og et lokalt rekruttert ensemble. Prøv denne tilnærmingen i en ny øvelse: Bruk tilgjengelige verksteder for å finne passende skuespillere og avklare prøvebehov.",
          "fr": "Les entretiens distinguent le premier rôle formé et un ensemble recruté localement. Tester cette approche dans un nouvel exercice : Utiliser des ateliers accessibles pour trouver des acteurs compatibles et convenir des répétitions.",
          "pt": "As entrevistas distinguem o protagonista formado de um elenco recrutado localmente. Testar esta abordagem num novo exercício: Usar oficinas acessíveis para encontrar atores compatíveis e combinar ensaios."
        },
        "sourceIds": [
          "s2",
          "s4"
        ]
      },
      {
        "id": "noi-score",
        "area": "sound",
        "prompt": {
          "en": "The sources link the minimalist Slowblow score with the icy visual palette. Which approach would you test in a new production exercise?",
          "nb": "Kildene kobler Slowblows minimalistiske musikk til den iskalde visuelle paletten. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources associent la musique minimaliste de Slowblow à la palette glacée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes ligam música minimalista de Slowblow à paleta visual gelada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use dense orchestration to cover every quiet landscape",
              "nb": "Bruk tett orkestrering til å dekke hvert stille landskap",
              "fr": "Utiliser une orchestration dense sur chaque paysage silencieux",
              "pt": "Usar orquestração densa sobre cada paisagem silenciosa"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose sound textures without considering narrative meaning",
              "nb": "Velg lydteksturer uten å vurdere fortellermessig betydning",
              "fr": "Choisir les textures sonores sans considérer le sens narratif",
              "pt": "Escolher texturas sonoras sem considerar sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test an original sparse motif against cold imagery and natural ambience",
              "nb": "Test et originalt sparsomt motiv mot kalde bilder og naturlig miljølyd",
              "fr": "Tester un motif original discret avec des images froides et une ambiance naturelle",
              "pt": "Testar motivo original discreto com imagens frias e ambiente natural"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources link the minimalist Slowblow score with the icy visual palette. Test this approach in a new exercise: Test an original sparse motif against cold imagery and natural ambience.",
          "nb": "Kildene kobler Slowblows minimalistiske musikk til den iskalde visuelle paletten. Prøv denne tilnærmingen i en ny øvelse: Test et originalt sparsomt motiv mot kalde bilder og naturlig miljølyd.",
          "fr": "Les sources associent la musique minimaliste de Slowblow à la palette glacée. Tester cette approche dans un nouvel exercice : Tester un motif original discret avec des images froides et une ambiance naturelle.",
          "pt": "As fontes ligam música minimalista de Slowblow à paleta visual gelada. Testar esta abordagem num novo exercício: Testar motivo original discreto com imagens frias e ambiente natural."
        },
        "sourceIds": [
          "s4",
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_rumble_fish_1983",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Expressionist monochrome, video rehearsal and percussive score",
      "nb": "Ekspresjonistisk svart-hvitt, videoprøver og perkussiv filmmusikk",
      "fr": "Noir et blanc expressionniste, répétition vidéo et musique percussive",
      "pt": "Preto e branco expressionista, ensaio em vídeo e música percussiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Rumble Fish",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/58073-RUMBLE-FISH"
      },
      {
        "id": "s1",
        "title": "Stephen H. Burum, ASC and Rumble Fish",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/article/flashback-rumble-fish/"
      },
      {
        "id": "s2",
        "title": "Rumble Fish",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/28993-rumble-fish"
      }
    ],
    "questions": [
      {
        "id": "rumble-monochrome",
        "area": "camera",
        "prompt": {
          "en": "The cinematographer describes black-and-white processing and painted shadows. Which approach would you test in a new production exercise?",
          "nb": "Filmfotografen beskriver svart-hvitt-fremkalling og malte skygger. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le directeur photo décrit le traitement noir et blanc et les ombres peintes. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O diretor de fotografia descreve processamento a preto e branco e sombras pintadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare practical shadow designs and tonal separation in monochrome tests",
              "nb": "Sammenlign praktiske skyggedesign og toneseparasjon i svart-hvitt-tester",
              "fr": "Comparer des ombres pratiques et la séparation tonale dans des essais monochromes",
              "pt": "Comparar sombras práticas e separação tonal em testes monocromáticos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Judge contrast only using full-color reference footage",
              "nb": "Vurder kontrast bare ved hjelp av referanseopptak i farger",
              "fr": "Juger le contraste uniquement sur des images de référence en couleur",
              "pt": "Avaliar contraste apenas por imagens de referência a cores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The cinematographer describes black-and-white processing and painted shadows. Test this approach in a new exercise: Compare practical shadow designs and tonal separation in monochrome tests.",
          "nb": "Filmfotografen beskriver svart-hvitt-fremkalling og malte skygger. Prøv denne tilnærmingen i en ny øvelse: Sammenlign praktiske skyggedesign og toneseparasjon i svart-hvitt-tester.",
          "fr": "Le directeur photo décrit le traitement noir et blanc et les ombres peintes. Tester cette approche dans un nouvel exercice : Comparer des ombres pratiques et la séparation tonale dans des essais monochromes.",
          "pt": "O diretor de fotografia descreve processamento a preto e branco e sombras pintadas. Testar esta abordagem num novo exercício: Comparar sombras práticas e separação tonal em testes monocromáticos."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "rumble-rehearsal",
        "area": "research",
        "prompt": {
          "en": "AFI documents video rehearsals using a portable electronic cinema studio. Which approach would you test in a new production exercise?",
          "nb": "AFI dokumenterer videoprøver med et portabelt elektronisk filmstudio. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'AFI documente des répétitions vidéo avec un studio électronique portable. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O AFI documenta ensaios em vídeo com um estúdio eletrónico portátil. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct settings and characters as interchangeable",
              "nb": "Behandle ulike miljøer og karakterer som utskiftbare",
              "fr": "Traiter les lieux et personnages distincts comme interchangeables",
              "pt": "Tratar ambientes e personagens distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record rehearsal blocking and review gestures with performers before filming",
              "nb": "Ta opp prøveplassering og gjennomgå bevegelser med skuespillerne før opptak",
              "fr": "Enregistrer les placements de répétition et revoir les gestes avec les acteurs avant tournage",
              "pt": "Gravar posicionamento de ensaio e rever gestos com atores antes da rodagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use rehearsal recordings as final footage without artistic review",
              "nb": "Bruk prøveopptak som sluttmateriale uten kunstnerisk gjennomgang",
              "fr": "Utiliser les répétitions comme images finales sans examen artistique",
              "pt": "Usar gravações de ensaio como material final sem revisão artística"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "AFI documents video rehearsals using a portable electronic cinema studio. Test this approach in a new exercise: Record rehearsal blocking and review gestures with performers before filming.",
          "nb": "AFI dokumenterer videoprøver med et portabelt elektronisk filmstudio. Prøv denne tilnærmingen i en ny øvelse: Ta opp prøveplassering og gjennomgå bevegelser med skuespillerne før opptak.",
          "fr": "L'AFI documente des répétitions vidéo avec un studio électronique portable. Tester cette approche dans un nouvel exercice : Enregistrer les placements de répétition et revoir les gestes avec les acteurs avant tournage.",
          "pt": "O AFI documenta ensaios em vídeo com um estúdio eletrónico portátil. Testar esta abordagem num novo exercício: Gravar posicionamento de ensaio e rever gestos com atores antes da rodagem."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "rumble-percussion",
        "area": "sound",
        "prompt": {
          "en": "Criterion identifies Stewart Copeland's percussive score. Which approach would you test in a new production exercise?",
          "nb": "Criterion identifiserer Stewart Copelands perkussive filmmusikk. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Criterion identifie la musique percussive de Stewart Copeland. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A Criterion identifica a música percussiva de Stewart Copeland. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Set every cut to an identical drum beat regardless of dramatic rhythm",
              "nb": "Legg hvert klipp på samme trommeslag uansett dramatisk rytme",
              "fr": "Placer chaque coupe sur le même battement sans tenir compte du rythme dramatique",
              "pt": "Colocar cada corte na mesma batida sem considerar ritmo dramático"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose sound textures without considering narrative meaning",
              "nb": "Velg lydteksturer uten å vurdere fortellermessig betydning",
              "fr": "Choisir les textures sonores sans considérer le sens narratif",
              "pt": "Escolher texturas sonoras sem considerar sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create an original rhythmic texture from ordinary recorded objects and test it against montage",
              "nb": "Lag en original rytmisk tekstur av opptak av hverdagsgjenstander og test den mot montasjen",
              "fr": "Créer une texture rythmique originale à partir d'objets enregistrés et la tester au montage",
              "pt": "Criar textura rítmica original com objetos gravados e testá-la na montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Criterion identifies Stewart Copeland's percussive score. Test this approach in a new exercise: Create an original rhythmic texture from ordinary recorded objects and test it against montage.",
          "nb": "Criterion identifiserer Stewart Copelands perkussive filmmusikk. Prøv denne tilnærmingen i en ny øvelse: Lag en original rytmisk tekstur av opptak av hverdagsgjenstander og test den mot montasjen.",
          "fr": "Criterion identifie la musique percussive de Stewart Copeland. Tester cette approche dans un nouvel exercice : Créer une texture rythmique originale à partir d'objets enregistrés et la tester au montage.",
          "pt": "A Criterion identifica a música percussiva de Stewart Copeland. Testar esta abordagem num novo exercício: Criar textura rítmica original com objetos gravados e testá-la na montagem."
        },
        "sourceIds": [
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_rush_2013",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Dual-character adaptation, historical track design and motor sound",
      "nb": "Tokarakterdramaturgi, historisk banedesign og motorlyd",
      "fr": "Adaptation à deux personnages, décors de circuits historiques et sons moteurs",
      "pt": "Adaptação de duas personagens, cenografia de circuitos históricos e sons de motores"
    },
    "sources": [
      {
        "id": "s2",
        "title": "Film Awards 2014",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/awards/film/?award-year=2014"
      },
      {
        "id": "s3",
        "title": "On this day 50 years ago: The iconic 1976 Formula 1 season that inspired Rush begins",
        "publisher": "Formula 1",
        "url": "https://www.formula1.com/en/latest/article/on-this-day-50-years-ago-the-iconic-1976-formula-1-season-that-inspired-rush.Otn39lw7ILaJlV0jR0KOo.Otn39lw7ILaJlV0jR0KOo"
      },
      {
        "id": "s4",
        "title": "Peter Morgan on the drive to write Rush",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/movies/moviesnow/la-et-mn-writing-rush-ron-howard-20131212-story.html"
      },
      {
        "id": "s5",
        "title": "Anthony Dod Mantle, Rush",
        "publisher": "Screen International",
        "url": "https://www.screendaily.com/interviews/anthony-dod-mantle-rush/5059633.article"
      },
      {
        "id": "s6",
        "title": "Director's Chair: Ron Howard — Rush",
        "publisher": "Post Magazine",
        "url": "https://www.postmagazine.com/Publications/Post-Magazine/2013/October-1-2013/Directors-Chair-Ron-Howard-Rush.aspx"
      },
      {
        "id": "s7",
        "title": "Building the Perfect Engine: The Filmmakers Behind Universal's Rush",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2013/09/building-the-perfect-engine-the-filmmakers-behind-universals-rush/"
      },
      {
        "id": "s8",
        "title": "Thrills and spills: behind the VFX of Rush",
        "publisher": "fxguide",
        "url": "https://www.fxguide.com/fxfeatured/thrills-and-spills-behind-the-vfx-of-rush/"
      }
    ],
    "questions": [
      {
        "id": "rush-duality",
        "area": "research",
        "prompt": {
          "en": "Morgan describes structuring the story around two opposed but interdependent characters. Which approach would you test in a new production exercise?",
          "nb": "Morgan beskriver fortellingen rundt to motstående, men gjensidig avhengige karakterer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Morgan décrit un récit autour de deux personnages opposés mais interdépendants. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Morgan descreve narrativa em torno de duas personagens opostas mas interdependentes. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Create paired scene outlines showing how each fictional rival changes the other",
              "nb": "Lag parvise sceneskisser som viser hvordan hver fiktive rival endrer den andre",
              "fr": "Créer des plans de scènes par paires montrant comment chaque rival fictif change l'autre",
              "pt": "Criar esboços de cenas em pares mostrando como cada rival fictício muda o outro"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Decide all narrative or production choices before consulting relevant evidence",
              "nb": "Bestem alle fortellings- eller produksjonsvalg før relevant dokumentasjon undersøkes",
              "fr": "Décider de tous les choix avant de consulter les sources pertinentes",
              "pt": "Decidir todas as escolhas antes de consultar documentação relevante"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct settings and characters as interchangeable",
              "nb": "Behandle ulike miljøer og karakterer som utskiftbare",
              "fr": "Traiter les lieux et personnages distincts comme interchangeables",
              "pt": "Tratar ambientes e personagens distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Morgan describes structuring the story around two opposed but interdependent characters. Test this approach in a new exercise: Create paired scene outlines showing how each fictional rival changes the other.",
          "nb": "Morgan beskriver fortellingen rundt to motstående, men gjensidig avhengige karakterer. Prøv denne tilnærmingen i en ny øvelse: Lag parvise sceneskisser som viser hvordan hver fiktive rival endrer den andre.",
          "fr": "Morgan décrit un récit autour de deux personnages opposés mais interdépendants. Tester cette approche dans un nouvel exercice : Créer des plans de scènes par paires montrant comment chaque rival fictif change l'autre.",
          "pt": "Morgan descreve narrativa em torno de duas personagens opostas mas interdependentes. Testar esta abordagem num novo exercício: Criar esboços de cenas em pares mostrando como cada rival fictício muda o outro."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      },
      {
        "id": "rush-design",
        "area": "camera",
        "prompt": {
          "en": "The sources describe transforming a limited number of tracks into many historical settings. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver hvordan få baner ble omformet til mange historiske miljøer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent la transformation de quelques circuits en de nombreux décors historiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem transformar poucos circuitos em muitos ambientes históricos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change visual parameters arbitrarily without checking continuity",
              "nb": "Endre visuelle parametere vilkårlig uten å kontrollere kontinuitet",
              "fr": "Modifier arbitrairement les paramètres visuels sans vérifier la continuité",
              "pt": "Alterar parâmetros visuais arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a visual continuity atlas of signage, scenery and archival references",
              "nb": "Bygg et visuelt kontinuitetsatlas med skilt, scenografi og arkivreferanser",
              "fr": "Créer un atlas visuel de continuité avec signalétique, décors et archives",
              "pt": "Criar atlas visual de continuidade com sinalização, cenários e referências de arquivo"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the first visual setup without comparing test frames",
              "nb": "Velg første bildeoppsett uten å sammenligne testbilder",
              "fr": "Choisir le premier dispositif visuel sans comparer les images d'essai",
              "pt": "Escolher a primeira configuração visual sem comparar imagens de teste"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe transforming a limited number of tracks into many historical settings. Test this approach in a new exercise: Build a visual continuity atlas of signage, scenery and archival references.",
          "nb": "Kildene beskriver hvordan få baner ble omformet til mange historiske miljøer. Prøv denne tilnærmingen i en ny øvelse: Bygg et visuelt kontinuitetsatlas med skilt, scenografi og arkivreferanser.",
          "fr": "Les sources décrivent la transformation de quelques circuits en de nombreux décors historiques. Tester cette approche dans un nouvel exercice : Créer un atlas visuel de continuité avec signalétique, décors et archives.",
          "pt": "As fontes descrevem transformar poucos circuitos em muitos ambientes históricos. Testar esta abordagem num novo exercício: Criar atlas visual de continuidade com sinalização, cenários e referências de arquivo."
        },
        "sourceIds": [
          "s5",
          "s7",
          "s8"
        ]
      },
      {
        "id": "rush-sound",
        "area": "sound",
        "prompt": {
          "en": "Howard describes recordings of historic vehicles used alongside the score. Which approach would you test in a new production exercise?",
          "nb": "Howard beskriver opptak av historiske kjøretøy brukt sammen med filmmusikken. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Howard décrit des enregistrements de véhicules historiques utilisés avec la musique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Howard descreve gravações de veículos históricos usadas com a música. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Approve the sound design without comparing alternative mixes",
              "nb": "Godkjenn lydutformingen uten å sammenligne alternative mikser",
              "fr": "Approuver la conception sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar desenho sonoro sem comparar misturas alternativas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose sound textures without considering narrative meaning",
              "nb": "Velg lydteksturer uten å vurdere fortellermessig betydning",
              "fr": "Choisir les textures sonores sans considérer le sens narratif",
              "pt": "Escolher texturas sonoras sem considerar sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Catalog licensed or safely recorded stationary vehicle sounds and compare layered mixes",
              "nb": "Katalogiser klarerte eller trygt innspilte lyder av stillestående kjøretøy og sammenlign lagdelte mikser",
              "fr": "Cataloguer des sons autorisés ou enregistrés en sécurité de véhicules immobiles et comparer les mixages",
              "pt": "Catalogar sons autorizados ou gravados em segurança de veículos parados e comparar misturas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Howard describes recordings of historic vehicles used alongside the score. Test this approach in a new exercise: Catalog licensed or safely recorded stationary vehicle sounds and compare layered mixes.",
          "nb": "Howard beskriver opptak av historiske kjøretøy brukt sammen med filmmusikken. Prøv denne tilnærmingen i en ny øvelse: Katalogiser klarerte eller trygt innspilte lyder av stillestående kjøretøy og sammenlign lagdelte mikser.",
          "fr": "Howard décrit des enregistrements de véhicules historiques utilisés avec la musique. Tester cette approche dans un nouvel exercice : Cataloguer des sons autorisés ou enregistrés en sécurité de véhicules immobiles et comparer les mixages.",
          "pt": "Howard descreve gravações de veículos históricos usadas com a música. Testar esta abordagem num novo exercício: Catalogar sons autorizados ou gravados em segurança de veículos parados e comparar misturas."
        },
        "sourceIds": [
          "s2",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_gran_torino_2008",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Community casting, location changes and spontaneous performance",
      "nb": "Lokalsamfunnscasting, stedsendringer og spontant skuespill",
      "fr": "Casting communautaire, changements de lieux et jeu spontané",
      "pt": "Elenco comunitário, mudanças de locais e atuação espontânea"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Gran Torino",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/55490-GRAN-TORINO"
      },
      {
        "id": "s3",
        "title": "Director Q&As in Los Angeles & New York",
        "publisher": "Directors Guild of America",
        "url": "https://www.dga.org/events/2009/02-february-2009/director-qas-in-los-angeles-new-york"
      },
      {
        "id": "s4",
        "title": "Clint Eastwood shines up his Gran Torino",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/music/la-en-eastwood7-2009jan07-story.html"
      },
      {
        "id": "s5",
        "title": "Governor Granholm Signs Film Incentive Package, Sets Stage for Growing Industry in Michigan",
        "publisher": "State of Michigan",
        "url": "https://www.michigan.gov/formergovernors/recent/granholm/press-releases/2008/04/07/granholm-signs-film-incentive-package-sets-stage-for-growing-industry-in-michigan"
      },
      {
        "id": "s8",
        "title": "Hmong actors making history: The bad guys of Gran Torino",
        "publisher": "Twin Cities Daily Planet",
        "url": "https://www.tcdailyplanet.net/hmong-actors-making-history-bad-guys-gran-torino/"
      },
      {
        "id": "s9",
        "title": "Hmong get a mixed debut in new Eastwood film",
        "publisher": "MPR News",
        "url": "https://www.mprnews.org/story/2008/12/19/grantorino"
      }
    ],
    "questions": [
      {
        "id": "torino-casting",
        "area": "research",
        "prompt": {
          "en": "Community accounts describe open casting and mixed responses to representation. Which approach would you test in a new production exercise?",
          "nb": "Lokalsamfunnets kilder beskriver åpen casting og ulike reaksjoner på representasjonen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources communautaires décrivent un casting ouvert et des réactions diverses à la représentation. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes comunitárias descrevem elenco aberto e reações diversas à representação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Invite local collaborators to review fictional roles and dialogue before casting",
              "nb": "Inviter lokale samarbeidspartnere til å gjennomgå fiktive roller og dialog før casting",
              "fr": "Inviter des collaborateurs locaux à revoir les rôles fictifs et le dialogue avant le casting",
              "pt": "Convidar colaboradores locais a rever papéis fictícios e diálogos antes do elenco"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cast solely according to generic ethnic labels",
              "nb": "Velg skuespillere utelukkende etter generelle etniske merkelapper",
              "fr": "Distribuer les rôles selon des étiquettes ethniques génériques",
              "pt": "Escolher atores apenas por rótulos étnicos genéricos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Community accounts describe open casting and mixed responses to representation. Test this approach in a new exercise: Invite local collaborators to review fictional roles and dialogue before casting.",
          "nb": "Lokalsamfunnets kilder beskriver åpen casting og ulike reaksjoner på representasjonen. Prøv denne tilnærmingen i en ny øvelse: Inviter lokale samarbeidspartnere til å gjennomgå fiktive roller og dialog før casting.",
          "fr": "Les sources communautaires décrivent un casting ouvert et des réactions diverses à la représentation. Tester cette approche dans un nouvel exercice : Inviter des collaborateurs locaux à revoir les rôles fictifs et le dialogue avant le casting.",
          "pt": "As fontes comunitárias descrevem elenco aberto e reações diversas à representação. Testar esta abordagem num novo exercício: Convidar colaboradores locais a rever papéis fictícios e diálogos antes do elenco."
        },
        "sourceIds": [
          "s4",
          "s8",
          "s9"
        ]
      },
      {
        "id": "torino-location",
        "area": "research",
        "prompt": {
          "en": "AFI documents the move from Minnesota to Detroit amid Michigan incentives. Which approach would you test in a new production exercise?",
          "nb": "AFI dokumenterer flyttingen fra Minnesota til Detroit i forbindelse med Michigans produksjonsinsentiver. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'AFI documente le déplacement du Minnesota à Detroit dans le contexte des aides du Michigan. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O AFI documenta a mudança de Minnesota para Detroit no contexto de incentivos de Michigan. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare location savings with changes to the social and architectural context",
              "nb": "Sammenlign stedsbesparelser med endringer i sosial og arkitektonisk kontekst",
              "fr": "Comparer les économies aux changements du contexte social et architectural",
              "pt": "Comparar economias com mudanças no contexto social e arquitetónico"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Move the setting without checking local screenplay references",
              "nb": "Flytt handlingen uten å kontrollere manusets lokale referanser",
              "fr": "Déplacer le récit sans vérifier les références locales du scénario",
              "pt": "Mudar o cenário sem verificar referências locais do argumento"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "AFI documents the move from Minnesota to Detroit amid Michigan incentives. Test this approach in a new exercise: Compare location savings with changes to the social and architectural context.",
          "nb": "AFI dokumenterer flyttingen fra Minnesota til Detroit i forbindelse med Michigans produksjonsinsentiver. Prøv denne tilnærmingen i en ny øvelse: Sammenlign stedsbesparelser med endringer i sosial og arkitektonisk kontekst.",
          "fr": "L'AFI documente le déplacement du Minnesota à Detroit dans le contexte des aides du Michigan. Tester cette approche dans un nouvel exercice : Comparer les économies aux changements du contexte social et architectural.",
          "pt": "O AFI documenta a mudança de Minnesota para Detroit no contexto de incentivos de Michigan. Testar esta abordagem num novo exercício: Comparar economias com mudanças no contexto social e arquitetónico."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "torino-performance",
        "area": "camera",
        "prompt": {
          "en": "Eastwood describes limited repetition and early rolling cameras to retain fresh performances. Which approach would you test in a new production exercise?",
          "nb": "Eastwood beskriver begrenset gjentakelse og tidlig kamerastart for å bevare spontanitet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Eastwood décrit peu de répétitions et un démarrage précoce de la caméra pour préserver la fraîcheur du jeu. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Eastwood descreve pouca repetição e início precoce da gravação para preservar espontaneidade. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Require identical gestures in every take regardless of performance",
              "nb": "Krev identiske bevegelser i alle tagninger uansett skuespill",
              "fr": "Exiger les mêmes gestes à chaque prise quel que soit le jeu",
              "pt": "Exigir gestos idênticos em cada tomada independentemente da atuação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change camera settings arbitrarily without checking continuity",
              "nb": "Endre kamerainnstillinger vilkårlig uten å sjekke kontinuitet",
              "fr": "Modifier arbitrairement les réglages sans vérifier la continuité",
              "pt": "Alterar parâmetros arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prepare framing and sound, then compare consented early and later takes",
              "nb": "Forbered utsnitt og lyd, og sammenlign avtalte tidlige og senere tagninger",
              "fr": "Préparer cadre et son puis comparer premières prises consenties et prises suivantes",
              "pt": "Preparar quadro e som e comparar primeiras tomadas consentidas e posteriores"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eastwood describes limited repetition and early rolling cameras to retain fresh performances. Test this approach in a new exercise: Prepare framing and sound, then compare consented early and later takes.",
          "nb": "Eastwood beskriver begrenset gjentakelse og tidlig kamerastart for å bevare spontanitet. Prøv denne tilnærmingen i en ny øvelse: Forbered utsnitt og lyd, og sammenlign avtalte tidlige og senere tagninger.",
          "fr": "Eastwood décrit peu de répétitions et un démarrage précoce de la caméra pour préserver la fraîcheur du jeu. Tester cette approche dans un nouvel exercice : Préparer cadre et son puis comparer premières prises consenties et prises suivantes.",
          "pt": "Eastwood descreve pouca repetição e início precoce da gravação para preservar espontaneidade. Testar esta abordagem num novo exercício: Preparar quadro e som e comparar primeiras tomadas consentidas e posteriores."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_forrest_gump_1994",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Archival compositing, direct editing and costume continuity",
      "nb": "Arkivkompositering, direkte klipping og kostymekontinuitet",
      "fr": "Compositing d'archives, montage direct et continuité des costumes",
      "pt": "Composição de arquivos, montagem direta e continuidade de figurinos"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Forrest Gump",
        "publisher": "AFI Catalog of Feature Films",
        "url": "https://catalog.afi.com/Film/55201-FORREST-GUMP"
      },
      {
        "id": "s1",
        "title": "Forrest Gump",
        "publisher": "Library of Congress",
        "url": "https://www.loc.gov/item/94515714/"
      },
      {
        "id": "s5",
        "title": "About Schmidt: The Legendary Editor of Back to the Future Revisits His Past",
        "publisher": "CineMontage",
        "url": "https://cinemontage.org/schmidt-legendary-editor-back-future-revisits-past/"
      },
      {
        "id": "s7",
        "title": "Forrest Gump's Production Designer Breaks Down Lt. Dan's First Scene",
        "publisher": "Vanity Fair",
        "url": "https://www.vanityfair.com/video/watch/forrest-gump-s-production-designer-breaks-down-the-vietnam-scene"
      },
      {
        "id": "s8",
        "title": "Well, at Least There Was Consistency",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-1994-07-07-ls-12639-story.html"
      },
      {
        "id": "s9",
        "title": "Forrest Gump Q&A with Screenwriter Eric Roth",
        "publisher": "American Cinema Editors",
        "url": "https://americancinemaeditors.org/event/forrest-gump-qa-with-screenwriter-eric-roth-zoom-event/"
      }
    ],
    "questions": [
      {
        "id": "gump-archive",
        "area": "research",
        "prompt": {
          "en": "The production history documents archival composites and historical visual research. Which approach would you test in a new production exercise?",
          "nb": "Produksjonshistorien dokumenterer arkivkompositering og historisk bilderecherche. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'histoire de production documente les composites d'archives et la recherche visuelle historique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A história de produção documenta composições de arquivo e pesquisa visual histórica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build a rights-cleared reference archive and label fictional alterations",
              "nb": "Bygg et rettighetsklarert referansearkiv og merk fiktive endringer",
              "fr": "Créer des archives autorisées et signaler les modifications fictives",
              "pt": "Criar arquivos autorizados e identificar alterações fictícias"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present altered footage as an unmodified historical record",
              "nb": "Presenter endrede opptak som uendret historisk dokumentasjon",
              "fr": "Présenter des archives modifiées comme documents historiques intacts",
              "pt": "Apresentar arquivos alterados como registos históricos intactos"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production history documents archival composites and historical visual research. Test this approach in a new exercise: Build a rights-cleared reference archive and label fictional alterations.",
          "nb": "Produksjonshistorien dokumenterer arkivkompositering og historisk bilderecherche. Prøv denne tilnærmingen i en ny øvelse: Bygg et rettighetsklarert referansearkiv og merk fiktive endringer.",
          "fr": "L'histoire de production documente les composites d'archives et la recherche visuelle historique. Tester cette approche dans un nouvel exercice : Créer des archives autorisées et signaler les modifications fictives.",
          "pt": "A história de produção documenta composições de arquivo e pesquisa visual histórica. Testar esta abordagem num novo exercício: Criar arquivos autorizados e identificar alterações fictícias."
        },
        "sourceIds": [
          "s0",
          "s1",
          "s7"
        ]
      },
      {
        "id": "gump-edit",
        "area": "editing",
        "prompt": {
          "en": "Schmidt describes avoiding overcutting and false emotional emphasis. Which approach would you test in a new production exercise?",
          "nb": "Schmidt beskriver å unngå overklipping og kunstig emosjonell fremheving. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Schmidt décrit son refus du surmontage et de l'accentuation émotionnelle artificielle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Schmidt descreve evitar cortes excessivos e ênfase emocional artificial. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every edit by fixed duration regardless of narrative meaning",
              "nb": "Bestem alle klipp etter fast varighet uansett fortellermessig mening",
              "fr": "Déterminer chaque coupe par durée fixe quel que soit le sens narratif",
              "pt": "Determinar cada corte por duração fixa independentemente do sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a direct character-led cut with a more emphatic montage",
              "nb": "Sammenlign et direkte karakterstyrt klipp med en mer pågående montasje",
              "fr": "Comparer un montage direct centré sur le personnage à un montage emphatique",
              "pt": "Comparar montagem direta centrada na personagem com montagem enfática"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Add a reaction insert to every line regardless of dramatic need",
              "nb": "Legg inn et reaksjonsbilde på hver replikk uansett dramatisk behov",
              "fr": "Ajouter une réaction à chaque réplique quel que soit le besoin dramatique",
              "pt": "Adicionar reação a cada fala independentemente da necessidade dramática"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Schmidt describes avoiding overcutting and false emotional emphasis. Test this approach in a new exercise: Compare a direct character-led cut with a more emphatic montage.",
          "nb": "Schmidt beskriver å unngå overklipping og kunstig emosjonell fremheving. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et direkte karakterstyrt klipp med en mer pågående montasje.",
          "fr": "Schmidt décrit son refus du surmontage et de l'accentuation émotionnelle artificielle. Tester cette approche dans un nouvel exercice : Comparer un montage direct centré sur le personnage à un montage emphatique.",
          "pt": "Schmidt descreve evitar cortes excessivos e ênfase emocional artificial. Testar esta abordagem num novo exercício: Comparar montagem direta centrada na personagem com montagem enfática."
        },
        "sourceIds": [
          "s5",
          "s9"
        ]
      },
      {
        "id": "gump-costume",
        "area": "research",
        "prompt": {
          "en": "The costume account documents repeated clothing motifs across decades. Which approach would you test in a new production exercise?",
          "nb": "Kostymeartikkelen dokumenterer gjentatte klesmotiver gjennom flere tiår. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'article sur les costumes documente des motifs vestimentaires récurrents au fil des décennies. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O artigo de figurinos documenta motivos de vestuário recorrentes ao longo das décadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace the character's entire visual identity in each decade",
              "nb": "Erstatt karakterens visuelle identitet i hvert tiår",
              "fr": "Remplacer toute l'identité visuelle du personnage à chaque décennie",
              "pt": "Substituir toda identidade visual da personagem em cada década"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create a wardrobe timeline preserving selected character motifs",
              "nb": "Lag en kostymetidslinje som bevarer utvalgte karaktermotiver",
              "fr": "Créer une chronologie des costumes conservant certains motifs du personnage",
              "pt": "Criar cronologia de figurinos preservando motivos selecionados da personagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The costume account documents repeated clothing motifs across decades. Test this approach in a new exercise: Create a wardrobe timeline preserving selected character motifs.",
          "nb": "Kostymeartikkelen dokumenterer gjentatte klesmotiver gjennom flere tiår. Prøv denne tilnærmingen i en ny øvelse: Lag en kostymetidslinje som bevarer utvalgte karaktermotiver.",
          "fr": "L'article sur les costumes documente des motifs vestimentaires récurrents au fil des décennies. Tester cette approche dans un nouvel exercice : Créer une chronologie des costumes conservant certains motifs du personnage.",
          "pt": "O artigo de figurinos documenta motivos de vestuário recorrentes ao longo das décadas. Testar esta abordagem num novo exercício: Criar cronologia de figurinos preservando motivos selecionados da personagem."
        },
        "sourceIds": [
          "s0",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_leaving_las_vegas_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Small crews, Super 16 and jazz-informed scoring",
      "nb": "Små filmteam, Super 16 og jazzpreget filmmusikk",
      "fr": "Petites équipes, Super 16 et musique inspirée du jazz",
      "pt": "Equipas pequenas, Super 16 e música inspirada no jazz"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Mike Figgis looks back on Leaving Las Vegas: ‘My credit rating had gone down a lot. I was known as a troublemaker’",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/interviews/mike-figgis-leaving-las-vegas-nicolas-cage"
      },
      {
        "id": "s1",
        "title": "Visual History with Mike Figgis",
        "publisher": "Directors Guild of America",
        "url": "https://www.dga.org/Craft/VisualHistory/Interviews/Mike-Figgis"
      },
      {
        "id": "s2",
        "title": "Mike Figgis webchat – your questions answered on Nicolas Cage, rule breaking and guilty pleasures",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/books/live/2017/jun/16/mike-figgis-webchat-post-your-questions-now"
      },
      {
        "id": "s3",
        "title": "Mike Figgis by Bette Gordon",
        "publisher": "BOMB Magazine",
        "url": "https://bombmagazine.org/articles/1996/01/01/mike-figgis/"
      },
      {
        "id": "s4",
        "title": "Leaving Las Vegas (1995)",
        "publisher": "Turner Classic Movies",
        "url": "https://www.tcm.com/articles/021190/leaving-las-vegas-1995"
      },
      {
        "id": "s8",
        "title": "Cage relishes operatic role in tragic ‘Leaving Las Vegas’",
        "publisher": "RogerEbert.com",
        "url": "https://www.rogerebert.com/interviews/cage-relishes-operatic-role-in-tragic-leaving-las-vegas"
      }
    ],
    "questions": [
      {
        "id": "vegas-format",
        "area": "camera",
        "prompt": {
          "en": "Figgis describes Super 16 and a two-camera approach. Which approach would you test in a new production exercise?",
          "nb": "Figgis beskriver Super 16 og en tokameratilnærming. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Figgis décrit le Super 16 et une approche à deux caméras. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Figgis descreve Super 16 e uma abordagem de duas câmaras. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test lightweight cameras for intimacy, matching exposure and grain",
              "nb": "Test lette kameraer for nærhet, med samsvarende eksponering og korn",
              "fr": "Tester des caméras légères pour l'intimité en harmonisant exposition et grain",
              "pt": "Testar câmaras leves para intimidade harmonizando exposição e grão"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select mismatched camera looks without testing continuity",
              "nb": "Velg ulike kamerauttrykk uten å teste kontinuiteten",
              "fr": "Choisir des rendus incompatibles sans tester la continuité",
              "pt": "Escolher visuais incompatíveis sem testar continuidade"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change camera settings arbitrarily without checking continuity",
              "nb": "Endre kamerainnstillinger vilkårlig uten å sjekke kontinuitet",
              "fr": "Modifier arbitrairement les réglages sans vérifier la continuité",
              "pt": "Alterar parâmetros arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Figgis describes Super 16 and a two-camera approach. Test this approach in a new exercise: Test lightweight cameras for intimacy, matching exposure and grain.",
          "nb": "Figgis beskriver Super 16 og en tokameratilnærming. Prøv denne tilnærmingen i en ny øvelse: Test lette kameraer for nærhet, med samsvarende eksponering og korn.",
          "fr": "Figgis décrit le Super 16 et une approche à deux caméras. Tester cette approche dans un nouvel exercice : Tester des caméras légères pour l'intimité en harmonisant exposition et grain.",
          "pt": "Figgis descreve Super 16 e uma abordagem de duas câmaras. Testar esta abordagem num novo exercício: Testar câmaras leves para intimidade harmonizando exposição e grão."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s8"
        ]
      },
      {
        "id": "vegas-budget",
        "area": "research",
        "prompt": {
          "en": "The sources describe a compressed independent schedule and small crew. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver en komprimert uavhengig opptaksplan og lite team. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un calendrier indépendant condensé et une petite équipe. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem calendário independente condensado e equipa pequena. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prioritize scenes and budget realistic permissions and working hours",
              "nb": "Prioriter scener og budsjetter realistisk for tillatelser og arbeidstid",
              "fr": "Prioriser les scènes et prévoir des autorisations et horaires réalistes",
              "pt": "Priorizar cenas e prever autorizações e horários realistas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Eliminate all scheduling contingencies to fit more locations",
              "nb": "Fjern alle tidsreserver for å få plass til flere opptakssteder",
              "fr": "Supprimer toutes les marges du calendrier pour ajouter des lieux",
              "pt": "Eliminar todas as margens do calendário para incluir mais locais"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a compressed independent schedule and small crew. Test this approach in a new exercise: Prioritize scenes and budget realistic permissions and working hours.",
          "nb": "Kildene beskriver en komprimert uavhengig opptaksplan og lite team. Prøv denne tilnærmingen i en ny øvelse: Prioriter scener og budsjetter realistisk for tillatelser og arbeidstid.",
          "fr": "Les sources décrivent un calendrier indépendant condensé et une petite équipe. Tester cette approche dans un nouvel exercice : Prioriser les scènes et prévoir des autorisations et horaires réalistes.",
          "pt": "As fontes descrevem calendário independente condensado e equipa pequena. Testar esta abordagem num novo exercício: Priorizar cenas e prever autorizações e horários realistas."
        },
        "sourceIds": [
          "s0",
          "s4"
        ]
      },
      {
        "id": "vegas-jazz",
        "area": "sound",
        "prompt": {
          "en": "Figgis describes composing and performing music as an emotional spine. Which approach would you test in a new production exercise?",
          "nb": "Figgis beskriver komposisjon og fremføring av musikk som emosjonell ryggrad. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Figgis évoque la composition et l'interprétation musicales comme colonne émotionnelle. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Figgis aborda composição e interpretação musical como eixo emocional. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the same full cue at identical volume in each scene",
              "nb": "Bruk samme komplette musikkinnslag på identisk volum i hver scene",
              "fr": "Utiliser le même morceau au même volume dans chaque scène",
              "pt": "Usar a mesma faixa no mesmo volume em cada cena"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Develop an original jazz-informed motif and vary it across character scenes",
              "nb": "Utvikle et originalt jazzpreget motiv og varier det mellom karakterscener",
              "fr": "Développer un motif original inspiré du jazz et le varier entre scènes",
              "pt": "Desenvolver motivo original inspirado no jazz e variá-lo entre cenas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Figgis describes composing and performing music as an emotional spine. Test this approach in a new exercise: Develop an original jazz-informed motif and vary it across character scenes.",
          "nb": "Figgis beskriver komposisjon og fremføring av musikk som emosjonell ryggrad. Prøv denne tilnærmingen i en ny øvelse: Utvikle et originalt jazzpreget motiv og varier det mellom karakterscener.",
          "fr": "Figgis évoque la composition et l'interprétation musicales comme colonne émotionnelle. Tester cette approche dans un nouvel exercice : Développer un motif original inspiré du jazz et le varier entre scènes.",
          "pt": "Figgis aborda composição e interpretação musical como eixo emocional. Testar esta abordagem num novo exercício: Desenvolver motivo original inspirado no jazz e variá-lo entre cenas."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_true_romance_1993",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Dialogue, costume and alternate release versions",
      "nb": "Dialog, kostymer og alternative visningsversjoner",
      "fr": "Dialogue, costumes et versions alternatives",
      "pt": "Diálogo, figurinos e versões alternativas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "True Romance",
        "publisher": "AFI Catalog of Feature Films",
        "url": "https://catalog.afi.com/Film/67013-TRUE-ROMANCE"
      },
      {
        "id": "s2",
        "title": "True Romance: how Tarantino makes every character count",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/true-romance-how-tarantino-makes-every-character-count"
      },
      {
        "id": "s3",
        "title": "10 great lovers-on-the-run films",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-lovers-run-films"
      },
      {
        "id": "s5",
        "title": "True Romance 4K Ultra HD",
        "publisher": "Arrow Films",
        "url": "https://www.arrowfilms.com/p/blu-ray/true-romance-4k-ultra-hd/13324924/"
      },
      {
        "id": "s6",
        "title": "BAFTA A Life in Pictures: Quentin Tarantino",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/media-centre/press-releases/bafta-a-life-in-pictures-quentin-tarantino/"
      },
      {
        "id": "s7",
        "title": "Patricia Arquette winners' press conference",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/media-centre/press-releases/patricia-arquette-winners-press-conference-interview-supporting-actress-ee/"
      },
      {
        "id": "s8",
        "title": "True Romance (Director's Cut)",
        "publisher": "British Board of Film Classification",
        "url": "https://www.bbfc.co.uk/release/true-romance-directors-cut-q29sbgvjdglvbjpwwc0xmdi2mzu0"
      }
    ],
    "questions": [
      {
        "id": "romance-dialogue",
        "area": "research",
        "prompt": {
          "en": "The sources emphasize concentrated dialogue scenes and collaborative performance. Which approach would you test in a new production exercise?",
          "nb": "Kildene fremhever konsentrerte dialogscener og samarbeid om skuespillet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources soulignent les scènes dialoguées concentrées et le jeu collaboratif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes destacam cenas dialogadas concentradas e atuação colaborativa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Workshop an original dialogue scene and test shifts in subtext",
              "nb": "Prøv en original dialogscene og test skifter i undertekst",
              "fr": "Travailler une scène dialoguée originale et tester les changements de sous-texte",
              "pt": "Ensaiar cena dialogada original e testar mudanças de subtexto"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace dialogue beats with unrelated spectacle",
              "nb": "Erstatt dialogens vendepunkter med urelatert spektakel",
              "fr": "Remplacer les temps du dialogue par du spectacle sans rapport",
              "pt": "Substituir momentos do diálogo por espetáculo sem relação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources emphasize concentrated dialogue scenes and collaborative performance. Test this approach in a new exercise: Workshop an original dialogue scene and test shifts in subtext.",
          "nb": "Kildene fremhever konsentrerte dialogscener og samarbeid om skuespillet. Prøv denne tilnærmingen i en ny øvelse: Prøv en original dialogscene og test skifter i undertekst.",
          "fr": "Les sources soulignent les scènes dialoguées concentrées et le jeu collaboratif. Tester cette approche dans un nouvel exercice : Travailler une scène dialoguée originale et tester les changements de sous-texte.",
          "pt": "As fontes destacam cenas dialogadas concentradas e atuação colaborativa. Testar esta abordagem num novo exercício: Ensaiar cena dialogada original e testar mudanças de subtexto."
        },
        "sourceIds": [
          "s2",
          "s6",
          "s7"
        ]
      },
      {
        "id": "romance-wardrobe",
        "area": "research",
        "prompt": {
          "en": "BFI identifies conspicuous costumes as part of the colorful style. Which approach would you test in a new production exercise?",
          "nb": "BFI identifiserer iøynefallende kostymer som del av den fargerike stilen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le BFI identifie les costumes voyants comme partie du style coloré. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O BFI identifica figurinos vistosos como parte do estilo colorido. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a fictional character's costume palette against contrasting locations",
              "nb": "Test en fiktiv karakters kostymepalett mot kontrasterende miljøer",
              "fr": "Tester la palette des costumes d'un personnage fictif dans des lieux contrastés",
              "pt": "Testar paleta de figurinos de personagem fictícia em locais contrastantes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assign costumes randomly without considering characterization",
              "nb": "Fordel kostymer tilfeldig uten å vurdere karaktertegning",
              "fr": "Attribuer les costumes au hasard sans considérer les personnages",
              "pt": "Atribuir figurinos ao acaso sem considerar caracterização"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "BFI identifies conspicuous costumes as part of the colorful style. Test this approach in a new exercise: Test a fictional character's costume palette against contrasting locations.",
          "nb": "BFI identifiserer iøynefallende kostymer som del av den fargerike stilen. Prøv denne tilnærmingen i en ny øvelse: Test en fiktiv karakters kostymepalett mot kontrasterende miljøer.",
          "fr": "Le BFI identifie les costumes voyants comme partie du style coloré. Tester cette approche dans un nouvel exercice : Tester la palette des costumes d'un personnage fictif dans des lieux contrastés.",
          "pt": "O BFI identifica figurinos vistosos como parte do estilo colorido. Testar esta abordagem num novo exercício: Testar paleta de figurinos de personagem fictícia em locais contrastantes."
        },
        "sourceIds": [
          "s3",
          "s5"
        ]
      },
      {
        "id": "romance-versions",
        "area": "editing",
        "prompt": {
          "en": "Release records distinguish theatrical and director's cuts. Which approach would you test in a new production exercise?",
          "nb": "Distribusjonsdokumenter skiller mellom kinoversjon og regissørversjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les documents de distribution distinguent version cinéma et montage du réalisateur. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os documentos de distribuição distinguem versão de cinema e montagem do realizador. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Overwrite earlier cuts without preserving their editorial history",
              "nb": "Overskriv tidligere klipp uten å bevare redigeringshistorikken",
              "fr": "Écraser les anciens montages sans conserver leur historique",
              "pt": "Sobrescrever montagens anteriores sem preservar histórico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every edit by fixed duration regardless of narrative meaning",
              "nb": "Bestem alle klipp etter fast varighet uansett fortellermessig mening",
              "fr": "Déterminer chaque coupe par durée fixe quel que soit le sens narratif",
              "pt": "Determinar cada corte por duração fixa independentemente do sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Keep a version log documenting editorial changes and intended audiences",
              "nb": "Før en versjonslogg over redaksjonelle endringer og tiltenkte målgrupper",
              "fr": "Tenir un registre des changements de montage et des publics visés",
              "pt": "Manter registo de mudanças de montagem e públicos previstos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Release records distinguish theatrical and director's cuts. Test this approach in a new exercise: Keep a version log documenting editorial changes and intended audiences.",
          "nb": "Distribusjonsdokumenter skiller mellom kinoversjon og regissørversjon. Prøv denne tilnærmingen i en ny øvelse: Før en versjonslogg over redaksjonelle endringer og tiltenkte målgrupper.",
          "fr": "Les documents de distribution distinguent version cinéma et montage du réalisateur. Tester cette approche dans un nouvel exercice : Tenir un registre des changements de montage et des publics visés.",
          "pt": "Os documentos de distribuição distinguem versão de cinema e montagem do realizador. Testar esta abordagem num novo exercício: Manter registo de mudanças de montagem e públicos previstos."
        },
        "sourceIds": [
          "s0",
          "s5",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_it_follows_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Wide framing, period ambiguity and electronic sound",
      "nb": "Bred komposisjon, tidsmessig tvetydighet og elektronisk lyd",
      "fr": "Cadre large, ambiguïté temporelle et son électronique",
      "pt": "Quadro largo, ambiguidade temporal e som eletrónico"
    },
    "sources": [
      {
        "id": "s1",
        "title": "We Didn't Have to Add Too Much Creepiness: It Follows DP Mike Gioulakis",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/93629-we-didnt-have-to-add-too-much-creepiness-it-follows-dp-mike-gioulakis/"
      },
      {
        "id": "s3",
        "title": "Interview: David Robert Mitchell on Making It Follows",
        "publisher": "Slant Magazine",
        "url": "https://www.slantmagazine.com/film/interview-david-robert-mitchell/"
      },
      {
        "id": "s4",
        "title": "Q&A: David Robert Mitchell on His Terrifying Youth-Horror Film It Follows",
        "publisher": "Fangoria",
        "url": "https://www.fangoria.com/qa-david-robert-mitchell-on-his-terrifying-youth-horror-film-it-follows/"
      },
      {
        "id": "s5",
        "title": "What Makes the New Horror Film It Follows So Damn Good",
        "publisher": "WIRED",
        "url": "https://www.wired.com/2015/03/it-follows-unholy-trinity/"
      },
      {
        "id": "s6",
        "title": "Interview with Rich Vreeland (Disasterpeace) on Restrictions",
        "publisher": "Designing Sound",
        "url": "https://designingsound.org/2015/10/12/interview-with-rich-vreeland-disasterpeace-on-restrictions/"
      },
      {
        "id": "s7",
        "title": "Music",
        "publisher": "Disasterpeace",
        "url": "https://disasterpeace.com/music"
      },
      {
        "id": "s8",
        "title": "Film of the Week: It Follows",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-it-follows"
      }
    ],
    "questions": [
      {
        "id": "follows-frame",
        "area": "camera",
        "prompt": {
          "en": "Gioulakis describes wide deep-focus framing and audience inspection of the image. Which approach would you test in a new production exercise?",
          "nb": "Gioulakis beskriver brede bilder med stor dybdeskarphet som publikum kan utforske. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Gioulakis décrit des cadres larges à grande profondeur de champ que le public explore. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Gioulakis descreve quadros largos com profundidade de campo que o público explora. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare deep and shallow focus in a neutral fictional street scene",
              "nb": "Sammenlign stor og liten dybdeskarphet i en nøytral fiktiv gatescene",
              "fr": "Comparer grandes et faibles profondeurs de champ dans une rue fictive neutre",
              "pt": "Comparar grandes e pequenas profundidades de campo numa rua fictícia neutra"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use only close-ups regardless of spatial relations",
              "nb": "Bruk bare nærbilder uavhengig av romlige relasjoner",
              "fr": "Utiliser uniquement des gros plans quels que soient les rapports spatiaux",
              "pt": "Usar apenas grandes planos independentemente das relações espaciais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change camera settings arbitrarily without checking continuity",
              "nb": "Endre kamerainnstillinger vilkårlig uten å sjekke kontinuitet",
              "fr": "Modifier arbitrairement les réglages sans vérifier la continuité",
              "pt": "Alterar parâmetros arbitrariamente sem verificar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Gioulakis describes wide deep-focus framing and audience inspection of the image. Test this approach in a new exercise: Compare deep and shallow focus in a neutral fictional street scene.",
          "nb": "Gioulakis beskriver brede bilder med stor dybdeskarphet som publikum kan utforske. Prøv denne tilnærmingen i en ny øvelse: Sammenlign stor og liten dybdeskarphet i en nøytral fiktiv gatescene.",
          "fr": "Gioulakis décrit des cadres larges à grande profondeur de champ que le public explore. Tester cette approche dans un nouvel exercice : Comparer grandes et faibles profondeurs de champ dans une rue fictive neutre.",
          "pt": "Gioulakis descreve quadros largos com profundidade de campo que o público explora. Testar esta abordagem num novo exercício: Comparar grandes e pequenas profundidades de campo numa rua fictícia neutra."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "follows-period",
        "area": "research",
        "prompt": {
          "en": "The design interview describes deliberately mixed-decade objects. Which approach would you test in a new production exercise?",
          "nb": "Scenografiintervjuet beskriver bevisst blanding av gjenstander fra ulike tiår. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'entretien décrit un mélange délibéré d'objets de différentes décennies. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A entrevista descreve mistura deliberada de objetos de diferentes décadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Design a prop board balancing familiar objects with ambiguous period cues",
              "nb": "Lag en rekvisitttavle som balanserer kjente gjenstander og tvetydige tidsmarkører",
              "fr": "Créer un tableau d'accessoires équilibrant objets familiers et indices temporels ambigus",
              "pt": "Criar painel de adereços equilibrando objetos familiares e sinais temporais ambíguos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Mix period props without any shared visual logic",
              "nb": "Bland perioderekvisitter uten felles visuelt system",
              "fr": "Mélanger les accessoires d'époque sans logique visuelle commune",
              "pt": "Misturar adereços de época sem lógica visual comum"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The design interview describes deliberately mixed-decade objects. Test this approach in a new exercise: Design a prop board balancing familiar objects with ambiguous period cues.",
          "nb": "Scenografiintervjuet beskriver bevisst blanding av gjenstander fra ulike tiår. Prøv denne tilnærmingen i en ny øvelse: Lag en rekvisitttavle som balanserer kjente gjenstander og tvetydige tidsmarkører.",
          "fr": "L'entretien décrit un mélange délibéré d'objets de différentes décennies. Tester cette approche dans un nouvel exercice : Créer un tableau d'accessoires équilibrant objets familiers et indices temporels ambigus.",
          "pt": "A entrevista descreve mistura deliberada de objetos de diferentes décadas. Testar esta abordagem num novo exercício: Criar painel de adereços equilibrando objetos familiares e sinais temporais ambíguos."
        },
        "sourceIds": [
          "s4",
          "s8"
        ]
      },
      {
        "id": "follows-synthesis",
        "area": "sound",
        "prompt": {
          "en": "Vreeland describes synthesis and rapid shifts between melody and texture. Which approach would you test in a new production exercise?",
          "nb": "Vreeland beskriver syntese og raske skifter mellom melodi og tekstur. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Vreeland décrit la synthèse et les transitions rapides entre mélodie et texture. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Vreeland descreve síntese e transições rápidas entre melodia e textura. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Maximize loudness throughout without preserving dynamics",
              "nb": "Maksimer lydstyrken hele veien uten å bevare dynamikken",
              "fr": "Maximiser le volume partout sans préserver la dynamique",
              "pt": "Maximizar volume em toda a sequência sem preservar dinâmica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prototype original synth textures at varied intensity against a neutral scene",
              "nb": "Lag originale synthesizerteksturer med ulik intensitet til en nøytral scene",
              "fr": "Prototyper des textures originales de synthèse à différentes intensités sur une scène neutre",
              "pt": "Prototipar texturas originais de sintetizador em intensidades variadas numa cena neutra"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vreeland describes synthesis and rapid shifts between melody and texture. Test this approach in a new exercise: Prototype original synth textures at varied intensity against a neutral scene.",
          "nb": "Vreeland beskriver syntese og raske skifter mellom melodi og tekstur. Prøv denne tilnærmingen i en ny øvelse: Lag originale synthesizerteksturer med ulik intensitet til en nøytral scene.",
          "fr": "Vreeland décrit la synthèse et les transitions rapides entre mélodie et texture. Tester cette approche dans un nouvel exercice : Prototyper des textures originales de synthèse à différentes intensités sur une scène neutre.",
          "pt": "Vreeland descreve síntese e transições rápidas entre melodia e textura. Testar esta abordagem num novo exercício: Prototipar texturas originais de sintetizador em intensidades variadas numa cena neutra."
        },
        "sourceIds": [
          "s5",
          "s6",
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_manchester_by_the_sea_2016",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Regional design, memory editing and local ambience",
      "nb": "Regional scenografi, minneklipping og lokal miljølyd",
      "fr": "Décors régionaux, montage des souvenirs et ambiances locales",
      "pt": "Cenografia regional, montagem de memórias e ambientes locais"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Behind the Scenes of Manchester by the Sea",
        "publisher": "Architectural Digest",
        "url": "https://www.architecturaldigest.com/story/manchester-by-the-sea-filming-locations"
      },
      {
        "id": "s1",
        "title": "Making Kenneth Lonergan Cry: Manchester by the Sea Editor Jennifer Lame on Cutting Sadness (and Humor!)",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/manchester-by-the-sea-jennifer-lame-interview/"
      },
      {
        "id": "s2",
        "title": "Manchester by the Sea Director Kenneth Lonergan: I Loved Yelling at Casey Affleck",
        "publisher": "TheWrap",
        "url": "https://www.thewrap.com/manchester-by-the-sea-kenneth-lonergan-interview-casey-affleck/"
      },
      {
        "id": "s3",
        "title": "Sonic Soul: Talking to Manchester by the Sea’s Sound Designer",
        "publisher": "Motion Picture Association",
        "url": "https://www.motionpictures.org/2016/11/sonic-soul-talking-manchester-seas-sound-designer/"
      },
      {
        "id": "s5",
        "title": "Interview: Kenneth Lonergan on Manchester by the Sea",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-kenneth-lonergan-manchester-by-the-sea/"
      },
      {
        "id": "s10",
        "title": "Kenneth Lonergan's Devastating, Liberating Manchester by the Sea",
        "publisher": "The New Yorker",
        "url": "https://www.newyorker.com/culture/richard-brody/kenneth-lonergans-devastating-liberating-manchester-by-the-sea"
      }
    ],
    "questions": [
      {
        "id": "manchester-design",
        "area": "research",
        "prompt": {
          "en": "De Jong describes months of research into the Cape Ann setting. Which approach would you test in a new production exercise?",
          "nb": "De Jong beskriver flere måneders research i miljøet på Cape Ann. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "De Jong décrit des mois de recherche dans le milieu de Cape Ann. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "De Jong descreve meses de pesquisa no ambiente de Cape Ann. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Document local materials and routines with permission before designing sets",
              "nb": "Dokumenter lokale materialer og rutiner med tillatelse før sett utformes",
              "fr": "Documenter matériaux et routines locales avec autorisation avant de concevoir les décors",
              "pt": "Documentar materiais e rotinas locais com autorização antes de desenhar cenários"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "De Jong describes months of research into the Cape Ann setting. Test this approach in a new exercise: Document local materials and routines with permission before designing sets.",
          "nb": "De Jong beskriver flere måneders research i miljøet på Cape Ann. Prøv denne tilnærmingen i en ny øvelse: Dokumenter lokale materialer og rutiner med tillatelse før sett utformes.",
          "fr": "De Jong décrit des mois de recherche dans le milieu de Cape Ann. Tester cette approche dans un nouvel exercice : Documenter matériaux et routines locales avec autorisation avant de concevoir les décors.",
          "pt": "De Jong descreve meses de pesquisa no ambiente de Cape Ann. Testar esta abordagem num novo exercício: Documentar materiais e rotinas locais com autorização antes de desenhar cenários."
        },
        "sourceIds": [
          "s0",
          "s10"
        ]
      },
      {
        "id": "manchester-memory",
        "area": "editing",
        "prompt": {
          "en": "Lame describes moving flashbacks while preserving chronology and avoiding visual markers. Which approach would you test in a new production exercise?",
          "nb": "Lame beskriver flytting av tilbakeblikk med bevart kronologi og uten visuelle markører. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lame décrit le déplacement de flashbacks en conservant la chronologie sans marqueurs visuels. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Lame descreve deslocar flashbacks mantendo cronologia sem marcadores visuais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every edit by fixed duration regardless of narrative meaning",
              "nb": "Bestem alle klipp etter fast varighet uansett fortellermessig mening",
              "fr": "Déterminer chaque coupe par durée fixe quel que soit le sens narratif",
              "pt": "Determinar cada corte por duração fixa independentemente do sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test two placements of an original memory while tracking audience understanding",
              "nb": "Test to plasseringer av et originalt minne og følg publikums forståelse",
              "fr": "Tester deux placements d'un souvenir original en suivant la compréhension du public",
              "pt": "Testar duas posições de memória original acompanhando compreensão do público"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly before reviewing the complete scene",
              "nb": "Lås første sammenklipp før hele scenen gjennomgås",
              "fr": "Verrouiller le premier assemblage avant de revoir toute la scène",
              "pt": "Bloquear a primeira montagem antes de rever toda a cena"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Lame describes moving flashbacks while preserving chronology and avoiding visual markers. Test this approach in a new exercise: Test two placements of an original memory while tracking audience understanding.",
          "nb": "Lame beskriver flytting av tilbakeblikk med bevart kronologi og uten visuelle markører. Prøv denne tilnærmingen i en ny øvelse: Test to plasseringer av et originalt minne og følg publikums forståelse.",
          "fr": "Lame décrit le déplacement de flashbacks en conservant la chronologie sans marqueurs visuels. Tester cette approche dans un nouvel exercice : Tester deux placements d'un souvenir original en suivant la compréhension du public.",
          "pt": "Lame descreve deslocar flashbacks mantendo cronologia sem marcadores visuais. Testar esta abordagem num novo exercício: Testar duas posições de memória original acompanhando compreensão do público."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "manchester-ambience",
        "area": "sound",
        "prompt": {
          "en": "Ribicoff documents regional recordings supporting dialogue and performance. Which approach would you test in a new production exercise?",
          "nb": "Ribicoff dokumenterer regionale lydopptak som støtter dialog og skuespill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ribicoff documente les enregistrements régionaux au service du dialogue et du jeu. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ribicoff documenta gravações regionais ao serviço do diálogo e da atuação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their relation to character and image",
              "nb": "Velg lyder uten å vurdere forholdet til karakter og bilde",
              "fr": "Choisir les sons sans considérer leur rapport au personnage et à l'image",
              "pt": "Escolher sons sem considerar relação com personagem e imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Record permitted local ambience and compare its balance with original dialogue",
              "nb": "Ta opp tillatt lokal miljølyd og sammenlign balansen med original dialog",
              "fr": "Enregistrer des ambiances locales autorisées et comparer leur équilibre avec un dialogue original",
              "pt": "Gravar ambientes locais autorizados e comparar equilíbrio com diálogo original"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ribicoff documents regional recordings supporting dialogue and performance. Test this approach in a new exercise: Record permitted local ambience and compare its balance with original dialogue.",
          "nb": "Ribicoff dokumenterer regionale lydopptak som støtter dialog og skuespill. Prøv denne tilnærmingen i en ny øvelse: Ta opp tillatt lokal miljølyd og sammenlign balansen med original dialog.",
          "fr": "Ribicoff documente les enregistrements régionaux au service du dialogue et du jeu. Tester cette approche dans un nouvel exercice : Enregistrer des ambiances locales autorisées et comparer leur équilibre avec un dialogue original.",
          "pt": "Ribicoff documenta gravações regionais ao serviço do diálogo e da atuação. Testar esta abordagem num novo exercício: Gravar ambientes locais autorizados e comparar equilíbrio com diálogo original."
        },
        "sourceIds": [
          "s3",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_my_skinny_sister_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Child-centred viewpoint, paired casting and responsible production",
      "nb": "Barnesentrert perspektiv, parcasting og ansvarlig produksjon",
      "fr": "Point de vue enfantin, casting en duo et production responsable",
      "pt": "Ponto de vista infantil, elenco em pares e produção responsável"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Sanna Lenken • Director",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/290053/"
      },
      {
        "id": "s1",
        "title": "Talking with Swedish Director Sanna Lenken About Girlhood, Eating Disorders, and Her New Film",
        "publisher": "VICE",
        "url": "https://www.vice.com/en/article/my-skinny-sister-interview-119/"
      },
      {
        "id": "s2",
        "title": "My Skinny Sister",
        "publisher": "Story",
        "url": "https://story.se/film/my-skinny-sister/"
      },
      {
        "id": "s6",
        "title": "Kritikerna lovordar Sanna Lenkens Min lilla syster",
        "publisher": "Film i Väst",
        "url": "https://filmivast.se/nyheter-press/nyheter/kritikerna-hyllar-sanna-lenkens-min-lilla-syster"
      },
      {
        "id": "s8",
        "title": "En samtale med regissør Sanna Lenken og Amy Deasismont om Min lille søster",
        "publisher": "Montages",
        "url": "https://montages.no/2015/09/en-samtale-med-regissor-sanna-lenken-og-amy-deasismont-om-min-lille-soster/"
      },
      {
        "id": "s9",
        "title": "Generation 2015: 16 Feature Films for Children and Young People",
        "publisher": "Berlin International Film Festival",
        "url": "https://www.berlinale.de/media/download/presse/pressemitteilungen/65_berlinale/42_pressrelease_generation_14_1_15.pdf"
      }
    ],
    "questions": [
      {
        "id": "skinny-viewpoint",
        "area": "research",
        "prompt": {
          "en": "Lenken describes shifting the story to the younger sister's perspective. Which approach would you test in a new production exercise?",
          "nb": "Lenken beskriver hvordan fortellingen ble flyttet til den yngre søsterens perspektiv. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lenken décrit le déplacement du récit vers le point de vue de la sœur cadette. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Lenken descreve a mudança da narrativa para o ponto de vista da irmã mais nova. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Write a fictional family scene through what a younger sibling notices without sensationalizing illness",
              "nb": "Skriv en fiktiv familiescene gjennom det et yngre søsken merker uten å sensasjonalisere sykdom",
              "fr": "Écrire une scène familiale fictive selon ce que remarque un jeune enfant sans sensationnaliser la maladie",
              "pt": "Escrever cena familiar fictícia pelo que um irmão mais novo percebe sem sensacionalizar doença"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Lenken describes shifting the story to the younger sister's perspective. Test this approach in a new exercise: Write a fictional family scene through what a younger sibling notices without sensationalizing illness.",
          "nb": "Lenken beskriver hvordan fortellingen ble flyttet til den yngre søsterens perspektiv. Prøv denne tilnærmingen i en ny øvelse: Skriv en fiktiv familiescene gjennom det et yngre søsken merker uten å sensasjonalisere sykdom.",
          "fr": "Lenken décrit le déplacement du récit vers le point de vue de la sœur cadette. Tester cette approche dans un nouvel exercice : Écrire une scène familiale fictive selon ce que remarque un jeune enfant sans sensationnaliser la maladie.",
          "pt": "Lenken descreve a mudança da narrativa para o ponto de vista da irmã mais nova. Testar esta abordagem num novo exercício: Escrever cena familiar fictícia pelo que um irmão mais novo percebe sem sensacionalizar doença."
        },
        "sourceIds": [
          "s0",
          "s1",
          "s8"
        ]
      },
      {
        "id": "skinny-chemistry",
        "area": "research",
        "prompt": {
          "en": "The director describes paired casting and family improvisation. Which approach would you test in a new production exercise?",
          "nb": "Regissøren beskriver parcasting og familieimprovisasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La réalisatrice décrit le casting en duo et l'improvisation familiale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A realizadora descreve elenco em pares e improvisação familiar. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use age-appropriate consented workshops to assess trust and chemistry",
              "nb": "Bruk alderstilpassede prøver med samtykke for å vurdere tillit og kjemi",
              "fr": "Utiliser des ateliers adaptés à l'âge et consentis pour évaluer confiance et entente",
              "pt": "Usar oficinas adequadas à idade e consentidas para avaliar confiança e sintonia"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The director describes paired casting and family improvisation. Test this approach in a new exercise: Use age-appropriate consented workshops to assess trust and chemistry.",
          "nb": "Regissøren beskriver parcasting og familieimprovisasjon. Prøv denne tilnærmingen i en ny øvelse: Bruk alderstilpassede prøver med samtykke for å vurdere tillit og kjemi.",
          "fr": "La réalisatrice décrit le casting en duo et l'improvisation familiale. Tester cette approche dans un nouvel exercice : Utiliser des ateliers adaptés à l'âge et consentis pour évaluer confiance et entente.",
          "pt": "A realizadora descreve elenco em pares e improvisação familiar. Testar esta abordagem num novo exercício: Usar oficinas adequadas à idade e consentidas para avaliar confiança e sintonia."
        },
        "sourceIds": [
          "s0",
          "s6"
        ]
      },
      {
        "id": "skinny-schedule",
        "area": "research",
        "prompt": {
          "en": "The interview documents limits on child performers' working days. Which approach would you test in a new production exercise?",
          "nb": "Intervjuet dokumenterer begrensninger på barneskuespillernes arbeidsdager. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'entretien documente les limites des journées de travail des enfants acteurs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A entrevista documenta limites das jornadas de trabalho dos atores infantis. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a safeguarding-led schedule with breaks, guardians and applicable legal requirements",
              "nb": "Lag en trygghetsstyrt opptaksplan med pauser, foresatte og gjeldende lovkrav",
              "fr": "Construire un planning protecteur avec pauses, responsables légaux et règles applicables",
              "pt": "Construir calendário protetor com pausas, responsáveis legais e normas aplicáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The interview documents limits on child performers' working days. Test this approach in a new exercise: Build a safeguarding-led schedule with breaks, guardians and applicable legal requirements.",
          "nb": "Intervjuet dokumenterer begrensninger på barneskuespillernes arbeidsdager. Prøv denne tilnærmingen i en ny øvelse: Lag en trygghetsstyrt opptaksplan med pauser, foresatte og gjeldende lovkrav.",
          "fr": "L'entretien documente les limites des journées de travail des enfants acteurs. Tester cette approche dans un nouvel exercice : Construire un planning protecteur avec pauses, responsables légaux et règles applicables.",
          "pt": "A entrevista documenta limites das jornadas de trabalho dos atores infantis. Testar esta abordagem num novo exercício: Construir calendário protetor com pausas, responsáveis legais e normas aplicáveis."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_savages_2007",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Fictionalized family history, contrasting geography and responsive photography",
      "nb": "Fiksjonalisert familiehistorie, geografisk kontrast og responsivt filmfoto",
      "fr": "Histoire familiale fictionnalisée, contraste géographique et photographie réactive",
      "pt": "História familiar ficcionalizada, contraste geográfico e fotografia responsiva"
    },
    "sources": [
      {
        "id": "s1",
        "title": "The Savages",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/55184-THE-SAVAGES"
      },
      {
        "id": "s3",
        "title": "Sundance Interview: RT Talks With The Savages' Tamara Jenkins",
        "publisher": "Rotten Tomatoes",
        "url": "https://editorial.rottentomatoes.com/article/sundance-interview-rt-talks-with-the-savages-tamara-jenkins/"
      },
      {
        "id": "s4",
        "title": "The Savages – Tamara Jenkins interview",
        "publisher": "IndieLondon",
        "url": "https://www.indielondon.co.uk/Film-Review/the-savages-tamara-jenkins-interview"
      },
      {
        "id": "s5",
        "title": "The Savages",
        "publisher": "Santa Barbara International Film Festival",
        "url": "https://sbiff.org/the-savages/"
      },
      {
        "id": "s7",
        "title": "Mott Hupfel III Integrates the Camera into the Scene for The Savages",
        "publisher": "ICG Magazine",
        "url": "https://icgmagazine.com/2007/dec/dec07.html"
      },
      {
        "id": "s8",
        "title": "The Savages",
        "publisher": "Irish Film Institute",
        "url": "https://ifi.ie/film/the-savages/"
      },
      {
        "id": "s9",
        "title": "Tamara Jenkins, Laughing with The Savages",
        "publisher": "Fresh Air",
        "url": "https://www.tpr.org/2007-11-27/tamara-jenkins-laughing-with-the-savages"
      }
    ],
    "questions": [
      {
        "id": "savages-adapt",
        "area": "research",
        "prompt": {
          "en": "Jenkins describes transforming personal experience into fictional family situations. Which approach would you test in a new production exercise?",
          "nb": "Jenkins beskriver omforming av personlig erfaring til fiktive familiesituasjoner. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jenkins décrit la transformation d'expériences personnelles en situations familiales fictives. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Jenkins descreve transformar experiências pessoais em situações familiares fictícias. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Develop fictional composite characters while protecting private family details",
              "nb": "Utvikle sammensatte fiktive karakterer samtidig som private familieopplysninger beskyttes",
              "fr": "Développer des personnages composites fictifs en protégeant les détails familiaux privés",
              "pt": "Desenvolver personagens compostas fictícias protegendo detalhes familiares privados"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jenkins describes transforming personal experience into fictional family situations. Test this approach in a new exercise: Develop fictional composite characters while protecting private family details.",
          "nb": "Jenkins beskriver omforming av personlig erfaring til fiktive familiesituasjoner. Prøv denne tilnærmingen i en ny øvelse: Utvikle sammensatte fiktive karakterer samtidig som private familieopplysninger beskyttes.",
          "fr": "Jenkins décrit la transformation d'expériences personnelles en situations familiales fictives. Tester cette approche dans un nouvel exercice : Développer des personnages composites fictifs en protégeant les détails familiaux privés.",
          "pt": "Jenkins descreve transformar experiências pessoais em situações familiares fictícias. Testar esta abordagem num novo exercício: Desenvolver personagens compostas fictícias protegendo detalhes familiares privados."
        },
        "sourceIds": [
          "s3",
          "s4",
          "s9"
        ]
      },
      {
        "id": "savages-geography",
        "area": "research",
        "prompt": {
          "en": "The production account describes contrast between three geographic settings. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsartikkelen beskriver kontrast mellom tre geografiske miljøer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le récit de production décrit le contraste entre trois lieux géographiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O relato de produção descreve contraste entre três ambientes geográficos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create contrasting location boards tied to each fictional character's routine",
              "nb": "Lag kontrasterende stedstavler knyttet til hver fiktiv karakters rutine",
              "fr": "Créer des planches de lieux contrastées liées au quotidien de chaque personnage fictif",
              "pt": "Criar painéis de locais contrastantes ligados à rotina de cada personagem fictícia"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production account describes contrast between three geographic settings. Test this approach in a new exercise: Create contrasting location boards tied to each fictional character's routine.",
          "nb": "Produksjonsartikkelen beskriver kontrast mellom tre geografiske miljøer. Prøv denne tilnærmingen i en ny øvelse: Lag kontrasterende stedstavler knyttet til hver fiktiv karakters rutine.",
          "fr": "Le récit de production décrit le contraste entre trois lieux géographiques. Tester cette approche dans un nouvel exercice : Créer des planches de lieux contrastées liées au quotidien de chaque personnage fictif.",
          "pt": "O relato de produção descreve contraste entre três ambientes geográficos. Testar esta abordagem num novo exercício: Criar painéis de locais contrastantes ligados à rotina de cada personagem fictícia."
        },
        "sourceIds": [
          "s1",
          "s5"
        ]
      },
      {
        "id": "savages-camera",
        "area": "camera",
        "prompt": {
          "en": "The cinematography account describes handheld work responsive to performances. Which approach would you test in a new production exercise?",
          "nb": "Filmfotoartikkelen beskriver håndholdt kamera som tilpasser seg skuespillet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'article décrit une caméra portée réagissant aux performances. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O artigo descreve câmara à mão responsiva às atuações. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Select a visual setup without comparing any test footage",
              "nb": "Velg bildeoppsett uten å sammenligne testopptak",
              "fr": "Choisir un dispositif visuel sans comparer les essais",
              "pt": "Escolher configuração visual sem comparar testes"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change camera settings arbitrarily without checking continuity",
              "nb": "Endre kamerainnstillinger vilkårlig uten å sjekke kontinuitet",
              "fr": "Modifier arbitrairement les réglages sans vérifier la continuité",
              "pt": "Alterar parâmetros arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test flexible camera rehearsal while preserving eyelines and actor space",
              "nb": "Test en fleksibel kameraprøve som bevarer blikkretninger og skuespillerrom",
              "fr": "Tester une répétition caméra souple en préservant regards et espace des acteurs",
              "pt": "Testar ensaio de câmara flexível preservando olhares e espaço dos atores"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The cinematography account describes handheld work responsive to performances. Test this approach in a new exercise: Test flexible camera rehearsal while preserving eyelines and actor space.",
          "nb": "Filmfotoartikkelen beskriver håndholdt kamera som tilpasser seg skuespillet. Prøv denne tilnærmingen i en ny øvelse: Test en fleksibel kameraprøve som bevarer blikkretninger og skuespillerrom.",
          "fr": "L'article décrit une caméra portée réagissant aux performances. Tester cette approche dans un nouvel exercice : Tester une répétition caméra souple en préservant regards et espace des acteurs.",
          "pt": "O artigo descreve câmara à mão responsiva às atuações. Testar esta abordagem num novo exercício: Testar ensaio de câmara flexível preservando olhares e espaço dos atores."
        },
        "sourceIds": [
          "s7",
          "s8"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_virgin_mountain_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Actor-specific writing, everyday routines and editorial endings",
      "nb": "Skuespillerspesifikt manus, hverdagsrutiner og klipping av avslutning",
      "fr": "Écriture pour un acteur, routines quotidiennes et montage de la fin",
      "pt": "Escrita para um ator, rotinas quotidianas e montagem do final"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Virgin Mountain",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/virgin-mountain/"
      },
      {
        "id": "s2",
        "title": "My films are like sitcoms, about characters in situations",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/my-films-are-sitcoms-about-characters-situations"
      },
      {
        "id": "s3",
        "title": "Interview med Dagur Kári: Film skal være en form for orgasme",
        "publisher": "Soundvenue",
        "url": "https://soundvenue.com/film/2016/07/interview-med-dagur-kari-film-skal-vaere-en-form-for-orgasme-209560"
      },
      {
        "id": "s4",
        "title": "Dagur Kári over Virgin Mountain",
        "publisher": "Filmkrant",
        "url": "https://filmkrant.nl/interview/dagur-kari-over-virgin-mountain/"
      },
      {
        "id": "s5",
        "title": "Interview mit Dagur Kari zu Virgin Mountain",
        "publisher": "epd Film",
        "url": "https://www.epd-film.de/meldungen/2015/interview-mit-dagur-kari-zu-virgin-mountain"
      },
      {
        "id": "s9",
        "title": "Virgin Mountain: tender and wickedly funny romcom from Iceland",
        "publisher": "Euronews",
        "url": "https://www.euronews.com/culture/2016/01/08/virgin-mountain-tender-and-wickedly-funny-romcom-from-iceland"
      }
    ],
    "questions": [
      {
        "id": "virgin-role",
        "area": "research",
        "prompt": {
          "en": "Kári describes writing specifically for Gunnar Jónsson. Which approach would you test in a new production exercise?",
          "nb": "Kári beskriver å skrive rollen spesielt for Gunnar Jónsson. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Kári décrit une écriture spécialement pour Gunnar Jónsson. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Kári descreve escrever especificamente para Gunnar Jónsson. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Collaborate with an actor on character gestures without stereotyping appearance",
              "nb": "Samarbeid med en skuespiller om karakterbevegelser uten å stereotypisere utseende",
              "fr": "Collaborer avec un acteur sur les gestes sans stéréotyper son apparence",
              "pt": "Colaborar com ator em gestos sem estereotipar aparência"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Kári describes writing specifically for Gunnar Jónsson. Test this approach in a new exercise: Collaborate with an actor on character gestures without stereotyping appearance.",
          "nb": "Kári beskriver å skrive rollen spesielt for Gunnar Jónsson. Prøv denne tilnærmingen i en ny øvelse: Samarbeid med en skuespiller om karakterbevegelser uten å stereotypisere utseende.",
          "fr": "Kári décrit une écriture spécialement pour Gunnar Jónsson. Tester cette approche dans un nouvel exercice : Collaborer avec un acteur sur les gestes sans stéréotyper son apparence.",
          "pt": "Kári descreve escrever especificamente para Gunnar Jónsson. Testar esta abordagem num novo exercício: Colaborar com ator em gestos sem estereotipar aparência."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s5"
        ]
      },
      {
        "id": "virgin-routine",
        "area": "camera",
        "prompt": {
          "en": "The sources describe a working character whose routines carry the story. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver en arbeidende karakter hvis rutiner bærer fortellingen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un personnage au travail dont les routines portent le récit. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem uma personagem trabalhadora cujas rotinas sustentam a narrativa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change camera settings arbitrarily without checking continuity",
              "nb": "Endre kamerainnstillinger vilkårlig uten å sjekke kontinuitet",
              "fr": "Modifier arbitrairement les réglages sans vérifier la continuité",
              "pt": "Alterar parâmetros arbitrariamente sem verificar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Film repeated fictional routines with small framing changes revealing development",
              "nb": "Film gjentatte fiktive rutiner med små utsnittsendringer som viser utvikling",
              "fr": "Filmer des routines fictives répétées avec de petits changements de cadre révélant l'évolution",
              "pt": "Filmar rotinas fictícias repetidas com pequenas mudanças de enquadramento que revelem evolução"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select a visual setup without comparing any test footage",
              "nb": "Velg bildeoppsett uten å sammenligne testopptak",
              "fr": "Choisir un dispositif visuel sans comparer les essais",
              "pt": "Escolher configuração visual sem comparar testes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a working character whose routines carry the story. Test this approach in a new exercise: Film repeated fictional routines with small framing changes revealing development.",
          "nb": "Kildene beskriver en arbeidende karakter hvis rutiner bærer fortellingen. Prøv denne tilnærmingen i en ny øvelse: Film gjentatte fiktive rutiner med små utsnittsendringer som viser utvikling.",
          "fr": "Les sources décrivent un personnage au travail dont les routines portent le récit. Tester cette approche dans un nouvel exercice : Filmer des routines fictives répétées avec de petits changements de cadre révélant l'évolution.",
          "pt": "As fontes descrevem uma personagem trabalhadora cujas rotinas sustentam a narrativa. Testar esta abordagem num novo exercício: Filmar rotinas fictícias repetidas com pequenas mudanças de enquadramento que revelem evolução."
        },
        "sourceIds": [
          "s4",
          "s9"
        ]
      },
      {
        "id": "virgin-ending",
        "area": "editing",
        "prompt": {
          "en": "Kári describes discovering the ending during a lengthy edit. Which approach would you test in a new production exercise?",
          "nb": "Kári beskriver å finne slutten gjennom en lang klippeprosess. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Kári décrit la découverte de la fin pendant un long montage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Kári descreve encontrar o final durante uma montagem prolongada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly before reviewing the complete scene",
              "nb": "Lås første sammenklipp før hele scenen gjennomgås",
              "fr": "Verrouiller le premier assemblage avant de revoir toute la scène",
              "pt": "Bloquear a primeira montagem antes de rever toda a cena"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every edit by fixed duration regardless of narrative meaning",
              "nb": "Bestem alle klipp etter fast varighet uansett fortellermessig mening",
              "fr": "Déterminer chaque coupe par durée fixe quel que soit le sens narratif",
              "pt": "Determinar cada corte por duração fixa independentemente do sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare two original endings against the character arc in a feedback screening",
              "nb": "Sammenlign to originale avslutninger mot karakterbuen i en responsvisning",
              "fr": "Comparer deux fins originales selon l'arc du personnage lors d'une projection de retour",
              "pt": "Comparar dois finais originais com o arco da personagem numa sessão de feedback"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Kári describes discovering the ending during a lengthy edit. Test this approach in a new exercise: Compare two original endings against the character arc in a feedback screening.",
          "nb": "Kári beskriver å finne slutten gjennom en lang klippeprosess. Prøv denne tilnærmingen i en ny øvelse: Sammenlign to originale avslutninger mot karakterbuen i en responsvisning.",
          "fr": "Kári décrit la découverte de la fin pendant un long montage. Tester cette approche dans un nouvel exercice : Comparer deux fins originales selon l'arc du personnage lors d'une projection de retour.",
          "pt": "Kári descreve encontrar o final durante uma montagem prolongada. Testar esta abordagem num novo exercício: Comparar dois finais originais com o arco da personagem numa sessão de feedback."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_a_monster_calls_2016",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Iterative creature design, evolving animation and performance sound",
      "nb": "Iterativ skapningsdesign, animasjon i utvikling og skuespillerlyd",
      "fr": "Conception itérative de créature, animation évolutive et son de performance",
      "pt": "Design iterativo de criatura, animação evolutiva e som de atuação"
    },
    "sources": [
      {
        "id": "s1",
        "title": "The Movies of My Life: Patrick Ness",
        "publisher": "Focus Features",
        "url": "https://www.focusfeatures.com/article/a_monster_calls_movies_of_my_life_patrick_ness"
      },
      {
        "id": "s2",
        "title": "Behind the Design of Liam Neeson's Tree Creature in A Monster Calls",
        "publisher": "Participant",
        "url": "https://participant.com/behind-the-design-of-liam-neesons-tree-creature-in-a-monster-calls/"
      },
      {
        "id": "s3",
        "title": "A Monster Calls: MPC's Character Work",
        "publisher": "fxguide",
        "url": "https://www.fxguide.com/featured/a-monster-calls-mpcs-character-work/"
      },
      {
        "id": "s4",
        "title": "A Monster Calls: Telling Stories from the Treetops",
        "publisher": "WIRED",
        "url": "https://www.wired.com/story/a-monster-calls-tree-tales"
      },
      {
        "id": "s5",
        "title": "A Monster Calls – Preview Making Of",
        "publisher": "Glassworks",
        "url": "https://vimeo.com/191029769"
      },
      {
        "id": "s7",
        "title": "A Monster Calls",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/a-monster-calls/"
      },
      {
        "id": "s9",
        "title": "Director J.A. Bayona on Exploring Destruction and Storytelling in A Monster Calls",
        "publisher": "/Film",
        "url": "https://www.slashfilm.com/548579/a-monster-calls-ja-bayona-interview/"
      }
    ],
    "questions": [
      {
        "id": "monster-design",
        "area": "research",
        "prompt": {
          "en": "The sources describe hundreds of creature-design iterations and practical-digital integration. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver hundrevis av designiterasjoner og integrasjon av praktisk og digitalt arbeid. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent des centaines d'itérations et l'intégration du pratique et du numérique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem centenas de iterações e integração de trabalho prático e digital. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Sketch original creature silhouettes and compare expressive prototypes before refining details",
              "nb": "Skisser originale skapningssilhuetter og sammenlign uttrykksfulle prototyper før detaljene finpusses",
              "fr": "Esquisser des silhouettes originales et comparer des prototypes expressifs avant de raffiner les détails",
              "pt": "Esboçar silhuetas originais e comparar protótipos expressivos antes de refinar detalhes"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar solution before consulting relevant evidence or collaborators",
              "nb": "Velg en kjent løsning før relevant dokumentasjon eller samarbeidspartnere konsulteres",
              "fr": "Choisir une solution familière avant de consulter les sources ou collaborateurs",
              "pt": "Escolher solução familiar antes de consultar fontes ou colaboradores"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat distinct characters and production contexts as interchangeable",
              "nb": "Behandle ulike karakterer og produksjonskontekster som utskiftbare",
              "fr": "Traiter les personnages et contextes distincts comme interchangeables",
              "pt": "Tratar personagens e contextos distintos como intercambiáveis"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe hundreds of creature-design iterations and practical-digital integration. Test this approach in a new exercise: Sketch original creature silhouettes and compare expressive prototypes before refining details.",
          "nb": "Kildene beskriver hundrevis av designiterasjoner og integrasjon av praktisk og digitalt arbeid. Prøv denne tilnærmingen i en ny øvelse: Skisser originale skapningssilhuetter og sammenlign uttrykksfulle prototyper før detaljene finpusses.",
          "fr": "Les sources décrivent des centaines d'itérations et l'intégration du pratique et du numérique. Tester cette approche dans un nouvel exercice : Esquisser des silhouettes originales et comparer des prototypes expressifs avant de raffiner les détails.",
          "pt": "As fontes descrevem centenas de iterações e integração de trabalho prático e digital. Testar esta abordagem num novo exercício: Esboçar silhuetas originais e comparar protótipos expressivos antes de refinar detalhes."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "id": "monster-animation",
        "area": "editing",
        "prompt": {
          "en": "Bayona describes animated tales evolving from watercolor toward dimensional imagery. Which approach would you test in a new production exercise?",
          "nb": "Bayona beskriver animerte fortellinger som utvikler seg fra akvarell mot romlige bilder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Bayona décrit des récits animés évoluant de l'aquarelle vers des images dimensionnelles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Bayona descreve histórias animadas evoluindo de aguarela para imagens dimensionais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every edit by fixed duration regardless of narrative meaning",
              "nb": "Bestem alle klipp etter fast varighet uansett fortellermessig mening",
              "fr": "Déterminer chaque coupe par durée fixe quel que soit le sens narratif",
              "pt": "Determinar cada corte por duração fixa independentemente do sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Storyboard an original fable whose dimensionality changes with emotional meaning",
              "nb": "Lag storyboard for en original fabel der visuell dybde endres med emosjonell mening",
              "fr": "Créer le storyboard d'une fable originale dont la profondeur évolue avec son sens émotionnel",
              "pt": "Criar storyboard de fábula original cuja profundidade muda com sentido emocional"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock the first assembly before reviewing the complete scene",
              "nb": "Lås første sammenklipp før hele scenen gjennomgås",
              "fr": "Verrouiller le premier assemblage avant de revoir toute la scène",
              "pt": "Bloquear a primeira montagem antes de rever toda a cena"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Bayona describes animated tales evolving from watercolor toward dimensional imagery. Test this approach in a new exercise: Storyboard an original fable whose dimensionality changes with emotional meaning.",
          "nb": "Bayona beskriver animerte fortellinger som utvikler seg fra akvarell mot romlige bilder. Prøv denne tilnærmingen i en ny øvelse: Lag storyboard for en original fabel der visuell dybde endres med emosjonell mening.",
          "fr": "Bayona décrit des récits animés évoluant de l'aquarelle vers des images dimensionnelles. Tester cette approche dans un nouvel exercice : Créer le storyboard d'une fable originale dont la profondeur évolue avec son sens émotionnel.",
          "pt": "Bayona descreve histórias animadas evoluindo de aguarela para imagens dimensionais. Testar esta abordagem num novo exercício: Criar storyboard de fábula original cuja profundidade muda com sentido emocional."
        },
        "sourceIds": [
          "s4",
          "s5"
        ]
      },
      {
        "id": "monster-sound",
        "area": "sound",
        "prompt": {
          "en": "Bayona discusses silence and music as part of directing emotional performance. Which approach would you test in a new production exercise?",
          "nb": "Bayona beskriver stillhet og musikk som del av regien av emosjonelt skuespill. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Bayona décrit le silence et la musique dans la direction du jeu émotionnel. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Bayona descreve silêncio e música na direção da atuação emocional. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose sounds without considering their relation to character and image",
              "nb": "Velg lyder uten å vurdere forholdet til karakter og bilde",
              "fr": "Choisir les sons sans considérer leur rapport au personnage et à l'image",
              "pt": "Escolher sons sem considerar relação com personagem e imagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack without comparing alternative mixes",
              "nb": "Godkjenn lydsporet uten å sammenligne alternative mikser",
              "fr": "Approuver la bande sonore sans comparer les mixages alternatifs",
              "pt": "Aprovar a banda sonora sem comparar misturas alternativas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare silence and sparse original music in a fictional scene of reflection",
              "nb": "Sammenlign stillhet og sparsom originalmusikk i en fiktiv refleksjonsscene",
              "fr": "Comparer le silence et une musique originale discrète dans une scène fictive de réflexion",
              "pt": "Comparar silêncio e música original discreta numa cena fictícia de reflexão"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Bayona discusses silence and music as part of directing emotional performance. Test this approach in a new exercise: Compare silence and sparse original music in a fictional scene of reflection.",
          "nb": "Bayona beskriver stillhet og musikk som del av regien av emosjonelt skuespill. Prøv denne tilnærmingen i en ny øvelse: Sammenlign stillhet og sparsom originalmusikk i en fiktiv refleksjonsscene.",
          "fr": "Bayona décrit le silence et la musique dans la direction du jeu émotionnel. Tester cette approche dans un nouvel exercice : Comparer le silence et une musique originale discrète dans une scène fictive de réflexion.",
          "pt": "Bayona descreve silêncio e música na direção da atuação emocional. Testar esta abordagem num novo exercício: Comparar silêncio e música original discreta numa cena fictícia de reflexão."
        },
        "sourceIds": [
          "s7",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_mesrine_public_enemy_no_1_2008",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Two-part storytelling, public image and editorial tempo",
      "nb": "Todelt fortelling, offentlig image og klipperytme",
      "fr": "Récit en deux parties, image publique et rythme du montage",
      "pt": "Narrativa em duas partes, imagem pública e ritmo de montagem"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Mesrine: L'ennemi public n°1 — dossier de presse",
        "publisher": "Pathé Distribution",
        "url": "https://medias.unifrance.org/medias/65/140/35905/presse/mesrine-l-ennemi-public-n-1-dossier-de-presse-francais.pdf"
      },
      {
        "id": "s6",
        "title": "10 great French gangster films",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/lists/10-great-french-gangster-films"
      },
      {
        "id": "s7",
        "title": "Mesrine: Public Enemy Number One",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2009/aug/28/mesrine-public-enemy-review"
      },
      {
        "id": "s8",
        "title": "Tough Guys",
        "publisher": "The New Yorker",
        "url": "https://www.newyorker.com/magazine/2010/08/16/tough-guys"
      },
      {
        "id": "s9",
        "title": "Interview: Vincent Cassel",
        "publisher": "KPBS Public Media",
        "url": "https://www.kpbs.org/news/arts-culture/2010/08/26/interview-vincent-cassel"
      }
    ],
    "questions": [
      {
        "id": "mesrine2-structure",
        "area": "editing",
        "prompt": {
          "en": "The sources describe a circular structure across two films. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver en sirkelstruktur på tvers av to filmer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent une structure circulaire sur deux films. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem estrutura circular em dois filmes. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Chart a fictional diptych so its opening and closing scenes change meaning",
              "nb": "Kartlegg en fiktiv diptyk slik at åpnings- og sluttscenene endrer mening",
              "fr": "Cartographier un diptyque fictif dont le début et la fin changent de sens",
              "pt": "Mapear um díptico fictício cujo início e fim mudam de sentido"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Repeat the opening at the end without adding any new context",
              "nb": "Gjenta åpningen til slutt uten å tilføre ny kontekst",
              "fr": "Répéter le début à la fin sans ajouter de contexte",
              "pt": "Repetir o início no final sem acrescentar contexto"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a circular structure across two films. Test this approach in a new exercise: Chart a fictional diptych so its opening and closing scenes change meaning.",
          "nb": "Kildene beskriver en sirkelstruktur på tvers av to filmer. Prøv denne tilnærmingen i en ny øvelse: Kartlegg en fiktiv diptyk slik at åpnings- og sluttscenene endrer mening.",
          "fr": "Les sources décrivent une structure circulaire sur deux films. Tester cette approche dans un nouvel exercice : Cartographier un diptyque fictif dont le début et la fin changent de sens.",
          "pt": "As fontes descrevem estrutura circular em dois filmes. Testar esta abordagem num novo exercício: Mapear um díptico fictício cujo início e fim mudam de sentido."
        },
        "sourceIds": [
          "s1",
          "s8"
        ]
      },
      {
        "id": "mesrine2-image",
        "area": "research",
        "prompt": {
          "en": "Cassel discusses the difficulty of portraying contradiction without endorsing the subject. Which approach would you test in a new production exercise?",
          "nb": "Cassel beskriver utfordringen med å vise motsetninger uten å forsvare personen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Cassel évoque la difficulté de montrer les contradictions sans approuver le personnage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Cassel descreve a dificuldade de mostrar contradições sem defender a pessoa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Separate a fictional character's self-presentation from independent evidence",
              "nb": "Skill en fiktiv karakters selvpresentasjon fra uavhengig dokumentasjon",
              "fr": "Distinguer l'image publique d'un personnage fictif des preuves indépendantes",
              "pt": "Distinguir a autoimagem de uma personagem fictícia de evidência independente"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat a character's self-promotion as objective historical truth",
              "nb": "Behandle karakterens selvpromotering som objektiv historisk sannhet",
              "fr": "Traiter l'autopromotion du personnage comme vérité historique objective",
              "pt": "Tratar autopromoção da personagem como verdade histórica objetiva"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Cassel discusses the difficulty of portraying contradiction without endorsing the subject. Test this approach in a new exercise: Separate a fictional character's self-presentation from independent evidence.",
          "nb": "Cassel beskriver utfordringen med å vise motsetninger uten å forsvare personen. Prøv denne tilnærmingen i en ny øvelse: Skill en fiktiv karakters selvpresentasjon fra uavhengig dokumentasjon.",
          "fr": "Cassel évoque la difficulté de montrer les contradictions sans approuver le personnage. Tester cette approche dans un nouvel exercice : Distinguer l'image publique d'un personnage fictif des preuves indépendantes.",
          "pt": "Cassel descreve a dificuldade de mostrar contradições sem defender a pessoa. Testar esta abordagem num novo exercício: Distinguir a autoimagem de uma personagem fictícia de evidência independente."
        },
        "sourceIds": [
          "s8",
          "s9"
        ]
      },
      {
        "id": "mesrine2-tempo",
        "area": "editing",
        "prompt": {
          "en": "The sequel's press material and criticism describe a more rapid narrative form. Which approach would you test in a new production exercise?",
          "nb": "Oppfølgerens pressemateriale og kritikk beskriver en raskere fortellerform. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le dossier de presse et la critique décrivent une narration plus rapide. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O material de imprensa e a crítica descrevem uma narrativa mais rápida. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Shorten every shot by the same amount irrespective of meaning",
              "nb": "Forkort alle bilder like mye uavhengig av mening",
              "fr": "Raccourcir chaque plan autant indépendamment du sens",
              "pt": "Encurtar cada plano igualmente independentemente do sentido"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare two montages of fictional public appearances for clarity and rhythm",
              "nb": "Sammenlign to montasjer av fiktive offentlige opptredener for tydelighet og rytme",
              "fr": "Comparer deux montages d'apparitions publiques fictives pour la clarté et le rythme",
              "pt": "Comparar duas montagens de aparições públicas fictícias pela clareza e ritmo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sequel's press material and criticism describe a more rapid narrative form. Test this approach in a new exercise: Compare two montages of fictional public appearances for clarity and rhythm.",
          "nb": "Oppfølgerens pressemateriale og kritikk beskriver en raskere fortellerform. Prøv denne tilnærmingen i en ny øvelse: Sammenlign to montasjer av fiktive offentlige opptredener for tydelighet og rytme.",
          "fr": "Le dossier de presse et la critique décrivent une narration plus rapide. Tester cette approche dans un nouvel exercice : Comparer deux montages d'apparitions publiques fictives pour la clarté et le rythme.",
          "pt": "O material de imprensa e a crítica descrevem uma narrativa mais rápida. Testar esta abordagem num novo exercício: Comparar duas montagens de aparições públicas fictícias pela clareza e ritmo."
        },
        "sourceIds": [
          "s1",
          "s6",
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_mesrine_killer_instinct_2008",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Memoir adaptation, international scheduling and continuity",
      "nb": "Memoaradaptasjon, internasjonal opptaksplan og kontinuitet",
      "fr": "Adaptation de mémoires, calendrier international et continuité",
      "pt": "Adaptação de memórias, calendário internacional e continuidade"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Mesrine: L'instinct de mort",
        "publisher": "UniFrance",
        "url": "https://www.unifrance.org/film/28926/mesrine-l-instinct-de-mort"
      },
      {
        "id": "s1",
        "title": "Mesrine: Part 1 - Killer Instinct",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/film/86431/"
      },
      {
        "id": "s5",
        "title": "Interview: Vincent Cassel",
        "publisher": "KPBS Public Media",
        "url": "https://www.kpbs.org/news/arts-culture/2010/08/26/interview-vincent-cassel"
      },
      {
        "id": "s6",
        "title": "Anecdotes du film Mesrine: L'Instinct de mort",
        "publisher": "AlloCiné",
        "url": "https://www.allocine.fr/film/fichefilm-111809/secrets-tournage/"
      },
      {
        "id": "s7",
        "title": "Mesrine: Killer Instinct",
        "publisher": "The Guardian",
        "url": "https://www.theguardian.com/film/2009/aug/07/mesrine-killer-instinct-film"
      },
      {
        "id": "s9",
        "title": "It's a weightier Vincent Cassel in Mesrine",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2010-aug-22-la-ca-vincent-cassel-20100822-story.html"
      }
    ],
    "questions": [
      {
        "id": "mesrine1-memoir",
        "area": "research",
        "prompt": {
          "en": "The adaptation draws on a memoir whose perspective requires critical distance. Which approach would you test in a new production exercise?",
          "nb": "Adaptasjonen bygger på en memoar som krever kritisk avstand til perspektivet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'adaptation repose sur des mémoires dont le point de vue exige une distance critique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A adaptação baseia-se em memórias cujo ponto de vista exige distância crítica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare a memoir claim with independent records before fictionalizing it",
              "nb": "Sammenlign en memoarpåstand med uavhengige kilder før den fiksjonaliseres",
              "fr": "Comparer une affirmation autobiographique aux archives indépendantes avant de la fictionnaliser",
              "pt": "Comparar uma afirmação autobiográfica com registos independentes antes de ficcionalizá-la"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume autobiographical claims never require corroboration",
              "nb": "Anta at selvbiografiske påstander aldri trenger bekreftelse",
              "fr": "Supposer que les affirmations autobiographiques ne nécessitent jamais de corroboration",
              "pt": "Supor que afirmações autobiográficas nunca exigem corroboração"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The adaptation draws on a memoir whose perspective requires critical distance. Test this approach in a new exercise: Compare a memoir claim with independent records before fictionalizing it.",
          "nb": "Adaptasjonen bygger på en memoar som krever kritisk avstand til perspektivet. Prøv denne tilnærmingen i en ny øvelse: Sammenlign en memoarpåstand med uavhengige kilder før den fiksjonaliseres.",
          "fr": "L'adaptation repose sur des mémoires dont le point de vue exige une distance critique. Tester cette approche dans un nouvel exercice : Comparer une affirmation autobiographique aux archives indépendantes avant de la fictionnaliser.",
          "pt": "A adaptação baseia-se em memórias cujo ponto de vista exige distância crítica. Testar esta abordagem num novo exercício: Comparar uma afirmação autobiográfica com registos independentes antes de ficcionalizá-la."
        },
        "sourceIds": [
          "s1",
          "s5",
          "s7"
        ]
      },
      {
        "id": "mesrine1-schedule",
        "area": "research",
        "prompt": {
          "en": "Production accounts document an extended multinational shoot. Which approach would you test in a new production exercise?",
          "nb": "Produksjonskildene dokumenterer en lang flernasjonal opptaksperiode. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources documentent un long tournage multinational. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes documentam uma rodagem multinacional prolongada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Group locations by crew logistics and track continuity across borders",
              "nb": "Grupper opptakssteder etter teamlogistikk og følg kontinuitet på tvers av grenser",
              "fr": "Regrouper les lieux selon la logistique et suivre la continuité entre pays",
              "pt": "Agrupar locais pela logística e acompanhar continuidade entre países"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Plan travel separately from costume and set continuity",
              "nb": "Planlegg reiser uavhengig av kostyme- og scenografikontinuitet",
              "fr": "Planifier les déplacements indépendamment de la continuité des costumes et décors",
              "pt": "Planear viagens separadamente da continuidade de figurinos e cenários"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Production accounts document an extended multinational shoot. Test this approach in a new exercise: Group locations by crew logistics and track continuity across borders.",
          "nb": "Produksjonskildene dokumenterer en lang flernasjonal opptaksperiode. Prøv denne tilnærmingen i en ny øvelse: Grupper opptakssteder etter teamlogistikk og følg kontinuitet på tvers av grenser.",
          "fr": "Les sources documentent un long tournage multinational. Tester cette approche dans un nouvel exercice : Regrouper les lieux selon la logistique et suivre la continuité entre pays.",
          "pt": "As fontes documentam uma rodagem multinacional prolongada. Testar esta abordagem num novo exercício: Agrupar locais pela logística e acompanhar continuidade entre países."
        },
        "sourceIds": [
          "s0",
          "s6"
        ]
      },
      {
        "id": "mesrine1-continuity",
        "area": "camera",
        "prompt": {
          "en": "The production used reverse chronology to organize the lead performance. Which approach would you test in a new production exercise?",
          "nb": "Produksjonen brukte omvendt kronologi for å organisere hovedrollens prestasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La production utilisait une chronologie inversée pour organiser le jeu principal. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A produção usou cronologia inversa para organizar a atuação principal. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose ageing details independently for each shooting day",
              "nb": "Velg aldringsdetaljer uavhengig for hver opptaksdag",
              "fr": "Choisir les détails de vieillissement indépendamment chaque jour",
              "pt": "Escolher detalhes de envelhecimento independentemente em cada dia"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a chronology chart for reversible costume and makeup changes",
              "nb": "Bygg et kronologisk skjema for reversible kostyme- og sminkeendringer",
              "fr": "Créer un tableau chronologique de changements réversibles de costumes et maquillage",
              "pt": "Criar tabela cronológica de mudanças reversíveis de figurinos e maquilhagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production used reverse chronology to organize the lead performance. Test this approach in a new exercise: Build a chronology chart for reversible costume and makeup changes.",
          "nb": "Produksjonen brukte omvendt kronologi for å organisere hovedrollens prestasjon. Prøv denne tilnærmingen i en ny øvelse: Bygg et kronologisk skjema for reversible kostyme- og sminkeendringer.",
          "fr": "La production utilisait une chronologie inversée pour organiser le jeu principal. Tester cette approche dans un nouvel exercice : Créer un tableau chronologique de changements réversibles de costumes et maquillage.",
          "pt": "A produção usou cronologia inversa para organizar a atuação principal. Testar esta abordagem num novo exercício: Criar tabela cronológica de mudanças reversíveis de figurinos e maquilhagem."
        },
        "sourceIds": [
          "s6",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_drifters_2015",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Ethical casting, social research and responsive photography",
      "nb": "Etisk casting, sosial research og responsivt filmfoto",
      "fr": "Casting éthique, recherche sociale et photographie réactive",
      "pt": "Elenco ético, pesquisa social e fotografia responsiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Drifters",
        "publisher": "Mer Film",
        "url": "https://www.merfilm.no/en/films/drifters"
      },
      {
        "id": "s1",
        "title": "Tjuvheder – socialrealistisk överlevnadsthriller",
        "publisher": "Sveriges Radio",
        "url": "https://www.sverigesradio.se/artikel/6278930"
      },
      {
        "id": "s2",
        "title": "Filmprat: Peter Grönlund og Malin Levanon om Tjuvheder",
        "publisher": "Montages",
        "url": "https://montages.no/nyheter/filmprat-en-samtale-med-regissor-peter-gronlund-og-skuespiller-malin-levanon-om-tjuvheder/"
      },
      {
        "id": "s3",
        "title": "Jag gick ner 25 kilo på fyra månader",
        "publisher": "Aftonbladet",
        "url": "https://www.aftonbladet.se/nojesbladet/film/a/6nVga8/jag-gick-ner-25-kilo-pa-4-manader"
      },
      {
        "id": "s4",
        "title": "Hon spelar hemlös knarklangare",
        "publisher": "SVT",
        "url": "https://www.svt.se/kultur/hon-spelar-hemlos-knarklangare"
      },
      {
        "id": "s5",
        "title": "Tjuvheder / Drifters",
        "publisher": "San Sebastián International Film Festival",
        "url": "https://www.sansebastianfestival.com/2015/sections_and_films/new_directors/7/631384/in"
      }
    ],
    "questions": [
      {
        "id": "drifters-casting",
        "area": "research",
        "prompt": {
          "en": "Accounts describe a mixed ensemble and a safe production environment. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver et blandet ensemble og et trygt produksjonsmiljø. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un ensemble mixte et un environnement de tournage sûr. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem elenco misto e ambiente de rodagem seguro. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Set consent, support and withdrawal procedures before involving community performers",
              "nb": "Avklar samtykke, støtte og mulighet til å trekke seg før lokale skuespillere deltar",
              "fr": "Prévoir consentement, soutien et retrait avant la participation d'acteurs locaux",
              "pt": "Definir consentimento, apoio e retirada antes da participação de atores locais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat lived experience as permission to demand personal disclosures",
              "nb": "Behandle levd erfaring som tillatelse til å kreve private avsløringer",
              "fr": "Traiter l'expérience vécue comme autorisation d'exiger des confidences",
              "pt": "Tratar experiência vivida como autorização para exigir revelações pessoais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Accounts describe a mixed ensemble and a safe production environment. Test this approach in a new exercise: Set consent, support and withdrawal procedures before involving community performers.",
          "nb": "Kildene beskriver et blandet ensemble og et trygt produksjonsmiljø. Prøv denne tilnærmingen i en ny øvelse: Avklar samtykke, støtte og mulighet til å trekke seg før lokale skuespillere deltar.",
          "fr": "Les sources décrivent un ensemble mixte et un environnement de tournage sûr. Tester cette approche dans un nouvel exercice : Prévoir consentement, soutien et retrait avant la participation d'acteurs locaux.",
          "pt": "As fontes descrevem elenco misto e ambiente de rodagem seguro. Testar esta abordagem num novo exercício: Definir consentimento, apoio e retirada antes da participação de atores locais."
        },
        "sourceIds": [
          "s0",
          "s3",
          "s4"
        ]
      },
      {
        "id": "drifters-research",
        "area": "research",
        "prompt": {
          "en": "Grönlund connects the screenplay to social-work knowledge and human dignity. Which approach would you test in a new production exercise?",
          "nb": "Grönlund knytter manuset til sosialfaglig kunnskap og menneskelig verdighet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Grönlund relie le scénario au travail social et à la dignité humaine. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Grönlund liga o argumento ao trabalho social e à dignidade humana. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use consented consultations to develop fictional characters with distinct everyday needs",
              "nb": "Bruk konsultasjoner med samtykke til å utvikle fiktive karakterer med egne hverdagsbehov",
              "fr": "Utiliser des consultations consenties pour développer des personnages fictifs aux besoins distincts",
              "pt": "Usar consultas consentidas para desenvolver personagens fictícias com necessidades distintas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use one stereotype to represent every character's experience",
              "nb": "Bruk én stereotypi for alle karakterenes erfaringer",
              "fr": "Utiliser un seul stéréotype pour toutes les expériences",
              "pt": "Usar um estereótipo para todas as experiências"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Grönlund connects the screenplay to social-work knowledge and human dignity. Test this approach in a new exercise: Use consented consultations to develop fictional characters with distinct everyday needs.",
          "nb": "Grönlund knytter manuset til sosialfaglig kunnskap og menneskelig verdighet. Prøv denne tilnærmingen i en ny øvelse: Bruk konsultasjoner med samtykke til å utvikle fiktive karakterer med egne hverdagsbehov.",
          "fr": "Grönlund relie le scénario au travail social et à la dignité humaine. Tester cette approche dans un nouvel exercice : Utiliser des consultations consenties pour développer des personnages fictifs aux besoins distincts.",
          "pt": "Grönlund liga o argumento ao trabalho social e à dignidade humana. Testar esta abordagem num novo exercício: Usar consultas consentidas para desenvolver personagens fictícias com necessidades distintas."
        },
        "sourceIds": [
          "s2",
          "s4"
        ]
      },
      {
        "id": "drifters-camera",
        "area": "camera",
        "prompt": {
          "en": "The production is described as predominantly handheld and close to performers. Which approach would you test in a new production exercise?",
          "nb": "Produksjonen beskrives som hovedsakelig håndholdt og nær skuespillerne. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La production est décrite comme principalement à caméra portée près des acteurs. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A produção é descrita como predominantemente à mão e próxima dos atores. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Prioritize camera proximity over agreed performer boundaries",
              "nb": "Prioriter kameranærhet fremfor avtalte skuespillergrenser",
              "fr": "Privilégier la proximité de la caméra aux limites convenues",
              "pt": "Priorizar proximidade da câmara sobre limites acordados"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test flexible handheld framing with agreed personal space and clear eyelines",
              "nb": "Test fleksible håndholdte utsnitt med avtalt personlig rom og tydelige blikkretninger",
              "fr": "Tester un cadre porté souple avec espace personnel convenu et regards clairs",
              "pt": "Testar enquadramento à mão flexível com espaço pessoal acordado e olhares claros"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production is described as predominantly handheld and close to performers. Test this approach in a new exercise: Test flexible handheld framing with agreed personal space and clear eyelines.",
          "nb": "Produksjonen beskrives som hovedsakelig håndholdt og nær skuespillerne. Prøv denne tilnærmingen i en ny øvelse: Test fleksible håndholdte utsnitt med avtalt personlig rom og tydelige blikkretninger.",
          "fr": "La production est décrite comme principalement à caméra portée près des acteurs. Tester cette approche dans un nouvel exercice : Tester un cadre porté souple avec espace personnel convenu et regards clairs.",
          "pt": "A produção é descrita como predominantemente à mão e próxima dos atores. Testar esta abordagem num novo exercício: Testar enquadramento à mão flexível com espaço pessoal acordado e olhares claros."
        },
        "sourceIds": [
          "s1",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_tradgardsgatan_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Collective production, contrasting memories and rural photography",
      "nb": "Kollektiv produksjon, kontrasterende minner og landlig filmfoto",
      "fr": "Production collective, souvenirs contrastés et photographie rurale",
      "pt": "Produção coletiva, memórias contrastantes e fotografia rural"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Kristoffer Jönsson, årets Guldbaggevinnare",
        "publisher": "Föreningen Sveriges Filmfotografer",
        "url": "https://fsfsweden.se/kristoffer-jonsson-arets-guldbaggevinnare/"
      },
      {
        "id": "s2",
        "title": "Filmer utan stöd",
        "publisher": "Svenska Filminstitutet",
        "url": "https://www.filminstitutet.se/sv/nyheter/2019/filmer-utan-stod/"
      },
      {
        "id": "s3",
        "title": "Karin Franz Körlof: ‘Gick ner fem, sex kilo på några veckor’",
        "publisher": "Aftonbladet",
        "url": "https://www.aftonbladet.se/nojesbladet/film/a/4dAmnE/jag-gick-ner-fem-sex-kilo-pa-nagra-veckor"
      },
      {
        "id": "s5",
        "title": "Guldbaggevinnarna 2019!",
        "publisher": "Guldbaggegalan",
        "url": "https://www.guldbaggen.se/guldbaggevinnarna-2019/"
      },
      {
        "id": "s7",
        "title": "Filmrecension: Trädgårdsgatan",
        "publisher": "SVT Nyheter",
        "url": "https://www.svt.se/kultur/filmrecension-tradgardsgatan"
      },
      {
        "id": "s8",
        "title": "Minnets opålitlighet i Trädgårdsgatan",
        "publisher": "Sveriges Radio",
        "url": "https://www.sverigesradio.se/artikel/7011972"
      }
    ],
    "questions": [
      {
        "id": "garden-production",
        "area": "research",
        "prompt": {
          "en": "The sources describe collective working and a difficult independent financing process. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver kollektivt arbeid og en krevende uavhengig finansiering. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un travail collectif et un financement indépendant difficile. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem trabalho coletivo e financiamento independente difícil. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Create a shared schedule specifying responsibilities and working conditions",
              "nb": "Lag en felles opptaksplan med ansvar og arbeidsvilkår",
              "fr": "Créer un calendrier commun précisant responsabilités et conditions de travail",
              "pt": "Criar calendário comum especificando responsabilidades e condições de trabalho"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Leave crew responsibilities undefined because the team is small",
              "nb": "La teamets ansvar være udefinert fordi teamet er lite",
              "fr": "Laisser les responsabilités indéfinies parce que l'équipe est petite",
              "pt": "Deixar responsabilidades indefinidas porque a equipa é pequena"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe collective working and a difficult independent financing process. Test this approach in a new exercise: Create a shared schedule specifying responsibilities and working conditions.",
          "nb": "Kildene beskriver kollektivt arbeid og en krevende uavhengig finansiering. Prøv denne tilnærmingen i en ny øvelse: Lag en felles opptaksplan med ansvar og arbeidsvilkår.",
          "fr": "Les sources décrivent un travail collectif et un financement indépendant difficile. Tester cette approche dans un nouvel exercice : Créer un calendrier commun précisant responsabilités et conditions de travail.",
          "pt": "As fontes descrevem trabalho coletivo e financiamento independente difícil. Testar esta abordagem num novo exercício: Criar calendário comum especificando responsabilidades e condições de trabalho."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s3"
        ]
      },
      {
        "id": "garden-memory",
        "area": "editing",
        "prompt": {
          "en": "Critical sources describe different adult memories of a shared childhood. Which approach would you test in a new production exercise?",
          "nb": "Kritiske kilder beskriver ulike voksne minner om en felles barndom. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les critiques décrivent différents souvenirs adultes d'une enfance commune. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A crítica descreve memórias adultas diferentes de uma infância partilhada. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Edit two fictional recollections of one neutral event and compare their differences",
              "nb": "Klipp to fiktive erindringer om én nøytral hendelse og sammenlign forskjellene",
              "fr": "Monter deux souvenirs fictifs d'un événement neutre et comparer leurs différences",
              "pt": "Montar duas memórias fictícias de um evento neutro e comparar diferenças"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Resolve both recollections into one unquestioned version immediately",
              "nb": "Slå begge erindringene sammen til én ubestridt versjon med en gang",
              "fr": "Fusionner aussitôt les deux souvenirs en une version incontestée",
              "pt": "Fundir imediatamente ambas as memórias numa versão incontestada"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Critical sources describe different adult memories of a shared childhood. Test this approach in a new exercise: Edit two fictional recollections of one neutral event and compare their differences.",
          "nb": "Kritiske kilder beskriver ulike voksne minner om en felles barndom. Prøv denne tilnærmingen i en ny øvelse: Klipp to fiktive erindringer om én nøytral hendelse og sammenlign forskjellene.",
          "fr": "Les critiques décrivent différents souvenirs adultes d'une enfance commune. Tester cette approche dans un nouvel exercice : Monter deux souvenirs fictifs d'un événement neutre et comparer leurs différences.",
          "pt": "A crítica descreve memórias adultas diferentes de uma infância partilhada. Testar esta abordagem num novo exercício: Montar duas memórias fictícias de um evento neutro e comparar diferenças."
        },
        "sourceIds": [
          "s7",
          "s8"
        ]
      },
      {
        "id": "garden-light",
        "area": "camera",
        "prompt": {
          "en": "The sources describe rural environments and photography differentiating perspectives. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver landlige miljøer og foto som skiller perspektiver. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent des milieux ruraux et une photographie différenciant les perspectives. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem ambientes rurais e fotografia que diferencia perspetivas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Make each viewpoint visually unrelated to the shared location",
              "nb": "Gjør hvert perspektiv visuelt urelatert til det felles stedet",
              "fr": "Rendre chaque point de vue sans rapport visuel avec le lieu commun",
              "pt": "Tornar cada perspetiva visualmente sem relação com o local comum"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test framing and light variations in the same rural location for different viewpoints",
              "nb": "Test variasjoner i utsnitt og lys på samme landlige sted for ulike perspektiver",
              "fr": "Tester des variations de cadre et lumière au même lieu rural pour différents points de vue",
              "pt": "Testar variações de quadro e luz no mesmo local rural para diferentes pontos de vista"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe rural environments and photography differentiating perspectives. Test this approach in a new exercise: Test framing and light variations in the same rural location for different viewpoints.",
          "nb": "Kildene beskriver landlige miljøer og foto som skiller perspektiver. Prøv denne tilnærmingen i en ny øvelse: Test variasjoner i utsnitt og lys på samme landlige sted for ulike perspektiver.",
          "fr": "Les sources décrivent des milieux ruraux et une photographie différenciant les perspectives. Tester cette approche dans un nouvel exercice : Tester des variations de cadre et lumière au même lieu rural pour différents points de vue.",
          "pt": "As fontes descrevem ambientes rurais e fotografia que diferencia perspetivas. Testar esta abordagem num novo exercício: Testar variações de quadro e luz no mesmo local rural para diferentes pontos de vista."
        },
        "sourceIds": [
          "s0",
          "s5",
          "s7"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_million_dollar_hotel_2000",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Location-responsive light, subjective montage and ensemble score",
      "nb": "Stedstilpasset lys, subjektiv montasje og ensemblemusikk",
      "fr": "Lumière adaptée aux lieux, montage subjectif et musique collective",
      "pt": "Luz adaptada ao local, montagem subjetiva e música coletiva"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Million Dollar Hotel",
        "publisher": "Wim Wenders Stiftung",
        "url": "https://wimwendersstiftung.de/en/film/million-dollar-hotel/"
      },
      {
        "id": "s4",
        "title": "ASC Breakfast Club 2012 Video Collection: Phedon Papamichael, ASC",
        "publisher": "American Society of Cinematographers",
        "url": "https://staging.ascmag.com/articles/asc-breakfast-club-2012-video-collection"
      },
      {
        "id": "s5",
        "title": "Million Dollar Hotel Opens in USA",
        "publisher": "U2.com",
        "url": "https://www.u2.com/news/title/million-dollar-hotel-opens-in-usa/"
      },
      {
        "id": "s6",
        "title": "The Million Dollar Hotel",
        "publisher": "Melbourne International Film Festival",
        "url": "https://miff.com.au/festival-archive/films/21940/the-million-dollar-hotel"
      },
      {
        "id": "s9",
        "title": "Phedon Papamichael biography",
        "publisher": "Phedon Papamichael",
        "url": "https://www.phedonpapamichael.com/bio/"
      }
    ],
    "questions": [
      {
        "id": "hotel-light",
        "area": "camera",
        "prompt": {
          "en": "Papamichael describes available-light observation and location response. Which approach would you test in a new production exercise?",
          "nb": "Papamichael beskriver observasjon av tilgjengelig lys og stedstilpasning. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Papamichael décrit l'observation de la lumière disponible et l'adaptation aux lieux. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Papamichael descreve observação da luz disponível e adaptação aos locais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Scout available light before adding fixtures to a fictional interior",
              "nb": "Undersøk tilgjengelig lys før lamper tilføyes et fiktivt interiør",
              "fr": "Repérer la lumière disponible avant d'ajouter des projecteurs à un intérieur fictif",
              "pt": "Observar luz disponível antes de acrescentar projetores a interior fictício"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Light every room identically without studying its windows",
              "nb": "Lyssett alle rom identisk uten å undersøke vinduene",
              "fr": "Éclairer chaque pièce pareillement sans étudier ses fenêtres",
              "pt": "Iluminar cada divisão identicamente sem estudar janelas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Papamichael describes available-light observation and location response. Test this approach in a new exercise: Scout available light before adding fixtures to a fictional interior.",
          "nb": "Papamichael beskriver observasjon av tilgjengelig lys og stedstilpasning. Prøv denne tilnærmingen i en ny øvelse: Undersøk tilgjengelig lys før lamper tilføyes et fiktivt interiør.",
          "fr": "Papamichael décrit l'observation de la lumière disponible et l'adaptation aux lieux. Tester cette approche dans un nouvel exercice : Repérer la lumière disponible avant d'ajouter des projecteurs à un intérieur fictif.",
          "pt": "Papamichael descreve observação da luz disponível e adaptação aos locais. Testar esta abordagem num novo exercício: Observar luz disponível antes de acrescentar projetores a interior fictício."
        },
        "sourceIds": [
          "s0",
          "s4",
          "s9"
        ]
      },
      {
        "id": "hotel-montage",
        "area": "editing",
        "prompt": {
          "en": "The archive describes subjective black-and-white, freeze-frame and jump-cut grammar. Which approach would you test in a new production exercise?",
          "nb": "Arkivet beskriver subjektivt svart-hvitt, frysbilder og sprangklipp. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les archives décrivent le noir et blanc subjectif, l'arrêt sur image et le saut de montage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O arquivo descreve preto e branco subjetivo, congelamento e corte descontínuo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a continuous cut and a fragmentary cut of an original memory",
              "nb": "Sammenlign et kontinuerlig og et fragmentert klipp av et originalt minne",
              "fr": "Comparer un montage continu et fragmenté d'un souvenir original",
              "pt": "Comparar montagem contínua e fragmentada de memória original"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Apply freeze-frames to every shot at fixed intervals",
              "nb": "Bruk frysbilder i hvert bilde med faste intervaller",
              "fr": "Appliquer des arrêts sur image à intervalles fixes dans chaque plan",
              "pt": "Aplicar congelamentos a intervalos fixos em cada plano"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The archive describes subjective black-and-white, freeze-frame and jump-cut grammar. Test this approach in a new exercise: Compare a continuous cut and a fragmentary cut of an original memory.",
          "nb": "Arkivet beskriver subjektivt svart-hvitt, frysbilder og sprangklipp. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et kontinuerlig og et fragmentert klipp av et originalt minne.",
          "fr": "Les archives décrivent le noir et blanc subjectif, l'arrêt sur image et le saut de montage. Tester cette approche dans un nouvel exercice : Comparer un montage continu et fragmenté d'un souvenir original.",
          "pt": "O arquivo descreve preto e branco subjetivo, congelamento e corte descontínuo. Testar esta abordagem num novo exercício: Comparar montagem contínua e fragmentada de memória original."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      },
      {
        "id": "hotel-score",
        "area": "sound",
        "prompt": {
          "en": "The sources identify a collaborative musical production. Which approach would you test in a new production exercise?",
          "nb": "Kildene identifiserer en musikalsk samproduksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources identifient une production musicale collaborative. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes identificam produção musical colaborativa. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Combine unrelated music stems without listening to their interactions",
              "nb": "Kombiner urelaterte musikkspor uten å lytte til samspillet",
              "fr": "Combiner des pistes sans écouter leurs interactions",
              "pt": "Combinar pistas sem ouvir suas interações"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select sounds independently of the image and narrative meaning",
              "nb": "Velg lyd uavhengig av bilde og fortellermessig mening",
              "fr": "Choisir les sons indépendamment de l'image et du sens narratif",
              "pt": "Escolher sons independentemente da imagem e sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Give collaborators a shared motif brief and compare complementary original textures",
              "nb": "Gi musikksamarbeidere en felles motivbeskrivelse og sammenlign komplementære originalteksturer",
              "fr": "Donner aux collaborateurs un motif commun et comparer des textures originales complémentaires",
              "pt": "Dar aos colaboradores um motivo comum e comparar texturas originais complementares"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources identify a collaborative musical production. Test this approach in a new exercise: Give collaborators a shared motif brief and compare complementary original textures.",
          "nb": "Kildene identifiserer en musikalsk samproduksjon. Prøv denne tilnærmingen i en ny øvelse: Gi musikksamarbeidere en felles motivbeskrivelse og sammenlign komplementære originalteksturer.",
          "fr": "Les sources identifient une production musicale collaborative. Tester cette approche dans un nouvel exercice : Donner aux collaborateurs un motif commun et comparer des textures originales complémentaires.",
          "pt": "As fontes identificam produção musical colaborativa. Testar esta abordagem num novo exercício: Dar aos colaboradores um motivo comum e comparar texturas originais complementares."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_impossible_2012",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Historical responsibility, miniature integration and respectful music",
      "nb": "Historisk ansvar, miniatyrintegrasjon og respektfull musikk",
      "fr": "Responsabilité historique, intégration de miniatures et musique respectueuse",
      "pt": "Responsabilidade histórica, integração de miniaturas e música respeitosa"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Lo imposible",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/impossible"
      },
      {
        "id": "s1",
        "title": "The Impossible",
        "publisher": "American Film Institute",
        "url": "https://catalog.afi.com/Film/69188-THE-IMPOSSIBLE"
      },
      {
        "id": "s2",
        "title": "Making The Impossible",
        "publisher": "fxguide",
        "url": "https://www.fxguide.com/fxfeatured/the_impossible/"
      },
      {
        "id": "s4",
        "title": "Naomi Watts on acting The Impossible",
        "publisher": "CBS News",
        "url": "https://www.cbsnews.com/news/naomi-watts-on-acting-the-impossible/"
      },
      {
        "id": "s9",
        "title": "The Impossible composer Fernando Velazquez talks emotion",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/entertainment/envelope/la-xpm-2012-dec-12-la-et-mn-the-impossible-composer-fernando-velazquez-20121212-story.html"
      }
    ],
    "questions": [
      {
        "id": "impossible-research",
        "area": "research",
        "prompt": {
          "en": "Watts and Belón discuss the responsibility of representing survivors. Which approach would you test in a new production exercise?",
          "nb": "Watts og Belón beskriver ansvaret ved å representere overlevende. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Watts et Belón évoquent la responsabilité de représenter les survivants. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Watts e Belón abordam responsabilidade de representar sobreviventes. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Seek consent and separate documented memories from invented dramatic material",
              "nb": "Innhent samtykke og skill dokumenterte minner fra oppdiktet dramatisk materiale",
              "fr": "Obtenir le consentement et distinguer souvenirs documentés et invention dramatique",
              "pt": "Obter consentimento e distinguir memórias documentadas de invenção dramática"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat consultation as a guarantee that every fictional detail is factual",
              "nb": "Behandle konsultasjon som garanti for at alle fiktive detaljer er faktiske",
              "fr": "Traiter la consultation comme garantie que chaque détail fictif est factuel",
              "pt": "Tratar consulta como garantia de que cada detalhe fictício é factual"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Watts and Belón discuss the responsibility of representing survivors. Test this approach in a new exercise: Seek consent and separate documented memories from invented dramatic material.",
          "nb": "Watts og Belón beskriver ansvaret ved å representere overlevende. Prøv denne tilnærmingen i en ny øvelse: Innhent samtykke og skill dokumenterte minner fra oppdiktet dramatisk materiale.",
          "fr": "Watts et Belón évoquent la responsabilité de représenter les survivants. Tester cette approche dans un nouvel exercice : Obtenir le consentement et distinguer souvenirs documentés et invention dramatique.",
          "pt": "Watts e Belón abordam responsabilidade de representar sobreviventes. Testar esta abordagem num novo exercício: Obter consentimento e distinguir memórias documentadas de invenção dramática."
        },
        "sourceIds": [
          "s1",
          "s4"
        ]
      },
      {
        "id": "impossible-miniature",
        "area": "camera",
        "prompt": {
          "en": "The effects account documents combining miniature buildings with digital imagery. Which approach would you test in a new production exercise?",
          "nb": "Effektartikkelen dokumenterer kombinasjonen av miniatyrbygninger og digitale bilder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'article documente l'association de bâtiments miniatures et d'images numériques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O artigo documenta combinação de edifícios em miniatura e imagens digitais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a harmless tabletop model with matched lighting and digital background plates",
              "nb": "Test en ufarlig bordmodell med samsvarende lys og digitale bakgrunnsbilder",
              "fr": "Tester une maquette inoffensive avec lumière assortie et fonds numériques",
              "pt": "Testar maquete inofensiva com luz correspondente e fundos digitais"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Ignore scale and light matching between model and background",
              "nb": "Ignorer samsvar i skala og lys mellom modell og bakgrunn",
              "fr": "Ignorer la correspondance d'échelle et de lumière entre maquette et fond",
              "pt": "Ignorar correspondência de escala e luz entre maquete e fundo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The effects account documents combining miniature buildings with digital imagery. Test this approach in a new exercise: Test a harmless tabletop model with matched lighting and digital background plates.",
          "nb": "Effektartikkelen dokumenterer kombinasjonen av miniatyrbygninger og digitale bilder. Prøv denne tilnærmingen i en ny øvelse: Test en ufarlig bordmodell med samsvarende lys og digitale bakgrunnsbilder.",
          "fr": "L'article documente l'association de bâtiments miniatures et d'images numériques. Tester cette approche dans un nouvel exercice : Tester une maquette inoffensive avec lumière assortie et fonds numériques.",
          "pt": "O artigo documenta combinação de edifícios em miniatura e imagens digitais. Testar esta abordagem num novo exercício: Testar maquete inofensiva com luz correspondente e fundos digitais."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "impossible-score",
        "area": "sound",
        "prompt": {
          "en": "Velázquez discusses balancing emotional expression with respect for the historical tragedy. Which approach would you test in a new production exercise?",
          "nb": "Velázquez beskriver balansen mellom emosjonelt uttrykk og respekt for den historiske tragedien. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Velázquez évoque l'équilibre entre expression émotionnelle et respect de la tragédie historique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Velázquez aborda equilíbrio entre expressão emocional e respeito pela tragédia histórica. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use swelling music at every moment regardless of testimony",
              "nb": "Bruk svulmende musikk i hvert øyeblikk uansett vitnesbyrd",
              "fr": "Utiliser une musique grandissante partout indépendamment du témoignage",
              "pt": "Usar música crescente em todos os momentos independentemente do testemunho"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select sounds independently of the image and narrative meaning",
              "nb": "Velg lyd uavhengig av bilde og fortellermessig mening",
              "fr": "Choisir les sons indépendamment de l'image et du sens narratif",
              "pt": "Escolher sons independentemente da imagem e sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare silence and restrained original music in a fictional remembrance scene",
              "nb": "Sammenlign stillhet og tilbakeholden originalmusikk i en fiktiv minnescene",
              "fr": "Comparer silence et musique originale retenue dans une scène fictive de commémoration",
              "pt": "Comparar silêncio e música original contida numa cena fictícia de memória"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Velázquez discusses balancing emotional expression with respect for the historical tragedy. Test this approach in a new exercise: Compare silence and restrained original music in a fictional remembrance scene.",
          "nb": "Velázquez beskriver balansen mellom emosjonelt uttrykk og respekt for den historiske tragedien. Prøv denne tilnærmingen i en ny øvelse: Sammenlign stillhet og tilbakeholden originalmusikk i en fiktiv minnescene.",
          "fr": "Velázquez évoque l'équilibre entre expression émotionnelle et respect de la tragédie historique. Tester cette approche dans un nouvel exercice : Comparer silence et musique originale retenue dans une scène fictive de commémoration.",
          "pt": "Velázquez aborda equilíbrio entre expressão emocional e respeito pela tragédia histórica. Testar esta abordagem num novo exercício: Comparar silêncio e música original contida numa cena fictícia de memória."
        },
        "sourceIds": [
          "s4",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_taxidermia_2006",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Triptych adaptation, fabrication and visual texture",
      "nb": "Triptykadaptasjon, modellbygging og visuell tekstur",
      "fr": "Adaptation en triptyque, fabrication et texture visuelle",
      "pt": "Adaptação em tríptico, fabricação e textura visual"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Taxidermia",
        "publisher": "Hungarian National Film Institute",
        "url": "https://nfi.hu/en/films/taxidermia.html"
      },
      {
        "id": "s1",
        "title": "Taxidermia — Basic Film",
        "publisher": "NFI Film Archive",
        "url": "https://nfi.hu/alapfilmek-1/alapfilmek-filmek/jatekfilm/taxidermia2.html?accessibility=true"
      },
      {
        "id": "s4",
        "title": "György Pálfi — Director of Taxidermia",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/newsdetail/64570/"
      },
      {
        "id": "s5",
        "title": "Giant Cats and Other Beasts",
        "publisher": "Filmkultúra",
        "url": "https://filmkultura.hu/regi/2006/articles/profiles/taxidermiaint.en.html"
      },
      {
        "id": "s6",
        "title": "György Pálfi on His Work",
        "publisher": "East European Film Bulletin",
        "url": "https://eefb.org/interviews/gyorgy-palfi-on-his-work/"
      },
      {
        "id": "s7",
        "title": "György Pálfi over Taxidermia",
        "publisher": "Filmkrant",
        "url": "https://filmkrant.nl/interview/gyorgy-palfi-taxidermia/"
      },
      {
        "id": "s9",
        "title": "Corporeal Exploration in György Pálfi's Taxidermia",
        "publisher": "Oxford Academic",
        "url": "https://academic.oup.com/edinburgh-scholarship-online/book/14788/chapter-abstract/169007027"
      }
    ],
    "questions": [
      {
        "id": "taxidermia-triptych",
        "area": "research",
        "prompt": {
          "en": "Pálfi describes joining separate source stories into a family genealogy. Which approach would you test in a new production exercise?",
          "nb": "Pálfi beskriver hvordan separate kildetekster ble samlet til en familieslektshistorie. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Pálfi décrit l'unification de récits distincts en une généalogie familiale. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Pálfi descreve unir narrativas distintas numa genealogia familiar. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Link three original short stories through recurring themes and transformed objects",
              "nb": "Koble tre originale kortfortellinger gjennom gjentakende temaer og forvandlede gjenstander",
              "fr": "Relier trois récits originaux par thèmes récurrents et objets transformés",
              "pt": "Ligar três contos originais por temas recorrentes e objetos transformados"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Join unrelated stories without testing thematic connections",
              "nb": "Slå sammen urelaterte fortellinger uten å teste tematiske koblinger",
              "fr": "Joindre des récits sans tester leurs liens thématiques",
              "pt": "Unir narrativas sem testar ligações temáticas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Pálfi describes joining separate source stories into a family genealogy. Test this approach in a new exercise: Link three original short stories through recurring themes and transformed objects.",
          "nb": "Pálfi beskriver hvordan separate kildetekster ble samlet til en familieslektshistorie. Prøv denne tilnærmingen i en ny øvelse: Koble tre originale kortfortellinger gjennom gjentakende temaer og forvandlede gjenstander.",
          "fr": "Pálfi décrit l'unification de récits distincts en une généalogie familiale. Tester cette approche dans un nouvel exercice : Relier trois récits originaux par thèmes récurrents et objets transformés.",
          "pt": "Pálfi descreve unir narrativas distintas numa genealogia familiar. Testar esta abordagem num novo exercício: Ligar três contos originais por temas recorrentes e objetos transformados."
        },
        "sourceIds": [
          "s1",
          "s4",
          "s7"
        ]
      },
      {
        "id": "taxidermia-props",
        "area": "research",
        "prompt": {
          "en": "The sources describe collaboration among prop fabrication, makeup and animation departments. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver samarbeid mellom rekvisittbygging, sminke og animasjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent la collaboration entre fabrication, maquillage et animation. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem colaboração entre fabricação, maquilhagem e animação. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prototype an original abstract object and document handoffs between craft departments",
              "nb": "Lag prototype på et originalt abstrakt objekt og dokumenter overlevering mellom fagavdelinger",
              "fr": "Prototyper un objet abstrait original et documenter les transferts entre métiers",
              "pt": "Prototipar objeto abstrato original e documentar transferências entre departamentos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Design all components independently without matching their interfaces",
              "nb": "Design alle komponenter uavhengig uten å samordne grensesnittene",
              "fr": "Concevoir chaque composant indépendamment sans harmoniser ses interfaces",
              "pt": "Conceber componentes independentemente sem harmonizar interfaces"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe collaboration among prop fabrication, makeup and animation departments. Test this approach in a new exercise: Prototype an original abstract object and document handoffs between craft departments.",
          "nb": "Kildene beskriver samarbeid mellom rekvisittbygging, sminke og animasjon. Prøv denne tilnærmingen i en ny øvelse: Lag prototype på et originalt abstrakt objekt og dokumenter overlevering mellom fagavdelinger.",
          "fr": "Les sources décrivent la collaboration entre fabrication, maquillage et animation. Tester cette approche dans un nouvel exercice : Prototyper un objet abstrait original et documenter les transferts entre métiers.",
          "pt": "As fontes descrevem colaboração entre fabricação, maquilhagem e animação. Testar esta abordagem num novo exercício: Prototipar objeto abstrato original e documentar transferências entre departamentos."
        },
        "sourceIds": [
          "s0",
          "s1",
          "s5"
        ]
      },
      {
        "id": "taxidermia-texture",
        "area": "camera",
        "prompt": {
          "en": "The critical and craft sources discuss tactile surfaces as an organizing visual principle. Which approach would you test in a new production exercise?",
          "nb": "Kritiske kilder og fagkilder omtaler taktile overflater som et organiserende visuelt prinsipp. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources critiques et techniques évoquent les surfaces tactiles comme principe visuel. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes críticas e técnicas abordam superfícies táteis como princípio visual. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Judge all materials solely from unlit design sketches",
              "nb": "Vurder alle materialer utelukkende fra ubelyste designskisser",
              "fr": "Juger tous les matériaux uniquement sur des esquisses non éclairées",
              "pt": "Avaliar materiais apenas por esboços sem iluminação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test light across harmless sculptural materials to compare their visual texture",
              "nb": "Test lys på ufarlige skulpturmaterialer for å sammenligne visuell tekstur",
              "fr": "Tester la lumière sur des matériaux sculpturaux inoffensifs pour comparer leurs textures",
              "pt": "Testar luz sobre materiais escultóricos inofensivos para comparar textura visual"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The critical and craft sources discuss tactile surfaces as an organizing visual principle. Test this approach in a new exercise: Test light across harmless sculptural materials to compare their visual texture.",
          "nb": "Kritiske kilder og fagkilder omtaler taktile overflater som et organiserende visuelt prinsipp. Prøv denne tilnærmingen i en ny øvelse: Test lys på ufarlige skulpturmaterialer for å sammenligne visuell tekstur.",
          "fr": "Les sources critiques et techniques évoquent les surfaces tactiles comme principe visuel. Tester cette approche dans un nouvel exercice : Tester la lumière sur des matériaux sculpturaux inoffensifs pour comparer leurs textures.",
          "pt": "As fontes críticas e técnicas abordam superfícies táteis como princípio visual. Testar esta abordagem num novo exercício: Testar luz sobre materiais escultóricos inofensivos para comparar textura visual."
        },
        "sourceIds": [
          "s5",
          "s6",
          "s9"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_killing_of_a_sacred_deer_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Emergent mythic parallels, sterile spaces and designed ambience",
      "nb": "Fremvoksende mytiske paralleller, sterile rom og utformet miljølyd",
      "fr": "Parallèles mythiques émergents, espaces stériles et ambiance sonore",
      "pt": "Paralelos míticos emergentes, espaços estéreis e ambiente sonoro"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Yorgos Lanthimos, director of 'The Killing of a Sacred Deer', says he doesn't want to shoot digitally again",
        "publisher": "Kodak",
        "url": "https://www.kodak.com/en/motion/blog-post/the-killing-of-a-sacred-deer/"
      },
      {
        "id": "s3",
        "title": "Yorgos Lanthimos • Director",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/328991/"
      },
      {
        "id": "s4",
        "title": "On Sacred Deers and Ghost Stories: Talking with Production Designer Jade Healy",
        "publisher": "Bright Lights Film Journal",
        "url": "https://brightlightsfilm.com/sacred-deer-ghost-story-tonya-harding-interview-production-designer-jade-healy/"
      },
      {
        "id": "s5",
        "title": "Colin Farrell & Yorgos Lanthimos on their new revenge movie",
        "publisher": "Dazed",
        "url": "https://editors.dazeddigital.com/film-tv/article/37922/1/killing-of-a-sacred-deer-colin-farrell-interview"
      },
      {
        "id": "s6",
        "title": "Interview: Johnnie Burn on Creating the Sound for The Favourite",
        "publisher": "Designing Sound",
        "url": "https://designingsound.org/2018/12/19/interview-johnnie-burn-on-creating-the-sound-for-the-favourite/"
      },
      {
        "id": "s10",
        "title": "Film of the week: The Killing of a Sacred Deer replays Greek tragedy as modernist guignol",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/sight-and-sound/reviews/film-week-killing-sacred-deer-replays-greek-tragedy-modernist-guignol"
      }
    ],
    "questions": [
      {
        "id": "deer-myth",
        "area": "research",
        "prompt": {
          "en": "Lanthimos says parallels with Iphigenia emerged while writing an original story. Which approach would you test in a new production exercise?",
          "nb": "Lanthimos sier paralleller til Ifigenia oppsto under skrivingen av en original fortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Lanthimos dit que les parallèles avec Iphigénie sont apparus pendant l'écriture d'un récit original. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Lanthimos diz que paralelos com Ifigénia surgiram durante a escrita de uma narrativa original. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare an original fictional conflict with a myth without forcing literal correspondence",
              "nb": "Sammenlign en original fiktiv konflikt med en myte uten å tvinge fram bokstavelig samsvar",
              "fr": "Comparer un conflit fictif original à un mythe sans imposer une correspondance littérale",
              "pt": "Comparar conflito fictício original com mito sem impor correspondência literal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace all original characters with literal mythological equivalents",
              "nb": "Erstatt alle originale karakterer med bokstavelige mytologiske motstykker",
              "fr": "Remplacer tous les personnages originaux par des équivalents mythologiques littéraux",
              "pt": "Substituir todas as personagens originais por equivalentes mitológicos literais"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Lanthimos says parallels with Iphigenia emerged while writing an original story. Test this approach in a new exercise: Compare an original fictional conflict with a myth without forcing literal correspondence.",
          "nb": "Lanthimos sier paralleller til Ifigenia oppsto under skrivingen av en original fortelling. Prøv denne tilnærmingen i en ny øvelse: Sammenlign en original fiktiv konflikt med en myte uten å tvinge fram bokstavelig samsvar.",
          "fr": "Lanthimos dit que les parallèles avec Iphigénie sont apparus pendant l'écriture d'un récit original. Tester cette approche dans un nouvel exercice : Comparer un conflit fictif original à un mythe sans imposer une correspondance littérale.",
          "pt": "Lanthimos diz que paralelos com Ifigénia surgiram durante a escrita de uma narrativa original. Testar esta abordagem num novo exercício: Comparar conflito fictício original com mito sem impor correspondência literal."
        },
        "sourceIds": [
          "s3",
          "s10"
        ]
      },
      {
        "id": "deer-space",
        "area": "camera",
        "prompt": {
          "en": "Healy describes sterile environments and long architectural lines. Which approach would you test in a new production exercise?",
          "nb": "Healy beskriver sterile miljøer og lange arkitektoniske linjer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Healy décrit des espaces stériles et de longues lignes architecturales. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Healy descreve espaços estéreis e longas linhas arquitetónicas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare symmetrical and asymmetrical framing in a neutral architectural interior",
              "nb": "Sammenlign symmetrisk og asymmetrisk utsnitt i et nøytralt arkitektonisk interiør",
              "fr": "Comparer cadrages symétriques et asymétriques dans un intérieur architectural neutre",
              "pt": "Comparar enquadramentos simétricos e assimétricos num interior arquitetónico neutro"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Ignore the architecture when planning composition",
              "nb": "Ignorer arkitekturen når komposisjonen planlegges",
              "fr": "Ignorer l'architecture en préparant la composition",
              "pt": "Ignorar arquitetura ao planear composição"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Healy describes sterile environments and long architectural lines. Test this approach in a new exercise: Compare symmetrical and asymmetrical framing in a neutral architectural interior.",
          "nb": "Healy beskriver sterile miljøer og lange arkitektoniske linjer. Prøv denne tilnærmingen i en ny øvelse: Sammenlign symmetrisk og asymmetrisk utsnitt i et nøytralt arkitektonisk interiør.",
          "fr": "Healy décrit des espaces stériles et de longues lignes architecturales. Tester cette approche dans un nouvel exercice : Comparer cadrages symétriques et asymétriques dans un intérieur architectural neutre.",
          "pt": "Healy descreve espaços estéreis e longas linhas arquitetónicas. Testar esta abordagem num novo exercício: Comparar enquadramentos simétricos e assimétricos num interior arquitetónico neutro."
        },
        "sourceIds": [
          "s0",
          "s4"
        ]
      },
      {
        "id": "deer-sound",
        "area": "sound",
        "prompt": {
          "en": "The sound team developed realistic but manipulated sound textures. Which approach would you test in a new production exercise?",
          "nb": "Lydteamet utviklet realistiske, men bearbeidede lydteksturer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'équipe son a développé des textures réalistes mais manipulées. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A equipa de som desenvolveu texturas realistas mas manipuladas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace all ambient details with continuous music",
              "nb": "Erstatt alle miljølyddetaljer med kontinuerlig musikk",
              "fr": "Remplacer tous les détails ambiants par de la musique continue",
              "pt": "Substituir todos os detalhes ambientes por música contínua"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select sounds independently of the image and narrative meaning",
              "nb": "Velg lyd uavhengig av bilde og fortellermessig mening",
              "fr": "Choisir les sons indépendamment de l'image et du sens narratif",
              "pt": "Escolher sons independentemente da imagem e sentido narrativo"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare untreated and subtly transformed room tone for a fictional conversation",
              "nb": "Sammenlign ubearbeidet og subtilt bearbeidet romlyd til en fiktiv samtale",
              "fr": "Comparer une ambiance brute et subtilement transformée pour une conversation fictive",
              "pt": "Comparar ambiente bruto e subtilmente transformado para conversa fictícia"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sound team developed realistic but manipulated sound textures. Test this approach in a new exercise: Compare untreated and subtly transformed room tone for a fictional conversation.",
          "nb": "Lydteamet utviklet realistiske, men bearbeidede lydteksturer. Prøv denne tilnærmingen i en ny øvelse: Sammenlign ubearbeidet og subtilt bearbeidet romlyd til en fiktiv samtale.",
          "fr": "L'équipe son a développé des textures réalistes mais manipulées. Tester cette approche dans un nouvel exercice : Comparer une ambiance brute et subtilement transformée pour une conversation fictive.",
          "pt": "A equipa de som desenvolveu texturas realistas mas manipuladas. Testar esta abordagem num novo exercício: Comparar ambiente bruto e subtilmente transformado para conversa fictícia."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_house_that_jack_built_2018",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Mixed-media editing, location coordination and archival rights",
      "nb": "Blandet medieklipping, stedssamordning og arkivrettigheter",
      "fr": "Montage multimédia, coordination des lieux et droits d'archives",
      "pt": "Montagem multimédia, coordenação de locais e direitos de arquivo"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The House that Jack Built",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/house-jack-built"
      },
      {
        "id": "s2",
        "title": "Inspelningsstart för Lars von Triers THE HOUSE THAT JACK BUILT",
        "publisher": "Film i Väst",
        "url": "https://filmivast.se/nyheter-press/nyheter/inspelningsstart-for-lars-von-triers-the-house-that-jack-built"
      },
      {
        "id": "s3",
        "title": "Lars von Triers THE HOUSE THAT JACK BUILT i Cannes",
        "publisher": "Film i Väst",
        "url": "https://filmivast.se/nyheter-press/nyheter/lars-von-triers-the-house-that-jack-built-i-cannes"
      },
      {
        "id": "s4",
        "title": "Interview: Manuel Alberto Claro",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-manuel-alberto-claro/"
      },
      {
        "id": "s6",
        "title": "IFC Films acquires Lars von Trier’s The House that Jack Built for the USA",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/newsdetail/329124/"
      }
    ],
    "questions": [
      {
        "id": "house-media",
        "area": "editing",
        "prompt": {
          "en": "Claro describes scripted mixed-media passages and cinematic digressions. Which approach would you test in a new production exercise?",
          "nb": "Claro beskriver manusfestede blandede mediepassasjer og filmatiske digresjoner. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Claro décrit des passages multimédias scénarisés et des digressions filmiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Claro descreve passagens multimédia previstas no argumento e digressões cinematográficas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test an original essay montage of licensed stills and fictional footage on an art topic",
              "nb": "Test en original essaymontasje av klarerte stillbilder og fiktive opptak om kunst",
              "fr": "Tester un montage-essai original d'images autorisées et de prises fictives sur l'art",
              "pt": "Testar montagem-ensaio original de imagens autorizadas e planos fictícios sobre arte"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Insert unrelated images without a thematic or editorial link",
              "nb": "Sett inn urelaterte bilder uten tematisk eller redaksjonell kobling",
              "fr": "Insérer des images sans lien thématique ni éditorial",
              "pt": "Inserir imagens sem ligação temática ou editorial"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Claro describes scripted mixed-media passages and cinematic digressions. Test this approach in a new exercise: Test an original essay montage of licensed stills and fictional footage on an art topic.",
          "nb": "Claro beskriver manusfestede blandede mediepassasjer og filmatiske digresjoner. Prøv denne tilnærmingen i en ny øvelse: Test en original essaymontasje av klarerte stillbilder og fiktive opptak om kunst.",
          "fr": "Claro décrit des passages multimédias scénarisés et des digressions filmiques. Tester cette approche dans un nouvel exercice : Tester un montage-essai original d'images autorisées et de prises fictives sur l'art.",
          "pt": "Claro descreve passagens multimédia previstas no argumento e digressões cinematográficas. Testar esta abordagem num novo exercício: Testar montagem-ensaio original de imagens autorizadas e planos fictícios sobre arte."
        },
        "sourceIds": [
          "s0",
          "s4"
        ]
      },
      {
        "id": "house-locations",
        "area": "research",
        "prompt": {
          "en": "The sources document studio and location work in several Nordic production environments. Which approach would you test in a new production exercise?",
          "nb": "Kildene dokumenterer studio- og stedsopptak i flere nordiske produksjonsmiljøer. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources documentent des tournages en studio et en extérieur dans plusieurs milieux nordiques. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes documentam rodagem em estúdio e locais em vários ambientes nórdicos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Make a neutral location continuity chart for props, lighting and crew handoffs",
              "nb": "Lag et nøytralt stedskontinuitetsskjema for rekvisitter, lys og teamoverlevering",
              "fr": "Créer un tableau neutre de continuité des lieux pour accessoires, lumière et transferts",
              "pt": "Criar tabela neutra de continuidade de locais para adereços, luz e transferências"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a familiar approach without checking relevant evidence",
              "nb": "Velg en kjent tilnærming uten å sjekke relevant dokumentasjon",
              "fr": "Choisir une approche familière sans vérifier les sources pertinentes",
              "pt": "Escolher abordagem familiar sem verificar fontes relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources document studio and location work in several Nordic production environments. Test this approach in a new exercise: Make a neutral location continuity chart for props, lighting and crew handoffs.",
          "nb": "Kildene dokumenterer studio- og stedsopptak i flere nordiske produksjonsmiljøer. Prøv denne tilnærmingen i en ny øvelse: Lag et nøytralt stedskontinuitetsskjema for rekvisitter, lys og teamoverlevering.",
          "fr": "Les sources documentent des tournages en studio et en extérieur dans plusieurs milieux nordiques. Tester cette approche dans un nouvel exercice : Créer un tableau neutre de continuité des lieux pour accessoires, lumière et transferts.",
          "pt": "As fontes documentam rodagem em estúdio e locais em vários ambientes nórdicos. Testar esta abordagem num novo exercício: Criar tabela neutra de continuidade de locais para adereços, luz e transferências."
        },
        "sourceIds": [
          "s2",
          "s3",
          "s6"
        ]
      },
      {
        "id": "house-rights",
        "area": "research",
        "prompt": {
          "en": "The cinematographer describes incorporating archival and online footage. Which approach would you test in a new production exercise?",
          "nb": "Filmfotografen beskriver bruk av arkivopptak og nettmateriale. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le directeur photo décrit l'intégration d'archives et de vidéos en ligne. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O diretor de fotografia descreve integração de arquivos e vídeos online. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all material publicly accessible online is free to reuse",
              "nb": "Anta at alt offentlig nettmateriale er fritt å gjenbruke",
              "fr": "Supposer que tout contenu accessible en ligne est libre de réutilisation",
              "pt": "Supor que todo conteúdo acessível online é livre de reutilização"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Make all decisions before consulting relevant collaborators",
              "nb": "Ta alle avgjørelser før relevante samarbeidspartnere konsulteres",
              "fr": "Prendre toutes les décisions avant de consulter les collaborateurs concernés",
              "pt": "Tomar todas as decisões antes de consultar colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Maintain a rights ledger recording each clip's origin, permission and fictional context",
              "nb": "Før en rettighetslogg med hvert klipps opphav, tillatelse og fiktive kontekst",
              "fr": "Tenir un registre des droits avec origine, autorisation et contexte fictif de chaque extrait",
              "pt": "Manter registo de direitos com origem, autorização e contexto fictício de cada excerto"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The cinematographer describes incorporating archival and online footage. Test this approach in a new exercise: Maintain a rights ledger recording each clip's origin, permission and fictional context.",
          "nb": "Filmfotografen beskriver bruk av arkivopptak og nettmateriale. Prøv denne tilnærmingen i en ny øvelse: Før en rettighetslogg med hvert klipps opphav, tillatelse og fiktive kontekst.",
          "fr": "Le directeur photo décrit l'intégration d'archives et de vidéos en ligne. Tester cette approche dans un nouvel exercice : Tenir un registre des droits avec origine, autorisation et contexte fictif de chaque extrait.",
          "pt": "O diretor de fotografia descreve integração de arquivos e vídeos online. Testar esta abordagem num novo exercício: Manter registo de direitos com origem, autorização e contexto fictício de cada excerto."
        },
        "sourceIds": [
          "s0",
          "s4"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_don_t_look_up_2021",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Satirical media montage, mixed formats and tonal calibration",
      "nb": "Satirisk mediemontasje, blandede formater og tonejustering",
      "fr": "Montage médiatique satirique, formats mixtes et calibration du ton",
      "pt": "Montagem mediática satírica, formatos mistos e calibração tonal"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Adam McKay Wants to Make Movies for The Now",
        "publisher": "Netflix Tudum",
        "url": "https://www.netflix.com/tudum/articles/adam-mckay-dont-look-up-interview"
      },
      {
        "id": "s1",
        "title": "How DP Linus Sandgren FSF ASC used Kodak 35mm to capture Adam McKay's apocalyptic satire 'Don't Look Up'",
        "publisher": "Kodak",
        "url": "https://www.kodak.com/en/motion/blog-post/dont-look-up/"
      },
      {
        "id": "s2",
        "title": "Art of the Cut: All-Star Comedy ‘Don't Look Up’ Pulls No Punchlines",
        "publisher": "Frame.io Insider",
        "url": "https://blog.frame.io/2022/01/12/art-of-the-cut-dont-look-up-dicaprio-laurence-streep/"
      },
      {
        "id": "s4",
        "title": "How ‘Don't Look Up’ Film Editor's Wedding Video Ended Up in the Movie's Final Montage",
        "publisher": "TheWrap",
        "url": "https://www.thewrap.com/dont-look-up-ending-wedding-video-editor-hank-corwin/"
      }
    ],
    "questions": [
      {
        "id": "dontlook-montage",
        "area": "editing",
        "prompt": {
          "en": "Corwin describes associative collage and editorial selection of reaction material. Which approach would you test in a new production exercise?",
          "nb": "Corwin beskriver assosiativ kollasj og klipperens utvalg av reaksjonsmateriale. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Corwin décrit le collage associatif et la sélection de réactions au montage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Corwin descreve colagem associativa e seleção de material de reação na montagem. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Edit a fictional media collage about a harmless public event and test its clarity",
              "nb": "Klipp en fiktiv mediekollasj om en ufarlig offentlig hendelse og test tydeligheten",
              "fr": "Monter un collage médiatique fictif sur un événement public inoffensif et tester sa clarté",
              "pt": "Montar colagem mediática fictícia sobre evento público inofensivo e testar clareza"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select fragments only by visual novelty regardless of context",
              "nb": "Velg fragmenter bare etter visuell nyhet uansett kontekst",
              "fr": "Choisir les fragments uniquement selon leur nouveauté visuelle",
              "pt": "Escolher fragmentos apenas pela novidade visual independentemente do contexto"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Corwin describes associative collage and editorial selection of reaction material. Test this approach in a new exercise: Edit a fictional media collage about a harmless public event and test its clarity.",
          "nb": "Corwin beskriver assosiativ kollasj og klipperens utvalg av reaksjonsmateriale. Prøv denne tilnærmingen i en ny øvelse: Klipp en fiktiv mediekollasj om en ufarlig offentlig hendelse og test tydeligheten.",
          "fr": "Corwin décrit le collage associatif et la sélection de réactions au montage. Tester cette approche dans un nouvel exercice : Monter un collage médiatique fictif sur un événement public inoffensif et tester sa clarté.",
          "pt": "Corwin descreve colagem associativa e seleção de material de reação na montagem. Testar esta abordagem num novo exercício: Montar colagem mediática fictícia sobre evento público inofensivo e testar clareza."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s4"
        ]
      },
      {
        "id": "dontlook-formats",
        "area": "camera",
        "prompt": {
          "en": "Sandgren describes anamorphic photography alongside phone and television formats. Which approach would you test in a new production exercise?",
          "nb": "Sandgren beskriver anamorfisk foto sammen med telefon- og TV-formater. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Sandgren décrit la photographie anamorphique avec des formats téléphone et télévision. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Sandgren descreve fotografia anamórfica com formatos de telemóvel e televisão. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Change exposure and framing arbitrarily without testing continuity",
              "nb": "Endre eksponering og utsnitt vilkårlig uten å teste kontinuitet",
              "fr": "Modifier arbitrairement exposition et cadre sans tester la continuité",
              "pt": "Alterar exposição e quadro arbitrariamente sem testar continuidade"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create a visual guide distinguishing fictional broadcast, phone and cinematic footage",
              "nb": "Lag en visuell manual som skiller fiktive TV-, telefon- og filmopptak",
              "fr": "Créer un guide visuel distinguant images fictives de télévision, téléphone et cinéma",
              "pt": "Criar guia visual distinguindo imagens fictícias de televisão, telemóvel e cinema"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Normalize every format until its narrative origin is indistinguishable",
              "nb": "Normaliser alle formater til deres fortellermessige opphav ikke kan skilles",
              "fr": "Normaliser tous les formats jusqu'à rendre leur origine narrative indistincte",
              "pt": "Normalizar formatos até tornar sua origem narrativa indistinguível"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Sandgren describes anamorphic photography alongside phone and television formats. Test this approach in a new exercise: Create a visual guide distinguishing fictional broadcast, phone and cinematic footage.",
          "nb": "Sandgren beskriver anamorfisk foto sammen med telefon- og TV-formater. Prøv denne tilnærmingen i en ny øvelse: Lag en visuell manual som skiller fiktive TV-, telefon- og filmopptak.",
          "fr": "Sandgren décrit la photographie anamorphique avec des formats téléphone et télévision. Tester cette approche dans un nouvel exercice : Créer un guide visuel distinguant images fictives de télévision, téléphone et cinéma.",
          "pt": "Sandgren descreve fotografia anamórfica com formatos de telemóvel e televisão. Testar esta abordagem num novo exercício: Criar guia visual distinguindo imagens fictícias de televisão, telemóvel e cinema."
        },
        "sourceIds": [
          "s1"
        ]
      },
      {
        "id": "dontlook-tone",
        "area": "editing",
        "prompt": {
          "en": "The sources describe dialogue improvisation and calibration of satirical tone. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver dialogimprovisasjon og justering av satirisk tone. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent l'improvisation dialoguée et la calibration du ton satirique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem improvisação de diálogo e calibração do tom satírico. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep every improvised line without evaluating its narrative role",
              "nb": "Behold alle improviserte replikker uten å vurdere deres fortellermessige rolle",
              "fr": "Garder toutes les répliques improvisées sans évaluer leur rôle narratif",
              "pt": "Manter todas as falas improvisadas sem avaliar o papel narrativo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Determine every cut solely by a fixed duration template",
              "nb": "Bestem alle klipp utelukkende etter en fast varighetsmal",
              "fr": "Déterminer chaque coupe uniquement selon un modèle de durée fixe",
              "pt": "Determinar cada corte apenas por modelo de duração fixa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare two original satirical dialogue cuts for comprehension and comic timing",
              "nb": "Sammenlign to originale satiriske dialogklipp for forståelse og komisk timing",
              "fr": "Comparer deux montages dialogués satiriques originaux pour compréhension et rythme comique",
              "pt": "Comparar duas montagens de diálogo satírico original pela compreensão e ritmo cómico"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe dialogue improvisation and calibration of satirical tone. Test this approach in a new exercise: Compare two original satirical dialogue cuts for comprehension and comic timing.",
          "nb": "Kildene beskriver dialogimprovisasjon og justering av satirisk tone. Prøv denne tilnærmingen i en ny øvelse: Sammenlign to originale satiriske dialogklipp for forståelse og komisk timing.",
          "fr": "Les sources décrivent l'improvisation dialoguée et la calibration du ton satirique. Tester cette approche dans un nouvel exercice : Comparer deux montages dialogués satiriques originaux pour compréhension et rythme comique.",
          "pt": "As fontes descrevem improvisação de diálogo e calibração do tom satírico. Testar esta abordagem num novo exercício: Comparar duas montagens de diálogo satírico original pela compreensão e ritmo cómico."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_mystery_train_1989",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Parallel stories, Memphis locations and restrained color",
      "nb": "Parallelle fortellinger, Memphis-miljøer og tilbakeholden fargebruk",
      "fr": "Récits parallèles, lieux de Memphis et couleurs retenues",
      "pt": "Narrativas paralelas, locais de Memphis e cores contidas"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Mystery Train",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/mystery-train/"
      },
      {
        "id": "s1",
        "title": "Mystery Train",
        "publisher": "Criterion Collection",
        "url": "https://www.criterion.com/films/2057-mystery-train"
      },
      {
        "id": "s2",
        "title": "Mystery Train: Strangers in the Night",
        "publisher": "Criterion Collection",
        "url": "https://www.criterion.com/current/posts/1488-mystery-train-strangers-in-the-night"
      },
      {
        "id": "s3",
        "title": "Remembering Robby Müller",
        "publisher": "American Cinematographer",
        "url": "https://theasc.com/articles/remembering-robby-m%C3%BCller"
      }
    ],
    "questions": [
      {
        "id": "mysterytrain-time",
        "area": "editing",
        "prompt": {
          "en": "Jarmusch describes a trilogy unfolding across one day. Which approach would you test in a new production exercise?",
          "nb": "Jarmusch beskriver en trilogi som utspiller seg over ett døgn. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Jarmusch décrit une trilogie qui se déroule sur une journée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Jarmusch descreve uma trilogia que decorre num dia. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Create a shared timeline for three fictional stories and repeat a landmark event",
              "nb": "Lag en felles tidslinje for tre fiktive fortellinger og gjenta en markørhendelse",
              "fr": "Créer une chronologie commune à trois récits fictifs et répéter un événement repère",
              "pt": "Criar uma cronologia comum a três narrativas fictícias e repetir um evento de referência"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Place shared events at inconsistent times without narrative justification",
              "nb": "Plasser felles hendelser på uforenlige tidspunkter uten fortellermessig begrunnelse",
              "fr": "Placer les événements communs à des heures incompatibles sans justification narrative",
              "pt": "Colocar eventos comuns em horas incompatíveis sem justificação narrativa"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly without viewing the complete sequence",
              "nb": "Lås første sammenklipp uten å se hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans visionner la séquence complète",
              "pt": "Bloquear primeira montagem sem ver sequência completa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jarmusch describes a trilogy unfolding across one day. Test this approach in a new exercise: Create a shared timeline for three fictional stories and repeat a landmark event.",
          "nb": "Jarmusch beskriver en trilogi som utspiller seg over ett døgn. Prøv denne tilnærmingen i en ny øvelse: Lag en felles tidslinje for tre fiktive fortellinger og gjenta en markørhendelse.",
          "fr": "Jarmusch décrit une trilogie qui se déroule sur une journée. Tester cette approche dans un nouvel exercice : Créer une chronologie commune à trois récits fictifs et répéter un événement repère.",
          "pt": "Jarmusch descreve uma trilogia que decorre num dia. Testar esta abordagem num novo exercício: Criar uma cronologia comum a três narrativas fictícias e repetir um evento de referência."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "mysterytrain-place",
        "area": "research",
        "prompt": {
          "en": "Criterion describes repeated views of the same Memphis geography. Which approach would you test in a new production exercise?",
          "nb": "Criterion beskriver gjentatte visninger av den samme Memphis-geografien. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Criterion décrit des vues répétées de la même géographie de Memphis. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A Criterion descreve vistas repetidas da mesma geografia de Memphis. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map recurring locations and select a distinct viewpoint for each character",
              "nb": "Kartlegg gjentakende steder og velg et eget perspektiv for hver karakter",
              "fr": "Cartographier les lieux récurrents et choisir un point de vue distinct par personnage",
              "pt": "Mapear locais recorrentes e escolher uma perspetiva distinta por personagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose unrelated locations for each return to the same fictional place",
              "nb": "Velg urelaterte steder hver gang fortellingen vender tilbake til samme fiktive sted",
              "fr": "Choisir des lieux sans rapport à chaque retour au même lieu fictif",
              "pt": "Escolher locais sem relação a cada retorno ao mesmo local fictício"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Criterion describes repeated views of the same Memphis geography. Test this approach in a new exercise: Map recurring locations and select a distinct viewpoint for each character.",
          "nb": "Criterion beskriver gjentatte visninger av den samme Memphis-geografien. Prøv denne tilnærmingen i en ny øvelse: Kartlegg gjentakende steder og velg et eget perspektiv for hver karakter.",
          "fr": "Criterion décrit des vues répétées de la même géographie de Memphis. Tester cette approche dans un nouvel exercice : Cartographier les lieux récurrents et choisir un point de vue distinct par personnage.",
          "pt": "A Criterion descreve vistas repetidas da mesma geografia de Memphis. Testar esta abordagem num novo exercício: Mapear locais recorrentes e escolher uma perspetiva distinta por personagem."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "mysterytrain-color",
        "area": "camera",
        "prompt": {
          "en": "The essay describes a limited palette punctuated by red. Which approach would you test in a new production exercise?",
          "nb": "Essayet beskriver en avgrenset palett med innslag av rødt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'essai décrit une palette limitée ponctuée de rouge. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O ensaio descreve uma paleta limitada pontuada de vermelho. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Give every set an unrelated saturated palette",
              "nb": "Gi hvert sett en urelatert mettet fargepalett",
              "fr": "Donner à chaque décor une palette saturée sans rapport",
              "pt": "Dar a cada cenário uma paleta saturada sem relação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a restrained palette with one purposeful accent across several sets",
              "nb": "Test en nedtonet palett med én bevisst aksentfarge på flere sett",
              "fr": "Tester une palette retenue avec une couleur d'accent choisie dans plusieurs décors",
              "pt": "Testar uma paleta contida com uma cor de destaque intencional em vários cenários"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The essay describes a limited palette punctuated by red. Test this approach in a new exercise: Test a restrained palette with one purposeful accent across several sets.",
          "nb": "Essayet beskriver en avgrenset palett med innslag av rødt. Prøv denne tilnærmingen i en ny øvelse: Test en nedtonet palett med én bevisst aksentfarge på flere sett.",
          "fr": "L'essai décrit une palette limitée ponctuée de rouge. Tester cette approche dans un nouvel exercice : Tester une palette retenue avec une couleur d'accent choisie dans plusieurs décors.",
          "pt": "O ensaio descreve uma paleta limitada pontuada de vermelho. Testar esta abordagem num novo exercício: Testar uma paleta contida com uma cor de destaque intencional em vários cenários."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_smoke_1995",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Ensemble writing, recurring sets and scripted versus improvised performance",
      "nb": "Ensemblemanus, gjentakende sett og manusstyrt versus improvisert spill",
      "fr": "Écriture collective, décors récurrents et jeu écrit ou improvisé",
      "pt": "Escrita de elenco, cenários recorrentes e atuação escrita ou improvisada"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Wayne Wang",
        "publisher": "BOMB Magazine",
        "url": "https://bombmagazine.org/articles/1995/10/01/wayne-wang/"
      },
      {
        "id": "s1",
        "title": "Writing, Filming, Smoking",
        "publisher": "The New Yorker",
        "url": "https://www.newyorker.com/magazine/1994/07/18/writing-filming-smoking"
      },
      {
        "id": "s2",
        "title": "1995 Yearbook",
        "publisher": "Berlin International Film Festival",
        "url": "https://www.berlinale.de/en/archive/yearbooks/1995.html"
      },
      {
        "id": "s3",
        "title": "Man in the Dark: Paul Auster and the Cinema",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/features/man-dark-paul-auster-cinema"
      }
    ],
    "questions": [
      {
        "id": "smoke-adapt",
        "area": "research",
        "prompt": {
          "en": "Auster and Wang expanded a short story into an ensemble film. Which approach would you test in a new production exercise?",
          "nb": "Auster og Wang utvidet en novelle til en ensemblefilm. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Auster et Wang ont développé une nouvelle en film choral. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Auster e Wang expandiram um conto para um filme coral. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Outline fictional secondary encounters that deepen the source story's themes",
              "nb": "Skisser fiktive sidemøter som utdyper kildetekstens temaer",
              "fr": "Esquisser des rencontres fictives secondaires approfondissant les thèmes du récit source",
              "pt": "Esboçar encontros fictícios secundários que aprofundem temas da narrativa original"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Add secondary characters without connecting them to the central theme",
              "nb": "Legg til bikarakterer uten forbindelse til hovedtemaet",
              "fr": "Ajouter des personnages secondaires sans lien avec le thème central",
              "pt": "Adicionar personagens secundárias sem ligação ao tema central"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Auster and Wang expanded a short story into an ensemble film. Test this approach in a new exercise: Outline fictional secondary encounters that deepen the source story's themes.",
          "nb": "Auster og Wang utvidet en novelle til en ensemblefilm. Prøv denne tilnærmingen i en ny øvelse: Skisser fiktive sidemøter som utdyper kildetekstens temaer.",
          "fr": "Auster et Wang ont développé une nouvelle en film choral. Tester cette approche dans un nouvel exercice : Esquisser des rencontres fictives secondaires approfondissant les thèmes du récit source.",
          "pt": "Auster e Wang expandiram um conto para um filme coral. Testar esta abordagem num novo exercício: Esboçar encontros fictícios secundários que aprofundem temas da narrativa original."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "smoke-set",
        "area": "camera",
        "prompt": {
          "en": "A former post office became the recurring cigar-store set. Which approach would you test in a new production exercise?",
          "nb": "Et tidligere postkontor ble det gjentakende sigarbutikksettet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Un ancien bureau de poste est devenu le décor récurrent du magasin de cigares. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Uma antiga estação de correios tornou-se o cenário recorrente da loja de charutos. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Design a reusable meeting-place set with clear entrances and varied compositions",
              "nb": "Utform et gjenbrukbart møtested med tydelige innganger og varierte komposisjoner",
              "fr": "Concevoir un lieu de rencontre réutilisable aux entrées claires et compositions variées",
              "pt": "Conceber um local de encontro reutilizável com entradas claras e composições variadas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Rebuild the entire set for every conversational scene",
              "nb": "Bygg om hele settet for hver samtalescene",
              "fr": "Reconstruire tout le décor pour chaque scène de conversation",
              "pt": "Reconstruir todo o cenário para cada cena de conversa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A former post office became the recurring cigar-store set. Test this approach in a new exercise: Design a reusable meeting-place set with clear entrances and varied compositions.",
          "nb": "Et tidligere postkontor ble det gjentakende sigarbutikksettet. Prøv denne tilnærmingen i en ny øvelse: Utform et gjenbrukbart møtested med tydelige innganger og varierte komposisjoner.",
          "fr": "Un ancien bureau de poste est devenu le décor récurrent du magasin de cigares. Tester cette approche dans un nouvel exercice : Concevoir un lieu de rencontre réutilisable aux entrées claires et compositions variées.",
          "pt": "Uma antiga estação de correios tornou-se o cenário recorrente da loja de charutos. Testar esta abordagem num novo exercício: Conceber um local de encontro reutilizável com entradas claras e composições variadas."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "smoke-improv",
        "area": "editing",
        "prompt": {
          "en": "The same characters and location supported both scripted and improvised films. Which approach would you test in a new production exercise?",
          "nb": "De samme karakterene og stedet ble brukt i både manusstyrt og improvisert film. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les mêmes personnages et lieu ont servi à un film écrit et à un film improvisé. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As mesmas personagens e local serviram filmes escritos e improvisados. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume improvisation requires no editorial selection",
              "nb": "Anta at improvisasjon ikke krever redaksjonelt utvalg",
              "fr": "Supposer que l'improvisation ne nécessite aucune sélection au montage",
              "pt": "Supor que improvisação dispensa seleção na montagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly without viewing the complete sequence",
              "nb": "Lås første sammenklipp uten å se hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans visionner la séquence complète",
              "pt": "Bloquear primeira montagem sem ver sequência completa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a scripted dialogue cut with a consented improvised variation",
              "nb": "Sammenlign et manusstyrt dialogklipp med en avtalt improvisert variant",
              "fr": "Comparer un montage dialogué écrit à une variation improvisée consentie",
              "pt": "Comparar montagem de diálogo escrito com variação improvisada consentida"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The same characters and location supported both scripted and improvised films. Test this approach in a new exercise: Compare a scripted dialogue cut with a consented improvised variation.",
          "nb": "De samme karakterene og stedet ble brukt i både manusstyrt og improvisert film. Prøv denne tilnærmingen i en ny øvelse: Sammenlign et manusstyrt dialogklipp med en avtalt improvisert variant.",
          "fr": "Les mêmes personnages et lieu ont servi à un film écrit et à un film improvisé. Tester cette approche dans un nouvel exercice : Comparer un montage dialogué écrit à une variation improvisée consentie.",
          "pt": "As mesmas personagens e local serviram filmes escritos e improvisados. Testar esta abordagem num novo exercício: Comparar montagem de diálogo escrito com variação improvisada consentida."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_man_who_wasn_t_there_2001",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Monochrome photography, tonal design and noir references",
      "nb": "Svart-hvitt-foto, tonedesign og noir-referanser",
      "fr": "Photographie monochrome, conception tonale et références au noir",
      "pt": "Fotografia monocromática, conceção tonal e referências noir"
    },
    "sources": [
      {
        "id": "s0",
        "title": "With and Without Color",
        "publisher": "Roger A. Deakins",
        "url": "https://www.rogerdeakins.com/forums/topic/with-and-without-color/"
      },
      {
        "id": "s1",
        "title": "Framing Small Moments",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2001-oct-28-ca-62479-story.html"
      },
      {
        "id": "s2",
        "title": "The Man Who Wasn't There",
        "publisher": "Criterion Collection",
        "url": "https://www.criterion.com/films/34563-the-man-who-wasn-t-there"
      },
      {
        "id": "s3",
        "title": "The Man Who Wasn't There",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/the-man-who-wasn-t-there/"
      }
    ],
    "questions": [
      {
        "id": "manthere-process",
        "area": "camera",
        "prompt": {
          "en": "Deakins describes shooting color stock and printing to monochrome. Which approach would you test in a new production exercise?",
          "nb": "Deakins beskriver opptak på fargefilm og kopiering til svart-hvitt. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Deakins décrit la prise de vues sur pellicule couleur et le tirage monochrome. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Deakins descreve captação em película a cores e impressão monocromática. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test how different colors translate to distinct grayscale values",
              "nb": "Test hvordan ulike farger oversettes til forskjellige gråtoner",
              "fr": "Tester la traduction de différentes couleurs en valeurs de gris distinctes",
              "pt": "Testar como cores diferentes se traduzem em valores de cinzento distintos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume contrasting hues always separate clearly in monochrome",
              "nb": "Anta at kontrasterende farger alltid skilles tydelig i svart-hvitt",
              "fr": "Supposer que les teintes contrastées restent toujours distinctes en monochrome",
              "pt": "Supor que tonalidades contrastantes se distinguem sempre em monocromático"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Deakins describes shooting color stock and printing to monochrome. Test this approach in a new exercise: Test how different colors translate to distinct grayscale values.",
          "nb": "Deakins beskriver opptak på fargefilm og kopiering til svart-hvitt. Prøv denne tilnærmingen i en ny øvelse: Test hvordan ulike farger oversettes til forskjellige gråtoner.",
          "fr": "Deakins décrit la prise de vues sur pellicule couleur et le tirage monochrome. Tester cette approche dans un nouvel exercice : Tester la traduction de différentes couleurs en valeurs de gris distinctes.",
          "pt": "Deakins descreve captação em película a cores e impressão monocromática. Testar esta abordagem num novo exercício: Testar como cores diferentes se traduzem em valores de cinzento distintos."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "manthere-reference",
        "area": "research",
        "prompt": {
          "en": "The sources distinguish contemporary monochrome from imitation of classic noir. Which approach would you test in a new production exercise?",
          "nb": "Kildene skiller moderne svart-hvitt fra etterligning av klassisk noir. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources distinguent le monochrome contemporain de l'imitation du noir classique. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes distinguem monocromático contemporâneo de imitação do noir clássico. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare reference frames and derive an original visual rule instead of copying",
              "nb": "Sammenlign referansebilder og utled en original visuell regel i stedet for å kopiere",
              "fr": "Comparer des images de référence et en déduire une règle visuelle originale",
              "pt": "Comparar imagens de referência e derivar uma regra visual original em vez de copiar"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reproduce a reference composition without considering the new narrative",
              "nb": "Kopier en referansekomposisjon uten hensyn til den nye fortellingen",
              "fr": "Reproduire une composition de référence sans considérer le nouveau récit",
              "pt": "Reproduzir composição de referência sem considerar a nova narrativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources distinguish contemporary monochrome from imitation of classic noir. Test this approach in a new exercise: Compare reference frames and derive an original visual rule instead of copying.",
          "nb": "Kildene skiller moderne svart-hvitt fra etterligning av klassisk noir. Prøv denne tilnærmingen i en ny øvelse: Sammenlign referansebilder og utled en original visuell regel i stedet for å kopiere.",
          "fr": "Les sources distinguent le monochrome contemporain de l'imitation du noir classique. Tester cette approche dans un nouvel exercice : Comparer des images de référence et en déduire une règle visuelle originale.",
          "pt": "As fontes distinguem monocromático contemporâneo de imitação do noir clássico. Testar esta abordagem num novo exercício: Comparar imagens de referência e derivar uma regra visual original em vez de copiar."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "manthere-tone",
        "area": "camera",
        "prompt": {
          "en": "Deakins emphasizes removing visual distractions from the subject. Which approach would you test in a new production exercise?",
          "nb": "Deakins fremhever å fjerne visuelle distraksjoner fra motivet. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Deakins insiste sur la suppression des distractions visuelles autour du sujet. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Deakins enfatiza remover distrações visuais do motivo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Select costume and background solely for their color saturation",
              "nb": "Velg kostyme og bakgrunn utelukkende etter fargemetning",
              "fr": "Choisir costume et fond uniquement selon leur saturation",
              "pt": "Escolher figurino e fundo apenas pela saturação"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test wardrobe and backgrounds for tonal separation around a portrait",
              "nb": "Test kostymer og bakgrunn for toneseparasjon rundt et portrett",
              "fr": "Tester costumes et fonds pour séparer les tons autour d'un portrait",
              "pt": "Testar figurinos e fundos para separação tonal em torno de um retrato"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Deakins emphasizes removing visual distractions from the subject. Test this approach in a new exercise: Test wardrobe and backgrounds for tonal separation around a portrait.",
          "nb": "Deakins fremhever å fjerne visuelle distraksjoner fra motivet. Prøv denne tilnærmingen i en ny øvelse: Test kostymer og bakgrunn for toneseparasjon rundt et portrett.",
          "fr": "Deakins insiste sur la suppression des distractions visuelles autour du sujet. Tester cette approche dans un nouvel exercice : Tester costumes et fonds pour séparer les tons autour d'un portrait.",
          "pt": "Deakins enfatiza remover distrações visuais do motivo. Testar esta abordagem num novo exercício: Testar figurinos e fundos para separação tonal em torno de um retrato."
        },
        "sourceIds": [
          "s0",
          "s2",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_american_splendor_2003",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Hybrid documentary, autobiographical authorship and mixed media",
      "nb": "Hybriddokumentar, selvbiografisk forfatterskap og blandede medier",
      "fr": "Documentaire hybride, autobiographie et médias mixtes",
      "pt": "Documentário híbrido, autoria autobiográfica e media mistos"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Dox Meet Comix in Hybrid Film",
        "publisher": "International Documentary Association",
        "url": "https://www.documentary.org/feature/dox-meet-comix-hybrid-film-filmmakers-discuss-making-american-splendor"
      },
      {
        "id": "s1",
        "title": "Documenting the Edges",
        "publisher": "Columbia Magazine",
        "url": "https://www.magazine.columbia.edu/article/documenting-edges"
      },
      {
        "id": "s2",
        "title": "American Splendor and Thirteen Turn 20",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/american-splendor-and-thirteen-turn-20-this-august/"
      },
      {
        "id": "s3",
        "title": "The 76th Academy Awards",
        "publisher": "Academy of Motion Picture Arts and Sciences",
        "url": "https://www.oscars.org/oscars/ceremonies/2004"
      }
    ],
    "questions": [
      {
        "id": "splendor-identity",
        "area": "research",
        "prompt": {
          "en": "The directors combine interviews and dramatization to represent multiple versions of Harvey. Which approach would you test in a new production exercise?",
          "nb": "Regissørene kombinerer intervjuer og dramatisering for å vise flere versjoner av Harvey. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les réalisateurs combinent entretiens et dramatisation pour représenter plusieurs versions de Harvey. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Os realizadores combinam entrevistas e dramatização para representar várias versões de Harvey. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Plan a consented interview and clearly identified fictional re-enactment of an ordinary experience",
              "nb": "Planlegg et intervju med samtykke og en tydelig merket fiktiv rekonstruksjon av en hverdagserfaring",
              "fr": "Prévoir un entretien consenti et une reconstitution fictive identifiée d'une expérience ordinaire",
              "pt": "Planear entrevista consentida e reconstituição fictícia identificada de experiência quotidiana"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present acted reconstruction as unedited documentary testimony",
              "nb": "Presenter spilt rekonstruksjon som uredigert dokumentarvitnesbyrd",
              "fr": "Présenter une reconstitution jouée comme témoignage documentaire brut",
              "pt": "Apresentar reconstituição encenada como testemunho documental bruto"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The directors combine interviews and dramatization to represent multiple versions of Harvey. Test this approach in a new exercise: Plan a consented interview and clearly identified fictional re-enactment of an ordinary experience.",
          "nb": "Regissørene kombinerer intervjuer og dramatisering for å vise flere versjoner av Harvey. Prøv denne tilnærmingen i en ny øvelse: Planlegg et intervju med samtykke og en tydelig merket fiktiv rekonstruksjon av en hverdagserfaring.",
          "fr": "Les réalisateurs combinent entretiens et dramatisation pour représenter plusieurs versions de Harvey. Tester cette approche dans un nouvel exercice : Prévoir un entretien consenti et une reconstitution fictive identifiée d'une expérience ordinaire.",
          "pt": "Os realizadores combinam entrevistas e dramatização para representar várias versões de Harvey. Testar esta abordagem num novo exercício: Planear entrevista consentida e reconstituição fictícia identificada de experiência quotidiana."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "splendor-media",
        "area": "editing",
        "prompt": {
          "en": "The film mixes animation, photographs and live-action imagery. Which approach would you test in a new production exercise?",
          "nb": "Filmen blander animasjon, fotografier og filmopptak. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le film mêle animation, photographies et prises de vues réelles. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O filme mistura animação, fotografias e imagens filmadas. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly without viewing the complete sequence",
              "nb": "Lås første sammenklipp uten å se hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans visionner la séquence complète",
              "pt": "Bloquear primeira montagem sem ver sequência completa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create a short original sequence where each medium has a distinct narrative function",
              "nb": "Lag en kort original sekvens der hvert medium har en egen fortellerfunksjon",
              "fr": "Créer une séquence originale où chaque médium a une fonction narrative distincte",
              "pt": "Criar sequência original em que cada meio tem função narrativa distinta"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Switch media at random without considering their informational role",
              "nb": "Bytt medium tilfeldig uten å vurdere informasjonsfunksjonen",
              "fr": "Changer de médium au hasard sans considérer sa fonction informative",
              "pt": "Mudar de meio ao acaso sem considerar função informativa"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film mixes animation, photographs and live-action imagery. Test this approach in a new exercise: Create a short original sequence where each medium has a distinct narrative function.",
          "nb": "Filmen blander animasjon, fotografier og filmopptak. Prøv denne tilnærmingen i en ny øvelse: Lag en kort original sekvens der hvert medium har en egen fortellerfunksjon.",
          "fr": "Le film mêle animation, photographies et prises de vues réelles. Tester cette approche dans un nouvel exercice : Créer une séquence originale où chaque médium a une fonction narrative distincte.",
          "pt": "O filme mistura animação, fotografias e imagens filmadas. Testar esta abordagem num novo exercício: Criar sequência original em que cada meio tem função narrativa distinta."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "splendor-source",
        "area": "research",
        "prompt": {
          "en": "The adaptation transforms autobiographical comics into a hybrid screenplay. Which approach would you test in a new production exercise?",
          "nb": "Adaptasjonen omformer selvbiografiske tegneserier til et hybridmanus. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'adaptation transforme une bande dessinée autobiographique en scénario hybride. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A adaptação transforma banda desenhada autobiográfica em argumento híbrido. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Transfer every drawn caption literally without testing cinematic expression",
              "nb": "Overfør hver tekstboks bokstavelig uten å teste filmatisk uttrykk",
              "fr": "Transférer chaque légende littéralement sans tester l'expression cinématographique",
              "pt": "Transferir cada legenda literalmente sem testar expressão cinematográfica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Adapt a self-authored comic panel into contrasting interview and scene outlines",
              "nb": "Bearbeid en egenprodusert tegneserierute til kontrasterende intervju- og sceneskisser",
              "fr": "Adapter une case de bande dessinée originale en plans d'entretien et de scène contrastés",
              "pt": "Adaptar vinheta de banda desenhada própria em esboços contrastantes de entrevista e cena"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The adaptation transforms autobiographical comics into a hybrid screenplay. Test this approach in a new exercise: Adapt a self-authored comic panel into contrasting interview and scene outlines.",
          "nb": "Adaptasjonen omformer selvbiografiske tegneserier til et hybridmanus. Prøv denne tilnærmingen i en ny øvelse: Bearbeid en egenprodusert tegneserierute til kontrasterende intervju- og sceneskisser.",
          "fr": "L'adaptation transforme une bande dessinée autobiographique en scénario hybride. Tester cette approche dans un nouvel exercice : Adapter une case de bande dessinée originale en plans d'entretien et de scène contrastés.",
          "pt": "A adaptação transforma banda desenhada autobiográfica em argumento híbrido. Testar esta abordagem num novo exercício: Adaptar vinheta de banda desenhada própria em esboços contrastantes de entrevista e cena."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_a_somewhat_gentle_man_2010",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Location-led revision, modest production and restrained comedy",
      "nb": "Stedsstyrt manusrevisjon, moderat produksjon og nedtonet komedie",
      "fr": "Révision par les lieux, production modeste et comédie retenue",
      "pt": "Revisão guiada por locais, produção modesta e comédia contida"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Hans Petter Moland — Director",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/138831/"
      },
      {
        "id": "s2",
        "title": "Hans Petter Moland: An Extremely Funny Gentleman",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/hans-petter-moland-an-extremely-funny-gentleman"
      },
      {
        "id": "s3",
        "title": "Hans Petter Moland, A Somewhat Gentle Man",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/18391-hans-peter-moland-a-somewhat-gentle-man/"
      }
    ],
    "questions": [
      {
        "id": "gentleman-writing",
        "area": "research",
        "prompt": {
          "en": "Moland describes locations and actors continuing the writing process. Which approach would you test in a new production exercise?",
          "nb": "Moland beskriver hvordan steder og skuespillere videreførte skriveprosessen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Moland décrit comment lieux et acteurs prolongent l'écriture. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Moland descreve como locais e atores prolongam a escrita. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Revise an original scene after a location visit and actor reading",
              "nb": "Revider en original scene etter befaring og gjennomlesning med skuespillere",
              "fr": "Réviser une scène originale après repérage et lecture avec les acteurs",
              "pt": "Rever cena original após visita ao local e leitura com atores"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Lock dialogue before seeing whether the location supports it",
              "nb": "Lås dialogen før du ser om opptaksstedet støtter den",
              "fr": "Verrouiller le dialogue avant de vérifier si le lieu le soutient",
              "pt": "Fixar diálogo antes de verificar se o local o sustenta"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Moland describes locations and actors continuing the writing process. Test this approach in a new exercise: Revise an original scene after a location visit and actor reading.",
          "nb": "Moland beskriver hvordan steder og skuespillere videreførte skriveprosessen. Prøv denne tilnærmingen i en ny øvelse: Revider en original scene etter befaring og gjennomlesning med skuespillere.",
          "fr": "Moland décrit comment lieux et acteurs prolongent l'écriture. Tester cette approche dans un nouvel exercice : Réviser une scène originale après repérage et lecture avec les acteurs.",
          "pt": "Moland descreve como locais e atores prolongam a escrita. Testar esta abordagem num novo exercício: Rever cena original após visita ao local e leitura com atores."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "gentleman-budget",
        "area": "research",
        "prompt": {
          "en": "The sources describe a modest budget and concentrated Oslo production. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver et moderat budsjett og konsentrert Oslo-produksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un budget modeste et une production concentrée à Oslo. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem orçamento modesto e produção concentrada em Oslo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Group nearby scenes and protect time for ensemble rehearsals",
              "nb": "Grupper nærliggende scener og beskytt tid til ensembleprøver",
              "fr": "Regrouper les scènes proches et préserver du temps pour les répétitions collectives",
              "pt": "Agrupar cenas próximas e proteger tempo para ensaios coletivos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Maximize daily travel even when locations could be grouped",
              "nb": "Maksimer daglig reising selv når steder kan grupperes",
              "fr": "Maximiser les déplacements quotidiens même si les lieux peuvent être regroupés",
              "pt": "Maximizar deslocações diárias mesmo quando locais podem ser agrupados"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a modest budget and concentrated Oslo production. Test this approach in a new exercise: Group nearby scenes and protect time for ensemble rehearsals.",
          "nb": "Kildene beskriver et moderat budsjett og konsentrert Oslo-produksjon. Prøv denne tilnærmingen i en ny øvelse: Grupper nærliggende scener og beskytt tid til ensembleprøver.",
          "fr": "Les sources décrivent un budget modeste et une production concentrée à Oslo. Tester cette approche dans un nouvel exercice : Regrouper les scènes proches et préserver du temps pour les répétitions collectives.",
          "pt": "As fontes descrevem orçamento modesto e produção concentrada em Oslo. Testar esta abordagem num novo exercício: Agrupar cenas próximas e proteger tempo para ensaios coletivos."
        },
        "sourceIds": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "id": "gentleman-tone",
        "area": "editing",
        "prompt": {
          "en": "The interview emphasizes understated performance and restrained comedy. Which approach would you test in a new production exercise?",
          "nb": "Intervjuet fremhever nedtonet skuespill og tilbakeholden komedie. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'entretien souligne un jeu discret et une comédie retenue. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A entrevista destaca atuação discreta e comédia contida. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Add an emphatic reaction after every potentially comic line",
              "nb": "Legg til en overtydelig reaksjon etter hver mulig komiske replikk",
              "fr": "Ajouter une réaction appuyée après chaque réplique potentiellement comique",
              "pt": "Adicionar reação enfática após cada fala potencialmente cómica"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly without viewing the complete sequence",
              "nb": "Lås første sammenklipp uten å se hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans visionner la séquence complète",
              "pt": "Bloquear primeira montagem sem ver sequência completa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare comic timing in two cuts of an understated fictional exchange",
              "nb": "Sammenlign komisk timing i to klipp av en nedtonet fiktiv dialog",
              "fr": "Comparer le rythme comique de deux montages d'un échange fictif discret",
              "pt": "Comparar ritmo cómico em duas montagens de diálogo fictício discreto"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The interview emphasizes understated performance and restrained comedy. Test this approach in a new exercise: Compare comic timing in two cuts of an understated fictional exchange.",
          "nb": "Intervjuet fremhever nedtonet skuespill og tilbakeholden komedie. Prøv denne tilnærmingen i en ny øvelse: Sammenlign komisk timing i to klipp av en nedtonet fiktiv dialog.",
          "fr": "L'entretien souligne un jeu discret et une comédie retenue. Tester cette approche dans un nouvel exercice : Comparer le rythme comique de deux montages d'un échange fictif discret.",
          "pt": "A entrevista destaca atuação discreta e comédia contida. Testar esta abordagem num novo exercício: Comparar ritmo cómico em duas montagens de diálogo fictício discreto."
        },
        "sourceIds": [
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_troll_hunter_2010",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Folklore adaptation, mockumentary geography and digital creature integration",
      "nb": "Folkloreadaptasjon, liksomdokumentarisk geografi og digital skapningsintegrasjon",
      "fr": "Adaptation folklorique, géographie du faux documentaire et intégration numérique",
      "pt": "Adaptação folclórica, geografia de falso documentário e integração digital"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Troll Hunter — Film Locations",
        "publisher": "Western Norway Film Commission",
        "url": "https://www.wnfc.no/filmography/troll-hunter"
      },
      {
        "id": "s2",
        "title": "Myth Buffer: With Trollhunter, André Øvredal Modernizes Fairy Tales",
        "publisher": "Wired",
        "url": "https://www.wired.com/2011/06/trollhunter-andre-ovredal/"
      },
      {
        "id": "s3",
        "title": "Troll Hunter — Storm Studios",
        "publisher": "Maxon",
        "url": "https://www.maxon.net/en/article/troll-hunter-storm-studios"
      }
    ],
    "questions": [
      {
        "id": "troll-folklore",
        "area": "research",
        "prompt": {
          "en": "The production grounds fictional creatures in Norwegian folklore. Which approach would you test in a new production exercise?",
          "nb": "Produksjonen forankrer fiktive skapninger i norsk folketro. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La production ancre ses créatures fictives dans le folklore norvégien. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A produção ancora criaturas fictícias no folclore norueguês. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare documented folklore variants and label rules invented for a new story",
              "nb": "Sammenlign dokumenterte folketrovarianter og merk regler oppfunnet til en ny fortelling",
              "fr": "Comparer les variantes folkloriques documentées et signaler les règles inventées",
              "pt": "Comparar variantes folclóricas documentadas e identificar regras inventadas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present invented creature lore as verified historical belief",
              "nb": "Presenter oppdiktet skapningsmytologi som bekreftet historisk tro",
              "fr": "Présenter un folklore inventé comme croyance historique vérifiée",
              "pt": "Apresentar folclore inventado como crença histórica verificada"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production grounds fictional creatures in Norwegian folklore. Test this approach in a new exercise: Compare documented folklore variants and label rules invented for a new story.",
          "nb": "Produksjonen forankrer fiktive skapninger i norsk folketro. Prøv denne tilnærmingen i en ny øvelse: Sammenlign dokumenterte folketrovarianter og merk regler oppfunnet til en ny fortelling.",
          "fr": "La production ancre ses créatures fictives dans le folklore norvégien. Tester cette approche dans un nouvel exercice : Comparer les variantes folkloriques documentées et signaler les règles inventées.",
          "pt": "A produção ancora criaturas fictícias no folclore norueguês. Testar esta abordagem num novo exercício: Comparar variantes folclóricas documentadas e identificar regras inventadas."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "troll-location",
        "area": "camera",
        "prompt": {
          "en": "The film commission documents western Norwegian locations and found-footage form. Which approach would you test in a new production exercise?",
          "nb": "Filmkommisjonen dokumenterer vestnorske opptakssteder og funnet-opptak-format. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La commission documente les lieux de l'ouest norvégien et la forme found footage. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A comissão documenta locais do oeste norueguês e formato found footage. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test handheld landscape footage and record reference frames for a fictional visual effect",
              "nb": "Test håndholdte landskapsopptak og ta referansebilder til en fiktiv visuell effekt",
              "fr": "Tester des paysages filmés à main levée et enregistrer des références pour un effet fictif",
              "pt": "Testar paisagens filmadas à mão e gravar referências para um efeito fictício"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace location imagery without matching camera movement or light",
              "nb": "Erstatt stedsbilder uten å matche kamerabevegelse eller lys",
              "fr": "Remplacer les images du lieu sans harmoniser mouvement caméra ni lumière",
              "pt": "Substituir imagens do local sem harmonizar movimento ou luz"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film commission documents western Norwegian locations and found-footage form. Test this approach in a new exercise: Test handheld landscape footage and record reference frames for a fictional visual effect.",
          "nb": "Filmkommisjonen dokumenterer vestnorske opptakssteder og funnet-opptak-format. Prøv denne tilnærmingen i en ny øvelse: Test håndholdte landskapsopptak og ta referansebilder til en fiktiv visuell effekt.",
          "fr": "La commission documente les lieux de l'ouest norvégien et la forme found footage. Tester cette approche dans un nouvel exercice : Tester des paysages filmés à main levée et enregistrer des références pour un effet fictif.",
          "pt": "A comissão documenta locais do oeste norueguês e formato found footage. Testar esta abordagem num novo exercício: Testar paisagens filmadas à mão e gravar referências para um efeito fictício."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "troll-integration",
        "area": "camera",
        "prompt": {
          "en": "Storm Studios integrated digital creatures into handheld environments. Which approach would you test in a new production exercise?",
          "nb": "Storm Studios integrerte digitale skapninger i håndholdte miljøopptak. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Storm Studios a intégré des créatures numériques aux environnements filmés à main levée. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Storm Studios integrou criaturas digitais em ambientes filmados à mão. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Render the creature independently of perspective and ground contact",
              "nb": "Rendre skapningen uavhengig av perspektiv og bakkekontakt",
              "fr": "Rendre la créature sans tenir compte de la perspective ni du contact au sol",
              "pt": "Renderizar criatura sem considerar perspetiva nem contacto com o chão"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Composite a simple original creature model into a test plate with matched scale and shadows",
              "nb": "Kompositer en enkel original skapningsmodell i et testopptak med samsvarende skala og skygger",
              "fr": "Intégrer une créature originale simple dans une image test avec échelle et ombres cohérentes",
              "pt": "Compor criatura original simples numa imagem de teste com escala e sombras coerentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Storm Studios integrated digital creatures into handheld environments. Test this approach in a new exercise: Composite a simple original creature model into a test plate with matched scale and shadows.",
          "nb": "Storm Studios integrerte digitale skapninger i håndholdte miljøopptak. Prøv denne tilnærmingen i en ny øvelse: Kompositer en enkel original skapningsmodell i et testopptak med samsvarende skala og skygger.",
          "fr": "Storm Studios a intégré des créatures numériques aux environnements filmés à main levée. Tester cette approche dans un nouvel exercice : Intégrer une créature originale simple dans une image test avec échelle et ombres cohérentes.",
          "pt": "Storm Studios integrou criaturas digitais em ambientes filmados à mão. Testar esta abordagem num novo exercício: Compor criatura original simples numa imagem de teste com escala e sombras coerentes."
        },
        "sourceIds": [
          "s2",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_hugo_2011",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Native stereoscopy, archival color references and film history",
      "nb": "Ekte stereoskopi, historiske fargereferanser og filmhistorie",
      "fr": "Stéréoscopie native, références colorées historiques et histoire du cinéma",
      "pt": "Estereoscopia nativa, referências cromáticas históricas e história do cinema"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Hugo",
        "publisher": "American Film Institute",
        "url": "https://watch.afi.com/movie/hugo"
      },
      {
        "id": "s1",
        "title": "A 3-D Journey Back to the Future: Behind Robert Richardson's Work on Hugo",
        "publisher": "MovieMaker Magazine",
        "url": "https://www.moviemaker.com/hugo-robert-richardson/"
      },
      {
        "id": "s3",
        "title": "With Hugo, Martin Scorsese Makes a Masterful 3-D Movie for the Ages",
        "publisher": "Wired",
        "url": "https://www.wired.com/2011/11/hugo-review/"
      }
    ],
    "questions": [
      {
        "id": "hugo-depth",
        "area": "camera",
        "prompt": {
          "en": "Richardson describes paired-camera native 3D and live depth monitoring. Which approach would you test in a new production exercise?",
          "nb": "Richardson beskriver ekte 3D med kamer par og løpende dybdekontroll. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Richardson décrit la 3D native à deux caméras et le contrôle direct de la profondeur. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Richardson descreve 3D nativo com duas câmaras e monitorização de profundidade. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Storyboard foreground, middle ground and background and test comfortable depth",
              "nb": "Lag storyboard med forgrunn, mellomgrunn og bakgrunn og test behagelig dybde",
              "fr": "Préparer un storyboard à trois plans et tester une profondeur confortable",
              "pt": "Criar storyboard com primeiro plano, plano médio e fundo e testar profundidade confortável"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Maximize depth in each shot without reviewing viewing comfort",
              "nb": "Maksimer dybden i hvert bilde uten å vurdere visningskomfort",
              "fr": "Maximiser la profondeur de chaque plan sans vérifier le confort visuel",
              "pt": "Maximizar profundidade de cada plano sem verificar conforto visual"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Richardson describes paired-camera native 3D and live depth monitoring. Test this approach in a new exercise: Storyboard foreground, middle ground and background and test comfortable depth.",
          "nb": "Richardson beskriver ekte 3D med kamer par og løpende dybdekontroll. Prøv denne tilnærmingen i en ny øvelse: Lag storyboard med forgrunn, mellomgrunn og bakgrunn og test behagelig dybde.",
          "fr": "Richardson décrit la 3D native à deux caméras et le contrôle direct de la profondeur. Tester cette approche dans un nouvel exercice : Préparer un storyboard à trois plans et tester une profondeur confortable.",
          "pt": "Richardson descreve 3D nativo com duas câmaras e monitorização de profundidade. Testar esta abordagem num novo exercício: Criar storyboard com primeiro plano, plano médio e fundo e testar profundidade confortável."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "hugo-design",
        "area": "research",
        "prompt": {
          "en": "The production uses Autochrome references and a constructed period Paris. Which approach would you test in a new production exercise?",
          "nb": "Produksjonen bruker Autochrome-referanser og et konstruert historisk Paris. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La production utilise des références Autochrome et un Paris historique reconstitué. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A produção utiliza referências Autochrome e uma Paris histórica reconstruída. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create a coordinated historical palette for set, costume and lighting departments",
              "nb": "Lag en samordnet historisk palett for scenografi, kostyme og lys",
              "fr": "Créer une palette historique coordonnée pour décors, costumes et lumière",
              "pt": "Criar paleta histórica coordenada para cenografia, figurinos e luz"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose each department's palette without comparing reference images",
              "nb": "Velg hver avdelings palett uten å sammenligne referansebilder",
              "fr": "Choisir la palette de chaque métier sans comparer les références",
              "pt": "Escolher paleta de cada departamento sem comparar referências"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production uses Autochrome references and a constructed period Paris. Test this approach in a new exercise: Create a coordinated historical palette for set, costume and lighting departments.",
          "nb": "Produksjonen bruker Autochrome-referanser og et konstruert historisk Paris. Prøv denne tilnærmingen i en ny øvelse: Lag en samordnet historisk palett for scenografi, kostyme og lys.",
          "fr": "La production utilise des références Autochrome et un Paris historique reconstitué. Tester cette approche dans un nouvel exercice : Créer une palette historique coordonnée pour décors, costumes et lumière.",
          "pt": "A produção utiliza referências Autochrome e uma Paris histórica reconstruída. Testar esta abordagem num novo exercício: Criar paleta histórica coordenada para cenografia, figurinos e luz."
        },
        "sourceIds": [
          "s0",
          "s1",
          "s3"
        ]
      },
      {
        "id": "hugo-history",
        "area": "research",
        "prompt": {
          "en": "The film embeds Méliès and early cinema history within its fictional story. Which approach would you test in a new production exercise?",
          "nb": "Filmen innlemmer Méliès og tidlig filmhistorie i sin fiktive fortelling. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Le film intègre Méliès et l'histoire du cinéma des débuts à son récit fictif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O filme integra Méliès e história do cinema inicial na narrativa fictícia. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat dramatic invention as sufficient proof of a historical event",
              "nb": "Behandle dramatisk oppdiktning som tilstrekkelig bevis for en historisk hendelse",
              "fr": "Traiter l'invention dramatique comme preuve suffisante d'un événement historique",
              "pt": "Tratar invenção dramática como prova suficiente de evento histórico"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a short historical sequence with sourced facts and clearly labeled invention",
              "nb": "Bygg en kort historisk sekvens med kildebelagte fakta og tydelig merket fiksjon",
              "fr": "Construire une courte séquence historique avec faits sourcés et inventions signalées",
              "pt": "Construir sequência histórica curta com factos documentados e invenções identificadas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film embeds Méliès and early cinema history within its fictional story. Test this approach in a new exercise: Build a short historical sequence with sourced facts and clearly labeled invention.",
          "nb": "Filmen innlemmer Méliès og tidlig filmhistorie i sin fiktive fortelling. Prøv denne tilnærmingen i en ny øvelse: Bygg en kort historisk sekvens med kildebelagte fakta og tydelig merket fiksjon.",
          "fr": "Le film intègre Méliès et l'histoire du cinéma des débuts à son récit fictif. Tester cette approche dans un nouvel exercice : Construire une courte séquence historique avec faits sourcés et inventions signalées.",
          "pt": "O filme integra Méliès e história do cinema inicial na narrativa fictícia. Testar esta abordagem num novo exercício: Construir sequência histórica curta com factos documentados e invenções identificadas."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_in_the_house_2012",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Play adaptation, layered authorship and domestic geography",
      "nb": "Dramatekstadaptasjon, lagdelt forfatterskap og hjemlig geografi",
      "fr": "Adaptation théâtrale, niveaux d'écriture et géographie domestique",
      "pt": "Adaptação teatral, níveis de autoria e geografia doméstica"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Dans la maison",
        "publisher": "Unifrance",
        "url": "https://www.unifrance.org/film/33304/dans-la-maison"
      },
      {
        "id": "s1",
        "title": "2012 Official Awards",
        "publisher": "San Sebastian Film Festival",
        "url": "https://www.sansebastianfestival.com/2012/awards_and_jury_members/awards/1/5711/in"
      },
      {
        "id": "s2",
        "title": "You Think I Should Die?: François Ozon on In the House",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/68911-you-think-i-should-die-francois-ozon-on-in-the-house/"
      },
      {
        "id": "s3",
        "title": "Comment François Ozon s'est sauvé de chez lui",
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/culture/article/2012/10/10/comment-francois-ozon-s-est-sauve-de-chez-lui_1772367_3246.html"
      }
    ],
    "questions": [
      {
        "id": "house2012-adaptation",
        "area": "research",
        "prompt": {
          "en": "Ozon discusses adapting Mayorga's play and its narrative game. Which approach would you test in a new production exercise?",
          "nb": "Ozon beskriver adaptasjonen av Mayorgas skuespill og dets fortellerlek. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ozon évoque l'adaptation de la pièce de Mayorga et son jeu narratif. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ozon aborda adaptação da peça de Mayorga e o seu jogo narrativo. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Adapt a self-authored short play by replacing selected explanations with images",
              "nb": "Adapter et eget kort skuespill ved å erstatte utvalgte forklaringer med bilder",
              "fr": "Adapter une courte pièce originale en remplaçant certaines explications par des images",
              "pt": "Adaptar peça curta própria substituindo explicações selecionadas por imagens"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Transfer every stage direction literally into spoken narration",
              "nb": "Overfør alle sceneanvisninger bokstavelig til muntlig fortellerstemme",
              "fr": "Transférer chaque didascalie littéralement en narration parlée",
              "pt": "Transferir cada indicação cénica literalmente para narração falada"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ozon discusses adapting Mayorga's play and its narrative game. Test this approach in a new exercise: Adapt a self-authored short play by replacing selected explanations with images.",
          "nb": "Ozon beskriver adaptasjonen av Mayorgas skuespill og dets fortellerlek. Prøv denne tilnærmingen i en ny øvelse: Adapter et eget kort skuespill ved å erstatte utvalgte forklaringer med bilder.",
          "fr": "Ozon évoque l'adaptation de la pièce de Mayorga et son jeu narratif. Tester cette approche dans un nouvel exercice : Adapter une courte pièce originale en remplaçant certaines explications par des images.",
          "pt": "Ozon aborda adaptação da peça de Mayorga e o seu jogo narrativo. Testar esta abordagem num novo exercício: Adaptar peça curta própria substituindo explicações selecionadas por imagens."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "house2012-levels",
        "area": "editing",
        "prompt": {
          "en": "Ozon describes shifting boundaries between observed life and authored fiction. Which approach would you test in a new production exercise?",
          "nb": "Ozon beskriver skiftende grenser mellom observert liv og forfattet fiksjon. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Ozon décrit les frontières mouvantes entre vie observée et fiction écrite. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Ozon descreve fronteiras móveis entre vida observada e ficção escrita. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly without viewing the complete sequence",
              "nb": "Lås første sammenklipp uten å se hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans visionner la séquence complète",
              "pt": "Bloquear primeira montagem sem ver sequência completa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test visual transitions between two fictional narrative levels and assess comprehension",
              "nb": "Test visuelle overganger mellom to fiktive fortellernivåer og vurder forståelse",
              "fr": "Tester les transitions visuelles entre deux niveaux fictifs et évaluer la compréhension",
              "pt": "Testar transições visuais entre dois níveis fictícios e avaliar compreensão"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Change narrative levels without any contextual cues or audience testing",
              "nb": "Bytt fortellernivå uten kontekstmarkører eller publikumsprøver",
              "fr": "Changer de niveau narratif sans indices ni essais auprès du public",
              "pt": "Mudar nível narrativo sem sinais contextuais nem testes com público"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ozon describes shifting boundaries between observed life and authored fiction. Test this approach in a new exercise: Test visual transitions between two fictional narrative levels and assess comprehension.",
          "nb": "Ozon beskriver skiftende grenser mellom observert liv og forfattet fiksjon. Prøv denne tilnærmingen i en ny øvelse: Test visuelle overganger mellom to fiktive fortellernivåer og vurder forståelse.",
          "fr": "Ozon décrit les frontières mouvantes entre vie observée et fiction écrite. Tester cette approche dans un nouvel exercice : Tester les transitions visuelles entre deux niveaux fictifs et évaluer la compréhension.",
          "pt": "Ozon descreve fronteiras móveis entre vida observada e ficção escrita. Testar esta abordagem num novo exercício: Testar transições visuais entre dois níveis fictícios e avaliar compreensão."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "house2012-geography",
        "area": "camera",
        "prompt": {
          "en": "The production feature describes constructed school and suburban locations. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsartikkelen beskriver skolemiljø og forstadsmiljøer bygget opp gjennom opptakssteder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "L'article décrit des lieux scolaires et suburbains construits pour le film. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O artigo descreve locais escolares e suburbanos construídos para o filme. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reverse entrances and room positions arbitrarily in successive scenes",
              "nb": "Snu innganger og romplasseringer vilkårlig i påfølgende scener",
              "fr": "Inverser arbitrairement entrées et positions des pièces entre scènes",
              "pt": "Inverter arbitrariamente entradas e posições das divisões entre cenas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build a fictional floor plan and maintain spatial continuity between recurring interiors",
              "nb": "Lag en fiktiv plantegning og bevar romlig kontinuitet mellom gjentakende interiører",
              "fr": "Créer un plan fictif et préserver la continuité spatiale entre intérieurs récurrents",
              "pt": "Criar planta fictícia e preservar continuidade espacial entre interiores recorrentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production feature describes constructed school and suburban locations. Test this approach in a new exercise: Build a fictional floor plan and maintain spatial continuity between recurring interiors.",
          "nb": "Produksjonsartikkelen beskriver skolemiljø og forstadsmiljøer bygget opp gjennom opptakssteder. Prøv denne tilnærmingen i en ny øvelse: Lag en fiktiv plantegning og bevar romlig kontinuitet mellom gjentakende interiører.",
          "fr": "L'article décrit des lieux scolaires et suburbains construits pour le film. Tester cette approche dans un nouvel exercice : Créer un plan fictif et préserver la continuité spatiale entre intérieurs récurrents.",
          "pt": "O artigo descreve locais escolares e suburbanos construídos para o filme. Testar esta abordagem num novo exercício: Criar planta fictícia e preservar continuidade espacial entre interiores recorrentes."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_moonrise_kingdom_2012",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Period objects, Super 16 and planned composition",
      "nb": "Periodegjenstander, Super 16 og planlagt komposisjon",
      "fr": "Objets d'époque, Super 16 et composition planifiée",
      "pt": "Objetos de época, Super 16 e composição planeada"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Moonrise Kingdom",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/moonrise-kingdom/"
      },
      {
        "id": "s1",
        "title": "That Special Sixties Summer",
        "publisher": "Focus Features",
        "url": "https://www.focusfeatures.com/article/that_special__sixties_summer?film=moonrise_kingdom"
      },
      {
        "id": "s2",
        "title": "Robert Yeoman Shoots Wes Anderson's Moonrise Kingdom",
        "publisher": "American Society of Cinematographers",
        "url": "https://theasc.com/article/moonrise-kingdom-cinematography-yeoman/"
      }
    ],
    "questions": [
      {
        "id": "moonrise-props",
        "area": "research",
        "prompt": {
          "en": "The production archive documents period research and custom camp objects. Which approach would you test in a new production exercise?",
          "nb": "Produksjonsarkivet dokumenterer perioderesearch og spesiallagde leirgjenstander. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les archives documentent les recherches d'époque et les objets de camp fabriqués. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "O arquivo documenta pesquisa de época e objetos de acampamento fabricados. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Design an original period prop collection using dated reference photographs",
              "nb": "Design en original samling perioderekvisitter med daterte referansefotografier",
              "fr": "Concevoir une collection d'accessoires originale à partir de photos datées",
              "pt": "Conceber coleção original de adereços a partir de fotografias datadas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Select objects from different decades without recording their origins",
              "nb": "Velg gjenstander fra ulike tiår uten å dokumentere opphavet",
              "fr": "Choisir des objets de différentes décennies sans noter leur origine",
              "pt": "Escolher objetos de décadas diferentes sem registar origens"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The production archive documents period research and custom camp objects. Test this approach in a new exercise: Design an original period prop collection using dated reference photographs.",
          "nb": "Produksjonsarkivet dokumenterer perioderesearch og spesiallagde leirgjenstander. Prøv denne tilnærmingen i en ny øvelse: Design en original samling perioderekvisitter med daterte referansefotografier.",
          "fr": "Les archives documentent les recherches d'époque et les objets de camp fabriqués. Tester cette approche dans un nouvel exercice : Concevoir une collection d'accessoires originale à partir de photos datées.",
          "pt": "O arquivo documenta pesquisa de época e objetos de acampamento fabricados. Testar esta abordagem num novo exercício: Conceber coleção original de adereços a partir de fotografias datadas."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "moonrise-film",
        "area": "camera",
        "prompt": {
          "en": "Yeoman describes Super 16 photography and natural-location lighting constraints. Which approach would you test in a new production exercise?",
          "nb": "Yeoman beskriver Super 16-fotografering og lysbegrensninger på naturlige opptakssteder. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Yeoman décrit le Super 16 et les contraintes de lumière en décors naturels. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Yeoman descreve Super 16 e limitações de luz em locais naturais. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare grain and exposure tests with the intended wardrobe colors outdoors",
              "nb": "Sammenlign korn- og eksponeringstester med tiltenkte kostymefarger utendørs",
              "fr": "Comparer les essais de grain et exposition avec les couleurs des costumes en extérieur",
              "pt": "Comparar testes de grão e exposição com cores de figurinos ao ar livre"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose the photographic texture before checking exposure in the actual location",
              "nb": "Velg fotografisk tekstur før eksponering på opptaksstedet er kontrollert",
              "fr": "Choisir la texture photographique avant de vérifier l'exposition sur le lieu",
              "pt": "Escolher textura fotográfica antes de verificar exposição no local"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Yeoman describes Super 16 photography and natural-location lighting constraints. Test this approach in a new exercise: Compare grain and exposure tests with the intended wardrobe colors outdoors.",
          "nb": "Yeoman beskriver Super 16-fotografering og lysbegrensninger på naturlige opptakssteder. Prøv denne tilnærmingen i en ny øvelse: Sammenlign korn- og eksponeringstester med tiltenkte kostymefarger utendørs.",
          "fr": "Yeoman décrit le Super 16 et les contraintes de lumière en décors naturels. Tester cette approche dans un nouvel exercice : Comparer les essais de grain et exposition avec les couleurs des costumes en extérieur.",
          "pt": "Yeoman descreve Super 16 e limitações de luz em locais naturais. Testar esta abordagem num novo exercício: Comparar testes de grão e exposição com cores de figurinos ao ar livre."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "moonrise-composition",
        "area": "camera",
        "prompt": {
          "en": "Yeoman describes the director's planned compositions and movements. Which approach would you test in a new production exercise?",
          "nb": "Yeoman beskriver regissørens planlagte komposisjoner og bevegelser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Yeoman décrit les compositions et mouvements planifiés du réalisateur. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Yeoman descreve composições e movimentos planeados pelo realizador. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Change performer positions after framing without checking balance",
              "nb": "Endre skuespillerplassering etter komponering uten å sjekke balansen",
              "fr": "Modifier les positions après le cadrage sans vérifier l'équilibre",
              "pt": "Mudar posições após enquadramento sem verificar equilíbrio"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the visual setup without comparing complete test images",
              "nb": "Godkjenn bildeoppsettet uten å sammenligne fullstendige testbilder",
              "fr": "Approuver le dispositif visuel sans comparer les images d'essai complètes",
              "pt": "Aprovar configuração visual sem comparar imagens de teste completas"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Storyboard an original ensemble scene and rehearse precise symmetrical framing",
              "nb": "Lag storyboard for en original ensemblescene og prøv presis symmetrisk komposisjon",
              "fr": "Créer le storyboard d'une scène chorale originale et répéter le cadrage symétrique précis",
              "pt": "Criar storyboard de cena coral original e ensaiar enquadramento simétrico preciso"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Yeoman describes the director's planned compositions and movements. Test this approach in a new exercise: Storyboard an original ensemble scene and rehearse precise symmetrical framing.",
          "nb": "Yeoman beskriver regissørens planlagte komposisjoner og bevegelser. Prøv denne tilnærmingen i en ny øvelse: Lag storyboard for en original ensemblescene og prøv presis symmetrisk komposisjon.",
          "fr": "Yeoman décrit les compositions et mouvements planifiés du réalisateur. Tester cette approche dans un nouvel exercice : Créer le storyboard d'une scène chorale originale et répéter le cadrage symétrique précis.",
          "pt": "Yeoman descreve composições e movimentos planeados pelo realizador. Testar esta abordagem num novo exercício: Criar storyboard de cena coral original e ensaiar enquadramento simétrico preciso."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_searching_for_sugar_man_2012",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Documentary investigation, editorial revelation and music rights",
      "nb": "Dokumentarisk undersøkelse, redaksjonell avsløring og musikkrettigheter",
      "fr": "Enquête documentaire, révélation au montage et droits musicaux",
      "pt": "Investigação documental, revelação editorial e direitos musicais"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Searching for Sugar Man",
        "publisher": "Danish Film Institute",
        "url": "https://www.dfi.dk/en/viden-om-film/filmdatabasen/film/searching-sugar-man"
      },
      {
        "id": "s1",
        "title": "Life in a Day: A Roundup of Day One Debuts at the 2012 Sundance Film Festival",
        "publisher": "Sundance Institute",
        "url": "https://www.sundance.org/blogs/life-in-a-day-a-roundup-of-day-one-debuts-at-the-2012-sundance-film-festival-3/"
      },
      {
        "id": "s3",
        "title": "Searching for Sugar Man",
        "publisher": "Irish Film Institute",
        "url": "https://ifi.ie/film/searching-for-sugar-man/"
      }
    ],
    "questions": [
      {
        "id": "sugarman-evidence",
        "area": "research",
        "prompt": {
          "en": "The sources describe a documentary mystery shaped by rumors and fan investigation. Which approach would you test in a new production exercise?",
          "nb": "Kildene beskriver et dokumentarmysterium formet av rykter og fansens undersøkelser. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Les sources décrivent un mystère documentaire façonné par rumeurs et enquêtes de fans. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "As fontes descrevem mistério documental moldado por rumores e investigação de fãs. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Keep a research ledger distinguishing rumors, confirmed facts and unresolved claims",
              "nb": "Før en researchlogg som skiller rykter, bekreftede fakta og uavklarte påstander",
              "fr": "Tenir un registre distinguant rumeurs, faits confirmés et affirmations non résolues",
              "pt": "Manter registo distinguindo rumores, factos confirmados e afirmações por resolver"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use compelling rumors as confirmed facts without corroboration",
              "nb": "Bruk overbevisende rykter som bekreftede fakta uten kildekontroll",
              "fr": "Utiliser des rumeurs convaincantes comme faits sans corroboration",
              "pt": "Usar rumores convincentes como factos sem corroboração"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the approach without checking relevant evidence or collaborators",
              "nb": "Fastsett tilnærmingen uten å undersøke relevant dokumentasjon eller samarbeidspartnere",
              "fr": "Finaliser l'approche sans consulter les sources ou collaborateurs concernés",
              "pt": "Finalizar abordagem sem consultar fontes ou colaboradores relevantes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The sources describe a documentary mystery shaped by rumors and fan investigation. Test this approach in a new exercise: Keep a research ledger distinguishing rumors, confirmed facts and unresolved claims.",
          "nb": "Kildene beskriver et dokumentarmysterium formet av rykter og fansens undersøkelser. Prøv denne tilnærmingen i en ny øvelse: Før en researchlogg som skiller rykter, bekreftede fakta og uavklarte påstander.",
          "fr": "Les sources décrivent un mystère documentaire façonné par rumeurs et enquêtes de fans. Tester cette approche dans un nouvel exercice : Tenir un registre distinguant rumeurs, faits confirmés et affirmations non résolues.",
          "pt": "As fontes descrevem mistério documental moldado por rumores e investigação de fãs. Testar esta abordagem num novo exercício: Manter registo distinguindo rumores, factos confirmados e afirmações por resolver."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "sugarman-reveal",
        "area": "editing",
        "prompt": {
          "en": "Bendjelloul describes an extended edit that shaped the audience's encounter with the subject. Which approach would you test in a new production exercise?",
          "nb": "Bendjelloul beskriver en lang klippeprosess som formet publikums møte med personen. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "Bendjelloul décrit un long montage façonnant la rencontre du public avec le sujet. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "Bendjelloul descreve montagem prolongada que moldou o encontro do público com o sujeito. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Lock the first assembly without viewing the complete sequence",
              "nb": "Lås første sammenklipp uten å se hele sekvensen",
              "fr": "Verrouiller le premier assemblage sans visionner la séquence complète",
              "pt": "Bloquear primeira montagem sem ver sequência completa"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare two factual interview sequences without creating a misleading impression",
              "nb": "Sammenlign to faktabaserte intervjusekvenser uten å skape et misvisende inntrykk",
              "fr": "Comparer deux séquences d'entretiens factuels sans créer d'impression trompeuse",
              "pt": "Comparar duas sequências de entrevistas factuais sem criar impressão enganadora"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove material facts merely to manufacture a more dramatic surprise",
              "nb": "Fjern vesentlige fakta bare for å skape en mer dramatisk overraskelse",
              "fr": "Supprimer des faits essentiels pour fabriquer une surprise plus dramatique",
              "pt": "Remover factos essenciais apenas para fabricar surpresa mais dramática"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Bendjelloul describes an extended edit that shaped the audience's encounter with the subject. Test this approach in a new exercise: Compare two factual interview sequences without creating a misleading impression.",
          "nb": "Bendjelloul beskriver en lang klippeprosess som formet publikums møte med personen. Prøv denne tilnærmingen i en ny øvelse: Sammenlign to faktabaserte intervjusekvenser uten å skape et misvisende inntrykk.",
          "fr": "Bendjelloul décrit un long montage façonnant la rencontre du public avec le sujet. Tester cette approche dans un nouvel exercice : Comparer deux séquences d'entretiens factuels sans créer d'impression trompeuse.",
          "pt": "Bendjelloul descreve montagem prolongada que moldou o encontro do público com o sujeito. Testar esta abordagem num novo exercício: Comparar duas sequências de entrevistas factuais sem criar impressão enganadora."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "sugarman-rights",
        "area": "sound",
        "prompt": {
          "en": "The documentary's structure is closely connected to Rodriguez's recordings. Which approach would you test in a new production exercise?",
          "nb": "Dokumentarens struktur er tett knyttet til Rodriguez' innspillinger. Hvilken tilnærming ville du testet i en ny produksjonsøvelse?",
          "fr": "La structure du documentaire est étroitement liée aux enregistrements de Rodriguez. Quelle approche testeriez-vous dans un nouvel exercice de production ?",
          "pt": "A estrutura do documentário está intimamente ligada às gravações de Rodriguez. Que abordagem testaria num novo exercício de produção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume that a documentary subject's recordings are automatically free to use",
              "nb": "Anta at dokumentarens hovedpersons innspillinger automatisk er frie å bruke",
              "fr": "Supposer que les enregistrements du sujet sont automatiquement libres d'utilisation",
              "pt": "Supor que gravações do sujeito são automaticamente livres de utilização"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the soundtrack before testing its relationship to the image",
              "nb": "Godkjenn lydsporet før samspillet med bildet testes",
              "fr": "Approuver la bande sonore avant de tester son rapport à l'image",
              "pt": "Aprovar banda sonora antes de testar relação com imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Log music permissions and test cleared recordings or original alternatives in the edit",
              "nb": "Før logg over musikkrettigheter og test klarerte innspillinger eller originalalternativer i klippen",
              "fr": "Consigner les autorisations musicales et tester des enregistrements autorisés ou originaux au montage",
              "pt": "Registar autorizações musicais e testar gravações autorizadas ou originais na montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The documentary's structure is closely connected to Rodriguez's recordings. Test this approach in a new exercise: Log music permissions and test cleared recordings or original alternatives in the edit.",
          "nb": "Dokumentarens struktur er tett knyttet til Rodriguez' innspillinger. Prøv denne tilnærmingen i en ny øvelse: Før logg over musikkrettigheter og test klarerte innspillinger eller originalalternativer i klippen.",
          "fr": "La structure du documentaire est étroitement liée aux enregistrements de Rodriguez. Tester cette approche dans un nouvel exercice : Consigner les autorisations musicales et tester des enregistrements autorisés ou originaux au montage.",
          "pt": "A estrutura do documentário está intimamente ligada às gravações de Rodriguez. Testar esta abordagem num novo exercício: Registar autorizações musicais e testar gravações autorizadas ou originais na montagem."
        },
        "sourceIds": [
          "s0",
          "s3"
        ]
      }
    ]
  },
  ...worldCinemaSourceWorkshopsPartThree
] as const satisfies readonly SourceBackedCaseWorkshop[];
