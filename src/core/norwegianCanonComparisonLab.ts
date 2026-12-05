import type { FilmWorkLanguage } from "./filmWorkLanguage.js";
export type ComparisonMode = "hide"|"order"|"focus"|"overlap"|"mix"|"pause";
export type ComparisonVariant = "a"|"b";
type Copy = {readonly shots:readonly [string,string,string];readonly reflection:string};
export type ComparisonLab = {readonly mode:ComparisonMode;readonly icons:readonly [string,string,string];readonly copy:Readonly<Record<FilmWorkLanguage,Copy>>};
export const NORWEGIAN_COMPARISON_LABS: Readonly<Record<string,ComparisonLab>> = {
  "scenario_laila_1929": {
    "mode": "hide",
    "icons": [
      "gesture",
      "text",
      "door"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Avskjed",
          "Forklarende mellomtekst",
          "Avreise"
        ],
        "reflection": "Mellomteksten forklarer avskjeden; uten den må gesten og avreisen bære betydningen."
      },
      "en": {
        "shots": [
          "Farewell",
          "Explanatory intertitle",
          "Departure"
        ],
        "reflection": "The intertitle explains the farewell; without it, gesture and departure carry the meaning."
      },
      "fr": {
        "shots": [
          "Adieu",
          "Intertitre explicatif",
          "Départ"
        ],
        "reflection": "L’intertitre explique l’adieu ; sans lui, le geste et le départ portent le sens."
      },
      "pt": {
        "shots": [
          "Despedida",
          "Intertítulo explicativo",
          "Partida"
        ],
        "reflection": "O intertítulo explica a despedida; sem ele, o gesto e a partida transmitem o sentido."
      }
    }
  },
  "scenario_battle_for_heavy_water_1948": {
    "mode": "hide",
    "icons": [
      "document",
      "text",
      "boat"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Arkivopplysning",
          "Merket fiksjon",
          "Oppdiktet avreise"
        ],
        "reflection": "Merkingen skiller dokumentasjon fra oppdiktning; uten den kan tilskueren forveksle dem."
      },
      "en": {
        "shots": [
          "Archive detail",
          "Fiction label",
          "Invented departure"
        ],
        "reflection": "The label separates documentation from invention; without it viewers may confuse them."
      },
      "fr": {
        "shots": [
          "Détail d’archive",
          "Mention de fiction",
          "Départ inventé"
        ],
        "reflection": "La mention distingue documentation et invention ; sans elle, le public peut les confondre."
      },
      "pt": {
        "shots": [
          "Dado de arquivo",
          "Indicação de ficção",
          "Partida inventada"
        ],
        "reflection": "A indicação separa documentação e invenção; sem ela, o público pode confundi-las."
      }
    }
  },
  "scenario_the_hunt_1959": {
    "mode": "order",
    "icons": [
      "person",
      "person",
      "person"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Perspektiv A",
          "Perspektiv B",
          "Perspektiv C"
        ],
        "reflection": "Når perspektiv B kommer først, møter vi konflikten gjennom en annen persons kunnskap."
      },
      "en": {
        "shots": [
          "Viewpoint A",
          "Viewpoint B",
          "Viewpoint C"
        ],
        "reflection": "When viewpoint B comes first, the conflict is encountered through someone else’s knowledge."
      },
      "fr": {
        "shots": [
          "Point de vue A",
          "Point de vue B",
          "Point de vue C"
        ],
        "reflection": "Lorsque B vient en premier, le conflit est découvert à travers les connaissances d’une autre personne."
      },
      "pt": {
        "shots": [
          "Ponto de vista A",
          "Ponto de vista B",
          "Ponto de vista C"
        ],
        "reflection": "Quando B surge primeiro, o conflito é conhecido através do saber de outra pessoa."
      }
    }
  },
  "scenario_hunger_1966": {
    "mode": "hide",
    "icons": [
      "face",
      "object",
      "face"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Blikk",
          "Ønsket gjenstand",
          "Ansikt"
        ],
        "reflection": "Med gjenstanden synlig får begjæret et mål; uten den blir ansiktsuttrykket mer åpent for tolkning."
      },
      "en": {
        "shots": [
          "Glance",
          "Desired object",
          "Face"
        ],
        "reflection": "Showing the object gives desire a target; without it the expression is more open to interpretation."
      },
      "fr": {
        "shots": [
          "Regard",
          "Objet désiré",
          "Visage"
        ],
        "reflection": "L’objet donne une cible au désir ; sans lui, l’expression reste plus ouverte à l’interprétation."
      },
      "pt": {
        "shots": [
          "Olhar",
          "Objeto desejado",
          "Rosto"
        ],
        "reflection": "O objeto dá um alvo ao desejo; sem ele, a expressão fica mais aberta à interpretação."
      }
    }
  },
  "scenario_an_magritt_1969": {
    "mode": "focus",
    "icons": [
      "person",
      "basket",
      "landscape"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Arbeider",
          "Kurv",
          "Omgivelser"
        ],
        "reflection": "Et fremhevet menneske trekker oppmerksomheten mot arbeidet; et fremhevet landskap understreker vilkårene."
      },
      "en": {
        "shots": [
          "Worker",
          "Basket",
          "Surroundings"
        ],
        "reflection": "Emphasizing the worker directs attention to labor; emphasizing the landscape stresses its conditions."
      },
      "fr": {
        "shots": [
          "Personne au travail",
          "Panier",
          "Décor"
        ],
        "reflection": "Mettre en valeur la personne attire l’attention sur le travail ; privilégier le paysage souligne ses conditions."
      },
      "pt": {
        "shots": [
          "Pessoa a trabalhar",
          "Cesto",
          "Ambiente"
        ],
        "reflection": "Destacar a pessoa chama a atenção para o trabalho; destacar a paisagem salienta as suas condições."
      }
    }
  },
  "scenario_remonstrance_1972": {
    "mode": "hide",
    "icons": [
      "person",
      "camera",
      "object"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Iscenesatt handling",
          "Kameraoppsett",
          "Resultat"
        ],
        "reflection": "Det synlige kameraoppsettet minner oss om at bildene er konstruert; uten det kan handlingen virke mer umiddelbar."
      },
      "en": {
        "shots": [
          "Staged action",
          "Camera setup",
          "Result"
        ],
        "reflection": "The visible camera setup reminds us that images are constructed; without it the action may feel more immediate."
      },
      "fr": {
        "shots": [
          "Action mise en scène",
          "Dispositif de caméra",
          "Résultat"
        ],
        "reflection": "Le dispositif visible rappelle que les images sont construites ; sans lui, l’action peut sembler plus immédiate."
      },
      "pt": {
        "shots": [
          "Ação encenada",
          "Dispositivo de câmara",
          "Resultado"
        ],
        "reflection": "O dispositivo visível recorda que as imagens são construídas; sem ele, a ação pode parecer mais imediata."
      }
    }
  },
  "scenario_wives_1975": {
    "mode": "overlap",
    "icons": [
      "speech",
      "speech",
      "speech"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Replikk A",
          "Replikk B",
          "Replikk C"
        ],
        "reflection": "Overlappende replikker kan endre hvem som får oppmerksomhet; tydelige taleturer gjør stemmene lettere å skille."
      },
      "en": {
        "shots": [
          "Line A",
          "Line B",
          "Line C"
        ],
        "reflection": "Overlapping lines can shift attention; distinct turns make voices easier to distinguish."
      },
      "fr": {
        "shots": [
          "Réplique A",
          "Réplique B",
          "Réplique C"
        ],
        "reflection": "Les répliques superposées déplacent l’attention ; les tours distincts facilitent la distinction des voix."
      },
      "pt": {
        "shots": [
          "Fala A",
          "Fala B",
          "Fala C"
        ],
        "reflection": "Falas sobrepostas podem deslocar a atenção; turnos distintos facilitam distinguir as vozes."
      }
    }
  },
  "scenario_orions_belt_1985": {
    "mode": "hide",
    "icons": [
      "boat",
      "map",
      "landscape"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Båt",
          "Fiktivt kart",
          "Åpent hav"
        ],
        "reflection": "Kartet gir en romlig referanse; uten det må publikum tolke isolasjonen ut fra båten og havet."
      },
      "en": {
        "shots": [
          "Boat",
          "Fictional map",
          "Open sea"
        ],
        "reflection": "The map provides a spatial reference; without it the boat and sea must convey isolation."
      },
      "fr": {
        "shots": [
          "Bateau",
          "Carte fictive",
          "Mer ouverte"
        ],
        "reflection": "La carte donne un repère spatial ; sans elle, le bateau et la mer doivent exprimer l’isolement."
      },
      "pt": {
        "shots": [
          "Barco",
          "Mapa fictício",
          "Mar aberto"
        ],
        "reflection": "O mapa oferece uma referência espacial; sem ele, o barco e o mar têm de transmitir o isolamento."
      }
    }
  },
  "scenario_farewell_solidarity_1985": {
    "mode": "focus",
    "icons": [
      "group",
      "speech",
      "person"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Gruppen",
          "Felles diskusjon",
          "Én taler"
        ],
        "reflection": "Gruppen i fokus betoner fellesskap; én taler i fokus kan gjøre ansvaret mer individuelt."
      },
      "en": {
        "shots": [
          "Group",
          "Shared discussion",
          "One speaker"
        ],
        "reflection": "Focusing on the group emphasizes community; focusing on one speaker can individualize responsibility."
      },
      "fr": {
        "shots": [
          "Groupe",
          "Discussion collective",
          "Une personne"
        ],
        "reflection": "Privilégier le groupe souligne le collectif ; privilégier une personne peut individualiser la responsabilité."
      },
      "pt": {
        "shots": [
          "Grupo",
          "Discussão coletiva",
          "Uma pessoa"
        ],
        "reflection": "Destacar o grupo salienta o coletivo; destacar uma pessoa pode individualizar a responsabilidade."
      }
    }
  },
  "scenario_x_1986": {
    "mode": "order",
    "icons": [
      "city",
      "face",
      "city"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Gate A",
          "Blikk",
          "Gate B"
        ],
        "reflection": "Å åpne med blikket gjør bybildene til mulige subjektive inntrykk i stedet for en geografisk innledning."
      },
      "en": {
        "shots": [
          "Street A",
          "Glance",
          "Street B"
        ],
        "reflection": "Opening with the glance turns the city images into possible subjective impressions rather than a geographic introduction."
      },
      "fr": {
        "shots": [
          "Rue A",
          "Regard",
          "Rue B"
        ],
        "reflection": "Ouvrir sur le regard fait des images urbaines de possibles impressions subjectives plutôt qu’une introduction géographique."
      },
      "pt": {
        "shots": [
          "Rua A",
          "Olhar",
          "Rua B"
        ],
        "reflection": "Começar pelo olhar transforma as imagens urbanas em possíveis impressões subjetivas em vez de uma introdução geográfica."
      }
    }
  },
  "scenario_pathfinder_1987": {
    "mode": "order",
    "icons": [
      "landscape",
      "person",
      "map"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Landemerke",
          "Vandrer",
          "Retning"
        ],
        "reflection": "Landemerket først orienterer publikum; vandreren først lar orienteringen følge personens blikk."
      },
      "en": {
        "shots": [
          "Landmark",
          "Traveler",
          "Direction"
        ],
        "reflection": "The landmark first orients viewers; the traveler first ties orientation to the character."
      },
      "fr": {
        "shots": [
          "Repère",
          "Voyageur",
          "Direction"
        ],
        "reflection": "Le repère en premier oriente le public ; le voyageur en premier lie l’orientation au personnage."
      },
      "pt": {
        "shots": [
          "Referência",
          "Viajante",
          "Direção"
        ],
        "reflection": "A referência primeiro orienta o público; o viajante primeiro liga a orientação à personagem."
      }
    }
  },
  "scenario_death_at_oslo_central_1990": {
    "mode": "mix",
    "icons": [
      "person",
      "wave",
      "city"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Ventende person",
          "Miljølyd",
          "Byrom"
        ],
        "reflection": "En sterkere miljølyd kan gjøre byen nærværende; lavere nivå kan fremheve opplevelsen av isolasjon."
      },
      "en": {
        "shots": [
          "Waiting person",
          "Ambient sound",
          "Urban space"
        ],
        "reflection": "Stronger ambience may make the city feel present; a lower level may emphasize isolation."
      },
      "fr": {
        "shots": [
          "Personne en attente",
          "Ambiance sonore",
          "Espace urbain"
        ],
        "reflection": "Une ambiance plus forte peut rendre la ville présente ; un niveau plus faible peut souligner l’isolement."
      },
      "pt": {
        "shots": [
          "Pessoa à espera",
          "Som ambiente",
          "Espaço urbano"
        ],
        "reflection": "Um ambiente mais forte pode tornar a cidade presente; um nível mais baixo pode salientar o isolamento."
      }
    }
  },
  "scenario_uno_2004": {
    "mode": "focus",
    "icons": [
      "group",
      "object",
      "face"
    ],
    "copy": {
      "nb": {
        "shots": [
          "To venner",
          "Utveksling",
          "Individuelt ansikt"
        ],
        "reflection": "Et felles bilde synliggjør relasjonen; et individuelt ansikt trekker oppmerksomheten mot usikkerhet eller reaksjon."
      },
      "en": {
        "shots": [
          "Two friends",
          "Exchange",
          "Individual face"
        ],
        "reflection": "A shared frame makes the relationship visible; an individual face directs attention to uncertainty or reaction."
      },
      "fr": {
        "shots": [
          "Deux amis",
          "Échange",
          "Visage individuel"
        ],
        "reflection": "Un plan commun rend la relation visible ; un visage individuel attire l’attention sur l’incertitude ou la réaction."
      },
      "pt": {
        "shots": [
          "Dois amigos",
          "Troca",
          "Rosto individual"
        ],
        "reflection": "Um plano comum torna a relação visível; um rosto individual chama a atenção para a incerteza ou reação."
      }
    }
  },
  "scenario_out_of_nature_2014": {
    "mode": "hide",
    "icons": [
      "person",
      "speech",
      "object"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Hverdagsaktivitet",
          "Indre monolog",
          "Synlig handling"
        ],
        "reflection": "Monologen kan motsi det vi ser; uten den må vi tolke den ytre handlingen alene."
      },
      "en": {
        "shots": [
          "Everyday activity",
          "Inner monologue",
          "Visible action"
        ],
        "reflection": "The monologue can contradict what we see; without it we interpret outward action alone."
      },
      "fr": {
        "shots": [
          "Activité quotidienne",
          "Monologue intérieur",
          "Action visible"
        ],
        "reflection": "Le monologue peut contredire ce que l’on voit ; sans lui, on interprète seulement l’action extérieure."
      },
      "pt": {
        "shots": [
          "Atividade quotidiana",
          "Monólogo interior",
          "Ação visível"
        ],
        "reflection": "O monólogo pode contrariar o que vemos; sem ele, interpretamos apenas a ação exterior."
      }
    }
  },
  "scenario_what_will_people_say_2017": {
    "mode": "hide",
    "icons": [
      "speech",
      "face",
      "person"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Taleren",
          "Lytterens reaksjon",
          "Beslutning"
        ],
        "reflection": "En synlig lytter gjør sosialt press lesbart; uten reaksjonsbildet må publikum slutte mer fra taleren."
      },
      "en": {
        "shots": [
          "Speaker",
          "Listener reaction",
          "Decision"
        ],
        "reflection": "A visible listener makes social pressure readable; without the reaction shot viewers infer more from the speaker."
      },
      "fr": {
        "shots": [
          "Personne qui parle",
          "Réaction de l’auditeur",
          "Décision"
        ],
        "reflection": "Un auditeur visible rend la pression sociale lisible ; sans sa réaction, le public déduit davantage des paroles."
      },
      "pt": {
        "shots": [
          "Pessoa que fala",
          "Reação de quem ouve",
          "Decisão"
        ],
        "reflection": "Um ouvinte visível torna a pressão social legível; sem a reação, o público infere mais a partir de quem fala."
      }
    }
  },
  "scenario_beware_of_children_2019": {
    "mode": "order",
    "icons": [
      "speech",
      "speech",
      "document"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Forklaring A",
          "Forklaring B",
          "Uavklart detalj"
        ],
        "reflection": "Den første forklaringen kan forme forventningene til den andre. Bytt åpning før du vurderer utsagnene."
      },
      "en": {
        "shots": [
          "Account A",
          "Account B",
          "Unresolved detail"
        ],
        "reflection": "The first account may shape expectations of the second. Change the opening before judging the statements."
      },
      "fr": {
        "shots": [
          "Récit A",
          "Récit B",
          "Détail non résolu"
        ],
        "reflection": "Le premier récit peut orienter les attentes du second. Changez l’ouverture avant de juger les propos."
      },
      "pt": {
        "shots": [
          "Relato A",
          "Relato B",
          "Detalhe por esclarecer"
        ],
        "reflection": "O primeiro relato pode moldar as expectativas do segundo. Altere a abertura antes de avaliar os relatos."
      }
    }
  },
  "scenario_hope_2019": {
    "mode": "pause",
    "icons": [
      "speech",
      "clock",
      "speech"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Første replikk",
          "Stillhet",
          "Svar"
        ],
        "reflection": "En lengre pause gir mer rom til å tolke det usagte; en kort pause kan gjøre utvekslingen mer direkte."
      },
      "en": {
        "shots": [
          "First line",
          "Silence",
          "Reply"
        ],
        "reflection": "A longer pause leaves more room to interpret the unspoken; a short pause may make the exchange more direct."
      },
      "fr": {
        "shots": [
          "Première réplique",
          "Silence",
          "Réponse"
        ],
        "reflection": "Une pause longue laisse plus de place à l’implicite ; une pause courte peut rendre l’échange plus direct."
      },
      "pt": {
        "shots": [
          "Primeira fala",
          "Silêncio",
          "Resposta"
        ],
        "reflection": "Uma pausa longa dá mais espaço ao implícito; uma pausa curta pode tornar a troca mais direta."
      }
    }
  },
  "scenario_the_painter_and_the_thief_2020": {
    "mode": "order",
    "icons": [
      "art",
      "face",
      "speech"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Kunstnerens verk",
          "Betrakterens reaksjon",
          "Samtale"
        ],
        "reflection": "Når reaksjonen kommer først, innrammes verket gjennom betrakteren. Når verket kommer først, får kunstnerens handling innlede."
      },
      "en": {
        "shots": [
          "Artist’s work",
          "Viewer reaction",
          "Conversation"
        ],
        "reflection": "Starting with the reaction frames the work through the viewer; starting with the work foregrounds the artist’s action."
      },
      "fr": {
        "shots": [
          "Œuvre de l’artiste",
          "Réaction du regardeur",
          "Conversation"
        ],
        "reflection": "Commencer par la réaction cadre l’œuvre à travers le regardeur ; commencer par l’œuvre met en avant l’action de l’artiste."
      },
      "pt": {
        "shots": [
          "Obra do artista",
          "Reação de quem observa",
          "Conversa"
        ],
        "reflection": "Começar pela reação enquadra a obra através de quem observa; começar pela obra destaca a ação do artista."
      }
    }
  },
  "scenario_the_innocents_2021": {
    "mode": "hide",
    "icons": [
      "room",
      "ball",
      "object"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Tomt rom",
          "Ball i bevegelse",
          "Ny posisjon"
        ],
        "reflection": "Synlig bevegelse gir informasjon om hendelsen; bare ettervirkningen overlater årsaken til fantasien."
      },
      "en": {
        "shots": [
          "Empty room",
          "Moving ball",
          "New position"
        ],
        "reflection": "Visible motion gives information about the event; showing only its aftermath leaves the cause to imagination."
      },
      "fr": {
        "shots": [
          "Pièce vide",
          "Balle en mouvement",
          "Nouvelle position"
        ],
        "reflection": "Le mouvement visible renseigne sur l’événement ; ses seules suites laissent la cause à l’imagination."
      },
      "pt": {
        "shots": [
          "Divisão vazia",
          "Bola em movimento",
          "Nova posição"
        ],
        "reflection": "O movimento visível informa sobre o evento; mostrar apenas o resultado deixa a causa à imaginação."
      }
    }
  },
  "scenario_gritt_2021": {
    "mode": "hide",
    "icons": [
      "art",
      "camera",
      "gesture"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Forberedelse",
          "Avbrudd",
          "Ferdig handling"
        ],
        "reflection": "Å vise avbruddet gjør det kunstneriske arbeidet synlig; å fjerne det kan gi en glattere forestilling om prosessen."
      },
      "en": {
        "shots": [
          "Preparation",
          "Interruption",
          "Finished action"
        ],
        "reflection": "Showing the interruption makes artistic labor visible; removing it may give a smoother impression of the process."
      },
      "fr": {
        "shots": [
          "Préparation",
          "Interruption",
          "Action achevée"
        ],
        "reflection": "Montrer l’interruption rend le travail artistique visible ; la retirer peut lisser l’impression du processus."
      },
      "pt": {
        "shots": [
          "Preparação",
          "Interrupção",
          "Ação concluída"
        ],
        "reflection": "Mostrar a interrupção torna o trabalho artístico visível; retirá-la pode dar uma impressão mais linear do processo."
      }
    }
  },
  "scenario_let_the_river_flow_2023": {
    "mode": "order",
    "icons": [
      "landscape",
      "person",
      "group"
    ],
    "copy": {
      "nb": {
        "shots": [
          "Landskap",
          "Deltaker",
          "Fiktivt møte"
        ],
        "reflection": "Landskapet først etablerer stedet; deltakeren først knytter stedet til et menneskelig perspektiv."
      },
      "en": {
        "shots": [
          "Landscape",
          "Participant",
          "Fictional meeting"
        ],
        "reflection": "The landscape first establishes place; the participant first connects it to a human perspective."
      },
      "fr": {
        "shots": [
          "Paysage",
          "Participant",
          "Réunion fictive"
        ],
        "reflection": "Le paysage en premier établit le lieu ; le participant en premier le relie à un regard humain."
      },
      "pt": {
        "shots": [
          "Paisagem",
          "Participante",
          "Reunião fictícia"
        ],
        "reflection": "A paisagem primeiro estabelece o lugar; o participante primeiro liga-o a uma perspetiva humana."
      }
    }
  }
};
export function getNorwegianComparisonLab(id:string): ComparisonLab|undefined { return Object.hasOwn(NORWEGIAN_COMPARISON_LABS,id)?NORWEGIAN_COMPARISON_LABS[id]:undefined; }
export function comparisonLayout(mode:ComparisonMode,variant:ComparisonVariant) {
 const b=variant==="b";
 const order: readonly (0|1|2)[] = mode==="hide"&&b?[0,2]:mode==="order"&&b?[1,0,2]:[0,1,2];
 const widths:readonly number[]=mode==="focus"?(b?[1,1,2]:[2,1,1]):mode==="pause"?(b?[1,2,1]:[1,0.5,1]):[1,1,1];
 return {order,widths,overlap:mode==="overlap"&&b,level:mode==="mix"&&b?0.25:1};
}
