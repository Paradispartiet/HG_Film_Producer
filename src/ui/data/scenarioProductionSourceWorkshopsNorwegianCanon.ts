import type { SourceBackedCaseWorkshop } from "./scenarioProductionSourceWorkshops.js";

// Catalogue-supported dramatic premises; original craft exercises, not historical technical findings.
export const norwegianCanonSourceWorkshops = [
  {
    "scenarioId": "scenario_fant_1937",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her.",
      "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne.",
      "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche.",
      "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Fant",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/166850"
      }
    ],
    "questions": [
      {
        "id": "scenario_fant_1937-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Make the confined boat express Josefa's limited freedom.",
              "nb": "La den trange båten uttrykke Josefas begrensede frihet.",
              "fr": "Faire du bateau exigu une expression de la liberté limitée de Josefa.",
              "pt": "Fazer do barco apertado uma expressão da liberdade limitada de Josefa."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use wide landscape views without connecting them to the characters.",
              "nb": "Bruk vide landskapsbilder uten å knytte dem til personene.",
              "fr": "Utiliser des paysages larges sans lien avec les personnages.",
              "pt": "Usar planos amplos da paisagem sem ligação às personagens."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her. Make the confined boat express Josefa's limited freedom. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne. La den trange båten uttrykke Josefas begrensede frihet. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche. Faire du bateau exigu une expression de la liberté limitée de Josefa. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura. Fazer do barco apertado uma expressão da liberdade limitada de Josefa. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_fant_1937-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing plan best serves the film's dramatic premise?",
          "nb": "Hvilken klippeplan tjener filmens dramatiske utgangspunkt best?",
          "fr": "Quel plan de montage sert le mieux la prémisse dramatique ?",
          "pt": "Que plano de montagem serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove Oscar's search from the narrative.",
              "nb": "Fjern Oscars leting fra fortellingen.",
              "fr": "Supprimer la recherche d’Oscar du récit.",
              "pt": "Eliminar a procura de Oscar da narrativa."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Contrast Josefa's confinement with Oscar's search.",
              "nb": "Sett Josefas fangenskap opp mot Oscars leting.",
              "fr": "Opposer la captivité de Josefa à la recherche d’Oscar.",
              "pt": "Contrapor o cativeiro de Josefa à procura de Oscar."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her. Contrast Josefa's confinement with Oscar's search. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne. Sett Josefas fangenskap opp mot Oscars leting. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche. Opposer la captivité de Josefa à la recherche d’Oscar. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura. Contrapor o cativeiro de Josefa à procura de Oscar. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_fant_1937-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare the adaptation with Gabriel Scott's literary source.",
              "nb": "Sammenlign filmatiseringen med Gabriel Scotts litterære forelegg.",
              "fr": "Comparer l’adaptation à l’œuvre de Gabriel Scott.",
              "pt": "Comparar a adaptação com a obra de Gabriel Scott."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the fictional story as a historical record of an entire community.",
              "nb": "Behandle fiksjonen som historisk dokumentasjon av et helt miljø.",
              "fr": "Traiter la fiction comme un document historique sur toute une communauté.",
              "pt": "Tratar a ficção como registo histórico de toda uma comunidade."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her. Compare the adaptation with Gabriel Scott's literary source. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne. Sammenlign filmatiseringen med Gabriel Scotts litterære forelegg. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche. Comparer l’adaptation à l’œuvre de Gabriel Scott. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura. Comparar a adaptação com a obra de Gabriel Scott. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_battle_for_heavy_water_1948",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "The film reconstructs wartime events with several actual participants playing their own roles.",
      "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller.",
      "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle.",
      "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Kampen om tungtvannet",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/196137"
      }
    ],
    "questions": [
      {
        "id": "scenario_battle_for_heavy_water_1948-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Label every reconstructed scene as original archival footage.",
              "nb": "Merk alle rekonstruerte scener som autentiske arkivopptak.",
              "fr": "Présenter chaque reconstitution comme une archive originale.",
              "pt": "Identificar cada reconstituição como imagem de arquivo original."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Distinguish the participants' testimony from scripted reconstruction.",
              "nb": "Skill deltakernes vitnesbyrd fra manusbasert rekonstruksjon.",
              "fr": "Distinguer le témoignage des participants de la reconstitution scénarisée.",
              "pt": "Distinguir o testemunho dos participantes da reconstituição escrita."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film reconstructs wartime events with several actual participants playing their own roles. Distinguish the participants' testimony from scripted reconstruction. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller. Skill deltakernes vitnesbyrd fra manusbasert rekonstruksjon. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle. Distinguer le témoignage des participants de la reconstitution scénarisée. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis. Distinguir o testemunho dos participantes da reconstituição escrita. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_battle_for_heavy_water_1948-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Plan staging that distinguishes fictionalized scenes from archival evidence.",
              "nb": "Planlegg iscenesettelse som skiller dramatiserte scener fra arkivbevis.",
              "fr": "Prévoir une mise en scène distinguant dramatisation et archives.",
              "pt": "Planear uma encenação que distinga dramatização e arquivo."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make the visual sources indistinguishable and conceal their origin.",
              "nb": "Gjør bildekildene uatskillelige og skjul opphavet.",
              "fr": "Rendre les sources visuelles indiscernables et cacher leur origine.",
              "pt": "Tornar as fontes visuais indistinguíveis e ocultar a origem."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film reconstructs wartime events with several actual participants playing their own roles. Plan staging that distinguishes fictionalized scenes from archival evidence. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller. Planlegg iscenesettelse som skiller dramatiserte scener fra arkivbevis. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle. Prévoir une mise en scène distinguant dramatisation et archives. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis. Planear uma encenação que distinga dramatização e arquivo. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_battle_for_heavy_water_1948-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing plan best serves the film's dramatic premise?",
          "nb": "Hvilken klippeplan tjener filmens dramatiske utgangspunkt best?",
          "fr": "Quel plan de montage sert le mieux la prémisse dramatique ?",
          "pt": "Que plano de montagem serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Use explicit temporal context when moving between reconstructed episodes.",
              "nb": "Gi tydelig tidskontekst mellom rekonstruerte episoder.",
              "fr": "Donner un contexte temporel explicite entre les épisodes reconstitués.",
              "pt": "Dar contexto temporal explícito entre episódios reconstituídos."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reorder historical events without acknowledging the change.",
              "nb": "Endre rekkefølgen på historiske hendelser uten å opplyse om det.",
              "fr": "Réordonner les événements historiques sans signaler ce changement.",
              "pt": "Reordenar acontecimentos históricos sem indicar a alteração."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film reconstructs wartime events with several actual participants playing their own roles. Use explicit temporal context when moving between reconstructed episodes. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller. Gi tydelig tidskontekst mellom rekonstruerte episoder. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle. Donner un contexte temporel explicite entre les épisodes reconstitués. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis. Dar contexto temporal explícito entre episódios reconstituídos. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_cold_tracks_1962",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision.",
      "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen.",
      "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre.",
      "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Kalde spor",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/171253"
      }
    ],
    "questions": [
      {
        "id": "scenario_cold_tracks_1962-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing plan best serves the film's dramatic premise?",
          "nb": "Hvilken klippeplan tjener filmens dramatiske utgangspunkt best?",
          "fr": "Quel plan de montage sert le mieux la prémisse dramatique ?",
          "pt": "Que plano de montagem serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Link present-day encounters to selected memories without erasing the time gap.",
              "nb": "Knytt møtene i nåtiden til utvalgte minner uten å viske ut tidsgapet.",
              "fr": "Relier les rencontres présentes à des souvenirs choisis sans effacer l’écart temporel.",
              "pt": "Ligar encontros presentes a memórias selecionadas sem apagar a distância temporal."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present the past and present as one continuous day.",
              "nb": "Vis fortid og nåtid som én sammenhengende dag.",
              "fr": "Présenter passé et présent comme une seule journée.",
              "pt": "Apresentar passado e presente como um único dia."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision. Link present-day encounters to selected memories without erasing the time gap. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen. Knytt møtene i nåtiden til utvalgte minner uten å viske ut tidsgapet. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre. Relier les rencontres présentes à des souvenirs choisis sans effacer l’écart temporel. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra. Ligar encontros presentes a memórias selecionadas sem apagar a distância temporal. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_cold_tracks_1962-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Frame the mountain as a place of memory and moral pressure.",
              "nb": "Vis fjellet som et sted for minner og moralsk press.",
              "fr": "Cadrer la montagne comme lieu de mémoire et de pression morale.",
              "pt": "Enquadrar a montanha como lugar de memória e pressão moral."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use scenic views solely as decoration unrelated to guilt.",
              "nb": "Bruk naturbilder bare som pynt uten forbindelse til skyld.",
              "fr": "Utiliser les paysages comme simple décoration sans rapport avec la culpabilité.",
              "pt": "Usar paisagens apenas como decoração sem relação com a culpa."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision. Frame the mountain as a place of memory and moral pressure. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen. Vis fjellet som et sted for minner og moralsk press. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre. Cadrer la montagne comme lieu de mémoire et de pression morale. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra. Enquadrar a montanha como lugar de memória e pressão moral. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_cold_tracks_1962-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment best supports the stated dramatic premise?",
          "nb": "Hvilket lydeksperiment støtter det dramatiske utgangspunktet best?",
          "fr": "Quelle expérience sonore sert le mieux la prémisse dramatique ?",
          "pt": "Que experiência sonora serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a triumphant fanfare for every recollection of guilt.",
              "nb": "Bruk triumferende fanfare ved hvert skyldbetont minne.",
              "fr": "Employer une fanfare triomphale pour chaque souvenir de culpabilité.",
              "pt": "Usar fanfarra triunfal em cada memória de culpa."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test sparse wind and pauses against a more explicit musical treatment.",
              "nb": "Prøv sparsom vindlyd og pauser mot en mer forklarende musikkløsning.",
              "fr": "Comparer vent discret et pauses à une musique plus explicative.",
              "pt": "Comparar vento discreto e pausas com música mais explicativa."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision. Test sparse wind and pauses against a more explicit musical treatment. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen. Prøv sparsom vindlyd og pauser mot en mer forklarende musikkløsning. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre. Comparer vent discret et pauses à une musique plus explicative. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra. Comparar vento discreto e pausas com música mais explicativa. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_an_magritt_1969",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community.",
      "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet.",
      "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle.",
      "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "An-Magritt",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/166836"
      }
    ],
    "questions": [
      {
        "id": "scenario_an_magritt_1969-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Research period work, clothing and social hierarchy before designing the scene.",
              "nb": "Undersøk periodens arbeid, klær og sosiale hierarki før scenen utformes.",
              "fr": "Étudier travail, vêtements et hiérarchie de l’époque avant de concevoir la scène.",
              "pt": "Pesquisar trabalho, vestuário e hierarquia da época antes de conceber a cena."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use modern mining equipment without explaining the anachronism.",
              "nb": "Bruk moderne gruveutstyr uten å forklare anakronismen.",
              "fr": "Utiliser des machines minières modernes sans expliquer l’anachronisme.",
              "pt": "Usar maquinaria mineira moderna sem explicar o anacronismo."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community. Research period work, clothing and social hierarchy before designing the scene. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet. Undersøk periodens arbeid, klær og sosiale hierarki før scenen utformes. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle. Étudier travail, vêtements et hiérarchie de l’époque avant de concevoir la scène. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII. Pesquisar trabalho, vestuário e hierarquia da época antes de conceber a cena. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_an_magritt_1969-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Exclude her from all decisions and focus only on the men.",
              "nb": "Utelat henne fra alle beslutninger og fokuser bare på mennene.",
              "fr": "L’exclure de toutes les décisions et ne montrer que les hommes.",
              "pt": "Excluí-la de todas as decisões e focar apenas os homens."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Stage An-Magritt within the working community while retaining her agency.",
              "nb": "Plasser An-Magritt i arbeidsfellesskapet uten å miste hennes handlekraft.",
              "fr": "Mettre An-Magritt en scène dans la communauté de travail en préservant son autonomie.",
              "pt": "Encenar An-Magritt na comunidade de trabalho preservando a sua autonomia."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community. Stage An-Magritt within the working community while retaining her agency. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet. Plasser An-Magritt i arbeidsfellesskapet uten å miste hennes handlekraft. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle. Mettre An-Magritt en scène dans la communauté de travail en préservant son autonomie. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII. Encenar An-Magritt na comunidade de trabalho preservando a sua autonomia. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_an_magritt_1969-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment best supports the stated dramatic premise?",
          "nb": "Hvilket lydeksperiment støtter det dramatiske utgangspunktet best?",
          "fr": "Quelle expérience sonore sert le mieux la prémisse dramatique ?",
          "pt": "Que experiência sonora serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Design a period-appropriate soundscape of labor, weather and speech.",
              "nb": "Utform et tidsriktig lydbilde av arbeid, vær og tale.",
              "fr": "Concevoir un paysage sonore d’époque mêlant travail, météo et paroles.",
              "pt": "Conceber uma paisagem sonora de época com trabalho, clima e fala."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Add contemporary industrial alarms as if historically accurate.",
              "nb": "Legg inn moderne industrialarmer som om de var historisk korrekte.",
              "fr": "Ajouter des alarmes industrielles modernes comme si elles étaient historiques.",
              "pt": "Adicionar alarmes industriais modernos como se fossem históricos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community. Design a period-appropriate soundscape of labor, weather and speech. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet. Utform et tidsriktig lydbilde av arbeid, vær og tale. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle. Concevoir un paysage sonore d’époque mêlant travail, météo et paroles. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII. Conceber uma paisagem sonora de época com trabalho, clima e fala. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_wives_1975",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama.",
      "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975.",
      "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975.",
      "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Hustruer",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/166830"
      }
    ],
    "questions": [
      {
        "id": "scenario_wives_1975-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Frame only their husbands' reactions.",
              "nb": "Vis bare ektemennenes reaksjoner.",
              "fr": "Ne cadrer que les réactions de leurs maris.",
              "pt": "Enquadrar apenas as reações dos maridos."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Block the three women as an ensemble and preserve their changing alliances.",
              "nb": "Iscenesett de tre kvinnene som ensemble og bevar skiftende allianser.",
              "fr": "Mettre en scène les trois femmes en ensemble et préserver leurs alliances changeantes.",
              "pt": "Encenar as três mulheres em conjunto e preservar as alianças mutáveis."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama. Block the three women as an ensemble and preserve their changing alliances. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975. Iscenesett de tre kvinnene som ensemble og bevar skiftende allianser. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975. Mettre en scène les trois femmes en ensemble et préserver leurs alliances changeantes. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975. Encenar as três mulheres em conjunto e preservar as alianças mutáveis. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_wives_1975-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing plan best serves the film's dramatic premise?",
          "nb": "Hvilken klippeplan tjener filmens dramatiske utgangspunkt best?",
          "fr": "Quel plan de montage sert le mieux la prémisse dramatique ?",
          "pt": "Que plano de montagem serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Let everyday encounters expose contradictions in gender expectations.",
              "nb": "La hverdagsmøter avdekke motsetninger i kjønnsforventninger.",
              "fr": "Laisser les rencontres quotidiennes révéler les contradictions des normes de genre.",
              "pt": "Deixar encontros quotidianos revelar contradições nas expectativas de género."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cut away whenever the women challenge an expectation.",
              "nb": "Klipp bort hver gang kvinnene utfordrer en forventning.",
              "fr": "Couper chaque fois que les femmes contestent une attente.",
              "pt": "Cortar sempre que as mulheres contestam uma expectativa."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama. Let everyday encounters expose contradictions in gender expectations. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975. La hverdagsmøter avdekke motsetninger i kjønnsforventninger. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975. Laisser les rencontres quotidiennes révéler les contradictions des normes de genre. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975. Deixar encontros quotidianos revelar contradições nas expectativas de género. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_wives_1975-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare the role reversal with the social context of International Women's Year 1975.",
              "nb": "Sammenlign rollebyttet med samfunnskonteksten rundt kvinneåret 1975.",
              "fr": "Comparer l’inversion des rôles au contexte de l’Année internationale de la femme en 1975.",
              "pt": "Comparar a inversão de papéis com o contexto do Ano Internacional da Mulher de 1975."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Ignore the release context and treat the film as an apolitical travel comedy.",
              "nb": "Ignorer utgivelseskonteksten og behandle filmen som en upolitisk reisekomedie.",
              "fr": "Ignorer le contexte de sortie et traiter le film comme une comédie de voyage apolitique.",
              "pt": "Ignorar o contexto de estreia e tratar o filme como comédia de viagem apolítica."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama. Compare the role reversal with the social context of International Women's Year 1975. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975. Sammenlign rollebyttet med samfunnskonteksten rundt kvinneåret 1975. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975. Comparer l’inversion des rôles au contexte de l’Année internationale de la femme en 1975. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975. Comparar a inversão de papéis com o contexto do Ano Internacional da Mulher de 1975. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_orions_belt_1985",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Three sailors in Svalbard become caught in a Cold War crisis.",
      "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise.",
      "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide.",
      "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Orions belte",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/195864"
      }
    ],
    "questions": [
      {
        "id": "scenario_orions_belt_1985-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Use fog and limited visibility to restrict what the characters can know.",
              "nb": "Bruk tåke og begrenset sikt til å avgrense hva personene kan vite.",
              "fr": "Utiliser brouillard et visibilité réduite pour limiter ce que savent les personnages.",
              "pt": "Usar nevoeiro e visibilidade reduzida para limitar o que as personagens sabem."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal every distant threat in clear daylight from the beginning.",
              "nb": "Vis alle fjerne trusler i klart dagslys fra starten.",
              "fr": "Révéler toutes les menaces lointaines en plein jour dès le début.",
              "pt": "Revelar todas as ameaças distantes à luz do dia desde o início."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three sailors in Svalbard become caught in a Cold War crisis. Use fog and limited visibility to restrict what the characters can know. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise. Bruk tåke og begrenset sikt til å avgrense hva personene kan vite. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide. Utiliser brouillard et visibilité réduite pour limiter ce que savent les personnages. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria. Usar nevoeiro e visibilidade reduzida para limitar o que as personagens sabem. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_orions_belt_1985-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment best supports the stated dramatic premise?",
          "nb": "Hvilket lydeksperiment støtter det dramatiske utgangspunktet best?",
          "fr": "Quelle expérience sonore sert le mieux la prémisse dramatique ?",
          "pt": "Que experiência sonora serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build suspense with an unseen helicopter sound before a visual reveal.",
              "nb": "Bygg spenning med lyden av et usett helikopter før det avsløres visuelt.",
              "fr": "Créer le suspense avec le bruit d’un hélicoptère invisible avant sa révélation.",
              "pt": "Criar suspense com o som de um helicóptero invisível antes da revelação visual."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Mute every offscreen sound until the threat appears.",
              "nb": "Fjern all lyd utenfor bildet til trusselen vises.",
              "fr": "Supprimer tous les sons hors champ jusqu’à l’apparition de la menace.",
              "pt": "Eliminar todos os sons fora de campo até a ameaça surgir."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three sailors in Svalbard become caught in a Cold War crisis. Build suspense with an unseen helicopter sound before a visual reveal. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise. Bygg spenning med lyden av et usett helikopter før det avsløres visuelt. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide. Créer le suspense avec le bruit d’un hélicoptère invisible avant sa révélation. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria. Criar suspense com o som de um helicóptero invisível antes da revelação visual. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_orions_belt_1985-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Cite the thriller itself as proof of its fictional events.",
              "nb": "Bruk thrilleren selv som bevis for de fiktive hendelsene.",
              "fr": "Citer le thriller comme preuve de ses événements fictifs.",
              "pt": "Citar o thriller como prova dos seus acontecimentos fictícios."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Separate the fictional geopolitical plot from documented Cold War history.",
              "nb": "Skill det fiktive storpolitiske plottet fra dokumentert kaldkrigshistorie.",
              "fr": "Distinguer l’intrigue géopolitique fictive de l’histoire documentée de la guerre froide.",
              "pt": "Distinguir o enredo geopolítico fictício da história documentada da Guerra Fria."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three sailors in Svalbard become caught in a Cold War crisis. Separate the fictional geopolitical plot from documented Cold War history. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise. Skill det fiktive storpolitiske plottet fra dokumentert kaldkrigshistorie. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide. Distinguer l’intrigue géopolitique fictive de l’histoire documentée de la guerre froide. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria. Distinguir o enredo geopolítico fictício da história documentada da Guerra Fria. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_pathfinder_1987",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Nils Gaup's film tells Aigin's story in Northern Sámi.",
      "nb": "Nils Gaups film forteller Aigins historie på nordsamisk.",
      "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord.",
      "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Veiviseren",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/195377"
      }
    ],
    "questions": [
      {
        "id": "scenario_pathfinder_1987-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Consult Sámi cultural and language expertise when adapting an oral tradition.",
              "nb": "Rådfør deg med samisk kultur- og språkkompetanse ved filmatisering av muntlig tradisjon.",
              "fr": "Consulter des spécialistes de la culture et de la langue sámies pour adapter une tradition orale.",
              "pt": "Consultar especialistas em cultura e língua sámi ao adaptar uma tradição oral."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace Sámi cultural specificity with generic adventure conventions.",
              "nb": "Erstatt samisk kulturspesifisitet med generelle eventyrkonvensjoner.",
              "fr": "Remplacer la spécificité culturelle sámie par des conventions d’aventure génériques.",
              "pt": "Substituir a especificidade cultural sámi por convenções genéricas de aventura."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nils Gaup's film tells Aigin's story in Northern Sámi. Consult Sámi cultural and language expertise when adapting an oral tradition. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Nils Gaups film forteller Aigins historie på nordsamisk. Rådfør deg med samisk kultur- og språkkompetanse ved filmatisering av muntlig tradisjon. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord. Consulter des spécialistes de la culture et de la langue sámies pour adapter une tradition orale. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte. Consultar especialistas em cultura e língua sámi ao adaptar uma tradição oral. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_pathfinder_1987-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the landscape as an interchangeable backdrop.",
              "nb": "Behandle landskapet som en utskiftbar kulisse.",
              "fr": "Traiter le paysage comme un décor interchangeable.",
              "pt": "Tratar a paisagem como cenário intercambiável."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Make the winter landscape readable from Aigin's perspective.",
              "nb": "Gjør vinterlandskapet lesbart fra Aigins perspektiv.",
              "fr": "Rendre le paysage hivernal lisible du point de vue d’Aigin.",
              "pt": "Tornar a paisagem de inverno legível do ponto de vista de Aigin."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nils Gaup's film tells Aigin's story in Northern Sámi. Make the winter landscape readable from Aigin's perspective. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Nils Gaups film forteller Aigins historie på nordsamisk. Gjør vinterlandskapet lesbart fra Aigins perspektiv. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord. Rendre le paysage hivernal lisible du point de vue d’Aigin. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte. Tornar a paisagem de inverno legível do ponto de vista de Aigin. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_pathfinder_1987-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment best supports the stated dramatic premise?",
          "nb": "Hvilket lydeksperiment støtter det dramatiske utgangspunktet best?",
          "fr": "Quelle expérience sonore sert le mieux la prémisse dramatique ?",
          "pt": "Que experiência sonora serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Retain Northern Sámi speech and research the musical context.",
              "nb": "Behold nordsamisk tale og undersøk musikkens kontekst.",
              "fr": "Conserver les paroles en sámi du Nord et étudier le contexte musical.",
              "pt": "Manter a fala em sámi do norte e pesquisar o contexto musical."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace the language with invented syllables.",
              "nb": "Erstatt språket med oppdiktede stavelser.",
              "fr": "Remplacer la langue par des syllabes inventées.",
              "pt": "Substituir a língua por sílabas inventadas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nils Gaup's film tells Aigin's story in Northern Sámi. Retain Northern Sámi speech and research the musical context. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Nils Gaups film forteller Aigins historie på nordsamisk. Behold nordsamisk tale og undersøk musikkens kontekst. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord. Conserver les paroles en sámi du Nord et étudier le contexte musical. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte. Manter a fala em sámi do norte e pesquisar o contexto musical. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_death_at_oslo_central_1990",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo.",
      "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo.",
      "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo.",
      "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo."
    },
    "sources": [
      {
        "id": "catalogue",
        "title": "Døden på Oslo S",
        "publisher": "Filmoteket",
        "url": "https://filmoteket.no/film/185932"
      }
    ],
    "questions": [
      {
        "id": "scenario_death_at_oslo_central_1990-camera",
        "area": "camera",
        "prompt": {
          "en": "Which visual design best explores the stated dramatic problem?",
          "nb": "Hvilket bildegrep utforsker det beskrevne dramatiske problemet best?",
          "fr": "Quel choix visuel explore le mieux le problème dramatique décrit ?",
          "pt": "Que opção visual explora melhor o problema dramático descrito?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use only postcard views that avoid the characters' everyday spaces.",
              "nb": "Bruk bare postkortmotiver som unngår ungdommenes hverdagsrom.",
              "fr": "Utiliser seulement des vues de carte postale en évitant les espaces quotidiens.",
              "pt": "Usar apenas vistas de postal evitando os espaços quotidianos."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Map the city's spaces from the young characters' point of view.",
              "nb": "Kartlegg byrommene fra ungdommenes perspektiv.",
              "fr": "Cartographier les espaces urbains du point de vue des jeunes personnages.",
              "pt": "Mapear os espaços urbanos do ponto de vista das personagens jovens."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo. Map the city's spaces from the young characters' point of view. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo. Kartlegg byrommene fra ungdommenes perspektiv. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo. Cartographier les espaces urbains du point de vue des jeunes personnages. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo. Mapear os espaços urbanos do ponto de vista das personagens jovens. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_death_at_oslo_central_1990-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing plan best serves the film's dramatic premise?",
          "nb": "Hvilken klippeplan tjener filmens dramatiske utgangspunkt best?",
          "fr": "Quel plan de montage sert le mieux la prémisse dramatique ?",
          "pt": "Que plano de montagem serve melhor a premissa dramática?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Balance the mystery with the development of friendship and responsibility.",
              "nb": "Balanser mysteriet med utviklingen av vennskap og ansvar.",
              "fr": "Équilibrer le mystère avec le développement de l’amitié et de la responsabilité.",
              "pt": "Equilibrar o mistério com o desenvolvimento da amizade e responsabilidade."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove the relationships and keep only sensational incidents.",
              "nb": "Fjern relasjonene og behold bare sensasjonelle hendelser.",
              "fr": "Supprimer les relations et ne garder que les incidents sensationnels.",
              "pt": "Eliminar as relações e manter apenas incidentes sensacionalistas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo. Balance the mystery with the development of friendship and responsibility. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo. Balanser mysteriet med utviklingen av vennskap og ansvar. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo. Équilibrer le mystère avec le développement de l’amitié et de la responsabilité. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo. Equilibrar o mistério com o desenvolvimento da amizade e responsabilidade. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_death_at_oslo_central_1990-research",
        "area": "research",
        "prompt": {
          "en": "Which research decision is most responsible for this case?",
          "nb": "Hvilket researchvalg er mest ansvarlig i dette tilfellet?",
          "fr": "Quelle décision de recherche est la plus responsable dans ce cas ?",
          "pt": "Que decisão de pesquisa é mais responsável neste caso?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare the novel and adaptation and plan respectful portrayal of vulnerable youth.",
              "nb": "Sammenlign roman og filmatisering og planlegg respektfull framstilling av utsatt ungdom.",
              "fr": "Comparer roman et adaptation et prévoir une représentation respectueuse des jeunes vulnérables.",
              "pt": "Comparar romance e adaptação e planear representação respeitosa dos jovens vulneráveis."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume fictional characters represent all young people in Oslo.",
              "nb": "Anta at fiktive personer representerer all ungdom i Oslo.",
              "fr": "Supposer que les personnages fictifs représentent tous les jeunes d’Oslo.",
              "pt": "Supor que as personagens fictícias representam todos os jovens de Oslo."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose equipment by popularity without considering this film's subject.",
              "nb": "Velg utstyr etter popularitet uten å ta hensyn til filmens tema.",
              "fr": "Choisir le matériel selon sa popularité sans tenir compte du sujet du film.",
              "pt": "Escolher equipamento pela popularidade sem considerar o tema do filme."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo. Compare the novel and adaptation and plan respectful portrayal of vulnerable youth. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo. Sammenlign roman og filmatisering og planlegg respektfull framstilling av utsatt ungdom. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo. Comparer roman et adaptation et prévoir une représentation respectueuse des jeunes vulnérables. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo. Comparar romance e adaptação e planear representação respeitosa dos jovens vulneráveis. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      }
    ]
  }
] as const satisfies readonly SourceBackedCaseWorkshop[];
