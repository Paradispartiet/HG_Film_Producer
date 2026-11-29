import type { SourceBackedCaseWorkshop } from "./scenarioProductionSourceWorkshops.js";

/** Eight remaining cases from the audited 614-case baseline. */
export const coreCompletionSourceWorkshops = [
  {
    "scenarioId": "scenario_the_living_end_1992",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Mikrobudsjett og uavhengig produksjon",
      "en": "Microbudget independent production",
      "fr": "Microbudget et production indépendante",
      "pt": "Micro-orçamento e produção independente"
    },
    "sources": [
      {
        "id": "s0",
        "title": "The Living End (1992)",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/59308-THE-LIVING-END"
      },
      {
        "id": "s5",
        "title": "Gregg Araki",
        "publisher": "BOMB Magazine",
        "url": "https://bombmagazine.org/articles/1992/10/01/gregg-araki/"
      },
      {
        "id": "s1",
        "title": "The Living End: Remixed and Remastered",
        "publisher": "UCLA Film & Television Archive",
        "url": "https://cinema.ucla.edu/events/the-living-end-remixed-and-remastered-1992-03-25-12/"
      }
    ],
    "questions": [
      {
        "id": "thelivingend-schedule",
        "area": "research",
        "prompt": {
          "nb": "Hvordan planlegge opptak når skuespillerne har andre jobber?",
          "en": "How would you schedule filming around performers' other jobs?",
          "fr": "Comment organiser le tournage autour des autres emplois des interprètes ?",
          "pt": "Como organizar a rodagem em torno dos outros empregos dos intérpretes?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Avtal korte helgeøkter med pauser og reserveplan",
              "en": "Agree short weekend sessions with rest and contingency time",
              "fr": "Prévoir de courtes sessions le week-end avec repos et marge",
              "pt": "Combinar sessões curtas ao fim de semana com descanso e margem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Krev sammenhengende heltidsopptak",
              "en": "Require an uninterrupted full-time shoot",
              "fr": "Imposer un tournage continu à plein temps",
              "pt": "Exigir rodagem contínua a tempo inteiro"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Vent med å avklare tilgjengelighet",
              "en": "Delay checking everyone's availability",
              "fr": "Attendre avant de vérifier les disponibilités",
              "pt": "Adiar a confirmação das disponibilidades"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "AFI og Arakis intervju dokumenterer sporadiske helgeopptak; moderne planer må også ivareta arbeidstid og sikkerhet.",
          "en": "AFI and Araki document intermittent weekend filming; a modern schedule must also protect working hours and safety.",
          "fr": "L'AFI et Araki documentent des tournages intermittents le week-end ; un planning actuel doit aussi respecter repos et sécurité.",
          "pt": "AFI e Araki documentam filmagens intermitentes ao fim de semana; um plano atual deve também respeitar descanso e segurança."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "thelivingend-format",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan skille opptaksformat fra kinodistribusjon?",
          "en": "How would you distinguish capture from theatrical delivery?",
          "fr": "Comment distinguer le format de tournage de la diffusion en salle ?",
          "pt": "Como distinguir a captação da distribuição em sala?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Anta at 35 mm-kopien beviser 35 mm-opptak",
              "en": "Assume a 35mm print proves 35mm capture",
              "fr": "Supposer que la copie 35 mm prouve un tournage en 35 mm",
              "pt": "Supor que a cópia em 35 mm prova captação em 35 mm"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Se bort fra kostnaden ved sluttformatet",
              "en": "Ignore the cost of the delivery format",
              "fr": "Ignorer le coût du format final",
              "pt": "Ignorar o custo do formato final"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Test 16 mm-materiale og en separat visningskopi",
              "en": "Test 16mm material and a separate exhibition copy",
              "fr": "Tester le 16 mm et une copie de projection distincte",
              "pt": "Testar material de 16 mm e uma cópia de exibição separada"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "AFI skiller original 16 mm-fotografering fra senere oppblåsing til 35 mm; planlegg disse som ulike kostnader.",
          "en": "AFI distinguishes original 16mm photography from a later 35mm enlargement; budget these as separate stages.",
          "fr": "L'AFI distingue le tournage en 16 mm du gonflage ultérieur en 35 mm ; budgéter séparément ces étapes.",
          "pt": "O AFI distingue a captação original em 16 mm da ampliação posterior para 35 mm; orçamentar etapas separadas."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "thelivingend-post",
        "area": "editing",
        "prompt": {
          "nb": "Hvordan beskytte klippefasen i et lite budsjett?",
          "en": "How can a small budget protect the editing stage?",
          "fr": "Comment protéger le montage avec un petit budget ?",
          "pt": "Como proteger a montagem num orçamento reduzido?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Fjern klippeprøver fra planen",
              "en": "Remove editorial experiments from the plan",
              "fr": "Supprimer les essais de montage du planning",
              "pt": "Eliminar testes de montagem do plano"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Sett av klippetid og penger til sluttarbeid",
              "en": "Reserve editing time and funds for finishing",
              "fr": "Réserver du temps et des fonds pour le montage et la finition",
              "pt": "Reservar tempo e fundos para montagem e finalização"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Bruk hele budsjettet før opptaksslutt",
              "en": "Spend the entire budget before wrap",
              "fr": "Dépenser tout le budget avant la fin du tournage",
              "pt": "Gastar todo o orçamento antes do fim da rodagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "AFI dokumenterer et tilskudd til klipping, og UCLA krediterer Araki som klipper. Postproduksjon er en egen ressurs.",
          "en": "AFI documents an editing grant, and UCLA credits Araki as editor. Postproduction needs its own resources.",
          "fr": "L'AFI documente une aide au montage et UCLA crédite Araki comme monteur. La postproduction exige ses propres ressources.",
          "pt": "O AFI documenta apoio à montagem e a UCLA credita Araki como montador. A pós-produção exige recursos próprios."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_gleaners_and_i_2000",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Digital dokumentar, nærhet og essayistisk klipping",
      "en": "Digital documentary, intimacy and essay editing",
      "fr": "Documentaire numérique, proximité et montage essayistique",
      "pt": "Documentário digital, proximidade e montagem ensaística"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Refuseniks: Agnès Varda on The Gleaners and I",
        "publisher": "British Film Institute / Sight and Sound",
        "url": "https://www.bfi.org.uk/sight-and-sound/interviews/refuseniks-agnes-varda-gleaners-i"
      },
      {
        "id": "s2",
        "title": "Les Glaneurs et la Glaneuse",
        "publisher": "La Cinémathèque française",
        "url": "https://www.cinematheque.fr/film/68649.html"
      },
      {
        "id": "s4",
        "title": "The Gleaners and I – Revisiting Agnès Varda's edit",
        "publisher": "Ciné-Tamaris",
        "url": "https://www.glaneursglaneuse.com/en/home/"
      },
      {
        "id": "s0",
        "title": "Les Glaneurs et la Glaneuse (2000)",
        "publisher": "Ciné-Tamaris",
        "url": "https://cine-tamaris.fr/agnes-varda/les-glaneurs-et-la-glaneuse-2000/"
      }
    ],
    "questions": [
      {
        "id": "gleaners-proximity",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan teste et lite kamera i en dokumentarsamtale?",
          "en": "How would you test a small camera in a documentary conversation?",
          "fr": "Comment tester une petite caméra dans un entretien documentaire ?",
          "pt": "Como testar uma pequena câmara numa conversa documental?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Krev et stort filmteam i alle møter",
              "en": "Require a large crew at every encounter",
              "fr": "Imposer une grande équipe à chaque rencontre",
              "pt": "Exigir uma grande equipa em todos os encontros"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Film personer uten å avklare samtykke",
              "en": "Film participants without clarifying consent",
              "fr": "Filmer sans clarifier le consentement",
              "pt": "Filmar sem esclarecer o consentimento"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Avtal samtykke og prøv rolig, nær kameraføring",
              "en": "Agree consent and test calm, intimate camera work",
              "fr": "Obtenir le consentement et tester une caméra proche et discrète",
              "pt": "Obter consentimento e testar uma câmara próxima e discreta"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Varda beskriver DV-kameraets nærhet og muligheten for å filme alene. Nærhet må ikke erstatte samtykke.",
          "en": "Varda describes DV's proximity and solo shooting. Intimacy does not replace informed consent.",
          "fr": "Varda décrit la proximité permise par le DV et le tournage en solo. La proximité ne remplace pas le consentement.",
          "pt": "Varda descreve a proximidade do DV e a filmagem a solo. A proximidade não substitui o consentimento."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "gleaners-rushes",
        "area": "editing",
        "prompt": {
          "nb": "Hvordan bygge et essay av mange dokumentaropptak?",
          "en": "How would you build an essay from extensive documentary footage?",
          "fr": "Comment construire un essai à partir de nombreux rushes ?",
          "pt": "Como construir um ensaio com muitos brutos documentais?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Slett alt som ikke passer første manusutkast",
              "en": "Delete everything outside the first script draft",
              "fr": "Supprimer tout ce qui dépasse le premier scénario",
              "pt": "Apagar tudo o que não cabe no primeiro argumento"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Loggfør opptak og prøv tematiske forbindelser i klippen",
              "en": "Log footage and test thematic connections in the edit",
              "fr": "Index­er les rushes et tester des liens thématiques au montage",
              "pt": "Catalogar os brutos e testar ligações temáticas na montagem"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Bruk opptakene utelukkende i opptaksrekkefølge",
              "en": "Use footage only in shooting order",
              "fr": "Utiliser les plans uniquement dans l'ordre du tournage",
              "pt": "Usar imagens apenas pela ordem da rodagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Varda beskrev ti måneders klipping; arkivet viser et stort råmateriale. Tematisk sortering lar nye mønstre tre frem.",
          "en": "Varda described ten months of editing; the archive contains extensive rushes. Thematic logging allows patterns to emerge.",
          "fr": "Varda évoque dix mois de montage ; les archives contiennent de nombreux rushes. Le classement thématique révèle des motifs.",
          "pt": "Varda descreve dez meses de montagem; o arquivo contém muitos brutos. A classificação temática revela padrões."
        },
        "sourceIds": [
          "s1",
          "s4"
        ]
      },
      {
        "id": "gleaners-selfportrait",
        "area": "research",
        "prompt": {
          "nb": "Hvordan gi plass til et uventet selvportrett?",
          "en": "How can an unexpected self-portrait fit into an essay film?",
          "fr": "Comment intégrer un autoportrait imprévu dans un film-essai ?",
          "pt": "Como integrar um autorretrato imprevisto num filme-ensaio?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Vurder spontane bilder som mulig personlig refleksjon",
              "en": "Review spontaneous images as possible personal reflection",
              "fr": "Examiner les images spontanées comme réflexion personnelle",
              "pt": "Rever imagens espontâneas como reflexão pessoal"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Avvis alle bilder som ikke var planlagt",
              "en": "Reject every unplanned image",
              "fr": "Rejeter toute image non prévue",
              "pt": "Rejeitar todas as imagens não planeadas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Presenter rekonstruerte øyeblikk som spontane",
              "en": "Present staged moments as spontaneous",
              "fr": "Présenter les reconstitutions comme spontanées",
              "pt": "Apresentar reconstituições como espontâneas"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Intervjuet dokumenterer Vardas uplanlagte bilde av egen hånd. Bruk det som inspirasjon, ikke som en oppskrift på å kopiere bildet.",
          "en": "The interview documents Varda's unplanned hand shot. Use it as inspiration rather than copying the image.",
          "fr": "L'entretien documente le plan imprévu de sa main. S'en inspirer plutôt que reproduire l'image.",
          "pt": "A entrevista documenta o plano imprevisto da sua mão. Usá-lo como inspiração, sem copiar a imagem."
        },
        "sourceIds": [
          "s1",
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_star_wars_episode_ii_attack_of_the_clones_2002",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Digital 24p-produksjon, sikkerhetskopier og kameratester",
      "en": "Digital 24p production, backups and camera tests",
      "fr": "Production numérique 24p, sauvegardes et essais caméra",
      "pt": "Produção digital 24p, cópias de segurança e testes de câmara"
    },
    "sources": [
      {
        "id": "s1",
        "title": "Clones at 20: 4 Ways Star Wars: Attack of the Clones Helped Change Filmmaking",
        "publisher": "StarWars.com / Lucasfilm",
        "url": "https://www.starwars.com/news/clones-at-20-4-ways-star-wars-attack-of-the-clones-helped-change-filmmaking"
      },
      {
        "id": "s2",
        "title": "The Circle Is Complete: The Cinematography of Star Wars",
        "publisher": "Panavision",
        "url": "https://www.panavision.com/highlights/highlights-detail/the-circle-is-complete"
      },
      {
        "id": "s0",
        "title": "Saga Chronicles: Lucasfilm's Mike Blanchard on the Digital Innovation Behind Star Wars: Attack of the Clones",
        "publisher": "StarWars.com / Lucasfilm",
        "url": "https://www.starwars.com/news/saga-chronicles-star-wars-attack-of-the-clones-mike-blanchard"
      },
      {
        "id": "s4",
        "title": "Clones at 20: Costume Designer Trisha Biggar Reflects on Her Most Challenging Film",
        "publisher": "StarWars.com / Lucasfilm",
        "url": "https://www.starwars.com/news/clones-at-20-trisha-biggar-interview"
      }
    ],
    "questions": [
      {
        "id": "attackoftheclones-monitoring",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan planlegge digital overvåking på settet?",
          "en": "How would you plan digital on-set monitoring?",
          "fr": "Comment organiser le contrôle numérique sur le plateau ?",
          "pt": "Como planear a monitorização digital no plateau?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Bruk ukalibrerte skjermer som fargereferanse",
              "en": "Use uncalibrated screens as color references",
              "fr": "Utiliser des écrans non calibrés comme référence couleur",
              "pt": "Usar ecrãs não calibrados como referência de cor"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Test kamera, kalibrert monitor og signal før opptak",
              "en": "Test camera, calibrated monitor and signal before filming",
              "fr": "Tester caméra, moniteur calibré et signal avant de tourner",
              "pt": "Testar câmara, monitor calibrado e sinal antes de filmar"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Vurder bildet først når filmen er ferdig",
              "en": "Evaluate the image only after the film is complete",
              "fr": "Évaluer l'image seulement après la finition",
              "pt": "Avaliar a imagem só após finalizar o filme"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Lucasfilm dokumenterer direkte HD-monitorering og Panavision beskriver 24p-kameraene. Tidlige tester avdekker tekniske problemer.",
          "en": "Lucasfilm documents live HD monitoring and Panavision identifies 24p cameras. Early testing reveals technical problems.",
          "fr": "Lucasfilm documente le monitoring HD en direct et Panavision identifie les caméras 24p. Les essais anticipent les problèmes.",
          "pt": "A Lucasfilm documenta monitorização HD em direto e a Panavision identifica câmaras 24p. Testes prévios revelam problemas."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      },
      {
        "id": "attackoftheclones-copies",
        "area": "editing",
        "prompt": {
          "nb": "Hvordan sikre opptak til klipp samme dag?",
          "en": "How would you secure footage for same-day editing?",
          "fr": "Comment sécuriser les images pour un montage le jour même ?",
          "pt": "Como assegurar material para montagem no próprio dia?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Lag separat sikkerhetskopi og kontroller synkronisering",
              "en": "Make a separate backup and verify synchronization",
              "fr": "Créer une sauvegarde distincte et vérifier la synchronisation",
              "pt": "Criar cópia de segurança separada e verificar sincronização"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Behold bare klippeversjonen av opptaket",
              "en": "Keep only the editorial copy of footage",
              "fr": "Ne conserver que la copie de montage",
              "pt": "Guardar apenas a cópia de montagem"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Utsett kontroll av synk til sluttklipp",
              "en": "Postpone sync checks until the final edit",
              "fr": "Reporter le contrôle de synchro au montage final",
              "pt": "Adiar verificação de sincronismo até à montagem final"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Blanchard beskriver sikkerhetskopier, SD-klippekopier og synkkontroll. Kopier må ha avklarte roller.",
          "en": "Blanchard describes safety copies, SD editorial copies and sync checks. Copies need distinct roles.",
          "fr": "Blanchard décrit les sauvegardes, copies SD de montage et contrôles de synchro. Chaque copie a un rôle distinct.",
          "pt": "Blanchard descreve cópias de segurança, cópias SD de montagem e controlo de sincronismo. Cada cópia tem um papel distinto."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "attackoftheclones-moire",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan teste kostymestoff før et digitalt opptak?",
          "en": "How would you test costume fabrics before digital capture?",
          "fr": "Comment tester les tissus de costumes avant la prise numérique ?",
          "pt": "Como testar tecidos de figurinos antes da captação digital?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Vurder mønsteret bare med øyet",
              "en": "Judge the pattern only by eye",
              "fr": "Juger le motif uniquement à l'œil",
              "pt": "Avaliar o padrão apenas a olho"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Anta at alle teksturer kan repareres i klipp",
              "en": "Assume all textures can be repaired in editing",
              "fr": "Supposer que toutes les textures se corrigent au montage",
              "pt": "Supor que todas as texturas se corrigem na montagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Film stoffprøver i planlagt lys og bevegelse",
              "en": "Film fabric samples in planned lighting and movement",
              "fr": "Filmer des échantillons dans la lumière et le mouvement prévus",
              "pt": "Filmar amostras com a luz e o movimento previstos"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Biggar dokumenterer moaré på silke i digitalkameraene. En opptaksprøve gjør kostyme og foto til et felles ansvar.",
          "en": "Biggar documents silk moiré on the digital cameras. A camera test makes costume and cinematography a shared responsibility.",
          "fr": "Biggar documente le moiré de la soie sur les caméras numériques. Un essai lie costumes et photographie.",
          "pt": "Biggar documenta moiré na seda com câmaras digitais. Um teste torna figurino e fotografia uma responsabilidade partilhada."
        },
        "sourceIds": [
          "s4",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_28_days_later_2002",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "MiniDV, bevegelsesuttrykk og digital-til-film-sluttarbeid",
      "en": "MiniDV, motion texture and digital-to-film finishing",
      "fr": "MiniDV, rendu du mouvement et finition numérique sur film",
      "pt": "MiniDV, textura do movimento e finalização digital em película"
    },
    "sources": [
      {
        "id": "s0",
        "title": "28 Days Later... (2002)",
        "publisher": "British Film Institute",
        "url": "https://www.bfi.org.uk/film/bd4cc955-a617-5a8b-b164-aed26d582552/28-days-later"
      },
      {
        "id": "s1",
        "title": "28 Days Later: All the Rage",
        "publisher": "American Cinematographer / American Society of Cinematographers",
        "url": "https://theasc.com/article/28-days-later-all-the-rage/"
      },
      {
        "id": "s3",
        "title": "Danny Boyle: 'There's this theory, which I think is true, that your first film is always your best film'",
        "publisher": "Film Talk",
        "url": "https://filmtalk.org/2025/06/26/danny-boyle/"
      },
      {
        "id": "s2",
        "title": "28 Days Later... - BFI Southbank Programme Notes",
        "publisher": "British Film Institute",
        "url": "https://bfidatadigipres.github.io/in%20dreams%20are%20monsters/2022/10/31/28-days-later/"
      }
    ],
    "questions": [
      {
        "id": "twentyeightdayslater-location",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan velge kameraer ved begrenset tilgang til en gate?",
          "en": "How would you choose cameras with limited street access?",
          "fr": "Comment choisir les caméras avec un accès limité à une rue ?",
          "pt": "Como escolher câmaras com acesso limitado a uma rua?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Planlegg lette kameraer, tillatelser og koordinert dekning",
              "en": "Plan lightweight cameras, permits and coordinated coverage",
              "fr": "Prévoir des caméras légères, autorisations et couverture coordonnée",
              "pt": "Planear câmaras leves, autorizações e cobertura coordenada"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Bygg en stor rigg uten tidsprøve",
              "en": "Build a large rig without timing a rehearsal",
              "fr": "Installer un grand dispositif sans répétition chronométrée",
              "pt": "Montar um dispositivo grande sem ensaio cronometrado"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Film i trafikk uten avklart sikkerhet",
              "en": "Film in traffic without agreed safety controls",
              "fr": "Filmer dans la circulation sans sécurité définie",
              "pt": "Filmar no trânsito sem segurança definida"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "ASC beskriver flere små XL1-kameraer under korte, kontrollerte opptaksvinduer. Lovlig og sikker tilgang er en forutsetning.",
          "en": "ASC documents multiple small XL1 cameras during short controlled filming windows. Safe, authorized access is essential.",
          "fr": "L'ASC décrit plusieurs petites XL1 lors de créneaux contrôlés. Un accès autorisé et sûr est indispensable.",
          "pt": "A ASC documenta várias XL1 pequenas em períodos controlados. O acesso autorizado e seguro é essencial."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "twentyeightdayslater-shutter",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan teste et hakkete bevegelsesuttrykk?",
          "en": "How would you test a staccato motion texture?",
          "fr": "Comment tester un rendu saccadé du mouvement ?",
          "pt": "Como testar um efeito de movimento entrecortado?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Rist kameraet likt i alle scener",
              "en": "Shake the camera in every scene",
              "fr": "Secouer la caméra dans toutes les scènes",
              "pt": "Abanar a câmara em todas as cenas"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Endre bare fargemetningen i etterarbeidet",
              "en": "Change only saturation in postproduction",
              "fr": "Modifier seulement la saturation en postproduction",
              "pt": "Alterar apenas a saturação na pós-produção"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Sammenlign kort og vanlig lukkertid med samme bevegelse",
              "en": "Compare short and normal shutter times with the same movement",
              "fr": "Comparer obturation courte et normale avec le même mouvement",
              "pt": "Comparar obturação curta e normal com o mesmo movimento"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "ASC beskriver rask lukker i utvalgte nærbilder; Boyle knytter teksturen til klippingen. Test bevegelse og klipperytme separat.",
          "en": "ASC documents fast shutter in selected close views; Boyle links texture to editing. Test motion and cutting rhythm separately.",
          "fr": "L'ASC décrit l'obturation rapide sur certains gros plans ; Boyle relie texture et montage. Tester séparément mouvement et rythme.",
          "pt": "A ASC descreve obturação rápida em certos grandes planos; Boyle liga textura e montagem. Testar movimento e ritmo separadamente."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      },
      {
        "id": "twentyeightdayslater-finish",
        "area": "editing",
        "prompt": {
          "nb": "Hvordan planlegge en sluttkopi fra lavoppløselig video?",
          "en": "How would you plan a master from low-resolution video?",
          "fr": "Comment préparer un master à partir de vidéo basse définition ?",
          "pt": "Como preparar um master a partir de vídeo de baixa resolução?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Unngå å vurdere bildet i sluttformatet",
              "en": "Avoid evaluating the image in the final format",
              "fr": "Éviter de vérifier l'image au format final",
              "pt": "Evitar avaliar a imagem no formato final"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Prøv oppskalering og visningsformat på representative klipp",
              "en": "Test upscaling and delivery format on representative footage",
              "fr": "Tester l'agrandissement et le format final sur des plans représentatifs",
              "pt": "Testar ampliação e formato final em planos representativos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Anta at oppskalering skaper original kameradetalj",
              "en": "Assume upscaling creates original camera detail",
              "fr": "Supposer que l'agrandissement recrée le détail capté",
              "pt": "Supor que ampliar recria detalhe original da câmara"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "ASC dokumenterer MiniDV, D-1, 2K-behandling og filmutskrift som ulike steg. Oppskalering er ikke ny originaldetalj.",
          "en": "ASC documents MiniDV, D-1, 2K processing and film-out as separate stages. Upscaling is not new captured detail.",
          "fr": "L'ASC distingue MiniDV, D-1, traitement 2K et report sur film. L'agrandissement ne crée pas de détail original.",
          "pt": "A ASC distingue MiniDV, D-1, processamento 2K e transferência para película. Ampliar não cria detalhe captado."
        },
        "sourceIds": [
          "s1",
          "s2"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_collateral_2004",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Hybridformat, nattlys og skuespillerarbeid i bil",
      "en": "Hybrid capture, night lighting and performance in cars",
      "fr": "Captation hybride, lumière nocturne et jeu en voiture",
      "pt": "Captação híbrida, luz noturna e interpretação em carro"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Hell on Wheels: Collateral",
        "publisher": "American Society of Cinematographers / American Cinematographer",
        "url": "https://theasc.com/articles/hell-on-wheels-collateral"
      },
      {
        "id": "s5",
        "title": "Attack of the zeros and ones: the early years of digital cinema",
        "publisher": "BFI Sight and Sound",
        "url": "https://www.bfi.org.uk/sight-and-sound/features/attack-zeros-ones-early-years-digital-cinema-told-david-lynch-miranda-july-michael-mann-more"
      },
      {
        "id": "s2",
        "title": "LAFF 2004 - Michael Mann's Los Angeles",
        "publisher": "Directors Guild of America",
        "url": "https://www.dga.org/Events/2004/06-June-2004/LAFF-2004"
      },
      {
        "id": "s1",
        "title": "Collateral",
        "publisher": "American Film Institute",
        "url": "https://catalog.afi.com/Film/54371-COLLATERAL"
      },
      {
        "id": "s3",
        "title": "The Study of Mann",
        "publisher": "Directors Guild of America",
        "url": "https://www.dga.org/craft/dgaq/issues/1201-winter-2012/dga-interview-michael-mann"
      }
    ],
    "questions": [
      {
        "id": "collateral-formats",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan velge mellom digitalt og film ved nattopptak?",
          "en": "How would you choose digital or film for a night shoot?",
          "fr": "Comment choisir entre numérique et pellicule pour la nuit ?",
          "pt": "Como escolher entre digital e película para filmar à noite?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Velg ett format uten å vurdere motivet",
              "en": "Choose a format without considering the scene",
              "fr": "Choisir un format sans considérer la scène",
              "pt": "Escolher um formato sem considerar a cena"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Anta at alle nattbilder må bruke samme format",
              "en": "Assume every night shot requires the same format",
              "fr": "Supposer que tous les plans nocturnes exigent le même format",
              "pt": "Supor que todos os planos noturnos exigem o mesmo formato"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Test de aktuelle formatene i samme nattmiljø",
              "en": "Test the candidate formats in the same night setting",
              "fr": "Tester les formats envisagés dans le même décor nocturne",
              "pt": "Testar os formatos no mesmo ambiente noturno"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "ASC beskriver Viper, F900 og 35 mm brukt til ulike behov. Sammenlign skygger, bevegelse og sluttresultat før formatvalg.",
          "en": "ASC documents Viper, F900 and 35mm serving different needs. Compare shadows, movement and delivery before choosing.",
          "fr": "L'ASC décrit Viper, F900 et 35 mm pour des besoins différents. Comparer ombres, mouvement et finition.",
          "pt": "A ASC documenta Viper, F900 e 35 mm para necessidades distintas. Comparar sombras, movimento e finalização."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      },
      {
        "id": "collateral-taxi",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan bevare skuespillernes frihet i et bilinteriør?",
          "en": "How would you preserve actors' freedom in a car interior?",
          "fr": "Comment préserver la liberté des interprètes dans une voiture ?",
          "pt": "Como preservar liberdade dos intérpretes no interior de um carro?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Utsett lysprøven til selve opptaket",
              "en": "Delay lighting tests until the actual shoot",
              "fr": "Reporter les essais lumière au tournage",
              "pt": "Adiar testes de luz até à rodagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Prøv små integrerte lyskilder i et sikkert biloppsett",
              "en": "Test small integrated lights in a safe car rig",
              "fr": "Tester de petites lumières intégrées dans un dispositif sécurisé",
              "pt": "Testar pequenas luzes integradas num dispositivo seguro"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Plasser store lamper der de hindrer skuespillerne",
              "en": "Place large lights where they obstruct actors",
              "fr": "Placer de grandes lampes qui gênent les interprètes",
              "pt": "Colocar grandes luzes que atrapalham os intérpretes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "ASC beskriver spesialtilpasset taxibelysning; DGA knytter oppsettet til skuespill. Test rigg, sikt og sikkerhet sammen.",
          "en": "ASC documents custom taxi lighting; DGA links the setup to performance. Test rigging, visibility and safety together.",
          "fr": "L'ASC décrit l'éclairage intégré du taxi ; la DGA le relie au jeu. Tester ensemble dispositif, visibilité et sécurité.",
          "pt": "A ASC descreve iluminação própria do táxi; a DGA liga o dispositivo à interpretação. Testar montagem, visibilidade e segurança."
        },
        "sourceIds": [
          "s0",
          "s2"
        ]
      },
      {
        "id": "collateral-music",
        "area": "sound",
        "prompt": {
          "nb": "Hvordan bruke musikk i en lang nattlig dialogscene?",
          "en": "How would you use music in a long nighttime dialogue scene?",
          "fr": "Comment employer la musique dans un long dialogue nocturne ?",
          "pt": "Como usar música num longo diálogo noturno?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Prøv original musikk mot dialog og scenens rytme",
              "en": "Test original music against dialogue and scene rhythm",
              "fr": "Tester une musique originale avec le dialogue et le rythme de la scène",
              "pt": "Testar música original com diálogo e ritmo da cena"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Dekk alle pauser med høy musikk",
              "en": "Cover every pause with loud music",
              "fr": "Couvrir toutes les pauses de musique forte",
              "pt": "Cobrir todas as pausas com música alta"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Velg musikk uten å se klippen",
              "en": "Choose music without viewing the cut",
              "fr": "Choisir la musique sans voir le montage",
              "pt": "Escolher música sem ver a montagem"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Manns DGA-intervju beskriver musikk som et aktivt regi- og klippeverktøy. Prøv musikk og stillhet uten å kopiere filmens spor.",
          "en": "Mann's DGA interview describes music as a directing and editing tool. Compare music and silence without copying the film's track.",
          "fr": "Mann décrit à la DGA la musique comme outil de mise en scène et de montage. Comparer musique et silence sans copier la piste.",
          "pt": "Mann descreve à DGA música como ferramenta de realização e montagem. Comparar música e silêncio sem copiar a faixa."
        },
        "sourceIds": [
          "s1",
          "s3"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_inland_empire_2006",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Lavoppløselig DV, scenebasert utvikling og selvstendig etterarbeid",
      "en": "Low-resolution DV, scene-led development and independent postproduction",
      "fr": "DV basse définition, développement par scènes et postproduction indépendante",
      "pt": "DV de baixa resolução, desenvolvimento por cenas e pós-produção independente"
    },
    "sources": [
      {
        "id": "s0",
        "title": "Director's Chair: David Lynch - 'Inland Empire'",
        "publisher": "Post Magazine",
        "url": "https://www.postmagazine.com/Publications/Post-Magazine/2007/February-1-2007/DIRECTORS-CHAIR-DAVID-LYNCH-INLAND-EMPIRE.aspx"
      },
      {
        "id": "s1",
        "title": "David Lean Lecture: David Lynch",
        "publisher": "BAFTA",
        "url": "https://www.bafta.org/media-centre/press-releases/david-lean-lecture-david-lynch/"
      },
      {
        "id": "s2",
        "title": "Attack of the zeros and ones: the early years of digital cinema",
        "publisher": "BFI Sight and Sound",
        "url": "https://www.bfi.org.uk/sight-and-sound/features/attack-zeros-ones-early-years-digital-cinema-told-david-lynch-miranda-july-michael-mann-more"
      },
      {
        "id": "s4",
        "title": "Norsk fotograf på Lynch-film",
        "publisher": "Rushprint",
        "url": "https://rushprint.no/2005/08/norsk-fotograf-pa-lynchfilm/"
      },
      {
        "id": "s5",
        "title": "Inland Empire (2006)",
        "publisher": "The Criterion Collection",
        "url": "https://www.criterion.com/films/30077-inland-empire"
      }
    ],
    "questions": [
      {
        "id": "inlandempire-scenes",
        "area": "research",
        "prompt": {
          "nb": "Hvordan utvikle en film scene for scene uten å miste sammenheng?",
          "en": "How would you develop a film scene by scene without losing continuity?",
          "fr": "Comment développer un film scène par scène sans perdre sa cohérence ?",
          "pt": "Como desenvolver um filme cena a cena sem perder coerência?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Unngå å dokumentere forbindelser mellom scener",
              "en": "Avoid documenting connections between scenes",
              "fr": "Éviter de noter les liens entre les scènes",
              "pt": "Evitar documentar ligações entre cenas"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Skriv hver scene før opptak og oppdater et kontinuitetskart",
              "en": "Write each scene before filming and update a continuity map",
              "fr": "Écrire chaque scène avant de tourner et mettre à jour la continuité",
              "pt": "Escrever cada cena antes de filmar e atualizar um mapa de continuidade"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Anta at alle scener skal improviseres uten manus",
              "en": "Assume every scene must be improvised without a script",
              "fr": "Supposer que chaque scène doit être improvisée sans texte",
              "pt": "Supor que cada cena deve ser improvisada sem argumento"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Lynch forklarer hos BAFTA at scenene ble skrevet før opptak selv om helheten vokste frem gradvis. Fleksibilitet trenger dokumentasjon.",
          "en": "Lynch tells BAFTA that scenes were written before filming even as the whole emerged gradually. Flexibility needs documentation.",
          "fr": "Lynch explique à la BAFTA que les scènes étaient écrites avant le tournage, même si l'ensemble émergeait progressivement.",
          "pt": "Lynch explica à BAFTA que as cenas eram escritas antes de filmar, embora o conjunto surgisse gradualmente."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "inlandempire-dv",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan utnytte en bevisst grov videotekstur?",
          "en": "How would you exploit deliberately rough video texture?",
          "fr": "Comment exploiter une texture vidéo volontairement brute ?",
          "pt": "Como aproveitar uma textura de vídeo deliberadamente áspera?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Test nærhet, lange tagninger og begrenset lys på kamera",
              "en": "Test proximity, long takes and limited light on camera",
              "fr": "Tester proximité, longues prises et lumière limitée à la caméra",
              "pt": "Testar proximidade, planos longos e luz limitada na câmara"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Anta at høy oppløsning alltid gir riktig uttrykk",
              "en": "Assume high resolution always gives the desired look",
              "fr": "Supposer qu'une haute définition donne toujours le bon rendu",
              "pt": "Supor que alta resolução dá sempre o efeito certo"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Bruk dårlig eksponering uten å undersøke resultatet",
              "en": "Use poor exposure without examining the result",
              "fr": "Mal exposer sans examiner le résultat",
              "pt": "Expor mal sem examinar o resultado"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "BFI beskriver PD-150 og Lynchs nære, lange opptak; Rushprint dokumenterer liten stab. Test uttrykket, ikke bare teknisk kvalitet.",
          "en": "BFI documents the PD-150 and intimate long takes; Rushprint describes a small crew. Test expression, not just technical fidelity.",
          "fr": "Le BFI décrit le PD-150 et les longues prises proches ; Rushprint décrit une petite équipe. Tester l'expression, pas seulement la définition.",
          "pt": "O BFI descreve o PD-150 e planos longos próximos; a Rushprint descreve equipa pequena. Testar expressão, não apenas definição."
        },
        "sourceIds": [
          "s2",
          "s4"
        ]
      },
      {
        "id": "inlandempire-post",
        "area": "sound",
        "prompt": {
          "nb": "Hvordan bygge et selvstendig lydarbeid rundt et åpent klippeforløp?",
          "en": "How would you organize independent sound work around an evolving edit?",
          "fr": "Comment organiser le son autour d'un montage évolutif ?",
          "pt": "Como organizar o som em torno de uma montagem em evolução?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Bland all lyd permanent i første klippeversjon",
              "en": "Mix all sound permanently into the first cut",
              "fr": "Mélanger définitivement tout le son au premier montage",
              "pt": "Misturar permanentemente todo o som no primeiro corte"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Vent med lyd til alle bildevalg er låst",
              "en": "Delay all sound work until picture decisions are locked",
              "fr": "Attendre le verrouillage image avant tout travail sonore",
              "pt": "Adiar todo o som até fechar as decisões de imagem"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Hold dialog, atmosfære og effekter i separate versjonerte spor",
              "en": "Keep dialogue, atmosphere and effects in separate versioned tracks",
              "fr": "Garder dialogue, ambiances et effets sur des pistes distinctes versionnées",
              "pt": "Manter diálogo, ambientes e efeitos em pistas separadas com versões"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Post dokumenterer hjemmebasert lydarbeid og samarbeid i en lang klippefase. Separate spor gir rom for revisjon.",
          "en": "Post documents home-studio sound collaboration during a long edit. Separate tracks preserve revision flexibility.",
          "fr": "Post documente le travail sonore à domicile et la collaboration durant un long montage. Les pistes distinctes permettent la révision.",
          "pt": "A Post documenta colaboração sonora em estúdio doméstico durante longa montagem. Pistas distintas permitem revisão."
        },
        "sourceIds": [
          "s0",
          "s5"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_apocalypto_2006",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Digital jungelfotografering, praktisk scenografi og kildekritikk",
      "en": "Digital jungle cinematography, practical design and source criticism",
      "fr": "Photographie numérique en jungle, décors physiques et critique des sources",
      "pt": "Fotografia digital na selva, cenografia prática e crítica das fontes"
    },
    "sources": [
      {
        "id": "s3",
        "title": "Dean Semler AM ACS ASC",
        "publisher": "Australian Cinematographer Magazine",
        "url": "https://acmag.com.au/2017/03/01/dean-semler/"
      },
      {
        "id": "s4",
        "title": "Waiting for the end to come on 'Apocalypto'",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2006-dec-03-ca-apocalypto3-story.html"
      },
      {
        "id": "s5",
        "title": "Ted Rae on 'Apocalypto'",
        "publisher": "Animation World Network / VFXWorld",
        "url": "https://www.awn.com/vfxworld/ted-rae-apocalypto"
      },
      {
        "id": "s1",
        "title": "Apocalypto (2006)",
        "publisher": "AFI Catalog",
        "url": "https://catalog.afi.com/Film/63702-APOCALYPTO"
      },
      {
        "id": "s6",
        "title": "History fires the imagination",
        "publisher": "Los Angeles Times",
        "url": "https://www.latimes.com/archives/la-xpm-2006-dec-07-wk-movies7-story.html"
      }
    ],
    "questions": [
      {
        "id": "apocalypto-humidity",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan forberede kamerateamet på et fuktig tropisk miljø?",
          "en": "How would you prepare cameras for a humid tropical environment?",
          "fr": "Comment préparer l'équipe caméra pour un milieu tropical humide ?",
          "pt": "Como preparar a equipa de câmara para um ambiente tropical húmido?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Test utstyr og planlegg beskyttelse, pauser og reserveutstyr",
              "en": "Test equipment and plan protection, breaks and backup gear",
              "fr": "Tester le matériel et prévoir protection, pauses et équipement de secours",
              "pt": "Testar equipamento e planear proteção, pausas e material de reserva"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Anta at utstyret fungerer i alle værforhold",
              "en": "Assume equipment works in every weather condition",
              "fr": "Supposer que le matériel fonctionne par tous les temps",
              "pt": "Supor que equipamento funciona em qualquer clima"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Unngå kontroll av kondens og strømforsyning",
              "en": "Skip checks for condensation and power supply",
              "fr": "Omettre le contrôle de condensation et alimentation",
              "pt": "Omitir verificação de condensação e alimentação"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Semler beskriver Genesis i sterk varme og fuktighet; produksjonsrapporteringen viser krevende stedsarbeid. Bruk erfaringen til forsvarlige tester.",
          "en": "Semler describes Genesis use in heat and humidity; production reporting shows demanding locations. Use that evidence to plan safe tests.",
          "fr": "Semler décrit le Genesis sous chaleur et humidité ; les reportages montrent des décors exigeants. Prévoir des essais sûrs.",
          "pt": "Semler descreve Genesis em calor e humidade; a reportagem revela locais exigentes. Planear testes seguros."
        },
        "sourceIds": [
          "s3",
          "s4"
        ]
      },
      {
        "id": "apocalypto-city",
        "area": "animation",
        "prompt": {
          "nb": "Hvordan kombinere fysisk scenografi med digitale utvidelser?",
          "en": "How would you combine practical sets with digital extensions?",
          "fr": "Comment associer décors physiques et extensions numériques ?",
          "pt": "Como combinar cenários físicos com extensões digitais?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Velg digitale bakgrunner uten perspektivprøve",
              "en": "Choose digital backgrounds without a perspective test",
              "fr": "Choisir des fonds numériques sans essai de perspective",
              "pt": "Escolher fundos digitais sem teste de perspetiva"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Bygg modellen uten å avklare kameravinkler",
              "en": "Build the model without planning camera angles",
              "fr": "Construire la maquette sans prévoir les angles caméra",
              "pt": "Construir maquete sem planear ângulos de câmara"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Test fysisk modell, perspektiv og samsvarende kameradata",
              "en": "Test a physical model, perspective and matching camera data",
              "fr": "Tester maquette physique, perspective et données caméra concordantes",
              "pt": "Testar maquete física, perspetiva e dados de câmara correspondentes"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "VFX-leder Ted Rae dokumenterer en praktisk bymodell med digitale utvidelser. Match lys og perspektiv før kompositering.",
          "en": "VFX supervisor Ted Rae documents a practical city model with digital extensions. Match lighting and perspective before compositing.",
          "fr": "Ted Rae documente une maquette de ville prolongée numériquement. Accorder lumière et perspective avant compositing.",
          "pt": "Ted Rae documenta uma maquete urbana com extensões digitais. Compatibilizar luz e perspetiva antes da composição."
        },
        "sourceIds": [
          "s5",
          "s4"
        ]
      },
      {
        "id": "apocalypto-history",
        "area": "research",
        "prompt": {
          "nb": "Hvordan skille historisk research fra dramatisert fortelling?",
          "en": "How would you distinguish historical research from dramatized storytelling?",
          "fr": "Comment distinguer recherche historique et récit dramatisé ?",
          "pt": "Como distinguir pesquisa histórica de narrativa dramatizada?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Likestill filmens fiksjon med en arkeologisk rapport",
              "en": "Equate the fiction with an archaeological report",
              "fr": "Assimiler la fiction à un rapport archéologique",
              "pt": "Equiparar a ficção a um relatório arqueológico"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Dokumenter kildegrunnlag og marker usikre dramatiske valg",
              "en": "Document evidence and flag uncertain dramatic choices",
              "fr": "Documenter les sources et signaler les choix dramatiques incertains",
              "pt": "Documentar fontes e assinalar escolhas dramáticas incertas"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Behandle kostymer som bevis på historisk nøyaktighet",
              "en": "Treat costumes as proof of historical accuracy",
              "fr": "Traiter les costumes comme preuve d'exactitude historique",
              "pt": "Tratar figurinos como prova de exatidão histórica"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "AFI og produksjonsreportasjen dokumenterer språk, kostymer og produksjonsarbeid; dette etablerer ikke filmens historiske korrekthet.",
          "en": "AFI and production reporting document language, costumes and craft; this does not establish the film's historical accuracy.",
          "fr": "L'AFI et les reportages documentent langue, costumes et fabrication ; cela ne prouve pas l'exactitude historique du film.",
          "pt": "AFI e reportagens documentam língua, figurinos e produção; isso não prova a exatidão histórica do filme."
        },
        "sourceIds": [
          "s1",
          "s6"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_eo_2022",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "nb": "Dyrevelferd, subjektiv kameraføring og musikalsk perspektiv",
      "en": "Animal welfare, subjective camerawork and musical perspective",
      "fr": "Bien-être animal, caméra subjective et perspective musicale",
      "pt": "Bem-estar animal, câmara subjetiva e perspetiva musical"
    },
    "sources": [
      {
        "id": "s5",
        "title": "Clubhouse Conversations — EO",
        "publisher": "American Society of Cinematographers",
        "url": "https://theasc.com/video/clubhouse-conversations-eo/"
      },
      {
        "id": "s6",
        "title": "Carrots Played an Important Part in the Whole Process: Jerzy Skolimowski on EO",
        "publisher": "Filmmaker Magazine",
        "url": "https://filmmakermagazine.com/117467-interview-jerzy-skolimowski-eo/"
      },
      {
        "id": "s0",
        "title": "EO",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/eo/"
      }
    ],
    "questions": [
      {
        "id": "eo-animal",
        "area": "research",
        "prompt": {
          "nb": "Hvordan planlegge en scene rundt et dyrs naturlige atferd?",
          "en": "How would you plan a scene around an animal's natural behavior?",
          "fr": "Comment préparer une scène autour du comportement naturel d'un animal ?",
          "pt": "Como planear uma cena em torno do comportamento natural de um animal?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "nb": "Krev identisk atferd i hver tagning",
              "en": "Demand identical behavior in every take",
              "fr": "Exiger un comportement identique à chaque prise",
              "pt": "Exigir comportamento idêntico em cada plano"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Fortsett opptaket når dyret viser stress",
              "en": "Continue filming when the animal shows stress",
              "fr": "Continuer de filmer malgré les signes de stress",
              "pt": "Continuar a filmar perante sinais de stress"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Bruk kvalifisert dyrepasser og tilpass opptaket til dyrets signaler",
              "en": "Use a qualified handler and adapt the shoot to the animal's signals",
              "fr": "Travailler avec un soigneur qualifié et respecter les signaux de l'animal",
              "pt": "Trabalhar com tratador qualificado e respeitar os sinais do animal"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Skolimowski beskriver rolig håndtering og dyrestyrt opptak; ASC beskriver reaktiv kameraføring. Dyrevelferd går foran bildeplanen.",
          "en": "Skolimowski describes calm handling and animal-led filming; ASC describes reactive camera work. Welfare takes priority over shot plans.",
          "fr": "Skolimowski décrit une conduite calme ; l'ASC décrit une caméra réactive. Le bien-être prime sur le découpage.",
          "pt": "Skolimowski descreve manejo calmo; a ASC descreve câmara reativa. O bem-estar prevalece sobre o plano de filmagem."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      },
      {
        "id": "eo-pov",
        "area": "camera",
        "prompt": {
          "nb": "Hvordan formidle et dyrs perspektiv uten å late som vi kjenner tankene dets?",
          "en": "How can a film suggest an animal's viewpoint without claiming to know its thoughts?",
          "fr": "Comment suggérer le point de vue animal sans prétendre connaître ses pensées ?",
          "pt": "Como sugerir o ponto de vista animal sem afirmar conhecer os seus pensamentos?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "nb": "Bruk samme objektive totalbilde hele tiden",
              "en": "Use the same objective wide shot throughout",
              "fr": "Utiliser toujours le même plan large objectif",
              "pt": "Usar sempre o mesmo plano geral objetivo"
            }
          },
          {
            "id": "supported",
            "label": {
              "nb": "Kombiner observerende bilder med subjektive utsnitt",
              "en": "Combine observational shots with subjective framing",
              "fr": "Combiner plans d'observation et cadrages subjectifs",
              "pt": "Combinar planos de observação e enquadramentos subjetivos"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "Gi dyret en forklarende menneskelig monolog",
              "en": "Give the animal an explanatory human monologue",
              "fr": "Donner à l'animal un monologue humain explicatif",
              "pt": "Dar ao animal um monólogo humano explicativo"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Intervjuene beskriver objektive bilder og subjektiv kameraføring. Skill fortolkende filmgrep fra påstander om dyrets opplevelse.",
          "en": "Interviews describe objective shots and subjective coverage. Distinguish artistic interpretation from claims about animal experience.",
          "fr": "Les entretiens décrivent plans objectifs et caméra subjective. Distinguer interprétation artistique et expérience animale réelle.",
          "pt": "As entrevistas descrevem planos objetivos e subjetivos. Distinguir interpretação artística de afirmações sobre a experiência animal."
        },
        "sourceIds": [
          "s5",
          "s6"
        ]
      },
      {
        "id": "eo-score",
        "area": "sound",
        "prompt": {
          "nb": "Hvordan prøve musikk som subjektivt lydlag?",
          "en": "How would you test music as a subjective sound layer?",
          "fr": "Comment tester la musique comme couche sonore subjective ?",
          "pt": "Como testar música como camada sonora subjetiva?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "nb": "Sammenlign original musikk med naturlige lyder og stillhet",
              "en": "Compare original music with natural sounds and silence",
              "fr": "Comparer musique originale, sons naturels et silence",
              "pt": "Comparar música original, sons naturais e silêncio"
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "nb": "La musikken erstatte alle lyder i miljøet",
              "en": "Let music replace every environmental sound",
              "fr": "Laisser la musique remplacer tous les sons du milieu",
              "pt": "Deixar música substituir todos os sons do ambiente"
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "nb": "Kopier filmens eksisterende musikk til øvelsen",
              "en": "Copy the film's existing score into the exercise",
              "fr": "Copier la musique existante du film dans l'exercice",
              "pt": "Copiar a música existente do filme para o exercício"
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "nb": "Regissøren beskriver musikken som et indre lydlag; Cannes bekrefter komponistkreditering. Test original musikk uten å påstå faktiske dyretanker.",
          "en": "The director describes score as an interior layer; Cannes confirms music credits. Test original music without asserting actual animal thoughts.",
          "fr": "Le réalisateur décrit une musique intérieure ; Cannes confirme les crédits. Tester une musique originale sans prétendre lire les pensées animales.",
          "pt": "O realizador descreve música como camada interior; Cannes confirma créditos. Testar música original sem afirmar conhecer pensamentos animais."
        },
        "sourceIds": [
          "s6",
          "s0"
        ]
      }
    ]
  }
] as const satisfies readonly SourceBackedCaseWorkshop[];
