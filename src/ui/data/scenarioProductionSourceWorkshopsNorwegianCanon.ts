import type { SourceBackedCaseWorkshop } from "./scenarioProductionSourceWorkshops.js";

// Catalogue and historical sources establish premises; craft exercises remain editorial interpretations.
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
  },
  {
    "scenarioId": "scenario_laila_1929",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge.",
      "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge.",
      "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge.",
      "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Laila",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=791576"
      }
    ],
    "questions": [
      {
        "id": "scenario_laila_1929-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Tell a separation through gestures, eyelines and landscape.",
              "nb": "Fortell om en adskillelse gjennom gester, blikkretninger og landskap.",
              "fr": "Raconter une séparation par les gestes, les regards et le paysage.",
              "pt": "Narrar uma separação através de gestos, olhares e paisagem."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Rely on recorded explanatory dialogue.",
              "nb": "Stol på innspilt forklarende dialog.",
              "fr": "S’appuyer sur des dialogues explicatifs enregistrés.",
              "pt": "Depender de diálogos explicativos gravados."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge. Tell a separation through gestures, eyelines and landscape. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge. Fortell om en adskillelse gjennom gester, blikkretninger og landskap. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge. Raconter une séparation par les gestes, les regards et le paysage. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge. Narrar uma separação através de gestos, olhares e paisagem. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_laila_1929-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Hide every relationship between the two locations.",
              "nb": "Skjul alle forbindelser mellom de to stedene.",
              "fr": "Masquer tout lien entre les deux lieux.",
              "pt": "Ocultar todas as ligações entre os dois locais."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Alternate the wedding and the late arrival with clear spatial cues.",
              "nb": "Veksle mellom bryllupet og den forsinkede ankomsten med tydelige romlige holdepunkter.",
              "fr": "Alterner le mariage et l’arrivée tardive avec des repères spatiaux clairs.",
              "pt": "Alternar o casamento e a chegada tardia com referências espaciais claras."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge. Alternate the wedding and the late arrival with clear spatial cues. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge. Veksle mellom bryllupet og den forsinkede ankomsten med tydelige romlige holdepunkter. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge. Alterner le mariage et l’arrivée tardive avec des repères spatiaux clairs. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge. Alternar o casamento e a chegada tardia com referências espaciais claras. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_laila_1929-research",
        "area": "research",
        "prompt": {
          "en": "Which research or rehearsal approach best addresses this case?",
          "nb": "Hvilken research- eller prøveform passer best her?",
          "fr": "Quelle approche de recherche ou de répétition convient le mieux ?",
          "pt": "Que abordagem de pesquisa ou ensaio é mais adequada?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare Friis's representation with Sámi historical perspectives.",
              "nb": "Sammenlign Friis' framstilling med samiske historiske perspektiver.",
              "fr": "Comparer la représentation de Friis aux perspectives historiques sámies.",
              "pt": "Comparar a representação de Friis com perspetivas históricas sámi."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the melodrama as neutral ethnographic evidence.",
              "nb": "Behandle melodramaet som nøytral etnografisk dokumentasjon.",
              "fr": "Traiter le mélodrame comme preuve ethnographique neutre.",
              "pt": "Tratar o melodrama como prova etnográfica neutra."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge. Compare Friis's representation with Sámi historical perspectives. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge. Sammenlign Friis' framstilling med samiske historiske perspektiver. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge. Comparer la représentation de Friis aux perspectives historiques sámies. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge. Comparar a representação de Friis com perspetivas históricas sámi. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_death_is_a_caress_1949",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship.",
      "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold.",
      "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice.",
      "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Døden er et kjærtegn",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/historier-fra-samlingen/norges-forste-noir-krim/"
      }
    ],
    "questions": [
      {
        "id": "scenario_death_is_a_caress_1949-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Make the two social environments visually identical.",
              "nb": "Gjør de to sosiale miljøene visuelt identiske.",
              "fr": "Rendre les deux milieux sociaux visuellement identiques.",
              "pt": "Tornar os dois meios sociais visualmente idênticos."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Contrast the garage and wealthy domestic interiors to explore class.",
              "nb": "Sett verkstedet opp mot velstående hjem for å utforske klasse.",
              "fr": "Opposer le garage aux intérieurs aisés pour explorer les classes sociales.",
              "pt": "Contrastar a oficina com interiores abastados para explorar a classe social."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship. Contrast the garage and wealthy domestic interiors to explore class. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold. Sett verkstedet opp mot velstående hjem for å utforske klasse. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice. Opposer le garage aux intérieurs aisés pour explorer les classes sociales. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva. Contrastar a oficina com interiores abastados para explorar a classe social. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_death_is_a_caress_1949-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Let accumulating choices undermine the promise of romance.",
              "nb": "La stadig nye valg undergrave løftet om romantikk.",
              "fr": "Laisser les choix successifs miner la promesse amoureuse.",
              "pt": "Deixar escolhas sucessivas minar a promessa romântica."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove the consequences of the relationship.",
              "nb": "Fjern konsekvensene av forholdet.",
              "fr": "Supprimer les conséquences de la relation.",
              "pt": "Eliminar as consequências da relação."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship. Let accumulating choices undermine the promise of romance. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold. La stadig nye valg undergrave løftet om romantikk. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice. Laisser les choix successifs miner la promesse amoureuse. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva. Deixar escolhas sucessivas minar a promessa romântica. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_death_is_a_caress_1949-research",
        "area": "research",
        "prompt": {
          "en": "Which research or rehearsal approach best addresses this case?",
          "nb": "Hvilken research- eller prøveform passer best her?",
          "fr": "Quelle approche de recherche ou de répétition convient le mieux ?",
          "pt": "Que abordagem de pesquisa ou ensaio é mais adequada?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Separate the fictional adaptation from the real crime behind its source.",
              "nb": "Skill filmatiseringen fra den virkelige forbrytelsen bak forelegget.",
              "fr": "Distinguer l’adaptation fictive du crime réel à l’origine du récit.",
              "pt": "Distinguir a adaptação ficcional do crime real na origem da obra."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the film as a literal court record.",
              "nb": "Behandle filmen som et ordrett rettsreferat.",
              "fr": "Traiter le film comme un procès-verbal judiciaire.",
              "pt": "Tratar o filme como uma ata judicial literal."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship. Separate the fictional adaptation from the real crime behind its source. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold. Skill filmatiseringen fra den virkelige forbrytelsen bak forelegget. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice. Distinguer l’adaptation fictive du crime réel à l’origine du récit. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva. Distinguir a adaptação ficcional do crime real na origem da obra. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_nine_lives_1957",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive.",
      "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve.",
      "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie.",
      "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Ni liv",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=791947"
      }
    ],
    "questions": [
      {
        "id": "scenario_nine_lives_1957-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Frame exhaustion and snowbound space through the survivor's limited perspective.",
              "nb": "Vis utmattelse og snødekte omgivelser fra den overlevendes begrensede perspektiv.",
              "fr": "Cadrer l’épuisement et l’espace enneigé du point de vue limité du survivant.",
              "pt": "Enquadrar a exaustão e o espaço nevado pela perspetiva limitada do sobrevivente."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make every journey look effortless.",
              "nb": "La hver reise framstå uanstrengt.",
              "fr": "Faire paraître chaque trajet sans effort.",
              "pt": "Fazer cada percurso parecer fácil."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive. Frame exhaustion and snowbound space through the survivor's limited perspective. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve. Vis utmattelse og snødekte omgivelser fra den overlevendes begrensede perspektiv. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie. Cadrer l’épuisement et l’espace enneigé du point de vue limité du survivant. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência. Enquadrar a exaustão e o espaço nevado pela perspetiva limitada do sobrevivente. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_nine_lives_1957-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Give the helpers' decisions dramatic weight alongside the protagonist's endurance.",
              "nb": "Gi hjelpernes beslutninger dramatisk tyngde ved siden av hovedpersonens utholdenhet.",
              "fr": "Donner du poids aux décisions des sauveteurs autant qu’à l’endurance du protagoniste.",
              "pt": "Dar peso dramático às decisões dos ajudantes além da resistência do protagonista."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Erase the civilian helpers from the narrative.",
              "nb": "Fjern de sivile hjelperne fra fortellingen.",
              "fr": "Effacer les civils qui apportent leur aide.",
              "pt": "Eliminar da narrativa os civis que prestam ajuda."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive. Give the helpers' decisions dramatic weight alongside the protagonist's endurance. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve. Gi hjelpernes beslutninger dramatisk tyngde ved siden av hovedpersonens utholdenhet. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie. Donner du poids aux décisions des sauveteurs autant qu’à l’endurance du protagoniste. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência. Dar peso dramático às decisões dos ajudantes além da resistência do protagonista. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_nine_lives_1957-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment develops the film's perspective?",
          "nb": "Hvilket lydeksperiment utvikler filmens perspektiv?",
          "fr": "Quelle expérience sonore développe le point de vue du film ?",
          "pt": "Que experiência sonora desenvolve a perspetiva do filme?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use celebratory music regardless of physical hardship.",
              "nb": "Bruk festmusikk uansett fysisk påkjenning.",
              "fr": "Employer une musique festive malgré les difficultés physiques.",
              "pt": "Usar música festiva independentemente das dificuldades físicas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare sparse weather and breath with a more musical version of an endurance scene.",
              "nb": "Sammenlign sparsom værlyd og pust med en mer musikalsk versjon av en utholdenhetsscene.",
              "fr": "Comparer vent et souffle discrets à une version plus musicale d’une scène d’endurance.",
              "pt": "Comparar sons discretos do clima e respiração com uma versão mais musical de uma cena de resistência."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive. Compare sparse weather and breath with a more musical version of an endurance scene. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve. Sammenlign sparsom værlyd og pust med en mer musikalsk versjon av en utholdenhetsscene. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie. Comparer vent et souffle discrets à une version plus musicale d’une scène d’endurance. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência. Comparar sons discretos do clima e respiração com uma versão mais musical de uma cena de resistência. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_hunt_1959",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain.",
      "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller.",
      "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain.",
      "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Jakten",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Jakten"
      }
    ],
    "questions": [
      {
        "id": "scenario_the_hunt_1959-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Let a character look into the lens and challenge the narrator's account.",
              "nb": "La en rollefigur se inn i objektivet og utfordre fortellerens versjon.",
              "fr": "Faire regarder un personnage dans l’objectif pour contester le récit du narrateur.",
              "pt": "Deixar uma personagem olhar para a objetiva e contestar o relato do narrador."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Prohibit every acknowledgment of the camera.",
              "nb": "Forby enhver erkjennelse av kameraet.",
              "fr": "Interdire toute reconnaissance de la caméra.",
              "pt": "Proibir qualquer reconhecimento da câmara."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain. Let a character look into the lens and challenge the narrator's account. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller. La en rollefigur se inn i objektivet og utfordre fortellerens versjon. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain. Faire regarder un personnage dans l’objectif pour contester le récit du narrateur. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto. Deixar uma personagem olhar para a objetiva e contestar o relato do narrador. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_the_hunt_1959-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Resolve all uncertainty before the conflict starts.",
              "nb": "Avklar all usikkerhet før konflikten starter.",
              "fr": "Résoudre toute incertitude avant le conflit.",
              "pt": "Resolver toda a incerteza antes do conflito."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Construct two incompatible accounts of one event without confirming either.",
              "nb": "Bygg to uforenlige versjoner av én hendelse uten å bekrefte noen av dem.",
              "fr": "Construire deux versions incompatibles d’un événement sans en confirmer aucune.",
              "pt": "Construir duas versões incompatíveis de um acontecimento sem confirmar nenhuma."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain. Construct two incompatible accounts of one event without confirming either. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller. Bygg to uforenlige versjoner av én hendelse uten å bekrefte noen av dem. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain. Construire deux versions incompatibles d’un événement sans en confirmer aucune. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto. Construir duas versões incompatíveis de um acontecimento sem confirmar nenhuma. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_the_hunt_1959-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment develops the film's perspective?",
          "nb": "Hvilket lydeksperiment utvikler filmens perspektiv?",
          "fr": "Quelle expérience sonore développe le point de vue du film ?",
          "pt": "Que experiência sonora desenvolve a perspetiva do filme?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Experiment with narration that contradicts rather than repeats the image.",
              "nb": "Eksperimenter med fortellerstemme som motsier bildet i stedet for å gjenta det.",
              "fr": "Expérimenter une voix narrative qui contredit plutôt que répète l’image.",
              "pt": "Experimentar uma voz narrativa que contradiz a imagem em vez de a repetir."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make narration describe only what is already visible.",
              "nb": "La fortellerstemmen bare beskrive det som allerede er synlig.",
              "fr": "Faire décrire à la voix uniquement ce qui est visible.",
              "pt": "Fazer a voz descrever apenas o que já é visível."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain. Experiment with narration that contradicts rather than repeats the image. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller. Eksperimenter med fortellerstemme som motsier bildet i stedet for å gjenta det. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain. Expérimenter une voix narrative qui contredit plutôt que répète l’image. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto. Experimentar uma voz narrativa que contradiz a imagem em vez de a repetir. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_hunger_1966",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music.",
      "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken.",
      "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique.",
      "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Sult",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/f/sult/"
      }
    ],
    "questions": [
      {
        "id": "scenario_hunger_1966-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Give every encounter the detached perspective of an objective news report.",
              "nb": "Gi hvert møte det distanserte perspektivet til en objektiv nyhetsreportasje.",
              "fr": "Donner à chaque rencontre le regard détaché d’un reportage objectif.",
              "pt": "Dar a cada encontro o olhar distante de uma reportagem objetiva."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Let urban encounters reflect the writer's unstable perception.",
              "nb": "La møter i byen gjenspeile forfatterens ustabile persepsjon.",
              "fr": "Faire refléter la perception instable de l’écrivain par les rencontres urbaines.",
              "pt": "Fazer os encontros urbanos refletirem a perceção instável do escritor."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music. Let urban encounters reflect the writer's unstable perception. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken. La møter i byen gjenspeile forfatterens ustabile persepsjon. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique. Faire refléter la perception instable de l’écrivain par les rencontres urbaines. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música. Fazer os encontros urbanos refletirem a perceção instável do escritor. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_hunger_1966-research",
        "area": "research",
        "prompt": {
          "en": "Which research or rehearsal approach best addresses this case?",
          "nb": "Hvilken research- eller prøveform passer best her?",
          "fr": "Quelle approche de recherche ou de répétition convient le mieux ?",
          "pt": "Que abordagem de pesquisa ou ensaio é mais adequada?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse physical exhaustion safely through performance and makeup, not deprivation.",
              "nb": "Øv på fysisk utmattelse trygt gjennom spill og sminke, ikke matmangel.",
              "fr": "Répéter l’épuisement en sécurité par le jeu et le maquillage, sans privation.",
              "pt": "Ensaiar a exaustão em segurança através da interpretação e maquilhagem, sem privação."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make real deprivation a condition of casting.",
              "nb": "Gjør reell matmangel til et castingkrav.",
              "fr": "Faire de la privation réelle une condition de casting.",
              "pt": "Tornar a privação real uma condição de seleção."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music. Rehearse physical exhaustion safely through performance and makeup, not deprivation. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken. Øv på fysisk utmattelse trygt gjennom spill og sminke, ikke matmangel. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique. Répéter l’épuisement en sécurité par le jeu et le maquillage, sans privation. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música. Ensaiar a exaustão em segurança através da interpretação e maquilhagem, sem privação. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_hunger_1966-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment develops the film's perspective?",
          "nb": "Hvilket lydeksperiment utvikler filmens perspektiv?",
          "fr": "Quelle expérience sonore développe le point de vue du film ?",
          "pt": "Que experiência sonora desenvolve a perspetiva do filme?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test a restrained musical motif against the writer's subjective city experience.",
              "nb": "Prøv et tilbakeholdent musikalsk motiv mot forfatterens subjektive byopplevelse.",
              "fr": "Tester un motif musical discret face à l’expérience urbaine subjective de l’écrivain.",
              "pt": "Testar um motivo musical contido perante a experiência urbana subjetiva do escritor."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use identical cheerful music for every scene.",
              "nb": "Bruk identisk munter musikk til alle scener.",
              "fr": "Employer la même musique joyeuse dans chaque scène.",
              "pt": "Usar música alegre idêntica em todas as cenas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music. Test a restrained musical motif against the writer's subjective city experience. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken. Prøv et tilbakeholdent musikalsk motiv mot forfatterens subjektive byopplevelse. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique. Tester un motif musical discret face à l’expérience urbaine subjective de l’écrivain. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música. Testar um motivo musical contido perante a experiência urbana subjetiva do escritor. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_remonstrance_1972",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Five reels can be screened in different orders, yielding 120 possible sequences.",
      "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser.",
      "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles.",
      "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Motforestilling",
        "publisher": "Tromsø Kunstforening",
        "url": "https://www.tromsokunstforening.no/en/exhibitions/motforestillinger"
      }
    ],
    "questions": [
      {
        "id": "scenario_remonstrance_1972-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Design five modules with beginnings and endings that remain intelligible in different orders.",
              "nb": "Utform fem moduler med begynnelser og avslutninger som gir mening i ulik rekkefølge.",
              "fr": "Concevoir cinq modules dont les débuts et fins restent intelligibles dans différents ordres.",
              "pt": "Conceber cinco módulos cujos inícios e finais permanecem inteligíveis em ordens diferentes."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make every module depend on one mandatory previous module.",
              "nb": "Gjør hver modul avhengig av én obligatorisk foregående modul.",
              "fr": "Rendre chaque module dépendant d’un module précédent obligatoire.",
              "pt": "Tornar cada módulo dependente de um módulo anterior obrigatório."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five reels can be screened in different orders, yielding 120 possible sequences. Design five modules with beginnings and endings that remain intelligible in different orders. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser. Utform fem moduler med begynnelser og avslutninger som gir mening i ulik rekkefølge. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles. Concevoir cinq modules dont les débuts et fins restent intelligibles dans différents ordres. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis. Conceber cinco módulos cujos inícios e finais permanecem inteligíveis em ordens diferentes. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_remonstrance_1972-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Distinguish a film crew's working space from the political fiction it stages, then test their overlap.",
              "nb": "Skill filmstabens arbeidsrom fra den politiske fiksjonen den iscenesetter, og prøv deretter overlapping.",
              "fr": "Distinguer l’espace de travail de l’équipe de la fiction politique qu’elle met en scène, puis tester leur chevauchement.",
              "pt": "Distinguir o espaço de trabalho da equipa da ficção política que encena e testar a sobreposição."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Remove every trace of the film crew.",
              "nb": "Fjern alle spor av filmstaben.",
              "fr": "Supprimer toute trace de l’équipe de tournage.",
              "pt": "Eliminar todos os vestígios da equipa de filmagem."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five reels can be screened in different orders, yielding 120 possible sequences. Distinguish a film crew's working space from the political fiction it stages, then test their overlap. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser. Skill filmstabens arbeidsrom fra den politiske fiksjonen den iscenesetter, og prøv deretter overlapping. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles. Distinguer l’espace de travail de l’équipe de la fiction politique qu’elle met en scène, puis tester leur chevauchement. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis. Distinguir o espaço de trabalho da equipa da ficção política que encena e testar a sobreposição. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_remonstrance_1972-research",
        "area": "research",
        "prompt": {
          "en": "Which research or rehearsal approach best addresses this case?",
          "nb": "Hvilken research- eller prøveform passer best her?",
          "fr": "Quelle approche de recherche ou de répétition convient le mieux ?",
          "pt": "Que abordagem de pesquisa ou ensaio é mais adequada?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all 120 orders necessarily produce identical meaning.",
              "nb": "Anta at alle 120 rekkefølger nødvendigvis gir identisk mening.",
              "fr": "Supposer que les 120 ordres produisent nécessairement un sens identique.",
              "pt": "Supor que as 120 ordens produzem necessariamente um sentido idêntico."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare two reel orders and record how each changes the political interpretation.",
              "nb": "Sammenlign to rullerekkefølger og noter hvordan de endrer den politiske tolkningen.",
              "fr": "Comparer deux ordres de bobines et noter leurs effets sur l’interprétation politique.",
              "pt": "Comparar duas ordens de bobinas e registar os efeitos na interpretação política."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five reels can be screened in different orders, yielding 120 possible sequences. Compare two reel orders and record how each changes the political interpretation. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser. Sammenlign to rullerekkefølger og noter hvordan de endrer den politiske tolkningen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles. Comparer deux ordres de bobines et noter leurs effets sur l’interprétation politique. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis. Comparar duas ordens de bobinas e registar os efeitos na interpretação política. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_pinchcliffe_grand_prix_1975",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model.",
      "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell.",
      "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture.",
      "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Flåklypa Grand Prix",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Fl%C3%A5klypa_Grand_Prix"
      }
    ],
    "questions": [
      {
        "id": "scenario_pinchcliffe_grand_prix_1975-animation",
        "area": "animation",
        "prompt": {
          "en": "Which animation method supports this exercise?",
          "nb": "Hvilken animasjonsmetode støtter øvelsen?",
          "fr": "Quelle méthode d’animation sert cet exercice ?",
          "pt": "Que método de animação serve este exercício?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Use frame-by-frame increments for a precisely timed miniature action.",
              "nb": "Bruk enkeltbildebevegelser til en presist tidsstyrt miniatyrhandling.",
              "fr": "Utiliser des incréments image par image pour une action miniature précisément rythmée.",
              "pt": "Usar incrementos fotograma a fotograma para uma ação em miniatura com ritmo preciso."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Move the puppet randomly between exposures.",
              "nb": "Flytt dukken tilfeldig mellom eksponeringer.",
              "fr": "Déplacer la marionnette au hasard entre les expositions.",
              "pt": "Mover a marioneta aleatoriamente entre exposições."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model. Use frame-by-frame increments for a precisely timed miniature action. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell. Bruk enkeltbildebevegelser til en presist tidsstyrt miniatyrhandling. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture. Utiliser des incréments image par image pour une action miniature précisément rythmée. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro. Usar incrementos fotograma a fotograma para uma ação em miniatura com ritmo preciso. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_pinchcliffe_grand_prix_1975-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Ignore perspective and lighting continuity between puppet and background.",
              "nb": "Ignorer perspektiv og lyskontinuitet mellom dukke og bakgrunn.",
              "fr": "Ignorer la continuité de perspective et de lumière entre marionnette et fond.",
              "pt": "Ignorar a continuidade de perspetiva e luz entre marioneta e fundo."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test alignment of a projected background and a foreground puppet.",
              "nb": "Test justering av projisert bakgrunn mot en dukke i forgrunnen.",
              "fr": "Tester l’alignement d’un fond projeté et d’une marionnette au premier plan.",
              "pt": "Testar o alinhamento de um fundo projetado com uma marioneta em primeiro plano."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model. Test alignment of a projected background and a foreground puppet. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell. Test justering av projisert bakgrunn mot en dukke i forgrunnen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture. Tester l’alignement d’un fond projeté et d’une marionnette au premier plan. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro. Testar o alinhamento de um fundo projetado com uma marioneta em primeiro plano. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_pinchcliffe_grand_prix_1975-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Establish the miniature track's geography before accelerating the race montage.",
              "nb": "Etabler miniatyrbanens geografi før tempoet i løpsmontasjen økes.",
              "fr": "Établir la géographie du circuit miniature avant d’accélérer le montage de la course.",
              "pt": "Estabelecer a geografia da pista em miniatura antes de acelerar a montagem da corrida."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Randomize every racing direction and position.",
              "nb": "Gjør alle kjøreretninger og posisjoner tilfeldige.",
              "fr": "Rendre aléatoires toutes les directions et positions de course.",
              "pt": "Tornar aleatórias todas as direções e posições da corrida."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model. Establish the miniature track's geography before accelerating the race montage. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell. Etabler miniatyrbanens geografi før tempoet i løpsmontasjen økes. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture. Établir la géographie du circuit miniature avant d’accélérer le montage de la course. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro. Estabelecer a geografia da pista em miniatura antes de acelerar a montagem da corrida. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_betrayal_1981",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective.",
      "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk.",
      "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla.",
      "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla."
    },
    "sources": [
      {
        "id": "primary",
        "title": "Løperjenten",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/historier-fra-samlingen/loperjenten-1981/"
      }
    ],
    "questions": [
      {
        "id": "scenario_betrayal_1981-camera",
        "area": "camera",
        "prompt": {
          "en": "Which image experiment follows from this film?",
          "nb": "Hvilket bildeeksperiment følger av denne filmen?",
          "fr": "Quelle expérience visuelle découle de ce film ?",
          "pt": "Que experiência visual decorre deste filme?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Give the child unrestricted knowledge of every adult conversation.",
              "nb": "Gi barnet ubegrenset kunnskap om alle voksensamtaler.",
              "fr": "Donner à l’enfant une connaissance illimitée des conversations adultes.",
              "pt": "Dar à criança conhecimento ilimitado de todas as conversas dos adultos."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Frame adult conflict through what Kamilla can observe from her position.",
              "nb": "Vis de voksnes konflikt gjennom det Kamilla kan observere fra sin posisjon.",
              "fr": "Cadrer le conflit des adultes à travers ce que Kamilla peut observer de sa position.",
              "pt": "Enquadrar o conflito dos adultos através do que Kamilla consegue observar da sua posição."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective. Frame adult conflict through what Kamilla can observe from her position. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk. Vis de voksnes konflikt gjennom det Kamilla kan observere fra sin posisjon. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla. Cadrer le conflit des adultes à travers ce que Kamilla peut observer de sa position. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla. Enquadrar o conflito dos adultos através do que Kamilla consegue observar da sua posição. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_betrayal_1981-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing experiment develops this narrative form?",
          "nb": "Hvilket klippeeksperiment utvikler denne fortellerformen?",
          "fr": "Quelle expérience de montage développe cette forme narrative ?",
          "pt": "Que experiência de montagem desenvolve esta forma narrativa?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Let the child's small encounters accumulate into an understanding of family change.",
              "nb": "La barnets små møter bygge opp en forståelse av familiens endring.",
              "fr": "Laisser les petites rencontres de l’enfant construire une compréhension du changement familial.",
              "pt": "Deixar os pequenos encontros da criança construir uma compreensão da mudança familiar."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace the child's observations with an adult summary.",
              "nb": "Erstatt barnets observasjoner med et voksent sammendrag.",
              "fr": "Remplacer les observations de l’enfant par un résumé adulte.",
              "pt": "Substituir as observações da criança por um resumo adulto."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective. Let the child's small encounters accumulate into an understanding of family change. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk. La barnets små møter bygge opp en forståelse av familiens endring. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla. Laisser les petites rencontres de l’enfant construire une compréhension du changement familial. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla. Deixar os pequenos encontros da criança construir uma compreensão da mudança familiar. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_betrayal_1981-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound experiment develops the film's perspective?",
          "nb": "Hvilket lydeksperiment utvikler filmens perspektiv?",
          "fr": "Quelle expérience sonore développe le point de vue du film ?",
          "pt": "Que experiência sonora desenvolve a perspetiva do filme?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Use partially heard adult speech to explore the child's incomplete knowledge.",
              "nb": "Bruk delvis overhørt voksentale til å utforske barnets ufullstendige kunnskap.",
              "fr": "Utiliser des paroles adultes partiellement entendues pour explorer le savoir incomplet de l’enfant.",
              "pt": "Usar falas adultas parcialmente ouvidas para explorar o conhecimento incompleto da criança."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Explain all family tensions through an omniscient voice-over.",
              "nb": "Forklar alle familiekonflikter gjennom en allvitende fortellerstemme.",
              "fr": "Expliquer toutes les tensions familiales par une voix omnisciente.",
              "pt": "Explicar todas as tensões familiares por uma voz omnisciente."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Copy an unrelated film's method without testing its relevance.",
              "nb": "Kopier en uvedkommende films metode uten å undersøke relevansen.",
              "fr": "Copier la méthode d’un film sans rapport sans tester sa pertinence.",
              "pt": "Copiar o método de um filme não relacionado sem testar a sua relevância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective. Use partially heard adult speech to explore the child's incomplete knowledge. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk. Bruk delvis overhørt voksentale til å utforske barnets ufullstendige kunnskap. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla. Utiliser des paroles adultes partiellement entendues pour explorer le savoir incomplet de l’enfant. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla. Usar falas adultas parcialmente ouvidas para explorar o conhecimento incompleto da criança. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  }
] as const satisfies readonly SourceBackedCaseWorkshop[];
