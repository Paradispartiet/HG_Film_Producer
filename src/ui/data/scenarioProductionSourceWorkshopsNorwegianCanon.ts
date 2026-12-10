import type { SourceBackedCaseWorkshop } from "./scenarioProductionSourceWorkshops.js";

// Sources establish premises and selected documented methods; craft exercises remain editorial interpretations.
// Secondary context records are not proof of each individual craft recommendation.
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
      },
      {
        "id": "context2",
        "title": "Fant (film)",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Fant_-_film"
      }
    ],
    "questions": [
      {
        "id": "scenario_fant_1937-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the boat's interior make Josefa's lack of freedom visible without exposition?",
          "nb": "Hvordan kan båtens indre gjøre Josefas mangel på frihet synlig uten forklarende dialog?",
          "fr": "Comment l’intérieur du bateau peut-il rendre visible le manque de liberté de Josefa sans explication ?",
          "pt": "Como pode o interior do barco tornar visível a falta de liberdade de Josefa sem explicação?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Frame the boat's interior with symmetrical, spacious compositions that emphasize comfort.",
              "nb": "Bruk symmetriske, romslige komposisjoner som fremhever komforten om bord.",
              "fr": "Cadrez l’intérieur du bateau par des compositions symétriques et aérées qui privilégient le confort.",
              "pt": "Enquadre o interior do barco com composições simétricas e amplas que salientem o conforto."
            },
            "consequence": {
              "en": "Symmetry and spacious framing may make the boat feel safe rather than restrictive.",
              "nb": "Symmetri og romslige utsnitt kan få båten til å virke trygg fremfor begrensende.",
              "fr": "La symétrie et les cadres larges peuvent rendre le bateau rassurant plutôt que contraignant.",
              "pt": "Simetria e enquadramentos amplos podem tornar o barco acolhedor em vez de opressivo."
            }
          },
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
              "en": "Follow Josefa in tight facial close-ups, keeping much of the boat outside the frame.",
              "nb": "Følg Josefa i tette ansiktsutsnitt og la båten forbli delvis utenfor bildet.",
              "fr": "Suivez Josefa en gros plans serrés, en laissant une grande partie du bateau hors champ.",
              "pt": "Acompanhe Josefa em grandes planos do rosto, deixando grande parte do barco fora de campo."
            },
            "consequence": {
              "en": "Close-ups can communicate anxiety and intimacy when reaction matters most, but offer fewer spatial clues to what restricts her movement.",
              "nb": "Bruk nærbilder for å vise uro og intimitet. De kan fungere når reaksjonen er viktigst, men gir seeren færre romlige holdepunkter for å forstå hva som begrenser bevegelsen hennes.",
              "fr": "Les gros plans peuvent exprimer l’inquiétude et l’intimité lorsque la réaction prime, mais donnent moins de repères spatiaux sur les limites de ses mouvements.",
              "pt": "Os grandes planos podem transmitir inquietação e intimidade quando a reação é prioritária, mas dão menos referências espaciais sobre o que limita os seus movimentos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her. Restricted movement and blocked sightlines make confinement spatial; comfortable symmetry would soften that pressure. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne. Begrenset bevegelse og stengte siktlinjer gjør ufriheten romlig; behagelig symmetri ville dempet presset. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche. Les mouvements limités et les regards obstrués spatialisent l’enfermement ; la symétrie confortable atténuerait cette pression. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura. Movimentos limitados e linhas de visão bloqueadas tornam o confinamento espacial; a simetria confortável atenuaria essa pressão. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_fant_1937-editing",
        "area": "editing",
        "prompt": {
          "en": "How can editing sustain the tension between Josefa's situation and Oscar's search?",
          "nb": "Hvordan kan klippingen opprettholde spenningen mellom Josefas situasjon og Oscars leting?",
          "fr": "Comment le montage peut-il maintenir la tension entre la situation de Josefa et les recherches d’Oscar ?",
          "pt": "Como pode a montagem manter a tensão entre a situação de Josefa e a procura de Oscar?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Complete the boat sequence before introducing Oscar's search as a separate episode.",
              "nb": "Fullfør båtscenen før Oscars leting introduseres som en egen episode.",
              "fr": "Terminez la séquence du bateau avant d’introduire les recherches d’Oscar dans un épisode distinct.",
              "pt": "Conclua a sequência do barco antes de apresentar a procura de Oscar num episódio separado."
            },
            "consequence": {
              "en": "A sequential structure gives each episode clarity but weakens the urgency of parallel action.",
              "nb": "En sekvensiell struktur gjør hver episode tydelig, men svekker hastverket i parallelle handlinger.",
              "fr": "Une structure successive clarifie les épisodes mais réduit l’urgence des actions parallèles.",
              "pt": "Uma estrutura sucessiva clarifica os episódios mas reduz a urgência das ações paralelas."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Stay with Josefa in longer uninterrupted scenes, revealing Oscar’s search through clues she discovers.",
              "nb": "Bli hos Josefa gjennom lengre sammenhengende scener, og la Oscars leting komme fram gjennom spor hun oppdager.",
              "fr": "Restez auprès de Josefa dans des scènes plus longues et continues, en révélant les recherches d’Oscar par les indices qu’elle découvre.",
              "pt": "Acompanhe Josefa em cenas mais longas e contínuas, revelando a procura de Oscar através de pistas que ela descobre."
            },
            "consequence": {
              "en": "This strengthens identification with Josefa and may suit a subjective thriller. In exchange, Oscar’s simultaneous progress is less visible, weakening anticipation of the two storylines converging.",
              "nb": "Det gir sterkere identifikasjon med Josefa og kan passe en subjektiv thriller. Til gjengjeld blir Oscars samtidige framdrift mindre synlig, slik at forventningen om at de to handlingslinjene møtes, svekkes.",
              "fr": "Cette approche renforce l’identification à Josefa et peut convenir à un thriller subjectif. En revanche, la progression simultanée d’Oscar devient moins visible, ce qui réduit l’attente de la convergence des deux récits.",
              "pt": "A abordagem reforça a identificação com Josefa e pode servir um thriller subjetivo. Em contrapartida, a progressão simultânea de Oscar torna-se menos visível, reduzindo a expectativa de convergência das duas linhas narrativas."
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
          "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her. Alternation builds a shared dramatic deadline; separate episodes reduce the sense of simultaneous pressure. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne. Veksling skaper en felles dramatisk tidsfrist; separate episoder svekker opplevelsen av samtidig press. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche. L’alternance crée une échéance dramatique commune ; des épisodes séparés réduisent cette pression simultanée. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura. A alternância cria um prazo dramático comum; episódios separados reduzem a pressão simultânea. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_fant_1937-research",
        "area": "research",
        "prompt": {
          "en": "Which preparation best clarifies what changes when Gabriel Scott's characters become screen characters?",
          "nb": "Hvilket forarbeid avklarer best hva som endres når Gabriel Scotts litterære figurer blir filmfigurer?",
          "fr": "Quelle préparation éclaire le mieux la transformation des personnages littéraires de Gabriel Scott en personnages de cinéma ?",
          "pt": "Que preparação esclarece melhor a transformação das personagens literárias de Gabriel Scott em personagens cinematográficas?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use only maritime equipment inventories as the basis for adapting the characters.",
              "nb": "Bruk bare inventarlister over skipsutstyr som grunnlag for å utvikle karakterene.",
              "fr": "Fondez l’adaptation des personnages uniquement sur des inventaires de matériel maritime.",
              "pt": "Baseie a adaptação das personagens apenas em inventários de equipamento marítimo."
            },
            "consequence": {
              "en": "Equipment lists help design props but cannot explain why the characters' motivations change in adaptation.",
              "nb": "Utstyrslister hjelper rekvisittarbeidet, men forklarer ikke hvorfor figurenes motivasjon endres i filmatiseringen.",
              "fr": "Les inventaires aident les accessoires mais n’expliquent pas les changements de motivation dans l’adaptation.",
              "pt": "Inventários ajudam os adereços mas não explicam mudanças de motivação na adaptação."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the fictional story as a historical record of an entire community.",
              "nb": "Behandle fiksjonen som historisk dokumentasjon av et helt miljø.",
              "fr": "Traiter la fiction comme un document historique sur toute une communauté.",
              "pt": "Tratar a ficção como registo histórico de toda uma comunidade."
            },
            "consequence": {
              "en": "A fictional character cannot serve as evidence for an entire historical community.",
              "nb": "En fiktiv rollefigur kan ikke være bevis for et helt historisk miljø.",
              "fr": "Un personnage fictif ne peut pas servir de preuve concernant toute une communauté historique.",
              "pt": "Uma personagem ficcional não pode servir de prova sobre toda uma comunidade histórica."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Josefa is trapped aboard Fenrik's boat while Oscar searches for her. Comparison reveals omissions, shifts in viewpoint and adaptation choices; equipment inventories alone cannot establish character interpretation. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Josefa er fanget om bord i Fenriks båt mens Oscar leter etter henne. Sammenligning avdekker utelatelser, perspektivskifter og filmatiseringsvalg; utstyrslister alene kan ikke begrunne karaktertolkningen. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Josefa est prisonnière à bord du bateau de Fenrik tandis qu’Oscar la cherche. La comparaison révèle les omissions, les changements de perspective et les choix d’adaptation ; les inventaires techniques ne suffisent pas. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Josefa está presa no barco de Fenrik enquanto Oscar a procura. A comparação revela omissões, mudanças de perspetiva e escolhas de adaptação; inventários técnicos não bastam. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Kampen om tungtvannet (film)",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Kampen_om_tungtvannet_-_film"
      }
    ],
    "questions": [
      {
        "id": "scenario_battle_for_heavy_water_1948-research",
        "area": "research",
        "prompt": {
          "en": "When actual participants play themselves in a reconstruction, how should the team assess the historical evidence?",
          "nb": "Når faktiske deltakere spiller seg selv i en rekonstruksjon, hvordan bør filmteamet vurdere det historiske belegget?",
          "fr": "Quand des participants réels jouent leur propre rôle dans une reconstitution, comment évaluer les preuves historiques ?",
          "pt": "Quando participantes reais interpretam o próprio papel numa reconstituição, como avaliar as provas históricas?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Treat the participants' agreement with the script as sufficient corroboration of every episode.",
              "nb": "Regn deltakernes godkjenning av manuset som tilstrekkelig bekreftelse på alle episodene.",
              "fr": "Considérez l’accord des participants avec le scénario comme une confirmation suffisante de chaque épisode.",
              "pt": "Considere a aprovação do argumento pelos participantes como confirmação suficiente de todos os episódios."
            },
            "consequence": {
              "en": "Agreement with a script does not independently confirm the historical accuracy of each scene.",
              "nb": "Enighet om et manus bekrefter ikke uavhengig hver scenes historiske nøyaktighet.",
              "fr": "L’accord sur un scénario ne confirme pas indépendamment l’exactitude historique de chaque scène.",
              "pt": "Concordar com um argumento não confirma independentemente a exatidão histórica de cada cena."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Label every reconstructed scene as original archival footage.",
              "nb": "Merk alle rekonstruerte scener som autentiske arkivopptak.",
              "fr": "Présenter chaque reconstitution comme une archive originale.",
              "pt": "Identificar cada reconstituição como imagem de arquivo original."
            },
            "consequence": {
              "en": "Labeling reenactment as archival evidence misleads viewers about the provenance of the footage.",
              "nb": "Å merke rekonstruksjon som arkivbevis villeder seeren om opptakenes opphav.",
              "fr": "Présenter une reconstitution comme archive trompe sur la provenance des images.",
              "pt": "Apresentar uma reconstituição como arquivo engana sobre a proveniência das imagens."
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
          "en": "The film reconstructs wartime events with several actual participants playing their own roles. Participation does not turn a scripted reenactment into contemporary evidence; independent corroboration separates memory from reconstruction. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller. Deltakelse gjør ikke en manusstyrt rekonstruksjon til samtidige bevis; uavhengig dokumentasjon skiller erindring fra rekonstruksjon. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle. La participation ne transforme pas une reconstitution scénarisée en document d’époque ; un recoupement indépendant distingue mémoire et reconstitution. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis. A participação não transforma uma reconstituição encenada em documento da época; a confirmação independente distingue memória e reconstituição. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_battle_for_heavy_water_1948-camera",
        "area": "camera",
        "prompt": {
          "en": "How should a reconstruction distinguish staged material from genuinely archival images?",
          "nb": "Hvordan bør en rekonstruksjon skille iscenesatt materiale fra autentiske arkivbilder?",
          "fr": "Comment une reconstitution doit-elle distinguer les images mises en scène des véritables archives ?",
          "pt": "Como deve uma reconstituição distinguir imagens encenadas de verdadeiras imagens de arquivo?"
        },
        "options": [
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
            "id": "alternative-b",
            "label": {
              "en": "Use a uniform documentary-looking visual style without distinguishing the types of evidence.",
              "nb": "Bruk et ensartet dokumentarisk bildespråk uten å skille mellom ulike typer belegg.",
              "fr": "Employez un style documentaire uniforme sans distinguer les différents types de preuves.",
              "pt": "Use um estilo visual documental uniforme sem distinguir os tipos de evidência."
            },
            "consequence": {
              "en": "Uniform documentary style can create immersion but risks giving staged and archival footage equal evidentiary weight.",
              "nb": "Et ensartet dokumentaruttrykk kan gi innlevelse, men risikerer å gi iscenesatte og arkiverte opptak samme bevisverdi.",
              "fr": "Un style documentaire uniforme favorise l’immersion mais risque d’accorder le même poids probant aux images jouées et archivées.",
              "pt": "Um estilo documental uniforme favorece a imersão mas arrisca atribuir igual valor probatório a imagens encenadas e de arquivo."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a consistent visual style, but mark the transition into reconstruction with a clear title card.",
              "nb": "Bruk et sammenhengende visuelt uttrykk, men marker overgangen til rekonstruksjon med en tydelig tekstplakat.",
              "fr": "Adoptez un style visuel cohérent, mais signalez le passage à la reconstitution par un carton explicite.",
              "pt": "Use um estilo visual coerente, mas assinale a passagem à reconstituição com um intertítulo explícito."
            },
            "consequence": {
              "en": "A shared visual style can preserve immersion, and the title card identifies the footage's status. Rapid alternation may nevertheless require repeated markers to keep the distinction clear.",
              "nb": "En felles bildestil kan bevare innlevelsen, og tekstplakaten opplyser om opptakenes status. Ved raske vekslinger kan det likevel være nødvendig med gjentatte markører slik at skillet ikke blir uklart.",
              "fr": "Un style commun peut préserver l’immersion, et le carton précise le statut des images. Des alternances rapides peuvent néanmoins nécessiter des repères répétés pour maintenir la distinction.",
              "pt": "Um estilo comum pode preservar a imersão, e o intertítulo esclarece o estatuto das imagens. Alternâncias rápidas poderão, contudo, exigir marcadores repetidos para manter a distinção."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film reconstructs wartime events with several actual participants playing their own roles. Clear visual or editorial cues preserve the evidentiary status of each image without preventing dramatic immersion. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller. Tydelige visuelle eller redaksjonelle markører bevarer bildenes ulike bevisstatus uten å hindre dramatisk innlevelse. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle. Des repères visuels ou éditoriaux préservent le statut de chaque image sans empêcher l’immersion dramatique. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis. Referências visuais ou editoriais preservam o estatuto de cada imagem sem impedir a imersão dramática. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_battle_for_heavy_water_1948-editing",
        "area": "editing",
        "prompt": {
          "en": "What editing principle helps viewers follow the historical sequence of reconstructed events?",
          "nb": "Hvilket klippeprinsipp hjelper seeren å følge det historiske forløpet i rekonstruerte hendelser?",
          "fr": "Quel principe de montage aide le spectateur à suivre la chronologie des événements reconstitués ?",
          "pt": "Que princípio de montagem ajuda o espectador a acompanhar a cronologia dos acontecimentos reconstituídos?"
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
              "en": "Organize episodes around participants' recollections, with a dated timeline between major chapters.",
              "nb": "Organiser episoder etter deltakernes erindringer, med en datert tidslinje mellom hovedkapitlene.",
              "fr": "Organisez les épisodes selon les souvenirs des participants, avec une chronologie datée entre les grands chapitres.",
              "pt": "Organize os episódios segundo as recordações dos participantes, com uma cronologia datada entre os capítulos principais."
            },
            "consequence": {
              "en": "A memory-based structure can clarify personal perspectives. A timeline between chapters aids orientation but may need local time markers if events within chapters are rearranged.",
              "nb": "En erindringsbasert struktur kan tydeliggjøre personlige perspektiver. En tidslinje mellom kapitlene hjelper orienteringen, men kan trenge lokale tidsmarkører dersom hendelser innenfor hvert kapittel omorganiseres.",
              "fr": "Une structure fondée sur les souvenirs peut clarifier les perspectives personnelles. La chronologie entre les chapitres facilite le repérage, mais des indications temporelles locales peuvent être nécessaires si les événements sont réordonnés.",
              "pt": "Uma estrutura baseada na memória pode esclarecer as perspetivas pessoais. A cronologia entre capítulos facilita a orientação, mas poderão ser necessárias marcas temporais locais se os acontecimentos forem reordenados."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Arrange reconstructed events only by dramatic intensity, without a temporal reference for the viewer.",
              "nb": "Ordne de rekonstruerte hendelsene bare etter dramatisk intensitet, uten tidsmessige holdepunkter for seeren.",
              "fr": "Ordonnez les événements reconstitués uniquement selon leur intensité, sans repère temporel.",
              "pt": "Organize os acontecimentos reconstituídos apenas pela intensidade dramática, sem referências temporais."
            },
            "consequence": {
              "en": "Prioritizing intensity can make the edit gripping while leaving the timing of the reconstructed events unclear.",
              "nb": "Å prioritere intensitet kan gjøre klippet fengende, men tidspunktet for de rekonstruerte hendelsene blir uklart.",
              "fr": "Privilégier l’intensité peut captiver tout en rendant la chronologie des reconstitutions incertaine.",
              "pt": "Privilegiar intensidade pode cativar mas deixar incerta a cronologia das reconstituições."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The film reconstructs wartime events with several actual participants playing their own roles. Temporal anchors keep dramatic compression legible; intensity alone can create a misleading impression of chronology. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Filmen rekonstruerer krigshendelser med flere faktiske deltakere i sine egne roller. Tidsmarkører gjør dramatisk komprimering forståelig; intensitet alene kan gi et misvisende inntrykk av kronologien. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film reconstitue des événements de guerre avec plusieurs participants dans leur propre rôle. Les repères temporels rendent la compression dramatique lisible ; l’intensité seule peut fausser la chronologie. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme reconstitui acontecimentos da guerra com vários participantes nos seus próprios papéis. Referências temporais tornam a compressão dramática compreensível; a intensidade por si só pode distorcer a cronologia. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Kalde spor – Norsk filmografi",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=792184"
      }
    ],
    "questions": [
      {
        "id": "scenario_cold_tracks_1962-editing",
        "area": "editing",
        "prompt": {
          "en": "How can Oddmund's return to the mountains gradually expose the past without confusing the two time periods?",
          "nb": "Hvordan kan Oddmunds tilbakekomst til fjellet gradvis avdekke fortiden uten å forveksle tidsplanene?",
          "fr": "Comment le retour d’Oddmund dans les montagnes peut-il révéler progressivement le passé sans confondre les époques ?",
          "pt": "Como pode o regresso de Oddmund à montanha revelar gradualmente o passado sem confundir as épocas?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use brief, unmarked memory inserts when Oddmund recognizes details in the landscape.",
              "nb": "La minnene komme som korte, umarkerte innskudd når Oddmund kjenner igjen detaljer i landskapet.",
              "fr": "Insérez de brefs souvenirs sans marque temporelle lorsque Oddmund reconnaît des détails du paysage.",
              "pt": "Introduza breves recordações sem marcas temporais quando Oddmund reconhece pormenores da paisagem."
            },
            "consequence": {
              "en": "Unmarked inserts can convey the immediacy of memory. When the viewer also needs to understand the time gap, sound, props or other clues must help distinguish the periods.",
              "nb": "Umerkede innskudd kan gi en umiddelbar opplevelse av erindring. Når seeren også skal forstå tidsgapet, må lyd, rekvisitter eller andre holdepunkter gjøre det mulig å skille periodene.",
              "fr": "Ces insertions peuvent donner une impression immédiate du souvenir. Pour que le public comprenne aussi l’écart temporel, le son, les accessoires ou d’autres indices doivent permettre de distinguer les périodes.",
              "pt": "Essas inserções podem transmitir a sensação imediata da memória. Para que o público compreenda também o intervalo temporal, o som, os adereços ou outros indícios devem permitir distinguir as épocas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Present the memories as a complete prologue before the present-day encounters begin.",
              "nb": "Vis minnene som en sammenhengende prolog før møtene i nåtiden begynner.",
              "fr": "Présentez les souvenirs dans un prologue complet avant les rencontres du présent.",
              "pt": "Apresente as memórias num prólogo completo antes dos encontros no presente."
            },
            "consequence": {
              "en": "A complete prologue clarifies backstory but leaves less room for the present to reshape our understanding of it.",
              "nb": "En fullstendig prolog avklarer bakgrunnen, men gir mindre rom for at nåtiden endrer forståelsen av den.",
              "fr": "Un prologue complet clarifie le passé mais laisse moins de place au présent pour en modifier le sens.",
              "pt": "Um prólogo completo esclarece o passado mas deixa menos espaço ao presente para alterar o seu sentido."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision. Motivated memory fragments let the present encounter change the meaning of the past, while temporal cues preserve orientation. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen. Motiverte minnefragmenter lar møtet i nåtiden endre fortidens betydning, mens tidsmarkører bevarer orienteringen. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre. Des fragments de mémoire motivés font évoluer le sens du passé au fil du présent ; des repères temporels maintiennent l’orientation. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra. Fragmentos de memória motivados alteram o sentido do passado à luz do presente; referências temporais mantêm a orientação. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_cold_tracks_1962-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the mountain setting express Oddmund's guilt rather than merely provide scenery?",
          "nb": "Hvordan kan fjellandskapet uttrykke Oddmunds skyld fremfor bare å være naturkulisse?",
          "fr": "Comment le paysage montagneux peut-il exprimer la culpabilité d’Oddmund plutôt que servir de simple décor ?",
          "pt": "Como pode a paisagem montanhosa expressar a culpa de Oddmund em vez de servir apenas de cenário?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use scenic views solely as decoration unrelated to guilt.",
              "nb": "Bruk naturbilder bare som pynt uten forbindelse til skyld.",
              "fr": "Utiliser les paysages comme simple décoration sans rapport avec la culpabilité.",
              "pt": "Usar paisagens apenas como decoração sem relação com a culpa."
            },
            "consequence": {
              "en": "Scenery detached from the characters may look attractive while weakening the connection between landscape and guilt.",
              "nb": "Natur løsrevet fra figurene kan være vakker, men svekker forbindelsen mellom landskap og skyld.",
              "fr": "Un paysage détaché des personnages peut séduire mais affaiblit le lien entre espace et culpabilité.",
              "pt": "Uma paisagem desligada das personagens pode ser bela mas enfraquece a ligação entre espaço e culpa."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Prioritize expansive scenic vistas rather than the characters' spatial relationship to the past.",
              "nb": "Prioriter storslåtte naturutsyn fremfor personenes romlige forhold til fortiden.",
              "fr": "Privilégiez les panoramas grandioses plutôt que le rapport spatial des personnages au passé.",
              "pt": "Privilegie panoramas grandiosos em vez da relação espacial das personagens com o passado."
            },
            "consequence": {
              "en": "Wide scenic views emphasize grandeur; they need a motivated spatial relationship to express a remembered conflict.",
              "nb": "Store naturutsyn fremhever storslagenhet; de trenger en motivert romlig relasjon for å uttrykke en husket konflikt.",
              "fr": "Les panoramas valorisent la grandeur ; un rapport spatial motivé est nécessaire pour exprimer le conflit remémoré.",
              "pt": "Panoramas salientam a grandiosidade; uma relação espacial motivada é necessária para expressar o conflito recordado."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Frame the mountain as a place of memory and moral pressure.",
              "nb": "Vis fjellet som et sted for minner og moralsk press.",
              "fr": "Cadrer la montagne comme lieu de mémoire et de pression morale.",
              "pt": "Enquadrar a montanha como lugar de memória e pressão moral."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision. Recurring spatial relationships can associate a place with a difficult memory; scenic grandeur alone says little about his conflict. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen. Gjentatte romlige relasjoner kan knytte et sted til et vanskelig minne; storslått natur alene sier lite om konflikten. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre. Des rapports spatiaux récurrents peuvent associer un lieu à un souvenir douloureux ; la grandeur du paysage ne suffit pas. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra. Relações espaciais recorrentes podem associar um lugar a uma memória difícil; a grandiosidade da paisagem não basta. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_cold_tracks_1962-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound test leaves room for guilt and hesitation to emerge in a mountain encounter?",
          "nb": "Hvilken lydprøve gir plass til at skyld og nøling kan tre fram i et møte på fjellet?",
          "fr": "Quel essai sonore laisse émerger la culpabilité et l’hésitation lors d’une rencontre en montagne ?",
          "pt": "Que teste sonoro permite que a culpa e a hesitação surjam num encontro na montanha?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a subdued musical motif associated with the location, letting it fall away when the characters meet.",
              "nb": "Bruk et lavmælt musikalsk motiv knyttet til stedet, og la det opphøre idet personene møtes.",
              "fr": "Utilisez un motif musical discret associé au lieu, puis interrompez-le au moment de la rencontre.",
              "pt": "Use um motivo musical discreto associado ao lugar e deixe-o desaparecer no momento do encontro."
            },
            "consequence": {
              "en": "A motif that disappears can give silence dramatic weight and connect the encounter to the past. Without an ambience-only version, it is difficult to tell how much of the guilt is imposed by the music.",
              "nb": "Et motiv som forsvinner kan gi stillheten dramatisk vekt og knytte møtet til fortiden. Uten en versjon med bare miljølyd er det vanskelig å vite hvor mye av skyldfølelsen musikken legger til.",
              "fr": "La disparition du motif peut donner au silence un poids dramatique et relier la rencontre au passé. Sans version limitée aux sons ambiants, il est difficile de savoir dans quelle mesure la musique impose un sentiment de culpabilité.",
              "pt": "O desaparecimento do motivo pode dar peso dramático ao silêncio e ligar o encontro ao passado. Sem uma versão apenas com som ambiente, é difícil perceber até que ponto a música impõe o sentimento de culpa."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use a continuous explanatory theme that leaves little room for the characters' silences.",
              "nb": "Bruk et gjennomgående forklarende musikktema med liten plass til personenes stillhet.",
              "fr": "Utilisez un thème musical explicatif continu qui laisse peu de place au silence des personnages.",
              "pt": "Use um tema musical explicativo contínuo que deixe pouco espaço ao silêncio das personagens."
            },
            "consequence": {
              "en": "Continuous explanation by music leaves fewer pauses in which the audience can interpret hesitation independently.",
              "nb": "Kontinuerlig musikalsk forklaring gir færre pauser hvor publikum selv kan tolke nølingen.",
              "fr": "Une musique explicative continue laisse moins de pauses pour interpréter l’hésitation librement.",
              "pt": "Música explicativa contínua deixa menos pausas para interpretar a hesitação livremente."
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
          "en": "Oddmund returns to the mountains fifteen years after a fatal wartime decision. Comparing sparse ambience with explanatory music tests how much interpretation the soundtrack imposes on a pause. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Oddmund vender tilbake til fjellet femten år etter en fatal beslutning under krigen. Ved å sammenligne sparsom miljølyd med forklarende musikk tester man hvor mye lydsporet styrer tolkningen av en pause. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Oddmund retourne à la montagne quinze ans après une décision fatale pendant la guerre. Comparer une ambiance rare à une musique explicative permet d’évaluer combien le son impose une interprétation du silence. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Oddmund regressa à montanha quinze anos após uma decisão fatal durante a guerra. Comparar ambiente sonoro discreto com música explicativa testa quanto a banda sonora impõe uma interpretação da pausa. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "An-Magritt",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/An-Magritt"
      }
    ],
    "questions": [
      {
        "id": "scenario_an_magritt_1969-research",
        "area": "research",
        "prompt": {
          "en": "What research connects the physical work of a seventeenth-century mining community to An-Magritt's social position?",
          "nb": "Hvilket forarbeid knytter det fysiske bergverksarbeidet på 1600-tallet til An-Magritts sosiale posisjon?",
          "fr": "Quelle recherche relie le travail physique d’une communauté minière du XVIIe siècle à la position sociale d’An-Magritt ?",
          "pt": "Que pesquisa relaciona o trabalho físico de uma comunidade mineira do século XVII com a posição social de An-Magritt?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use modern mining equipment without explaining the anachronism.",
              "nb": "Bruk moderne gruveutstyr uten å forklare anakronismen.",
              "fr": "Utiliser des machines minières modernes sans expliquer l’anachronisme.",
              "pt": "Usar maquinaria mineira moderna sem explicar o anacronismo."
            },
            "consequence": {
              "en": "Unexplained modern equipment breaks period coherence and may misrepresent the labor itself.",
              "nb": "Uforklart moderne utstyr bryter tidskoloritten og kan gi et feilaktig bilde av arbeidet.",
              "fr": "Le matériel moderne non expliqué rompt la cohérence d’époque et peut déformer le travail représenté.",
              "pt": "Equipamento moderno sem explicação quebra a coerência histórica e pode deturpar o trabalho representado."
            }
          },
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
            "id": "alternative-b",
            "label": {
              "en": "Research period costumes in isolation from the mining work and social conditions.",
              "nb": "Undersøk historiske kostymer isolert fra bergverksarbeidet og de sosiale forholdene.",
              "fr": "Étudiez les costumes d’époque indépendamment du travail minier et des conditions sociales.",
              "pt": "Investigue os figurinos de época separadamente do trabalho mineiro e das condições sociais."
            },
            "consequence": {
              "en": "Accurate clothing does not establish how tools, status and working conditions constrain a character's movements.",
              "nb": "Korrekte klær forklarer ikke hvordan redskap, status og arbeidsvilkår begrenser figurens bevegelser.",
              "fr": "Des vêtements exacts n’expliquent pas comment outils, statut et conditions de travail limitent les mouvements.",
              "pt": "Roupas rigorosas não explicam como ferramentas, estatuto e condições de trabalho limitam os movimentos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community. Tools, clothing and hierarchy affect movement, gestures and relationships; isolated costume accuracy cannot establish the whole social world. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet. Redskap, klær og hierarki påvirker bevegelse, gester og relasjoner; korrekte kostymer alene etablerer ikke hele det sosiale miljøet. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle. Outils, vêtements et hiérarchie influencent mouvements, gestes et relations ; l’exactitude des costumes seule ne suffit pas. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII. Ferramentas, roupas e hierarquia afetam movimentos, gestos e relações; o rigor dos figurinos por si só não basta. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_an_magritt_1969-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the staging show both An-Magritt's place in the working community and her capacity to act?",
          "nb": "Hvordan kan iscenesettelsen vise både An-Magritts plass i arbeidsfellesskapet og hennes handlekraft?",
          "fr": "Comment la mise en scène peut-elle montrer à la fois la place d’An-Magritt dans la communauté de travail et sa capacité d’agir ?",
          "pt": "Como pode a encenação mostrar simultaneamente o lugar de An-Magritt na comunidade de trabalho e a sua capacidade de agir?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Stage An-Magritt within the working community while retaining her agency.",
              "nb": "Plasser An-Magritt i arbeidsfellesskapet uten å miste hennes handlekraft.",
              "fr": "Mettre An-Magritt en scène dans la communauté de travail en préservant son autonomie.",
              "pt": "Encenar An-Magritt na comunidade de trabalho preservando a sua autonomia."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Follow An-Magritt in a continuous close-up while the other workers are heard offscreen.",
              "nb": "Følg An-Magritt i et sammenhengende nærbilde mens arbeidsfellesskapet høres utenfor bildet.",
              "fr": "Suivez An-Magritt dans un gros plan continu tandis que les autres travailleurs se font entendre hors champ.",
              "pt": "Acompanhe An-Magritt num grande plano contínuo enquanto os outros trabalhadores se ouvem fora de campo."
            },
            "consequence": {
              "en": "The close-up can give her a strong subjective presence. Without seeing the others act and react, it is harder to understand how her initiative changes the group's work.",
              "nb": "Nærbildet kan gi henne sterk subjektiv tilstedeværelse. Uten å se de andres handlinger og reaksjoner blir det vanskeligere å forstå hvordan hennes initiativ endrer gruppens arbeid.",
              "fr": "Le gros plan peut renforcer sa présence subjective. Sans voir les actions et réactions des autres, il devient plus difficile de comprendre comment son initiative transforme le travail collectif.",
              "pt": "O grande plano pode reforçar a sua presença subjetiva. Sem ver as ações e reações dos outros, torna-se mais difícil compreender como a sua iniciativa altera o trabalho coletivo."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Compose each scene as a static historical tableau, with little attention to who makes decisions.",
              "nb": "Komponer hver scene som et statisk historisk tablå, med liten vekt på hvem som tar beslutningene.",
              "fr": "Composez chaque scène comme un tableau historique fixe, sans insister sur les décisions des personnages.",
              "pt": "Componha cada cena como um quadro histórico estático, sem destacar quem toma as decisões."
            },
            "consequence": {
              "en": "A static tableau can communicate historical setting yet leave the distribution of agency unclear.",
              "nb": "Et statisk tablå kan formidle det historiske miljøet, men lar fordelingen av handlekraft forbli uklar.",
              "fr": "Un tableau fixe peut communiquer l’époque mais laisser obscure la répartition de l’initiative.",
              "pt": "Um quadro fixo pode comunicar a época mas deixar obscura a distribuição da iniciativa."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community. Blocking should reveal who initiates action and who responds; a tableau can show the period while obscuring agency. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet. Plasseringen bør vise hvem som tar initiativ og hvem som reagerer; et tablå kan vise tidsperioden og samtidig skjule handlekraften. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle. La disposition doit révéler qui prend l’initiative et qui réagit ; un tableau peut montrer l’époque tout en masquant l’autonomie. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII. A disposição deve mostrar quem toma a iniciativa e quem reage; um quadro pode mostrar a época e ocultar a autonomia. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_an_magritt_1969-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound plan makes labor, weather and social interaction tangible in the historical setting?",
          "nb": "Hvilken lydplan gjør arbeid, vær og sosialt samspill sanselig i det historiske miljøet?",
          "fr": "Quel plan sonore rend sensibles le travail, les intempéries et les rapports sociaux dans ce cadre historique ?",
          "pt": "Que plano sonoro torna percetíveis o trabalho, o clima e as relações sociais no ambiente histórico?"
        },
        "options": [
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
              "en": "Build a stylized rhythm from reconstructed work sounds, using weather sounds only in transitions.",
              "nb": "Bygg en stilisert rytme av rekonstruerte arbeidslyder, og bruk værlyden bare i overgangene.",
              "fr": "Construisez un rythme stylisé à partir de bruits de travail reconstitués et réservez les bruits météorologiques aux transitions.",
              "pt": "Construa um ritmo estilizado com sons de trabalho reconstituídos e reserve os sons meteorológicos para as transições."
            },
            "consequence": {
              "en": "A rhythmic sound montage can express collective effort and propel the scene. Giving weather and speech less space makes the material environment and social interaction less tangible.",
              "nb": "En rytmisk lydmontasje kan formidle kollektiv innsats og gi scenen framdrift. Hvis værlyd og tale får mindre plass, blir arbeidets konkrete miljø og sosiale samspill mindre sanselig.",
              "fr": "Un montage sonore rythmé peut exprimer l’effort collectif et dynamiser la scène. En réduisant la place du vent, des intempéries et de la parole, on rend moins perceptibles le milieu matériel et les relations sociales.",
              "pt": "Uma montagem sonora rítmica pode transmitir o esforço coletivo e dar impulso à cena. Ao reduzir o espaço dos sons meteorológicos e da fala, tornam-se menos percetíveis o ambiente material e as relações sociais."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Let a continuous orchestral score dominate the sound of work and weather.",
              "nb": "La et sammenhengende orkesterpartitur dominere lydene av arbeid og vær.",
              "fr": "Laissez une partition orchestrale continue dominer les sons du travail et des intempéries.",
              "pt": "Deixe uma partitura orquestral contínua dominar os sons do trabalho e do clima."
            },
            "consequence": {
              "en": "A dominant orchestral layer can obscure the rhythms of work and the audible texture of weather.",
              "nb": "Et dominerende orkesterlag kan skjule arbeidsrytmene og værets hørbare tekstur.",
              "fr": "Une couche orchestrale dominante peut masquer les rythmes du travail et la texture audible des intempéries.",
              "pt": "Uma camada orquestral dominante pode ocultar os ritmos do trabalho e a textura audível do clima."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Arne Skouen adapts Falkberget's story of a woman in a seventeenth-century mining community. Researching the material sources of sound gives the environment its own dramatic texture; a dominant score may mask that texture. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Arne Skouen filmatiserer Falkbergets fortelling om en kvinne i et bergverkssamfunn på 1600-tallet. Research på lydens materielle kilder gir miljøet egen dramatisk tekstur; dominerende musikk kan skjule den. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Arne Skouen adapte le récit de Falkberget sur une femme dans une communauté minière du XVIIe siècle. L’étude des sources matérielles du son donne au milieu sa propre texture dramatique ; une musique dominante peut la masquer. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Arne Skouen adapta a história de Falkberget sobre uma mulher numa comunidade mineira do século XVII. Estudar as fontes materiais do som dá ao ambiente textura dramática própria; música dominante pode ocultá-la. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Hustruer",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Hustruer"
      }
    ],
    "questions": [
      {
        "id": "scenario_wives_1975-camera",
        "area": "camera",
        "prompt": {
          "en": "How can shared framing reveal changing alliances among the three friends in a conversation?",
          "nb": "Hvordan kan felles bilder vise skiftende allianser mellom de tre venninnene i en samtale?",
          "fr": "Comment un cadrage partagé peut-il révéler les alliances changeantes entre les trois amies pendant une conversation ?",
          "pt": "Como pode um enquadramento partilhado revelar as alianças mutáveis entre as três amigas numa conversa?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Give each woman an isolated close-up, minimizing the others' reactions in shared scenes.",
              "nb": "Gi hver kvinne et isolert nærbilde, med minst mulig reaksjoner fra de andre i fellesscenene.",
              "fr": "Isolez chaque femme en gros plan en réduisant les réactions des autres dans les scènes communes.",
              "pt": "Isole cada mulher em primeiro plano, reduzindo as reações das outras nas cenas partilhadas."
            },
            "consequence": {
              "en": "Isolated close-ups give individual emphasis but can hide the simultaneous shifts in alliance.",
              "nb": "Isolerte nærbilder gir individuell vekt, men kan skjule samtidige skifter i alliansene.",
              "fr": "Des gros plans isolés valorisent l’individu mais peuvent masquer les alliances changeantes simultanées.",
              "pt": "Primeiros planos isolados valorizam a pessoa mas podem ocultar mudanças simultâneas de aliança."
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
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a mobile camera that follows the speaker and pans to the others at significant reactions.",
              "nb": "Bruk et bevegelig kamera som følger den som snakker, og panorer til de andre ved viktige reaksjoner.",
              "fr": "Utilisez une caméra mobile qui suit la personne qui parle et pivote vers les autres lors des réactions importantes.",
              "pt": "Use uma câmara móvel que acompanhe quem fala e se volte para as outras nas reações importantes."
            },
            "consequence": {
              "en": "A mobile camera can give the conversation spontaneity and emphasize shifts in attention. Shared frames, however, let the audience discover simultaneous reactions that the camera would otherwise have to choose between.",
              "nb": "Et bevegelig kamera kan gi samtalen spontanitet og fremheve skiftende oppmerksomhet. Felles bilder lar derimot publikum oppdage samtidige reaksjoner som kameraet ellers må velge mellom.",
              "fr": "Une caméra mobile peut donner de la spontanéité à la conversation et souligner les déplacements de l’attention. Un cadre commun permet toutefois au public de découvrir des réactions simultanées entre lesquelles la caméra devrait autrement choisir.",
              "pt": "Uma câmara móvel pode dar espontaneidade à conversa e salientar mudanças de atenção. Um enquadramento conjunto permite, porém, ao público descobrir reações simultâneas entre as quais a câmara teria de escolher."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama. Keeping reactions visible within the group shows agreement and dissent at the same time; isolated portraits can lose that interplay. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975. Synlige reaksjoner i gruppen viser enighet og motstand samtidig; isolerte portretter kan miste dette samspillet. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975. Les réactions visibles dans le groupe montrent simultanément accord et désaccord ; les portraits isolés peuvent perdre cette interaction. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975. Reações visíveis no grupo mostram acordo e desacordo simultaneamente; retratos isolados podem perder essa interação. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_wives_1975-editing",
        "area": "editing",
        "prompt": {
          "en": "What editing approach makes everyday encounters expose conflicting expectations of women?",
          "nb": "Hvilken klippestrategi lar hverdagens møter avdekke motstridende forventninger til kvinner?",
          "fr": "Quelle stratégie de montage permet aux rencontres quotidiennes de révéler les attentes contradictoires envers les femmes ?",
          "pt": "Que estratégia de montagem permite que encontros quotidianos revelem expectativas contraditórias sobre as mulheres?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Condense ordinary encounters into a rapid travel montage centered on destinations.",
              "nb": "Komprimer hverdagssamtalene til en rask reisemontasje med vekt på reisemålene.",
              "fr": "Condensez les rencontres ordinaires en un montage de voyage rapide centré sur les destinations.",
              "pt": "Condense os encontros quotidianos numa montagem rápida de viagem centrada nos destinos."
            },
            "consequence": {
              "en": "A fast travel montage privileges destinations over the conversations in which social contradictions emerge.",
              "nb": "En rask reisemontasje prioriterer reisemål fremfor samtalene der sosiale motsetninger kommer fram.",
              "fr": "Un montage rapide de voyage privilégie les destinations au détriment des échanges où émergent les contradictions sociales.",
              "pt": "Uma montagem rápida de viagem privilegia destinos em detrimento das conversas onde surgem contradições sociais."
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
              "en": "Build a comic montage of recurring everyday situations, with short contrasts between expectations and actions.",
              "nb": "Bygg en komisk montasje av gjentatte hverdagssituasjoner, med korte kontraster mellom forventninger og handlinger.",
              "fr": "Construisez un montage comique de situations quotidiennes récurrentes, avec de brefs contrastes entre attentes et actions.",
              "pt": "Construa uma montagem cómica de situações quotidianas recorrentes, com breves contrastes entre expectativas e ações."
            },
            "consequence": {
              "en": "Repetition can reveal a social pattern in little screen time. Longer conversations, however, give more room to disagreement among the friends and to changing expectations.",
              "nb": "Gjentakelser kan gjøre et sosialt mønster synlig på kort tid. Lengre samtaler gir imidlertid bedre plass til uenighet mellom venninnene og til at forventningene endrer seg underveis.",
              "fr": "La répétition peut rendre visible un schéma social en peu de temps. Des conversations plus longues laissent toutefois davantage de place aux désaccords entre les amies et à l’évolution des attentes.",
              "pt": "A repetição pode tornar visível um padrão social em pouco tempo. Conversas mais longas dão, porém, maior espaço aos desacordos entre as amigas e à evolução das expectativas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama. Giving conversation and reaction time allows contradictions to develop; a destination-driven montage compresses their social meaning. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975. Tid til samtaler og reaksjoner lar motsetningene utvikle seg; en reisemålsdrevet montasje komprimerer den sosiale betydningen. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975. Donner du temps aux échanges et aux réactions permet aux contradictions de se développer ; un montage centré sur les destinations les comprime. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975. Dar tempo às conversas e reações permite desenvolver contradições; uma montagem centrada nos destinos comprime o sentido social. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_wives_1975-research",
        "area": "research",
        "prompt": {
          "en": "Which research helps distinguish the comedy's social critique from familiar travel-comedy conventions?",
          "nb": "Hvilket forarbeid hjelper til å skille komediens samfunnskritikk fra kjente reisekomediekonvensjoner?",
          "fr": "Quelle recherche distingue la critique sociale de la comédie des conventions habituelles du récit de voyage ?",
          "pt": "Que pesquisa distingue a crítica social da comédia das convenções habituais da comédia de viagem?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Study only the plot conventions of road comedies, excluding contemporary debates about domestic labor.",
              "nb": "Undersøk bare reisekomediens sjangerregler, uten samtidens debatt om husarbeid.",
              "fr": "Étudiez uniquement les conventions de la comédie de voyage, sans les débats sur le travail domestique.",
              "pt": "Estude apenas as convenções da comédia de viagem, sem os debates contemporâneos sobre trabalho doméstico."
            },
            "consequence": {
              "en": "Genre research helps with comic structure, but omitting domestic-labor debates loses the context of the reversal.",
              "nb": "Sjangerresearch hjelper komediestrukturen, men utelatelse av husarbeidsdebatten mister rollebyttets kontekst.",
              "fr": "L’étude du genre aide la structure comique, mais omettre les débats domestiques prive l’inversion de son contexte.",
              "pt": "Estudar o género ajuda a estrutura cómica, mas omitir debates sobre trabalho doméstico retira contexto à inversão."
            }
          },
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
            },
            "consequence": {
              "en": "Treating the film as apolitical prevents an informed examination of its historical gender critique.",
              "nb": "Å behandle filmen som upolitisk hindrer en informert undersøkelse av dens historiske kjønnskritikk.",
              "fr": "Traiter le film comme apolitique empêche une analyse éclairée de sa critique historique des rôles de genre.",
              "pt": "Tratar o filme como apolítico impede uma análise informada da crítica histórica dos papéis de género."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three friends leave their everyday domestic obligations for a few days in Anja Breien's 1975 comedy-drama. Comparing the story with contemporary debate about women's roles reveals the stakes behind the comic reversal. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre venninner forlater hverdagens hjemlige plikter noen dager i Anja Breiens dramakomedie fra 1975. Sammenligning med samtidens debatt om kvinneroller avdekker hva som står på spill bak det komiske rollebyttet. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois amies quittent quelques jours leurs obligations domestiques dans la comédie dramatique d’Anja Breien de 1975. La comparaison avec les débats contemporains sur les rôles des femmes éclaire les enjeux derrière l’inversion comique. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três amigas deixam por alguns dias as obrigações domésticas na comédia dramática de Anja Breien de 1975. A comparação com os debates da época sobre os papéis das mulheres revela o que está em jogo na inversão cómica. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Orions belte (film)",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Orions_belte_-_film"
      }
    ],
    "questions": [
      {
        "id": "scenario_orions_belt_1985-camera",
        "area": "camera",
        "prompt": {
          "en": "How can a thriller limit the viewer's knowledge to the sailors' uncertain perception of their surroundings?",
          "nb": "Hvordan kan thrilleren begrense publikums kunnskap til sjøfolkenes usikre oppfatning av omgivelsene?",
          "fr": "Comment le thriller peut-il limiter le savoir du spectateur à la perception incertaine des marins ?",
          "pt": "Como pode o thriller limitar o conhecimento do espectador à perceção incerta dos marinheiros?"
        },
        "options": [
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
              "en": "Use clear subjective telephoto shots from the boat, with brief glimpses of distant movement.",
              "nb": "Bruk klare, subjektive teleutsnitt fra båten med korte glimt av fjerne bevegelser.",
              "fr": "Utilisez des plans subjectifs nets au téléobjectif depuis le bateau, avec de brefs aperçus de mouvements lointains.",
              "pt": "Use planos subjetivos nítidos com teleobjetiva a partir do barco, mostrando brevemente movimentos distantes."
            },
            "consequence": {
              "en": "Telephoto shots can provide precise visual information within a narrow field. If distant movements become too legible, viewers lose some of the uncertainty created by fog and shifting visibility.",
              "nb": "Teleutsnitt kan gi presis visuell informasjon innenfor et smalt synsfelt. Dersom de fjerne bevegelsene blir for lesbare, mister publikum noe av usikkerheten som tåke og skiftende sikt kan skape.",
              "fr": "Le téléobjectif peut fournir des informations précises dans un champ étroit. Si les mouvements lointains deviennent trop lisibles, le public perd une part de l’incertitude créée par le brouillard et la visibilité changeante.",
              "pt": "A teleobjetiva pode fornecer informação precisa num campo estreito. Se os movimentos distantes se tornarem demasiado legíveis, o público perde parte da incerteza criada pelo nevoeiro e pela visibilidade variável."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use elevated establishing shots to give spectators more geographical information than the sailors have.",
              "nb": "Bruk oversiktsbilder ovenfra som gir publikum mer geografisk informasjon enn sjøfolkene har.",
              "fr": "Employez des plans d’ensemble en hauteur donnant au spectateur plus d’informations spatiales qu’aux marins.",
              "pt": "Use planos gerais elevados que deem ao público mais informação geográfica do que aos marinheiros."
            },
            "consequence": {
              "en": "An aerial overview gives the audience privileged knowledge and moves suspense away from the sailors' restricted perspective.",
              "nb": "Oversiktsbilder ovenfra gir publikum privilegert kunnskap og flytter spenningen bort fra sjøfolkenes begrensede perspektiv.",
              "fr": "Une vue aérienne donne au public un savoir privilégié et éloigne le suspense de la perspective limitée des marins.",
              "pt": "Uma vista aérea dá ao público conhecimento privilegiado e afasta o suspense da perspetiva limitada dos marinheiros."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three sailors in Svalbard become caught in a Cold War crisis. Restricted visibility makes the audience share uncertainty; aerial overview grants information the characters do not have. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise. Begrenset sikt lar publikum dele usikkerheten; oversiktsbilder gir informasjon figurene ikke har. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide. Une visibilité réduite fait partager l’incertitude au public ; une vue aérienne lui donne des informations inconnues des personnages. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria. Visibilidade reduzida faz o público partilhar a incerteza; vistas aéreas dão informação desconhecida das personagens. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_orions_belt_1985-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound strategy lets the threat become perceptible before its source appears in the frame?",
          "nb": "Hvilken lydstrategi lar trusselen bli merkbar før lydkilden kommer inn i bildet?",
          "fr": "Quelle stratégie sonore rend la menace perceptible avant l’apparition de sa source dans le cadre ?",
          "pt": "Que estratégia sonora torna a ameaça percetível antes de a sua fonte aparecer no enquadramento?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Let wind and the boat's engine gradually drown out dialogue before a new sound source becomes audible.",
              "nb": "La vinden og båtens motor gradvis overdøve dialogen før en ny lydkilde blir hørbar.",
              "fr": "Laissez le vent et le moteur du bateau couvrir progressivement les dialogues avant qu’une nouvelle source sonore ne devienne audible.",
              "pt": "Deixe o vento e o motor do barco abafarem gradualmente o diálogo antes de uma nova fonte sonora se tornar audível."
            },
            "consequence": {
              "en": "A denser environmental soundscape can create unease and hinder communication. It offers less specific anticipation of a particular source than making that source audible before revealing it.",
              "nb": "Et tettere miljølydbilde kan gjøre situasjonen urolig og kommunikasjonen vanskelig. Det gir likevel mindre konkret forventning om en bestemt lydkilde enn å la denne høres før den vises.",
              "fr": "Un environnement sonore plus dense peut créer de l’inquiétude et gêner la communication. Il suscite toutefois moins d’attente envers une source précise que le fait de l’entendre avant de la montrer.",
              "pt": "Um ambiente sonoro mais denso pode criar inquietação e dificultar a comunicação. Contudo, gera menos expectativa em relação a uma fonte específica do que ouvi-la antes de a revelar."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Signal the impending threat with a musical theme before any environmental sound is heard.",
              "nb": "Varsle trusselen med et musikalsk tema før noen miljølyd høres.",
              "fr": "Annoncez la menace par un thème musical avant tout son d’ambiance.",
              "pt": "Anuncie a ameaça com um tema musical antes de qualquer som ambiente."
            },
            "consequence": {
              "en": "A musical warning can build suspense, but it does not locate a physical threat within the story's unseen space.",
              "nb": "Et musikalsk varsel kan bygge spenning, men plasserer ikke en fysisk trussel i fortellingens usynlige rom.",
              "fr": "Un avertissement musical crée du suspense sans situer une menace physique dans l’espace invisible du récit.",
              "pt": "Um aviso musical cria suspense sem situar uma ameaça física no espaço invisível da narrativa."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build suspense with an unseen helicopter sound before a visual reveal.",
              "nb": "Bygg spenning med lyden av et usett helikopter før det avsløres visuelt.",
              "fr": "Créer le suspense avec le bruit d’un hélicoptère invisible avant sa révélation.",
              "pt": "Criar suspense com o som de um helicóptero invisível antes da revelação visual."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three sailors in Svalbard become caught in a Cold War crisis. Offscreen sound extends the space beyond the frame and allows viewers to infer danger before seeing its source. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise. Lyd utenfor bildet utvider rommet og lar publikum ane fare før kilden blir synlig. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide. Le son hors champ étend l’espace et permet au spectateur de pressentir le danger avant d’en voir la source. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria. O som fora de campo amplia o espaço e permite ao espectador pressentir perigo antes de ver a fonte. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_orions_belt_1985-research",
        "area": "research",
        "prompt": {
          "en": "What preparation keeps the thriller's fictional conflict distinct from the historical Cold War context?",
          "nb": "Hvilket forarbeid holder thrillerens fiktive konflikt atskilt fra den historiske kaldkrigskonteksten?",
          "fr": "Quelle préparation distingue le conflit fictif du thriller du contexte historique de la guerre froide ?",
          "pt": "Que preparação distingue o conflito ficcional do thriller do contexto histórico da Guerra Fria?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Focus exclusively on filming locations, leaving the historical geopolitical context unexamined.",
              "nb": "Undersøk bare innspillingsstedene, uten å undersøke den historiske storpolitiske konteksten.",
              "fr": "Concentrez la recherche sur les lieux de tournage sans étudier le contexte géopolitique historique.",
              "pt": "Concentre a pesquisa nos locais de rodagem sem estudar o contexto geopolítico histórico."
            },
            "consequence": {
              "en": "Location research supports geography but leaves the plausibility of the political conflict unexplored.",
              "nb": "Stedsresearch støtter geografien, men lar den politiske konfliktens troverdighet stå uundersøkt.",
              "fr": "La recherche de lieux soutient la géographie mais laisse inexplorée la vraisemblance du conflit politique.",
              "pt": "A pesquisa de locais apoia a geografia mas deixa por explorar a plausibilidade do conflito político."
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
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Cite the thriller itself as proof of its fictional events.",
              "nb": "Bruk thrilleren selv som bevis for de fiktive hendelsene.",
              "fr": "Citer le thriller comme preuve de ses événements fictifs.",
              "pt": "Citar o thriller como prova dos seus acontecimentos fictícios."
            },
            "consequence": {
              "en": "The thriller is fiction, so citing its invented plot as historical proof is circular reasoning.",
              "nb": "Thrilleren er fiksjon, så å bruke dens oppdiktede plott som historisk bevis er sirkelargumentasjon.",
              "fr": "Le thriller est fictif : citer son intrigue inventée comme preuve historique est un raisonnement circulaire.",
              "pt": "O thriller é ficcional: citar o enredo inventado como prova histórica é raciocínio circular."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Three sailors in Svalbard become caught in a Cold War crisis. Contextual research can explain why the conflict is plausible without treating fictional episodes as historical evidence. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Tre sjøfolk på Svalbard blir fanget i en kaldkrigskrise. Kontekstuell research kan forklare hvorfor konflikten virker troverdig uten å bruke fiktive episoder som historiske bevis. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Trois marins au Svalbard se retrouvent pris dans une crise de la guerre froide. La recherche contextuelle peut expliquer la vraisemblance du conflit sans traiter les épisodes fictifs comme des preuves historiques. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Três marinheiros em Svalbard envolvem-se numa crise da Guerra Fria. A pesquisa contextual explica a plausibilidade do conflito sem tratar episódios ficcionais como provas históricas. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Veiviseren",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Veiviseren"
      }
    ],
    "questions": [
      {
        "id": "scenario_pathfinder_1987-research",
        "area": "research",
        "prompt": {
          "en": "What preparation respects the Sámi oral tradition and language when developing a new screen adaptation?",
          "nb": "Hvilket forarbeid ivaretar samisk muntlig tradisjon og språk ved utvikling av en ny filmatisering?",
          "fr": "Quelle préparation respecte la tradition orale et la langue samies lors d’une nouvelle adaptation ?",
          "pt": "Que preparação respeita a tradição oral e a língua sámi ao desenvolver uma nova adaptação?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Base cultural interpretation solely on translated adventure-film summaries.",
              "nb": "Bygg kulturtolkningen utelukkende på oversatte handlingsreferater fra eventyrfilm.",
              "fr": "Fondez l’interprétation culturelle uniquement sur des résumés traduits de films d’aventure.",
              "pt": "Baseie a interpretação cultural apenas em resumos traduzidos de filmes de aventura."
            },
            "consequence": {
              "en": "Translated summaries cannot provide the linguistic and cultural context needed for informed adaptation choices.",
              "nb": "Oversatte sammendrag gir ikke språk- og kulturkonteksten som trengs for informerte filmatiseringsvalg.",
              "fr": "Les résumés traduits ne fournissent pas le contexte linguistique et culturel nécessaire aux choix d’adaptation.",
              "pt": "Resumos traduzidos não fornecem o contexto linguístico e cultural necessário às escolhas de adaptação."
            }
          },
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
            },
            "consequence": {
              "en": "Generic adventure conventions can flatten cultural specificity and displace the knowledge of Sámi collaborators.",
              "nb": "Generelle eventyrkonvensjoner kan flate ut kulturspesifisitet og fortrenge samiske samarbeidspartneres kunnskap.",
              "fr": "Les conventions d’aventure génériques peuvent aplatir la spécificité culturelle et évincer le savoir des collaborateurs samis.",
              "pt": "Convenções genéricas de aventura podem reduzir a especificidade cultural e afastar o conhecimento de colaboradores sámi."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nils Gaup's film tells Aigin's story in Northern Sámi. Cultural and linguistic collaboration makes specific meanings available and challenges assumptions drawn from generic adventure stories. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Nils Gaups film forteller Aigins historie på nordsamisk. Samarbeid med kultur- og språkkompetanse gir tilgang til særegne betydninger og utfordrer antakelser fra generelle eventyrfortellinger. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord. La collaboration culturelle et linguistique donne accès aux significations spécifiques et remet en cause les présupposés des récits d’aventure génériques. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte. A colaboração cultural e linguística revela sentidos específicos e questiona pressupostos de narrativas genéricas de aventura. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_pathfinder_1987-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the winter landscape be filmed as a space Aigin must understand and navigate?",
          "nb": "Hvordan kan vinterlandskapet filmes som et rom Aigin må forstå og orientere seg i?",
          "fr": "Comment filmer le paysage hivernal comme un espace qu’Aigin doit comprendre et parcourir ?",
          "pt": "Como filmar a paisagem de inverno como um espaço que Aigin precisa de compreender e percorrer?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Make the winter landscape readable from Aigin's perspective.",
              "nb": "Gjør vinterlandskapet lesbart fra Aigins perspektiv.",
              "fr": "Rendre le paysage hivernal lisible du point de vue d’Aigin.",
              "pt": "Tornar a paisagem de inverno legível do ponto de vista de Aigin."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Favor distant landscape panoramas even when Aigin's immediate orientation is the dramatic concern.",
              "nb": "Prioriter fjerne landskapspanoramaer også når Aigins orientering er det dramatiske poenget.",
              "fr": "Privilégiez les panoramas lointains même quand l’orientation immédiate d’Aigin est l’enjeu dramatique.",
              "pt": "Privilegie panoramas distantes mesmo quando a orientação imediata de Aigin é a questão dramática."
            },
            "consequence": {
              "en": "Panoramas communicate scale but do not alone explain what Aigin can see or how he interprets the terrain.",
              "nb": "Panoramaer formidler skala, men forklarer ikke alene hva Aigin ser eller hvordan han tolker terrenget.",
              "fr": "Les panoramas communiquent l’échelle sans expliquer seuls ce qu’Aigin voit ni comment il interprète le terrain.",
              "pt": "Panoramas comunicam escala mas não explicam por si só o que Aigin vê nem como interpreta o terreno."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use long wide shots of Aigin moving through the landscape, gradually revealing direction and distance.",
              "nb": "Bruk lange totalbilder der Aigin beveger seg gjennom landskapet, og la retning og avstand avtegne seg gradvis.",
              "fr": "Utilisez de longs plans larges d’Aigin traversant le paysage, révélant progressivement la direction et la distance.",
              "pt": "Use planos gerais longos de Aigin a atravessar a paisagem, revelando progressivamente a direção e a distância."
            },
            "consequence": {
              "en": "Wide shots can show the terrain's scale and the character's embodied knowledge without explanation. When a key decision depends on a small detail, eyelines and closer framing can clarify the connection.",
              "nb": "Totalbilder kan vise terrengets skala og figurens kroppslige kunnskap uten forklaring. Når et avgjørende valg avhenger av en liten detalj, kan blikkretning og nærmere utsnitt gjøre sammenhengen mer lesbar.",
              "fr": "Les plans larges peuvent montrer l’échelle du terrain et le savoir corporel du personnage sans explication. Lorsqu’une décision dépend d’un détail, les regards et des cadrages plus rapprochés peuvent clarifier le lien.",
              "pt": "Os planos gerais podem mostrar a escala do terreno e o conhecimento corporal da personagem sem explicação. Quando uma decisão depende de um pormenor, os olhares e enquadramentos mais próximos podem esclarecer a ligação."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nils Gaup's film tells Aigin's story in Northern Sámi. Connecting viewpoint, terrain and movement lets the viewer understand the character's decisions rather than admire a detached panorama. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Nils Gaups film forteller Aigins historie på nordsamisk. Sammenheng mellom blikk, terreng og bevegelse lar seeren forstå figurens valg fremfor bare å beundre et løsrevet panorama. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord. Relier regard, terrain et mouvement aide à comprendre les décisions du personnage plutôt qu’à admirer un panorama détaché. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte. Relacionar olhar, terreno e movimento permite compreender as decisões da personagem em vez de admirar um panorama isolado. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_pathfinder_1987-sound",
        "area": "sound",
        "prompt": {
          "en": "Which sound approach preserves the cultural and dramatic significance of Northern Sámi speech?",
          "nb": "Hvilken lydtilnærming bevarer den kulturelle og dramatiske betydningen av nordsamisk tale?",
          "fr": "Quelle approche sonore préserve la signification culturelle et dramatique de la parole en sami du Nord ?",
          "pt": "Que abordagem sonora preserva o significado cultural e dramático da fala em sámi do norte?"
        },
        "options": [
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
            "id": "alternative-b",
            "label": {
              "en": "Choose a familiar adventure score first and fit the spoken-language rhythm around it.",
              "nb": "Velg et kjent eventyrfilmpartitur først, og tilpass talens rytme til musikken.",
              "fr": "Choisissez d’abord une musique d’aventure familière, puis adaptez le rythme des paroles à celle-ci.",
              "pt": "Escolha primeiro uma música de aventura familiar e adapte o ritmo da fala a ela."
            },
            "consequence": {
              "en": "An unrelated score can dictate pacing before the speech rhythms and musical context are understood.",
              "nb": "Et uvedkommende partitur kan bestemme tempoet før talerytmene og musikkens kontekst er forstått.",
              "fr": "Une partition étrangère peut imposer le rythme avant que la parole et le contexte musical soient compris.",
              "pt": "Uma partitura alheia pode impor o ritmo antes de se compreender a fala e o contexto musical."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Preserve Northern Sámi dialogue and try a sparse instrumental score developed with Sámi specialists.",
              "nb": "Bevar nordsamisk dialog, og prøv et sparsomt instrumentalt partitur utviklet i samarbeid med samiske fagpersoner.",
              "fr": "Préservez les dialogues en same du Nord et essayez une musique instrumentale discrète élaborée avec des spécialistes sames.",
              "pt": "Preserve o diálogo em sámi setentrional e experimente uma banda sonora instrumental discreta desenvolvida com especialistas sámi."
            },
            "consequence": {
              "en": "A sparse score can provide dramatic continuity without overpowering dialogue. Collaboration must also clarify music's cultural significance and when the absence of music better respects speech rhythm.",
              "nb": "Et sparsomt partitur kan gi dramaturgisk sammenheng uten å overstyre dialogen. Samarbeidet må også avklare musikkens kulturelle betydning og når fravær av musikk bedre ivaretar talens rytme.",
              "fr": "Une musique discrète peut assurer la continuité dramatique sans dominer les dialogues. La collaboration doit aussi éclairer sa signification culturelle et les moments où son absence respecte mieux le rythme de la parole.",
              "pt": "Uma música discreta pode garantir continuidade dramática sem dominar o diálogo. A colaboração deve também esclarecer o significado cultural da música e os momentos em que a sua ausência respeita melhor o ritmo da fala."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Nils Gaup's film tells Aigin's story in Northern Sámi. Speech rhythm and culturally informed music choices should shape the soundtrack rather than being forced into an unrelated score. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Nils Gaups film forteller Aigins historie på nordsamisk. Talerytme og kulturelt begrunnede musikkvalg bør forme lydsporet fremfor å presses inn i et uvedkommende partitur. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Le film de Nils Gaup raconte l’histoire d’Aigin en sámi du Nord. Le rythme de la parole et des choix musicaux culturellement informés doivent façonner la bande sonore plutôt que subir une partition étrangère. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "O filme de Nils Gaup conta a história de Aigin em sámi do norte. O ritmo da fala e escolhas musicais culturalmente informadas devem moldar a banda sonora em vez de se submeterem a uma partitura alheia. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Døden på Oslo S",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/D%C3%B8den_p%C3%A5_Oslo_S"
      }
    ],
    "questions": [
      {
        "id": "scenario_death_at_oslo_central_1990-camera",
        "area": "camera",
        "prompt": {
          "en": "How can a location plan make Oslo recognizable through the young characters' everyday movements?",
          "nb": "Hvordan kan en opptaksstedsplan gjøre Oslo gjenkjennelig gjennom ungdommenes hverdagslige ferdsel?",
          "fr": "Comment un plan de lieux peut-il rendre Oslo reconnaissable à travers les déplacements quotidiens des jeunes ?",
          "pt": "Como pode um plano de locais tornar Oslo reconhecível através das deslocações quotidianas dos jovens?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Map the city's spaces from the young characters' point of view.",
              "nb": "Kartlegg byrommene fra ungdommenes perspektiv.",
              "fr": "Cartographier les espaces urbains du point de vue des jeunes personnages.",
              "pt": "Mapear os espaços urbanos do ponto de vista das personagens jovens."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Map the city from an adult investigator's viewpoint instead of the teenagers' routes.",
              "nb": "Kartlegg byen fra en voksen etterforskers synsvinkel fremfor ungdommenes ferdselsveier.",
              "fr": "Cartographiez la ville du point de vue d’un enquêteur adulte plutôt que des trajets des adolescents.",
              "pt": "Mapeie a cidade do ponto de vista de um investigador adulto e não dos trajetos dos adolescentes."
            },
            "consequence": {
              "en": "An adult investigator's map may clarify the case but shifts spatial authority away from the young characters.",
              "nb": "En voksen etterforskers kart kan avklare saken, men flytter romlig autoritet bort fra de unge figurene.",
              "fr": "La carte d’un enquêteur adulte peut clarifier l’affaire mais déplace l’autorité spatiale hors des jeunes personnages.",
              "pt": "O mapa de um investigador adulto pode clarificar o caso mas desloca a autoridade espacial das personagens jovens."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use recognizable landmarks as transitions between intimate scenes of the young characters' encounters.",
              "nb": "Bruk gjenkjennelige landemerker som overganger mellom nærgående scener fra ungdommenes møter.",
              "fr": "Utilisez des lieux emblématiques comme transitions entre des scènes intimes des rencontres des jeunes personnages.",
              "pt": "Use locais emblemáticos como transições entre cenas íntimas dos encontros das personagens jovens."
            },
            "consequence": {
              "en": "Landmarks can orient audiences and establish a clear Oslo identity. A route that also follows the young characters' own choices of movement offers greater insight into the city as a social space.",
              "nb": "Landemerker kan orientere publikum og etablere en tydelig Oslo-identitet. En rute som også følger ungdommenes egne veivalg, gir bedre innsikt i hvordan byen oppleves som sosialt rom.",
              "fr": "Les lieux emblématiques peuvent orienter le public et donner une identité claire à Oslo. Un itinéraire qui suit aussi les déplacements choisis par les jeunes permet de mieux comprendre la ville comme espace social.",
              "pt": "Os locais emblemáticos podem orientar o público e estabelecer uma identidade clara de Oslo. Um percurso que siga também as escolhas de deslocação dos jovens permite compreender melhor a cidade como espaço social."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo. Choosing routes and viewpoints tied to the teenagers' experience makes urban space part of their social world, rather than an adult map. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo. Ruter og synsvinkler knyttet til ungdommenes erfaring gjør byrommet til en del av deres sosiale verden, fremfor et voksenkart. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo. Des trajets et points de vue liés à l’expérience des adolescents intègrent la ville à leur monde social plutôt qu’à une carte d’adulte. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo. Percursos e pontos de vista ligados à experiência dos adolescentes integram a cidade no seu mundo social em vez de num mapa adulto. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_death_at_oslo_central_1990-editing",
        "area": "editing",
        "prompt": {
          "en": "How can the investigation stay suspenseful while the friendship and responsibility develop?",
          "nb": "Hvordan kan etterforskningen bevare spenningen samtidig som vennskap og ansvar utvikles?",
          "fr": "Comment maintenir le suspense de l’enquête tout en développant l’amitié et la responsabilité ?",
          "pt": "Como manter o suspense da investigação enquanto se desenvolvem a amizade e a responsabilidade?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Compress the investigation into one uninterrupted suspense sequence before developing the friendship.",
              "nb": "Komprimer etterforskningen til én sammenhengende spenningssekvens før vennskapet utvikles.",
              "fr": "Condensez l’enquête en une séquence de suspense continue avant de développer l’amitié.",
              "pt": "Comprima a investigação numa sequência contínua de suspense antes de desenvolver a amizade."
            },
            "consequence": {
              "en": "A separate suspense block may sustain momentum but postpones the friendship that gives discoveries personal meaning.",
              "nb": "En separat spenningsblokk kan holde tempoet oppe, men utsetter vennskapet som gir oppdagelsene personlig mening.",
              "fr": "Un bloc de suspense séparé maintient le rythme mais retarde l’amitié qui donne un sens personnel aux découvertes.",
              "pt": "Um bloco separado de suspense mantém o ritmo mas adia a amizade que dá sentido pessoal às descobertas."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let the mystery propel each sequence, reserving longer conversations about friendship for quiet interludes.",
              "nb": "La mysteriet drive hver sekvens framover, men samle de lengre vennskapssamtalene i rolige mellomspill.",
              "fr": "Laissez le mystère faire avancer chaque séquence et réservez les conversations plus longues sur l’amitié à des interludes calmes.",
              "pt": "Deixe o mistério impulsionar cada sequência e reserve as conversas mais longas sobre amizade para interlúdios tranquilos."
            },
            "consequence": {
              "en": "Quiet interludes can deepen characterization and create rhythmic contrast. If relational consequences are deferred to these interludes, discoveries in the mystery may lose some of their immediate personal significance.",
              "nb": "Rolige mellomspill kan gi karakterene dybde og skape rytmisk kontrast. Hvis relasjonelle konsekvenser utsettes til mellomspillene, kan oppdagelsene i mysteriet miste noe av sin umiddelbare personlige betydning.",
              "fr": "Les interludes peuvent approfondir les personnages et créer un contraste rythmique. Si les conséquences relationnelles y sont reportées, les découvertes de l’enquête risquent de perdre une partie de leur portée personnelle immédiate.",
              "pt": "Os interlúdios podem aprofundar as personagens e criar contraste rítmico. Se as consequências nas relações forem adiadas para esses momentos, as descobertas do mistério podem perder parte da sua importância pessoal imediata."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo. Interleaving discoveries with relational consequences makes each plot advance matter to the characters; isolated suspense can weaken that connection. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo. Veksling mellom oppdagelser og relasjonelle konsekvenser gjør hver utvikling i plottet viktig for figurene; isolert spenning kan svekke forbindelsen. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo. Alterner découvertes et conséquences relationnelles donne du poids aux avancées de l’intrigue ; un suspense isolé peut affaiblir ce lien. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo. Alternar descobertas e consequências relacionais dá peso aos avanços do enredo; suspense isolado pode enfraquecer essa ligação. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
        },
        "sourceIds": [
          "catalogue"
        ]
      },
      {
        "id": "scenario_death_at_oslo_central_1990-research",
        "area": "research",
        "prompt": {
          "en": "What adaptation research balances the novel's plot with responsible portrayal of vulnerable teenagers?",
          "nb": "Hvilket filmatiseringsarbeid balanserer romanens handling med ansvarlig framstilling av utsatte ungdommer?",
          "fr": "Quelle recherche d’adaptation équilibre l’intrigue du roman et une représentation responsable des adolescents vulnérables ?",
          "pt": "Que pesquisa de adaptação equilibra o enredo do romance com uma representação responsável de adolescentes vulneráveis?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Limit adaptation research to plot changes and omit the depiction of vulnerable youth.",
              "nb": "Begrens filmatiseringsarbeidet til endringer i plottet og utelat framstillingen av utsatt ungdom.",
              "fr": "Limitez la recherche d’adaptation aux changements d’intrigue sans examiner la représentation des jeunes vulnérables.",
              "pt": "Limite a pesquisa da adaptação às alterações do enredo sem analisar a representação dos jovens vulneráveis."
            },
            "consequence": {
              "en": "Plot comparison alone can identify structural changes without identifying harmful assumptions in characterization.",
              "nb": "Plottsammenligning alene kan avdekke strukturendringer uten å identifisere skadelige antakelser i personframstillingen.",
              "fr": "Comparer seulement les intrigues révèle des changements structurels sans repérer les présupposés nuisibles dans les personnages.",
              "pt": "Comparar só enredos revela mudanças estruturais sem identificar pressupostos nocivos na caracterização."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume fictional characters represent all young people in Oslo.",
              "nb": "Anta at fiktive personer representerer all ungdom i Oslo.",
              "fr": "Supposer que les personnages fictifs représentent tous les jeunes d’Oslo.",
              "pt": "Supor que as personagens fictícias representam todos os jovens de Oslo."
            },
            "consequence": {
              "en": "Generalizing from fictional teenagers to an entire city population produces an unsupported stereotype.",
              "nb": "Å generalisere fra fiktive ungdommer til hele byens ungdomsbefolkning skaper en ubegrunnet stereotypi.",
              "fr": "Généraliser à partir d’adolescents fictifs à toute la jeunesse urbaine produit un stéréotype sans fondement.",
              "pt": "Generalizar de adolescentes ficcionais para toda a juventude urbana cria um estereótipo sem fundamento."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare the novel and adaptation and plan respectful portrayal of vulnerable youth.",
              "nb": "Sammenlign roman og filmatisering og planlegg respektfull framstilling av utsatt ungdom.",
              "fr": "Comparer roman et adaptation et prévoir une représentation respectueuse des jeunes vulnérables.",
              "pt": "Comparar romance e adaptação e planear representação respeitosa dos jovens vulneráveis."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Eva Isaksen adapts the Pelle and Proffen novel about friendship and vulnerable young people in Oslo. Comparing source and adaptation while considering representation helps distinguish dramatic compression from stereotypes about real young people. This is an original proposed exercise, not a claim about the historical crew's exact methods.",
          "nb": "Eva Isaksen filmatiserer Pelle og Proffen-romanen om vennskap og utsatte ungdommer i Oslo. Sammenligning av forelegg og film, kombinert med vurdering av framstillingen, skiller dramatisk komprimering fra stereotypier om virkelige ungdommer. Dette er en egen foreslått øvelse, ikke en påstand om filmstabens eksakte arbeidsmetoder.",
          "fr": "Eva Isaksen adapte le roman de Pelle et Proffen sur l’amitié et les jeunes vulnérables à Oslo. Comparer le texte et l’adaptation tout en examinant la représentation distingue compression dramatique et stéréotypes sur les jeunes réels. Il s’agit d’un exercice original proposé, non d’une affirmation sur les méthodes exactes de l’équipe historique.",
          "pt": "Eva Isaksen adapta o romance de Pelle e Proffen sobre amizade e jovens vulneráveis em Oslo. Comparar texto e adaptação, analisando a representação, distingue compressão dramática de estereótipos sobre jovens reais. Trata-se de um exercício original proposto, não de uma afirmação sobre os métodos exatos da equipa histórica."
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
      },
      {
        "id": "context2",
        "title": "Laila (1929) – Progressive Silent Film List",
        "publisher": "Silent Era",
        "url": "https://www.silentera.com/PSFL/data/L/Laila1929.html"
      }
    ],
    "questions": [
      {
        "id": "scenario_laila_1929-camera",
        "area": "camera",
        "prompt": {
          "en": "How could a silent-film scene communicate separation without recorded dialogue?",
          "nb": "Hvordan kan en stumfilmscene formidle adskillelse uten innspilt dialog?",
          "fr": "Comment une scène muette peut-elle exprimer une séparation sans dialogue enregistré ?",
          "pt": "Como pode uma cena muda comunicar uma separação sem diálogo gravado?"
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
              "en": "Use graphic contrast between two separated spaces, with the same object as a visual link.",
              "nb": "Bruk grafisk kontrast mellom to adskilte rom, med samme gjenstand som visuelt bindeledd.",
              "fr": "Utilisez un contraste graphique entre deux espaces séparés, avec un même objet comme lien visuel.",
              "pt": "Use um contraste gráfico entre dois espaços separados, com o mesmo objeto como ligação visual."
            },
            "consequence": {
              "en": "A recurring object can create a poetic connection between locations. If gestures and glances receive less attention, viewers may understand the spatial link more readily than the characters' emotional reactions.",
              "nb": "En gjentatt gjenstand kan skape en poetisk forbindelse mellom stedene. Dersom gestene og blikkene får mindre plass, kan seeren lettere forstå forbindelsen mellom rommene enn personenes følelsesmessige reaksjoner.",
              "fr": "Un objet récurrent peut créer un lien poétique entre les lieux. Si les gestes et les regards occupent moins de place, le public risque de mieux comprendre le lien spatial que les réactions émotionnelles des personnages.",
              "pt": "Um objeto recorrente pode criar uma ligação poética entre os locais. Se os gestos e os olhares receberem menos atenção, o público poderá compreender melhor a ligação espacial do que as reações emocionais das personagens."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Rely chiefly on explanatory intertitles, with gestures and eyelines serving as incidental illustration.",
              "nb": "Stol hovedsakelig på forklarende mellomtekster, med gester og blikk som tilfeldig illustrasjon.",
              "fr": "Appuyez-vous surtout sur les intertitres explicatifs, les gestes et les regards servant d’illustration secondaire.",
              "pt": "Apoie-se sobretudo em intertítulos explicativos, usando gestos e olhares como ilustração secundária."
            },
            "consequence": {
              "en": "Intertitles can orient viewers, but overuse makes the performers' expressive gestures unnecessary.",
              "nb": "Mellomtekster kan orientere seeren, men overdreven bruk gjør skuespillernes uttrykksfulle gester overflødige.",
              "fr": "Les intertitres orientent, mais leur excès rend superflus les gestes expressifs.",
              "pt": "Intertítulos orientam, mas o excesso torna supérfluos os gestos expressivos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge. Gesture and eyeline carry emotional and spatial information through the image; explanatory intertitles alone reduce the expressive work of the performers. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge. Gester og blikkretning bærer følelsesmessig og romlig informasjon i bildet; forklarende mellomtekster alene reduserer skuespillernes uttrykksarbeid. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge. Les gestes et les regards transmettent des informations émotionnelles et spatiales par l’image ; les intertitres seuls réduisent le rôle expressif des interprètes. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge. Gestos e olhares transmitem informação emocional e espacial pela imagem; os intertítulos isolados reduzem o papel expressivo dos intérpretes. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_laila_1929-editing",
        "area": "editing",
        "prompt": {
          "en": "How can a silent-film montage make the wedding and the delayed arrival feel connected in time?",
          "nb": "Hvordan kan en stumfilmmontasje knytte bryllupet og den forsinkede ankomsten sammen i tid?",
          "fr": "Comment un montage muet peut-il relier temporellement le mariage et l’arrivée tardive ?",
          "pt": "Como pode uma montagem muda ligar temporalmente o casamento e a chegada tardia?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Finish the wedding episode before revealing the delayed arrival in a separate chapter.",
              "nb": "Avslutt bryllupsepisoden før den forsinkede ankomsten avsløres i et eget kapittel.",
              "fr": "Terminez l’épisode du mariage avant de révéler l’arrivée tardive dans un chapitre distinct.",
              "pt": "Termine o episódio do casamento antes de revelar a chegada tardia num capítulo separado."
            },
            "consequence": {
              "en": "Separate chapters clarify individual events but sacrifice the anticipation created by alternating between them.",
              "nb": "Separate kapitler tydeliggjør enkelthendelsene, men ofrer forventningen som veksling skaper.",
              "fr": "Des chapitres distincts clarifient les événements mais sacrifient l’attente créée par l’alternance.",
              "pt": "Capítulos distintos clarificam acontecimentos mas sacrificam a expectativa criada pela alternância."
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
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Connect the wedding and journey through graphic similarities between shots without cutting frequently between locations.",
              "nb": "Knytt bryllupet og reisen sammen med grafiske likheter mellom bilder, uten å klippe ofte mellom stedene.",
              "fr": "Reliez le mariage et le voyage par des similitudes graphiques entre les plans, sans alterner fréquemment les lieux.",
              "pt": "Ligue o casamento e a viagem através de semelhanças gráficas entre planos, sem alternar frequentemente os locais."
            },
            "consequence": {
              "en": "Graphic connections can create lyrical transitions and thematic coherence. Fewer alternations make it harder to build simultaneous anticipation about whether the arrival will happen in time.",
              "nb": "Grafiske forbindelser kan gi en lyrisk overgang og tematisk sammenheng. Færre vekslinger gjør det vanskeligere å bygge den samtidige forventningen om hvorvidt ankomsten skjer i tide.",
              "fr": "Les liens graphiques peuvent créer des transitions lyriques et une cohérence thématique. Des alternances moins fréquentes rendent plus difficile la construction d’une attente simultanée concernant l’arrivée à temps.",
              "pt": "As ligações gráficas podem criar transições líricas e coerência temática. Menos alternâncias dificultam a construção da expectativa simultânea sobre a chegada a tempo."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge. Alternating the events with legible locations creates anticipation; finishing one before introducing the other sacrifices the tension of simultaneity. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge. Veksling mellom hendelsene med tydelige steder skaper forventning; å avslutte den ene før den andre introduseres fjerner samtidighetens spenning. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge. Alterner les événements avec des lieux lisibles crée une attente ; achever l’un avant l’autre sacrifie la tension de la simultanéité. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge. Alternar os acontecimentos com locais reconhecíveis cria expectativa; terminar um antes do outro perde a tensão da simultaneidade. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_laila_1929-research",
        "area": "research",
        "prompt": {
          "en": "How should a new adaptation investigate the historical representation of Sámi communities in Friis's story?",
          "nb": "Hvordan bør en ny filmatisering undersøke den historiske framstillingen av samiske samfunn i Friis’ fortelling?",
          "fr": "Comment une nouvelle adaptation devrait-elle étudier la représentation historique des communautés samies dans le récit de Friis ?",
          "pt": "Como deve uma nova adaptação investigar a representação histórica das comunidades sámi na narrativa de Friis?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Compare only versions of the literary adaptation, without consulting Sámi perspectives.",
              "nb": "Sammenlign bare ulike filmatiseringer av forelegget, uten å oppsøke samiske perspektiver.",
              "fr": "Comparez uniquement les adaptations du texte, sans consulter les perspectives samies.",
              "pt": "Compare apenas adaptações do texto, sem consultar perspetivas sámi."
            },
            "consequence": {
              "en": "Comparing adaptations can illuminate cinematic choices but omits knowledge from the people being represented.",
              "nb": "Sammenligning av filmatiseringer kan belyse filmgrep, men utelater kunnskap fra menneskene som framstilles.",
              "fr": "Comparer les adaptations éclaire les choix filmiques mais omet le savoir des personnes représentées.",
              "pt": "Comparar adaptações esclarece escolhas cinematográficas mas omite o conhecimento das pessoas representadas."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the melodrama as neutral ethnographic evidence.",
              "nb": "Behandle melodramaet som nøytral etnografisk dokumentasjon.",
              "fr": "Traiter le mélodrame comme preuve ethnographique neutre.",
              "pt": "Tratar o melodrama como prova etnográfica neutra."
            },
            "consequence": {
              "en": "Melodrama selects and transforms social reality; it cannot be treated as neutral ethnographic evidence.",
              "nb": "Melodrama velger ut og omformer sosial virkelighet; det kan ikke behandles som nøytralt etnografisk belegg.",
              "fr": "Le mélodrame sélectionne et transforme la réalité sociale ; il ne constitue pas une preuve ethnographique neutre.",
              "pt": "O melodrama seleciona e transforma a realidade social; não constitui prova etnográfica neutra."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "A silent adaptation of J. A. Friis, photographed by Valdemar Christensen and Allan Lynge. Comparing literary representation with Sámi historical perspectives exposes the difference between a melodramatic convention and the lived experiences of a community. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Stumfilm etter J. A. Friis, med foto av Valdemar Christensen og Allan Lynge. Sammenligning av litterær framstilling og samiske historiske perspektiver synliggjør forskjellen mellom melodramatiske konvensjoner og levde erfaringer. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Adaptation muette de J. A. Friis, photographiée par Valdemar Christensen et Allan Lynge. Comparer la représentation littéraire aux perspectives historiques samies distingue les conventions mélodramatiques des expériences vécues. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Adaptação muda de J. A. Friis, fotografada por Valdemar Christensen e Allan Lynge. Comparar a representação literária com perspetivas históricas sámi distingue convenções melodramáticas de experiências vividas. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Døden er et kjærtegn – Norsk filmografi",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=791455"
      }
    ],
    "questions": [
      {
        "id": "scenario_death_is_a_caress_1949-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the mechanic's workplace and the wealthy home reveal the class difference within the relationship?",
          "nb": "Hvordan kan mekanikerens arbeidsplass og det velstående hjemmet vise klasseforskjellen i forholdet?",
          "fr": "Comment l’atelier du mécanicien et la demeure aisée peuvent-ils révéler la différence de classe au sein de la relation ?",
          "pt": "Como podem a oficina do mecânico e a casa abastada revelar a diferença de classe na relação?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Photograph both spaces primarily as romantic interiors, minimizing the contrast in material surroundings.",
              "nb": "Fotografer begge miljøer først og fremst som romantiske interiører, med liten materiell kontrast.",
              "fr": "Filmez les deux lieux surtout comme des intérieurs romantiques, en atténuant leurs différences matérielles.",
              "pt": "Fotografe ambos os espaços como interiores românticos, atenuando o contraste material."
            },
            "consequence": {
              "en": "A shared romantic treatment creates visual unity but underplays the characters' different access to resources and space.",
              "nb": "Et felles romantisk bildeuttrykk skaper visuell enhet, men underbetoner figurenes ulike tilgang til ressurser og rom.",
              "fr": "Un traitement romantique commun unifie l’image mais atténue les différences d’accès aux ressources et à l’espace.",
              "pt": "Um tratamento romântico comum unifica a imagem mas atenua as diferenças de acesso a recursos e espaço."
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
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Give the workshop and home a shared noir lighting style, but vary props and the characters’ access to rooms.",
              "nb": "Gi verkstedet og hjemmet en felles noir-belysning, men varier rekvisittene og personenes tilgang til rommene.",
              "fr": "Donnez à l’atelier et au domicile un éclairage noir commun, mais variez les accessoires et l’accès des personnages aux pièces.",
              "pt": "Dê à oficina e à casa uma iluminação noir comum, mas varie os adereços e o acesso das personagens aos espaços."
            },
            "consequence": {
              "en": "A shared lighting style can suggest that both settings belong to the same destructive relationship. Class difference becomes less immediately apparent if contrasts in materials and space are also subdued.",
              "nb": "En felles lysstil kan understreke at begge miljøer inngår i samme destruktive forhold. Klasseskillet blir mindre umiddelbart dersom forskjeller i materialer og rom også tones ned.",
              "fr": "Un éclairage commun peut souligner que les deux milieux appartiennent à la même relation destructrice. La différence de classe devient moins immédiatement perceptible si les contrastes de matériaux et d’espace sont également atténués.",
              "pt": "Uma iluminação comum pode sugerir que ambos os ambientes fazem parte da mesma relação destrutiva. A diferença de classe torna-se menos imediata se os contrastes de materiais e espaço também forem atenuados."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship. Contrasting materials, space and access makes social inequality perceptible; treating both locations as equally romantic conceals that dimension. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold. Kontrast i materialer, rom og tilgang gjør sosial ulikhet merkbar; å behandle begge steder som like romantiske skjuler denne dimensjonen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice. Contraster matériaux, espace et accès rend l’inégalité sociale perceptible ; traiter les deux lieux comme également romantiques masque cette dimension. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva. Contrastar materiais, espaço e acesso torna a desigualdade social percetível; tratar ambos os locais como igualmente românticos oculta essa dimensão. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_death_is_a_caress_1949-editing",
        "area": "editing",
        "prompt": {
          "en": "Which narrative arrangement lets a destructive relationship undermine its own initial romantic promise?",
          "nb": "Hvilken fortellerstruktur lar et destruktivt forhold undergrave sitt eget innledende romantiske løfte?",
          "fr": "Quelle construction narrative permet à une relation destructrice de défaire sa promesse romantique initiale ?",
          "pt": "Que construção narrativa permite que uma relação destrutiva desfaça a sua promessa romântica inicial?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Open after the relationship has collapsed and reconstruct the romantic encounters through a series of flashbacks.",
              "nb": "Åpne etter forholdets sammenbrudd og rekonstruer de romantiske møtene i en serie tilbakeblikk.",
              "fr": "Commencez après l’effondrement de la relation et reconstituez les rencontres amoureuses par une série de retours en arrière.",
              "pt": "Comece após o colapso da relação e reconstrua os encontros românticos através de uma série de retrospetivas."
            },
            "consequence": {
              "en": "A framing narrative can give early romantic images a tragic double meaning. With the outcome known from the start, there is less opportunity to examine how each decision gradually changes expectations about the relationship.",
              "nb": "En rammefortelling kan gi tidlige romantiske bilder en tragisk dobbeltbetydning. Når utfallet er kjent fra starten, får eleven mindre anledning til å undersøke hvordan hvert valg gradvis forandrer forventningen om forholdet.",
              "fr": "Un récit-cadre peut donner aux premières images romantiques un double sens tragique. Lorsque l’issue est connue dès le début, il reste moins de place pour examiner comment chaque décision transforme progressivement les attentes.",
              "pt": "Uma narrativa de enquadramento pode dar às primeiras imagens românticas um duplo sentido trágico. Com o desfecho conhecido desde o início, há menos espaço para examinar como cada decisão altera progressivamente as expectativas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Organize the relationship around a succession of romantic highlights, postponing the consequences to the ending.",
              "nb": "Ordne forholdet rundt romantiske høydepunkter og utsett konsekvensene til avslutningen.",
              "fr": "Organisez la relation autour de moments romantiques en reportant les conséquences à la fin.",
              "pt": "Organize a relação em torno de momentos românticos, adiando as consequências para o final."
            },
            "consequence": {
              "en": "Postponing deterioration to the ending produces a sudden reversal rather than an accumulation of damaging choices.",
              "nb": "Å utsette forfallet til avslutningen skaper et brått omslag fremfor en opphopning av skadelige valg.",
              "fr": "Reporter la dégradation à la fin produit un renversement brusque plutôt qu’une accumulation de choix nocifs.",
              "pt": "Adiar a deterioração para o fim produz uma viragem súbita em vez de uma acumulação de escolhas nocivas."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship. Giving choices and their consequences dramatic weight makes the deterioration cumulative; postponing all consequences until the ending weakens this process. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold. Dramatisk vekt på valg og konsekvenser gjør forfallet gradvis; å utsette alle konsekvenser til avslutningen svekker denne utviklingen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice. Donner du poids aux choix et à leurs conséquences rend la dégradation cumulative ; reporter toutes les conséquences à la fin affaiblit ce processus. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva. Dar peso às escolhas e consequências torna a deterioração cumulativa; adiar todas as consequências para o fim enfraquece esse processo. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_death_is_a_caress_1949-research",
        "area": "research",
        "prompt": {
          "en": "What research prevents a crime-inspired adaptation from being mistaken for a factual account of the real case?",
          "nb": "Hvilket forarbeid hindrer at en kriminalitetsinspirert filmatisering blir oppfattet som en faktisk gjengivelse av den virkelige saken?",
          "fr": "Quelle recherche évite de confondre une adaptation inspirée d’un crime avec un récit factuel de l’affaire réelle ?",
          "pt": "Que pesquisa impede confundir uma adaptação inspirada num crime com um relato factual do caso real?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the film as a literal court record.",
              "nb": "Behandle filmen som et ordrett rettsreferat.",
              "fr": "Traiter le film comme un procès-verbal judiciaire.",
              "pt": "Tratar o filme como uma ata judicial literal."
            },
            "consequence": {
              "en": "A fictional adaptation is not a court transcript; the distinction between sources must remain explicit.",
              "nb": "En fiktiv filmatisering er ikke et rettsreferat; skillet mellom kildene må være eksplisitt.",
              "fr": "Une adaptation fictionnelle n’est pas un procès-verbal ; la distinction entre sources doit rester explicite.",
              "pt": "Uma adaptação ficcional não é uma ata judicial; a distinção entre fontes deve permanecer explícita."
            }
          },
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
            "id": "alternative-b",
            "label": {
              "en": "Use publicity summaries alone to reconstruct the relationship between the real case and the adaptation.",
              "nb": "Bruk bare reklamesammendrag til å rekonstruere forholdet mellom den virkelige saken og filmatiseringen.",
              "fr": "Utilisez uniquement des résumés publicitaires pour reconstituer le rapport entre l’affaire réelle et l’adaptation.",
              "pt": "Use apenas resumos publicitários para reconstruir a relação entre o caso real e a adaptação."
            },
            "consequence": {
              "en": "Publicity summaries can identify a general premise but cannot establish which details derive from the historical case.",
              "nb": "Reklamesammendrag kan identifisere et overordnet premiss, men ikke fastslå hvilke detaljer som stammer fra den historiske saken.",
              "fr": "Les résumés publicitaires donnent une prémisse générale mais n’établissent pas l’origine historique des détails.",
              "pt": "Resumos publicitários indicam a premissa geral mas não estabelecem a origem histórica dos pormenores."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "The early Norwegian noir concerns a mechanic and an upper-class married woman in a destructive relationship. Separate evidence for the real events, literary source and screen adaptation; publicity summaries cannot establish which details belong to each layer. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Den tidlige norske noir-filmen handler om en mekaniker og en gift overklassekvinne i et destruktivt forhold. Skill dokumentasjon av virkelige hendelser, litterært forelegg og filmatisering; reklamesammendrag kan ikke fastslå hvilke detaljer som tilhører hvert nivå. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Ce film noir norvégien précoce met en scène un mécanicien et une femme mariée de la haute société dans une relation destructrice. Distinguez les preuves concernant les faits réels, le texte littéraire et l’adaptation ; les résumés publicitaires ne suffisent pas à les départager. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Este filme noir norueguês inicial acompanha um mecânico e uma mulher casada da alta sociedade numa relação destrutiva. Separe as provas dos factos reais, do texto literário e da adaptação; resumos publicitários não permitem distinguir cada nível. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Ni liv",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Ni_liv"
      }
    ],
    "questions": [
      {
        "id": "scenario_nine_lives_1957-camera",
        "area": "camera",
        "prompt": {
          "en": "How can framing make the viewer experience the winter landscape through the exhausted survivor's limited perception?",
          "nb": "Hvordan kan utsnitt la seeren erfare vinterlandskapet gjennom den utmattede overlevendes begrensede persepsjon?",
          "fr": "Comment le cadrage peut-il faire éprouver le paysage hivernal à travers la perception limitée du survivant épuisé ?",
          "pt": "Como pode o enquadramento fazer sentir a paisagem de inverno através da perceção limitada do sobrevivente exausto?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a fixed camera and long shots in which the survivor gradually disappears into the snowy landscape.",
              "nb": "Bruk et fast kamera med lange utsnitt der den overlevende gradvis forsvinner i snølandskapet.",
              "fr": "Utilisez une caméra fixe et des plans longs où le survivant disparaît progressivement dans le paysage enneigé.",
              "pt": "Use uma câmara fixa e planos longos em que o sobrevivente desaparece progressivamente na paisagem nevada."
            },
            "consequence": {
              "en": "A fixed frame can express isolation and make exertion visible through duration. Closer framing and limited visibility offer more direct access to the exhausted person's perception of the surroundings.",
              "nb": "Et fast utsnitt kan uttrykke isolasjon og gjøre anstrengelsen synlig gjennom varighet. Nærmere utsnitt og begrenset sikt gir imidlertid mer direkte tilgang til hvordan den utmattede personen selv oppfatter omgivelsene.",
              "fr": "Un cadre fixe peut exprimer l’isolement et rendre l’effort perceptible par la durée. Des cadrages rapprochés et une visibilité réduite donnent un accès plus direct à la perception de la personne épuisée.",
              "pt": "Um enquadramento fixo pode exprimir isolamento e tornar o esforço percetível pela duração. Enquadramentos mais próximos e visibilidade limitada dão acesso mais direto à perceção da pessoa exausta."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Favor wide, objective views of the journey even during moments of restricted perception.",
              "nb": "Prioriter vide, objektive bilder av reisen også når den overlevendes sanser er begrenset.",
              "fr": "Privilégiez les vues larges et objectives du voyage même lorsque la perception du survivant est limitée.",
              "pt": "Privilegie planos amplos e objetivos da viagem mesmo quando a perceção do sobrevivente é limitada."
            },
            "consequence": {
              "en": "Objective wide views clarify terrain but can distance viewers from restricted perception and fatigue.",
              "nb": "Objektive totalbilder tydeliggjør terrenget, men kan skape avstand til begrenset persepsjon og utmattelse.",
              "fr": "Des plans larges objectifs clarifient le terrain mais éloignent de la perception limitée et de la fatigue.",
              "pt": "Planos amplos objetivos clarificam o terreno mas afastam o público da perceção limitada e da fadiga."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive. Scale, visibility and physical effort can restrict what the viewer knows; constant objective panoramas distance the audience from that experience. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve. Skala, sikt og fysisk anstrengelse kan begrense seerens kunnskap; konstante objektive panoramaer skaper avstand til erfaringen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie. L’échelle, la visibilité et l’effort physique peuvent limiter le savoir du spectateur ; des panoramas objectifs constants l’éloignent de cette expérience. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência. Escala, visibilidade e esforço físico podem limitar o conhecimento do espectador; panoramas objetivos constantes afastam-no dessa experiência. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_nine_lives_1957-editing",
        "area": "editing",
        "prompt": {
          "en": "How can a survival story give civilian helpers meaningful dramatic agency rather than treating them as background?",
          "nb": "Hvordan kan en overlevelsesfortelling gi sivile hjelpere reell dramatisk handlekraft fremfor å gjøre dem til bakgrunn?",
          "fr": "Comment un récit de survie peut-il donner une véritable capacité d’agir aux civils venus en aide plutôt que les reléguer au décor ?",
          "pt": "Como pode um relato de sobrevivência dar verdadeira capacidade de agir aos civis que prestam ajuda em vez de os relegar para o fundo?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Present the helpers mainly through a retrospective summary after the journey.",
              "nb": "Presenter hjelperne hovedsakelig i et tilbakeblikk etter at reisen er over.",
              "fr": "Présentez les personnes venues en aide surtout dans un résumé rétrospectif après le voyage.",
              "pt": "Apresente os ajudantes sobretudo num resumo retrospetivo depois da viagem."
            },
            "consequence": {
              "en": "A retrospective summary can acknowledge helpers but deprives their decisions of immediate dramatic weight.",
              "nb": "Et tilbakeblikk kan anerkjenne hjelperne, men fratar beslutningene deres umiddelbar dramatisk tyngde.",
              "fr": "Un résumé rétrospectif reconnaît les aidants mais prive leurs décisions de poids dramatique immédiat.",
              "pt": "Um resumo retrospetivo reconhece os ajudantes mas retira peso dramático imediato às suas decisões."
            }
          },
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
              "en": "Tell the story primarily from the helpers' perspective, using the survivor's progress as a connecting storyline.",
              "nb": "Fortell primært fra hjelpernes perspektiv, med hovedpersonens framdrift som en sammenbindende handlingslinje.",
              "fr": "Racontez principalement du point de vue des personnes qui apportent leur aide, en utilisant la progression du survivant comme fil conducteur.",
              "pt": "Conte a história sobretudo da perspetiva de quem presta ajuda, usando a progressão do sobrevivente como fio condutor."
            },
            "consequence": {
              "en": "The helpers' perspective can make collective responsibility very clear. If the survivor's experience becomes merely transitional, the balance between his endurance and the helpers' independent decisions may be lost.",
              "nb": "Hjelpernes perspektiv kan gjøre det kollektive ansvaret svært tydelig. Dersom hovedpersonens erfaring blir en ren overgang, kan balansen mellom hans utholdenhet og hjelpernes selvstendige valg gå tapt.",
              "fr": "Leur perspective peut rendre la responsabilité collective très claire. Si l’expérience du survivant devient une simple transition, l’équilibre entre son endurance et leurs décisions autonomes risque de disparaître.",
              "pt": "A perspetiva de quem ajuda pode tornar muito clara a responsabilidade coletiva. Se a experiência do sobrevivente se reduzir a uma transição, poderá perder-se o equilíbrio entre a sua resistência e as decisões autónomas dos outros."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive. Show the consequences of their independent decisions alongside the survivor's experience; a retrospective summary obscures the choices that made survival possible. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve. Vis konsekvensene av deres selvstendige beslutninger ved siden av den overlevendes erfaring; et tilbakeblikkssammendrag skjuler valgene som muliggjorde overlevelsen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie. Montrer les conséquences de leurs décisions à côté de l’expérience du survivant révèle leur rôle ; un résumé rétrospectif masque ces choix. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência. Mostrar as consequências das suas decisões ao lado da experiência do sobrevivente revela o seu papel; um resumo retrospetivo oculta essas escolhas. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_nine_lives_1957-sound",
        "area": "sound",
        "prompt": {
          "en": "What sound comparison can reveal whether a scene communicates physical exhaustion rather than triumphant adventure?",
          "nb": "Hvilken lydsammenligning kan avdekke om en scene formidler fysisk utmattelse fremfor triumferende eventyr?",
          "fr": "Quelle comparaison sonore peut révéler si une scène communique l’épuisement physique plutôt qu’une aventure triomphante ?",
          "pt": "Que comparação sonora pode revelar se uma cena comunica esgotamento físico em vez de uma aventura triunfante?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use celebratory music regardless of physical hardship.",
              "nb": "Bruk festmusikk uansett fysisk påkjenning.",
              "fr": "Employer une musique festive malgré les difficultés physiques.",
              "pt": "Usar música festiva independentemente das dificuldades físicas."
            },
            "consequence": {
              "en": "Celebratory music can contradict the scene's bodily strain and turn exhaustion into spectacle.",
              "nb": "Festmusikk kan motsi scenens kroppslige påkjenning og gjøre utmattelsen til skue.",
              "fr": "Une musique festive contredit l’effort physique et risque de transformer l’épuisement en spectacle.",
              "pt": "Música festiva contraria o esforço físico e arrisca transformar esgotamento em espetáculo."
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
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Maintain a full orchestral theme throughout the endurance scene, masking changes in breathing.",
              "nb": "Hold et fyldig orkesterpartitur gjennom hele utholdenhetsscenen slik at endringer i pusten forsvinner.",
              "fr": "Maintenez une orchestration dense pendant toute la scène d’endurance, masquant les variations du souffle.",
              "pt": "Mantenha uma orquestração densa durante toda a cena de resistência, ocultando as variações da respiração."
            },
            "consequence": {
              "en": "A dense score can generate momentum while masking the breath and weather that communicate effort.",
              "nb": "Et tett partitur kan gi framdrift, men skjule pust og vær som formidler anstrengelse.",
              "fr": "Une partition dense crée de l’élan mais peut masquer souffle et intempéries qui expriment l’effort.",
              "pt": "Uma partitura densa cria impulso mas pode ocultar respiração e clima que exprimem o esforço."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Skouen dramatizes Jan Baalsrud's wartime escape and the civilians who help him survive. Breathing and weather can place the audience close to the body's effort; comparing a musical version tests whether the score distances or strengthens that experience. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Skouen dramatiserer Jan Baalsruds flukt under krigen og sivilbefolkningens hjelp til å overleve. Pust og vær kan plassere publikum tett på kroppens anstrengelse; en musikalsk versjon tester om musikken skaper avstand eller styrker erfaringen. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Skouen dramatise la fuite de Jan Baalsrud pendant la guerre et l’aide des civils à sa survie. Le souffle et les intempéries rapprochent le public de l’effort physique ; une version musicale permet de tester si la partition éloigne ou renforce cette expérience. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Skouen dramatiza a fuga de Jan Baalsrud durante a guerra e a ajuda dos civis à sua sobrevivência. A respiração e o clima aproximam o público do esforço físico; uma versão musical testa se a partitura distancia ou reforça essa experiência. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Jakten er tidenes norske kinofilm",
        "publisher": "Rushprint",
        "url": "https://rushprint.no/2011/12/jakten-er-tidenes-norske-kinofilm/"
      }
    ],
    "questions": [
      {
        "id": "scenario_the_hunt_1959-camera",
        "area": "camera",
        "prompt": {
          "en": "Which framing experiment challenges the narrator's authority in a story with competing versions of events?",
          "nb": "Hvilket bildeeksperiment utfordrer fortellerens autoritet i en historie med konkurrerende hendelsesversjoner?",
          "fr": "Quelle expérience de cadrage remet en cause l’autorité du narrateur dans un récit aux versions concurrentes ?",
          "pt": "Que experiência de enquadramento questiona a autoridade do narrador numa narrativa com versões concorrentes?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Film the event from several characters’ subjective viewpoints, retaining an invisible narrator without direct address.",
              "nb": "Film hendelsen fra flere personers subjektive synsvinkel, men behold en usynlig forteller uten direkte kamerahenvendelser.",
              "fr": "Filmez l’événement selon les points de vue subjectifs de plusieurs personnages, en conservant une narration invisible sans adresse directe à la caméra.",
              "pt": "Filme o acontecimento segundo os pontos de vista subjetivos de várias personagens, mantendo uma narração invisível sem olhar direto para a câmara."
            },
            "consequence": {
              "en": "Subjective framing can make witnesses’ experiences clearly distinct. It challenges the act of narration less directly, however, and is better suited to preserving the fictional illusion.",
              "nb": "Subjektive utsnitt kan gjøre vitnenes erfaringer tydelig forskjellige. De utfordrer likevel ikke like direkte selve fortellerposisjonen; løsningen passer bedre når målet er å bevare fiksjonsillusjonen.",
              "fr": "Les cadrages subjectifs peuvent différencier nettement les expériences des témoins. Ils contestent toutefois moins directement l’acte de narration et conviennent mieux au maintien de l’illusion fictionnelle.",
              "pt": "Os enquadramentos subjetivos podem distinguir claramente as experiências das testemunhas. Contudo, questionam menos diretamente o ato de narrar e são mais adequados para preservar a ilusão ficcional."
            }
          },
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
            "id": "alternative-b",
            "label": {
              "en": "Use conventional shot-reverse-shot coverage that keeps the narrator's authority unchallenged.",
              "nb": "Bruk konvensjonelle bilde–motbilde-opptak som lar fortellerens autoritet stå uimotsagt.",
              "fr": "Employez un champ-contrechamp conventionnel laissant intacte l’autorité du narrateur.",
              "pt": "Use campo-contracampo convencional que deixe intacta a autoridade do narrador."
            },
            "consequence": {
              "en": "Shot-reverse-shot can clarify dialogue while leaving the narrator's authority largely unchallenged.",
              "nb": "Bilde–motbilde kan tydeliggjøre dialogen, men lar fortellerens autoritet stå stort sett uimotsagt.",
              "fr": "Le champ-contrechamp clarifie le dialogue mais laisse largement intacte l’autorité du narrateur.",
              "pt": "Campo-contracampo clarifica diálogo mas deixa em grande parte intacta a autoridade do narrador."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain. Direct address can expose narration as a constructed position; conventional coverage can leave that position unexamined. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller. Direkte henvendelse kan synliggjøre fortellingen som en konstruert posisjon; konvensjonelle opptak kan la posisjonen stå uundersøkt. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain. L’adresse directe peut révéler la narration comme une position construite ; une couverture conventionnelle peut laisser cette position intacte. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto. O discurso direto à câmara pode revelar a narração como uma posição construída; a cobertura convencional pode deixar essa posição intacta. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_the_hunt_1959-editing",
        "area": "editing",
        "prompt": {
          "en": "How can editing preserve a genuine contradiction between two accounts instead of solving the mystery for the viewer?",
          "nb": "Hvordan kan klippingen bevare en reell motsetning mellom to versjoner fremfor å løse mysteriet for seeren?",
          "fr": "Comment le montage peut-il préserver une véritable contradiction entre deux récits au lieu de résoudre le mystère pour le spectateur ?",
          "pt": "Como pode a montagem preservar uma verdadeira contradição entre dois relatos em vez de resolver o mistério para o espectador?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use the second version as a definitive correction of the first, resolving every contradiction.",
              "nb": "Bruk den andre versjonen som endelig korreksjon av den første og løs alle motsetninger.",
              "fr": "Utilisez la seconde version comme correction définitive de la première, en résolvant chaque contradiction.",
              "pt": "Use a segunda versão como correção definitiva da primeira, resolvendo todas as contradições."
            },
            "consequence": {
              "en": "A definitive correction gives the viewer a stable account but closes the space for competing interpretations.",
              "nb": "En endelig korreksjon gir seeren én stabil versjon, men lukker rommet for konkurrerende tolkninger.",
              "fr": "Une correction définitive fournit un récit stable mais ferme l’espace des interprétations concurrentes.",
              "pt": "Uma correção definitiva oferece uma versão estável mas fecha o espaço de interpretações concorrentes."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present both versions, adding a third, apparently neutral viewpoint to orient the viewer.",
              "nb": "Vis de to versjonene, men legg inn et tredje, tilsynelatende nøytralt perspektiv som gir seeren et holdepunkt.",
              "fr": "Présentez les deux versions en ajoutant un troisième point de vue apparemment neutre pour orienter le public.",
              "pt": "Apresente as duas versões, acrescentando um terceiro ponto de vista aparentemente neutro para orientar o espectador."
            },
            "consequence": {
              "en": "A third viewpoint can make the conflict easier to follow. If perceived as objective, however, it may gain greater credibility than the other two and weaken the unresolved contradiction.",
              "nb": "Et tredje perspektiv kan gjøre konflikten lettere å følge. Dersom det oppfattes som objektivt, kan det imidlertid få større troverdighet enn de to andre og svekke den åpne motsetningen.",
              "fr": "Un troisième regard peut faciliter la compréhension du conflit. S’il paraît objectif, il risque toutefois de devenir plus crédible que les deux autres et d’affaiblir la contradiction ouverte.",
              "pt": "Um terceiro ponto de vista pode facilitar a compreensão do conflito. Se for entendido como objetivo, poderá ganhar mais credibilidade do que os restantes e enfraquecer a contradição em aberto."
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
          "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain. Giving each version coherent dramatic evidence without privileging either lets the audience confront uncertainty; a definitive correction closes that interpretive space. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller. Sammenhengende dramatisk belegg for begge versjoner, uten å privilegere én, lar publikum møte usikkerheten; en endelig korreksjon lukker tolkningsrommet. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain. Donner à chaque version des éléments dramatiques cohérents sans en privilégier une confronte le public à l’incertitude ; une correction définitive ferme cet espace. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto. Dar a cada versão elementos dramáticos coerentes sem privilegiar uma confronta o público com a incerteza; uma correção definitiva fecha esse espaço. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_the_hunt_1959-sound",
        "area": "sound",
        "prompt": {
          "en": "How could a narrator's voice produce a second, conflicting layer of meaning over the images?",
          "nb": "Hvordan kan fortellerstemmen skape et nytt, motstridende betydningslag over bildene?",
          "fr": "Comment la voix du narrateur peut-elle produire un second niveau de sens contradictoire avec les images ?",
          "pt": "Como pode a voz do narrador produzir uma segunda camada de sentido em conflito com as imagens?"
        },
        "options": [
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
            "id": "alternative-b",
            "label": {
              "en": "Give the narrator an explanatory introduction that establishes one authoritative version of events.",
              "nb": "Gi fortelleren en forklarende innledning som etablerer én autoritativ hendelsesversjon.",
              "fr": "Donnez au narrateur une introduction explicative établissant une version incontestable des faits.",
              "pt": "Dê ao narrador uma introdução explicativa que estabeleça uma versão incontestável dos acontecimentos."
            },
            "consequence": {
              "en": "An authoritative introduction fixes an interpretation before the audience has encountered conflicting visual evidence.",
              "nb": "En autoritativ innledning fastsetter tolkningen før publikum har møtt motstridende visuelt belegg.",
              "fr": "Une introduction autoritaire fixe l’interprétation avant la rencontre avec des éléments visuels contradictoires.",
              "pt": "Uma introdução autoritária fixa a interpretação antes do contacto com elementos visuais contraditórios."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make narration describe only what is already visible.",
              "nb": "La fortellerstemmen bare beskrive det som allerede er synlig.",
              "fr": "Faire décrire à la voix uniquement ce qui est visible.",
              "pt": "Fazer a voz descrever apenas o que já é visível."
            },
            "consequence": {
              "en": "Literal description adds little independent information and leaves the reliability of narration untested.",
              "nb": "Bokstavelig beskrivelse tilfører lite selvstendig informasjon og lar fortellerens pålitelighet stå uprøvd.",
              "fr": "La description littérale apporte peu d’information indépendante et ne teste pas la fiabilité narrative.",
              "pt": "A descrição literal acrescenta pouca informação independente e não testa a fiabilidade narrativa."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løchen's mountain triangle breaks narrative convention with direct address and a narrator whose reliability is uncertain. A productive mismatch between words and images makes the reliability of narration itself a question; a literal description merely duplicates visible information. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løchens trekantdrama i fjellet bryter fortellerkonvensjoner med direkte henvendelser og en usikker forteller. Et produktivt misforhold mellom ord og bilder gjør fortellerens pålitelighet til et spørsmål; bokstavelig beskrivelse gjentar bare synlig informasjon. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Le triangle amoureux de Løchen en montagne rompt les conventions avec des adresses directes et un narrateur incertain. Un décalage productif entre les mots et les images interroge la fiabilité de la narration ; une description littérale ne fait que répéter l’information visible. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "O triângulo amoroso de Løchen na montanha rompe convenções com interpelações diretas e um narrador incerto. Um desfasamento produtivo entre palavras e imagens questiona a fiabilidade da narração; uma descrição literal apenas repete informação visível. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Sult – roman og filmatisering",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/Sult_-_roman"
      }
    ],
    "questions": [
      {
        "id": "scenario_hunger_1966-camera",
        "area": "camera",
        "prompt": {
          "en": "How can a city encounter be framed to communicate the writer's changing perception of his surroundings?",
          "nb": "Hvordan kan et møte i byen filmes slik at forfatterens skiftende oppfatning av omgivelsene blir merkbar?",
          "fr": "Comment cadrer une rencontre urbaine pour communiquer la perception changeante de l’écrivain ?",
          "pt": "Como enquadrar um encontro urbano para comunicar a perceção mutável do escritor?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Maintain the same stable viewpoint throughout every encounter, even as the writer's perception changes.",
              "nb": "Behold samme stabile synsvinkel gjennom alle møter, selv når forfatterens persepsjon endres.",
              "fr": "Conservez le même point de vue stable dans chaque rencontre, même lorsque la perception de l’écrivain change.",
              "pt": "Mantenha o mesmo ponto de vista estável em todos os encontros, mesmo quando a perceção do escritor muda."
            },
            "consequence": {
              "en": "A stable viewpoint helps continuity but offers fewer visual means to express changes in perception.",
              "nb": "En stabil synsvinkel hjelper kontinuiteten, men gir færre visuelle midler til å uttrykke endringer i persepsjon.",
              "fr": "Un point de vue stable favorise la continuité mais offre moins de moyens visuels d’exprimer la perception changeante.",
              "pt": "Um ponto de vista estável favorece continuidade mas oferece menos meios visuais de expressar mudanças de perceção."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Retain an observational camera style, but shift focus and the character’s position in the frame when attention falters.",
              "nb": "Behold en observerende kamerastil, men la fokus og personens plassering i bildet endres når oppmerksomheten svikter.",
              "fr": "Conservez un style de caméra observateur, mais modifiez la mise au point et la position du personnage dans le cadre lorsque son attention faiblit.",
              "pt": "Mantenha um estilo de câmara observacional, mas altere a focagem e a posição da personagem no enquadramento quando a atenção vacilar."
            },
            "consequence": {
              "en": "A calm camera can contrast with a troubled inner experience, and changes in focus can provide subtle cues. Greater variation in framing and distance offers more ways to explore subjective perception directly.",
              "nb": "Et rolig kamera kan skape kontrast til en urolig indre erfaring, og fokusendringer kan gi subtile signaler. Mer varierte utsnitt og avstander gir flere muligheter til å undersøke subjektiv persepsjon direkte.",
              "fr": "Une caméra calme peut contraster avec une expérience intérieure troublée, tandis que la mise au point fournit des indices subtils. Une plus grande variation de cadrage et de distance offre davantage de moyens d’explorer directement la perception subjective.",
              "pt": "Uma câmara calma pode contrastar com uma experiência interior perturbada, e as mudanças de focagem oferecem sinais subtis. Maior variação de enquadramento e distância permite explorar mais diretamente a perceção subjetiva."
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
          "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music. Changes in distance, attention and framing can make perception part of the drama; an invariant observational viewpoint weakens that subjectivity. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken. Endringer i avstand, oppmerksomhet og utsnitt kan gjøre persepsjonen til en del av dramaet; en uforanderlig observerende synsvinkel svekker subjektiviteten. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique. Les variations de distance, d’attention et de cadrage peuvent intégrer la perception au drame ; un point de vue observationnel invariable affaiblit cette subjectivité. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música. Variações de distância, atenção e enquadramento podem integrar a perceção no drama; um ponto de vista observacional invariável enfraquece essa subjetividade. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_hunger_1966-research",
        "area": "research",
        "prompt": {
          "en": "How should rehearsals communicate exhaustion while safeguarding the performer's physical wellbeing?",
          "nb": "Hvordan bør prøvene formidle utmattelse samtidig som skuespillerens fysiske helse ivaretas?",
          "fr": "Comment les répétitions doivent-elles communiquer l’épuisement tout en protégeant la santé physique de l’interprète ?",
          "pt": "Como devem os ensaios comunicar o esgotamento protegendo a saúde física do intérprete?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Concentrate rehearsals on the external appearance of exhaustion, without testing changes in attention and behavior.",
              "nb": "Konsentrer prøvene om utmattelsens ytre uttrykk, uten å prøve endringer i oppmerksomhet og atferd.",
              "fr": "Concentrez les répétitions sur l’apparence extérieure de l’épuisement sans travailler l’attention ni le comportement.",
              "pt": "Concentre os ensaios na aparência exterior do esgotamento, sem testar alterações da atenção e do comportamento."
            },
            "consequence": {
              "en": "An appearance-only rehearsal may produce convincing makeup but misses changes in attention, movement and behavior.",
              "nb": "En prøve som bare gjelder utseende kan gi troverdig sminke, men overser endringer i oppmerksomhet, bevegelse og atferd.",
              "fr": "Une répétition centrée sur l’apparence peut produire un maquillage crédible mais omet attention, mouvement et comportement.",
              "pt": "Um ensaio centrado na aparência pode produzir maquilhagem convincente mas omite atenção, movimento e comportamento."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make real deprivation a condition of casting.",
              "nb": "Gjør reell matmangel til et castingkrav.",
              "fr": "Faire de la privation réelle une condition de casting.",
              "pt": "Tornar a privação real uma condição de seleção."
            },
            "consequence": {
              "en": "Requiring actual deprivation is unsafe and unnecessary for an expressive performance.",
              "nb": "Å kreve reell matmangel er utrygt og unødvendig for uttrykksfullt skuespill.",
              "fr": "Exiger une privation réelle est dangereux et inutile pour un jeu expressif.",
              "pt": "Exigir privação real é perigoso e desnecessário para uma interpretação expressiva."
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
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music. Safe performance methods can express exhaustion through attention, posture and makeup; physical deprivation is neither necessary nor an acceptable shortcut. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken. Trygge spillmetoder kan uttrykke utmattelse gjennom oppmerksomhet, holdning og sminke; fysisk deprivasjon er verken nødvendig eller en akseptabel snarvei. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique. Des méthodes de jeu sûres expriment l’épuisement par l’attention, la posture et le maquillage ; la privation physique n’est ni nécessaire ni acceptable. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música. Métodos de interpretação seguros exprimem o esgotamento pela atenção, postura e maquilhagem; a privação física não é necessária nem aceitável. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_hunger_1966-sound",
        "area": "sound",
        "prompt": {
          "en": "Which musical experiment could reinforce the writer's subjective experience without explaining every encounter?",
          "nb": "Hvilket musikalsk eksperiment kan styrke forfatterens subjektive erfaring uten å forklare hvert møte?",
          "fr": "Quelle expérience musicale peut renforcer l’expérience subjective de l’écrivain sans expliquer chaque rencontre ?",
          "pt": "Que experiência musical pode reforçar a experiência subjetiva do escritor sem explicar cada encontro?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a sparse contrapuntal motif that expresses the city’s indifference rather than the writer’s changing feelings.",
              "nb": "Bruk et sparsomt, kontrapunktisk motiv som uttrykker byens likegyldighet snarere enn forfatterens skiftende følelser.",
              "fr": "Utilisez un motif contrapuntique discret qui exprime l’indifférence de la ville plutôt que les émotions changeantes de l’écrivain.",
              "pt": "Use um motivo contrapontístico discreto que exprima a indiferença da cidade em vez das emoções variáveis do escritor."
            },
            "consequence": {
              "en": "Contrapuntal music can emphasize the distance between the individual and society. If the primary aim is to follow the writer’s perception, a motif that changes with his attention may provide a closer subjective connection.",
              "nb": "Kontrapunktisk musikk kan fremheve avstanden mellom individet og samfunnet. Dersom målet først og fremst er å følge forfatterens persepsjon, kan et motiv som endrer karakter med hans oppmerksomhet gi en tettere subjektiv forbindelse.",
              "fr": "La musique contrapuntique peut souligner la distance entre l’individu et la société. Si le but principal est de suivre la perception de l’écrivain, un motif qui évolue avec son attention peut créer un lien subjectif plus étroit.",
              "pt": "A música contrapontística pode salientar a distância entre o indivíduo e a sociedade. Se o objetivo principal for acompanhar a perceção do escritor, um motivo que evolua com a sua atenção poderá criar uma ligação subjetiva mais estreita."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Assign a separate objective musical theme to each street location rather than following subjective experience.",
              "nb": "Gi hvert byrom et eget objektivt musikktema fremfor å følge den subjektive opplevelsen.",
              "fr": "Attribuez un thème musical objectif à chaque rue plutôt que de suivre l’expérience subjective.",
              "pt": "Atribua um tema musical objetivo a cada rua em vez de seguir a experiência subjetiva."
            },
            "consequence": {
              "en": "Location-specific themes aid geographical orientation but shift attention from inner experience to external places.",
              "nb": "Stedsspesifikke temaer hjelper geografisk orientering, men flytter oppmerksomheten fra indre erfaring til ytre steder.",
              "fr": "Des thèmes par lieu facilitent l’orientation mais déplacent l’attention de l’expérience intérieure vers les lieux.",
              "pt": "Temas por local ajudam a orientação mas desviam a atenção da experiência interior para os lugares."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a restrained musical motif against the writer's subjective city experience.",
              "nb": "Prøv et tilbakeholdent musikalsk motiv mot forfatterens subjektive byopplevelse.",
              "fr": "Tester un motif musical discret face à l’expérience urbaine subjective de l’écrivain.",
              "pt": "Testar um motivo musical contido perante a experiência urbana subjetiva do escritor."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Per Oscarsson won the Cannes acting prize; Henning Kristiansen photographed the film and Krzysztof Komeda composed its music. A restrained recurring motif can shift in meaning with the character's state; assigning music to locations alone makes the soundtrack a geographical label. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Per Oscarsson vant skuespillerprisen i Cannes; Henning Kristiansen sto for foto og Krzysztof Komeda for musikken. Et tilbakeholdent, tilbakevendende motiv kan skifte betydning med figurens tilstand; musikk knyttet bare til steder gjør lydsporet til en geografisk merkelapp. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Per Oscarsson a remporté le prix d’interprétation à Cannes ; Henning Kristiansen signe l’image et Krzysztof Komeda la musique. Un motif récurrent discret peut changer de sens avec l’état du personnage ; associer la musique uniquement aux lieux réduit le son à une étiquette géographique. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Per Oscarsson venceu o prémio de interpretação em Cannes; Henning Kristiansen assinou a fotografia e Krzysztof Komeda a música. Um motivo recorrente discreto pode mudar de significado com o estado da personagem; associar música apenas aos locais reduz o som a uma etiqueta geográfica. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Motforestilling",
        "publisher": "Cinemateket",
        "url": "https://www.cinemateket.no/filmer/motforestilling"
      }
    ],
    "questions": [
      {
        "id": "scenario_remonstrance_1972-editing",
        "area": "editing",
        "prompt": {
          "en": "How should five interchangeable film modules be designed if they must remain intelligible in different orders?",
          "nb": "Hvordan bør fem ombyttbare filmmoduler utformes dersom de skal være forståelige i ulike rekkefølger?",
          "fr": "Comment concevoir cinq modules filmiques interchangeables pour qu’ils restent intelligibles dans des ordres différents ?",
          "pt": "Como conceber cinco módulos fílmicos intercambiáveis para continuarem inteligíveis em ordens diferentes?"
        },
        "options": [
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
              "en": "Give all five modules an identical opening and ending that can be used in any screening order.",
              "nb": "Gi alle fem modulene en identisk innledning og avslutning som kan brukes uansett visningsrekkefølge.",
              "fr": "Donnez aux cinq modules une ouverture et une fin identiques, utilisables dans n’importe quel ordre de projection.",
              "pt": "Dê aos cinco módulos uma abertura e um final idênticos, utilizáveis em qualquer ordem de projeção."
            },
            "consequence": {
              "en": "A common frame can make transitions work technically. Identical entrances and exits, however, may limit the meaningful encounters between modules that variable sequencing is intended to explore.",
              "nb": "En felles ramme kan sikre at overgangene fungerer teknisk. Men identiske inn- og utganger kan begrense de betydningsfulle møtene mellom modulene som den variable rekkefølgen skal utforske.",
              "fr": "Un cadre commun peut assurer le fonctionnement technique des transitions. Des entrées et sorties identiques risquent toutefois de limiter les rencontres significatives entre modules que l’ordre variable cherche à explorer.",
              "pt": "Uma moldura comum pode garantir o funcionamento técnico das transições. Entradas e saídas idênticas podem, contudo, limitar os encontros significativos entre módulos que a ordem variável procura explorar."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Build five modules around a single escalating plot that must always preserve their original order.",
              "nb": "Bygg fem moduler rundt ett eskalerende plott som alltid krever den opprinnelige rekkefølgen.",
              "fr": "Construisez cinq modules autour d’une intrigue croissante exigeant toujours leur ordre initial.",
              "pt": "Construa cinco módulos em torno de um enredo crescente que exija sempre a ordem inicial."
            },
            "consequence": {
              "en": "A single escalating plot can be effective in a fixed cut but restricts the permutations these modules are meant to support.",
              "nb": "Ett eskalerende plott kan fungere i en fast versjon, men begrenser permutasjonene modulene skal tillate.",
              "fr": "Une intrigue croissante fonctionne dans un montage fixe mais restreint les permutations attendues.",
              "pt": "Um enredo crescente funciona numa montagem fixa mas restringe as permutações pretendidas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five reels can be screened in different orders, yielding 120 possible sequences. Each module needs enough internal orientation and open connections to neighboring modules; a strictly dependent plot defeats the variable-order experiment. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser. Hver modul trenger tilstrekkelig intern orientering og åpne forbindelser til nabomoduler; et strengt avhengig plott motvirker eksperimentet med variabel rekkefølge. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles. Chaque module exige une orientation interne suffisante et des liens ouverts avec les autres ; une intrigue strictement dépendante contrarie l’expérience d’ordre variable. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis. Cada módulo exige orientação interna suficiente e ligações abertas aos restantes; um enredo estritamente dependente contraria a experiência de ordem variável. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_remonstrance_1972-camera",
        "area": "camera",
        "prompt": {
          "en": "How can a filmed scene make the relationship between the crew's working space and the fiction visible?",
          "nb": "Hvordan kan en filmscene synliggjøre forholdet mellom stabens arbeidsrom og fiksjonen?",
          "fr": "Comment une scène filmée peut-elle rendre visible le rapport entre l’espace de travail de l’équipe et la fiction ?",
          "pt": "Como pode uma cena filmada tornar visível a relação entre o espaço de trabalho da equipa e a ficção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Make the crew visible from the first shot and integrate their work as a continuous layer of the fiction.",
              "nb": "La filmstaben være synlig fra første bilde og integrer arbeidet deres som et gjennomgående lag i fiksjonen.",
              "fr": "Rendez l’équipe visible dès le premier plan et intégrez son travail comme une couche continue de la fiction.",
              "pt": "Torne a equipa visível desde o primeiro plano e integre o seu trabalho como uma camada contínua da ficção."
            },
            "consequence": {
              "en": "A visible crew can create a consistently self-reflexive style. If both levels are interwoven throughout, the transition between the workspace and fiction becomes less distinct as a specific dramatic device.",
              "nb": "En synlig stab kan gi en konsekvent selvrefleksiv stil. Hvis begge nivåene er sammenvevd hele tiden, blir overgangen mellom arbeidsrom og fiksjon mindre tydelig som et særskilt dramatisk grep.",
              "fr": "Une équipe visible peut créer un style autoréflexif cohérent. Si les deux niveaux restent constamment mêlés, le passage entre espace de travail et fiction devient moins distinct en tant que procédé dramatique.",
              "pt": "Uma equipa visível pode criar um estilo autorreflexivo coerente. Se os dois níveis estiverem sempre interligados, a passagem entre espaço de trabalho e ficção torna-se menos distinta enquanto recurso dramático."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use a consistent transparent fiction style so viewers cannot distinguish the crew's perspective from the characters'.",
              "nb": "Bruk et konsekvent illusjonistisk fiksjonsuttrykk slik at stabens og rollefigurenes perspektiv ikke kan skilles.",
              "fr": "Adoptez une fiction transparente empêchant de distinguer le point de vue de l’équipe de celui des personnages.",
              "pt": "Adote uma ficção transparente que impeça distinguir a perspetiva da equipa da das personagens."
            },
            "consequence": {
              "en": "Transparent illusion can sustain immersion but makes a deliberate overlap between the two levels difficult to recognize.",
              "nb": "Et illusjonistisk uttrykk kan bevare innlevelsen, men gjør en bevisst overlapping mellom nivåene vanskelig å gjenkjenne.",
              "fr": "Une illusion transparente maintient l’immersion mais rend difficile à reconnaître un chevauchement délibéré des niveaux.",
              "pt": "Uma ilusão transparente mantém a imersão mas dificulta reconhecer uma sobreposição deliberada dos níveis."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Distinguish a film crew's working space from the political fiction it stages, then test their overlap.",
              "nb": "Skill filmstabens arbeidsrom fra den politiske fiksjonen den iscenesetter, og prøv deretter overlapping.",
              "fr": "Distinguer l’espace de travail de l’équipe de la fiction politique qu’elle met en scène, puis tester leur chevauchement.",
              "pt": "Distinguir o espaço de trabalho da equipa da ficção política que encena e testar a sobreposição."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five reels can be screened in different orders, yielding 120 possible sequences. Establishing distinguishable layers lets a later overlap become an intentional formal intervention; hiding the crew removes the contrast the experiment investigates. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser. Å etablere adskilte nivåer gjør en senere overlapping til et bevisst formgrep; å skjule staben fjerner kontrasten eksperimentet undersøker. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles. Établir des niveaux distincts permet un chevauchement intentionnel ; dissimuler l’équipe supprime le contraste étudié par l’expérience. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis. Estabelecer níveis distintos permite uma sobreposição intencional; ocultar a equipa elimina o contraste investigado pela experiência. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_remonstrance_1972-research",
        "area": "research",
        "prompt": {
          "en": "How can a production team test whether changing the reel order changes the political meaning rather than just the duration?",
          "nb": "Hvordan kan filmteamet teste om en endret aktrekkefølge påvirker den politiske meningen og ikke bare spilletiden?",
          "fr": "Comment une équipe peut-elle vérifier si l’ordre des bobines modifie le sens politique plutôt que la seule durée ?",
          "pt": "Como pode uma equipa testar se a ordem das bobinas altera o sentido político e não apenas a duração?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare two reel orders and record how each changes the political interpretation.",
              "nb": "Sammenlign to rullerekkefølger og noter hvordan de endrer den politiske tolkningen.",
              "fr": "Comparer deux ordres de bobines et noter leurs effets sur l’interprétation politique.",
              "pt": "Comparar duas ordens de bobinas e registar os efeitos na interpretação política."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Compare the two cuts only by duration, excluding changes in meaning or audience interpretation.",
              "nb": "Sammenlign de to klippene bare etter spilletid, uten å vurdere mening eller publikums tolkning.",
              "fr": "Comparez les deux montages uniquement par leur durée, sans examiner leur sens ni leur interprétation.",
              "pt": "Compare as duas montagens apenas pela duração, sem analisar o sentido ou a interpretação do público."
            },
            "consequence": {
              "en": "Runtime alone cannot capture changes in emphasis, association or political interpretation between arrangements.",
              "nb": "Spilletid alene fanger ikke endringer i vektlegging, assosiasjoner eller politisk tolkning mellom rekkefølger.",
              "fr": "La durée seule ne saisit pas les changements d’accent, d’association ou d’interprétation politique.",
              "pt": "A duração não capta por si só mudanças de ênfase, associação ou interpretação política."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume all 120 orders necessarily produce identical meaning.",
              "nb": "Anta at alle 120 rekkefølger nødvendigvis gir identisk mening.",
              "fr": "Supposer que les 120 ordres produisent nécessairement un sens identique.",
              "pt": "Supor que as 120 ordens produzem necessariamente um sentido idêntico."
            },
            "consequence": {
              "en": "Assuming identical meaning predetermines the result and leaves the experiment unexamined.",
              "nb": "Å anta identisk mening bestemmer resultatet på forhånd og lar eksperimentet stå uundersøkt.",
              "fr": "Supposer un sens identique prédétermine le résultat et laisse l’expérience sans examen.",
              "pt": "Supor sentido idêntico predetermina o resultado e deixa a experiência por examinar."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Five reels can be screened in different orders, yielding 120 possible sequences. Comparing specific transitions and recording interpretation in two arrangements reveals how juxtaposition changes meaning; runtime comparison alone cannot answer that question. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Fem filmruller kan vises i ulik rekkefølge, noe som gir 120 mulige sekvenser. Sammenligning av konkrete overganger og registrering av tolkning i to rekkefølger viser hvordan sammenstilling endrer mening; spilletid alene kan ikke besvare spørsmålet. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Cinq bobines peuvent être projetées dans différents ordres, donnant 120 séquences possibles. Comparer les transitions et noter les interprétations de deux ordres montre comment la juxtaposition modifie le sens ; la durée seule ne répond pas à la question. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Cinco bobinas podem ser projetadas em ordens diferentes, criando 120 sequências possíveis. Comparar transições e registar interpretações em duas ordens mostra como a justaposição altera o sentido; a duração não responde à questão. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Flåklypa Grand Prix – Norsk filmografi",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=415502"
      }
    ],
    "questions": [
      {
        "id": "scenario_pinchcliffe_grand_prix_1975-animation",
        "area": "animation",
        "prompt": {
          "en": "What animation workflow gives precise control over the acceleration and timing of miniature action?",
          "nb": "Hvilken animasjonsarbeidsflyt gir presis kontroll over akselerasjon og timing i miniatyrhandlingen?",
          "fr": "Quel processus d’animation permet un contrôle précis de l’accélération et du rythme de l’action miniature ?",
          "pt": "Que processo de animação permite controlar com precisão a aceleração e o ritmo da ação em miniatura?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use motor-controlled movement with a programmed speed curve and film the miniature continuously.",
              "nb": "Bruk motorstyrt bevegelse med forhåndsprogrammert hastighetskurve og film miniatyren kontinuerlig.",
              "fr": "Utilisez un mouvement motorisé avec une courbe de vitesse programmée et filmez la miniature en continu.",
              "pt": "Use movimento motorizado com uma curva de velocidade programada e filme a miniatura continuamente."
            },
            "consequence": {
              "en": "Motor control can provide smooth, repeatable motion and save shooting time. Frame-by-frame animation gives more direct control over position and gesture at each exposure, especially when fine adjustments are needed.",
              "nb": "Motorstyring kan gi jevne, repeterbare bevegelser og spare opptakstid. Enkeltbildeanimasjon gir mer direkte kontroll over posisjon og gest ved hver eksponering, særlig når bevegelsen skal finjusteres.",
              "fr": "La motorisation peut produire un mouvement fluide et reproductible tout en réduisant le temps de tournage. L’animation image par image offre un contrôle plus direct de la position et du geste à chaque exposition, notamment pour les ajustements fins.",
              "pt": "O controlo motorizado pode produzir movimento fluido e repetível e poupar tempo de rodagem. A animação fotograma a fotograma permite controlar mais diretamente a posição e o gesto em cada exposição, sobretudo nos ajustes finos."
            }
          },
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
            "id": "alternative-b",
            "label": {
              "en": "Record the miniature action continuously at a fixed speed, with no frame-by-frame timing control.",
              "nb": "Ta opp miniatyrhandlingen kontinuerlig i fast hastighet, uten kontroll over timingen bilde for bilde.",
              "fr": "Filmez l’action miniature en continu à vitesse fixe, sans contrôle du rythme image par image.",
              "pt": "Filme a ação em miniatura continuamente a velocidade fixa, sem controlo do ritmo fotograma a fotograma."
            },
            "consequence": {
              "en": "Continuous capture can record fluid motion but offers less direct control of each miniature movement between exposures.",
              "nb": "Kontinuerlig opptak kan gi flytende bevegelse, men mindre direkte kontroll over hver miniatyrbevegelse mellom eksponeringer.",
              "fr": "La captation continue enregistre un mouvement fluide mais contrôle moins directement chaque déplacement miniature entre expositions.",
              "pt": "A captação contínua regista movimento fluido mas controla menos diretamente cada deslocamento em miniatura entre exposições."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model. Frame-by-frame displacement allows a planned acceleration curve and consistent timing; continuous filming cannot provide that same control over each exposure. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell. Forskyvning bilde for bilde gir en planlagt akselerasjonskurve og konsekvent timing; kontinuerlig filming gir ikke tilsvarende kontroll over hver eksponering. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture. Le déplacement image par image permet une courbe d’accélération planifiée et un rythme constant ; filmer en continu n’offre pas le même contrôle de chaque exposition. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro. O deslocamento fotograma a fotograma permite planear a curva de aceleração e o ritmo; filmar continuamente não oferece o mesmo controlo de cada exposição. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_pinchcliffe_grand_prix_1975-camera",
        "area": "camera",
        "prompt": {
          "en": "What camera test reveals whether a projected background and a foreground puppet look like one coherent space?",
          "nb": "Hvilken kameratest avdekker om en projisert bakgrunn og en dukke i forgrunnen framstår som ett sammenhengende rom?",
          "fr": "Quel essai caméra révèle si un fond projeté et une marionnette au premier plan forment un espace cohérent ?",
          "pt": "Que teste de câmara revela se um fundo projetado e uma marioneta em primeiro plano formam um espaço coerente?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Ignore perspective and lighting continuity between puppet and background.",
              "nb": "Ignorer perspektiv og lyskontinuitet mellom dukke og bakgrunn.",
              "fr": "Ignorer la continuité de perspective et de lumière entre marionnette et fond.",
              "pt": "Ignorar a continuidade de perspetiva e luz entre marioneta e fundo."
            },
            "consequence": {
              "en": "Inconsistent scale or light can reveal that the puppet and background occupy different image layers.",
              "nb": "Ulik skala eller lys kan avsløre at dukken og bakgrunnen befinner seg i ulike bildenivåer.",
              "fr": "Une échelle ou lumière incohérente peut révéler que la marionnette et le fond occupent des couches distinctes.",
              "pt": "Escala ou luz incoerentes podem revelar que marioneta e fundo ocupam camadas distintas."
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
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Prepare the background and puppet lighting separately and approve the elements before combining them.",
              "nb": "Forbered bakgrunn og dukkebelysning hver for seg og godkjenn elementene før de settes sammen.",
              "fr": "Préparez séparément l’arrière-plan et l’éclairage de la marionnette, puis validez-les avant assemblage.",
              "pt": "Prepare separadamente o fundo e a luz da marioneta e aprove-os antes da composição."
            },
            "consequence": {
              "en": "Separate approval postpones detection of perspective and lighting mismatches until the composite is assembled.",
              "nb": "Separat godkjenning utsetter oppdagelsen av perspektiv- og lysavvik til komposisjonen er satt sammen.",
              "fr": "Une validation séparée reporte la détection des écarts de perspective et de lumière à l’assemblage final.",
              "pt": "Aprovação separada adia a deteção de diferenças de perspetiva e luz até à composição final."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model. A combined test exposes mismatches in perspective, scale and lighting that are invisible when the elements are approved separately. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell. En samlet test avdekker misforhold i perspektiv, skala og lys som ikke oppdages når elementene godkjennes hver for seg. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture. Un essai combiné révèle les écarts de perspective, d’échelle et d’éclairage invisibles lorsque les éléments sont validés séparément. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro. Um teste combinado revela desajustes de perspetiva, escala e iluminação invisíveis quando os elementos são aprovados separadamente. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_pinchcliffe_grand_prix_1975-editing",
        "area": "editing",
        "prompt": {
          "en": "How can a miniature race montage become faster without making the track and competitors' positions impossible to follow?",
          "nb": "Hvordan kan en miniatyr-løpsmontasje få høyere tempo uten at banen og konkurrentenes posisjoner blir umulige å følge?",
          "fr": "Comment accélérer le montage d’une course miniature sans perdre la lisibilité du circuit et de la position des concurrents ?",
          "pt": "Como acelerar a montagem de uma corrida em miniatura sem perder a leitura da pista e das posições dos concorrentes?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Open with a fast succession of vehicle details and postpone the track's spatial layout until the finish.",
              "nb": "Åpne med raske bildetaljer og utsett oversikten over banen til målgang.",
              "fr": "Ouvrez sur une succession rapide de détails des voitures et reportez la géographie du circuit à l’arrivée.",
              "pt": "Comece com detalhes rápidos dos carros e adie a geografia da pista até à chegada."
            },
            "consequence": {
              "en": "An opening burst of details creates energy but gives viewers no spatial map for interpreting those details.",
              "nb": "En åpning med mange detaljer skaper energi, men gir seeren ikke noe romlig kart for å tolke dem.",
              "fr": "Une ouverture riche en détails crée de l’énergie mais ne donne aucun repère spatial pour les interpréter.",
              "pt": "Uma abertura rica em detalhes cria energia mas não dá referências espaciais para os interpretar."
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
              "en": "Use brief recurring shots of the lap board and drivers’ reactions as orientation points in the fast montage.",
              "nb": "Bruk korte tilbakevendende bilder av rundetavlen og førernes reaksjoner som orienteringspunkter i den raske montasjen.",
              "fr": "Utilisez de brefs plans récurrents du tableau des tours et des réactions des pilotes comme repères dans le montage rapide.",
              "pt": "Use planos breves e recorrentes do quadro de voltas e das reações dos pilotos como referências na montagem rápida."
            },
            "consequence": {
              "en": "Lap boards and reactions can clearly communicate progress and competition. They do not necessarily explain the track’s bends and spatial relationships; established geography also helps viewers interpret rapid detail shots.",
              "nb": "Rundetavler og reaksjoner kan gi tydelig informasjon om framdrift og konkurranse. De forklarer ikke nødvendigvis banens svinger og romlige relasjoner; en etablert geografi gjør også de raske detaljbildene lettere å tolke.",
              "fr": "Les tableaux de tours et les réactions peuvent communiquer clairement la progression et la compétition. Ils n’expliquent pas forcément les virages ni les relations spatiales du circuit ; une géographie établie facilite aussi la lecture des plans de détail rapides.",
              "pt": "Os quadros de voltas e as reações podem comunicar claramente a progressão e a competição. Não explicam necessariamente as curvas e relações espaciais da pista; uma geografia estabelecida também facilita a leitura dos planos rápidos de pormenor."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Caprino combined real-time puppetry with frame-by-frame animation and front projection; Sandemose built the racing car model. Establishing geography before accelerating lets the viewer interpret close-ups and screen direction as changing race positions; detail alone lacks spatial anchors. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Caprino kombinerte sanntidsdukkespill med enkeltbildeanimasjon og frontprojeksjon; Sandemose bygget racerbilen i modell. Å etablere geografien før tempoet økes lar seeren tolke nærbilder og skjermretning som endrede løpsposisjoner; detaljer alene mangler romlige holdepunkter. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Caprino combinait marionnettes en temps réel, animation image par image et projection frontale ; Sandemose construisit le modèle de voiture. Établir la géographie avant d’accélérer permet de lire les gros plans et directions comme des changements de position ; les détails seuls manquent de repères. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Caprino combinou marionetas em tempo real, animação fotograma a fotograma e projeção frontal; Sandemose construiu o modelo do carro. Estabelecer a geografia antes de acelerar permite ler primeiros planos e direções como mudanças de posição; os detalhes isolados carecem de referências espaciais. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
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
      },
      {
        "id": "context2",
        "title": "Løperjenten",
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/L%C3%B8perjenten"
      }
    ],
    "questions": [
      {
        "id": "scenario_betrayal_1981-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the camera keep Kamilla's limited access to an adult conflict central to the scene?",
          "nb": "Hvordan kan kameraet bevare Kamillas begrensede tilgang til de voksnes konflikt som scenens sentrum?",
          "fr": "Comment la caméra peut-elle maintenir l’accès limité de Kamilla au conflit des adultes au centre de la scène ?",
          "pt": "Como pode a câmara manter o acesso limitado de Kamilla ao conflito dos adultos no centro da cena?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Cover the adults' discussions from their own eye level, then cut to Kamilla's reaction.",
              "nb": "Dekk de voksnes samtaler fra deres øyehøyde og klipp deretter til Kamillas reaksjon.",
              "fr": "Filmez les conversations des adultes à leur hauteur de regard, puis coupez sur la réaction de Kamilla.",
              "pt": "Filme as conversas dos adultos à altura dos seus olhos e corte depois para a reação de Kamilla."
            },
            "consequence": {
              "en": "Adult-height coverage can explain the conflict clearly but transfers the audience's knowledge away from Kamilla.",
              "nb": "Opptak i voksenhøyde kan forklare konflikten tydelig, men flytter publikums kunnskap bort fra Kamilla.",
              "fr": "Des plans à hauteur d’adulte clarifient le conflit mais déplacent le savoir du public hors de Kamilla.",
              "pt": "Planos à altura dos adultos clarificam o conflito mas afastam o conhecimento do público de Kamilla."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep the camera beside Kamilla in a long take, using mirrors and open doors to reveal parts of the adults' conflict.",
              "nb": "Behold kameraet ved Kamilla i en lengre tagning, men la speil og åpne dører vise deler av de voksnes konflikt.",
              "fr": "Gardez la caméra auprès de Kamilla dans un plan long, en utilisant les miroirs et les portes ouvertes pour révéler une partie du conflit des adultes.",
              "pt": "Mantenha a câmara junto de Kamilla num plano longo, usando espelhos e portas abertas para revelar parte do conflito dos adultos."
            },
            "consequence": {
              "en": "Reflections and doorways can suggest that the child perceives more than she sees directly. If the image reveals information she cannot register herself, viewers gain a broader perspective than the exercise intends.",
              "nb": "Refleksjoner og døråpninger kan formidle at barnet oppfatter mer enn det hun ser direkte. Dersom bildet avslører opplysninger hun selv ikke kan registrere, får publikum et videre perspektiv enn øvelsen legger opp til.",
              "fr": "Les reflets et les portes peuvent suggérer que l’enfant perçoit davantage que ce qu’elle voit directement. Si l’image révèle des informations auxquelles elle n’a pas accès, le public adopte un point de vue plus large que celui visé par l’exercice.",
              "pt": "Os reflexos e as portas podem sugerir que a criança percebe mais do que vê diretamente. Se a imagem revelar informação que ela própria não consegue captar, o público terá uma perspetiva mais ampla do que a pretendida pelo exercício."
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
          "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective. A child's viewing position makes partial access to information expressive; filming the entire adult conversation first shifts knowledge away from her viewpoint. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk. Barnets synsposisjon gjør begrenset informasjon uttrykksfull; å filme hele voksensamtalen først flytter kunnskapen bort fra hennes perspektiv. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla. La position de regard de l’enfant rend expressif son accès partiel à l’information ; filmer d’abord toute la conversation adulte déplace le savoir hors de son point de vue. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla. A posição do olhar da criança torna expressivo o acesso parcial à informação; filmar primeiro toda a conversa dos adultos desloca o conhecimento da sua perspetiva. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_betrayal_1981-editing",
        "area": "editing",
        "prompt": {
          "en": "How can small events accumulate into Kamilla's changing understanding of her family?",
          "nb": "Hvordan kan små hendelser gradvis bygge opp Kamillas endrede forståelse av familien?",
          "fr": "Comment de petits événements peuvent-ils construire progressivement la compréhension changeante que Kamilla a de sa famille ?",
          "pt": "Como podem pequenos acontecimentos construir gradualmente a compreensão mutável de Kamilla sobre a família?"
        },
        "options": [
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
            },
            "consequence": {
              "en": "An adult summary replaces the gradual discoveries that give the child's story its structure.",
              "nb": "Et voksent sammendrag erstatter de gradvise oppdagelsene som gir barnets fortelling struktur.",
              "fr": "Un résumé adulte remplace les découvertes progressives qui structurent le récit de l’enfant.",
              "pt": "Um resumo adulto substitui descobertas graduais que estruturam a narrativa da criança."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Arrange the family story mainly around the adults' major decisions, with Kamilla's encounters as transitions.",
              "nb": "Ordne familiehistorien hovedsakelig rundt de voksnes store beslutninger, med Kamillas møter som overganger.",
              "fr": "Organisez l’histoire familiale autour des grandes décisions des adultes, les rencontres de Kamilla servant de transitions.",
              "pt": "Organize a história familiar em torno das grandes decisões dos adultos, usando os encontros de Kamilla como transições."
            },
            "consequence": {
              "en": "Adult decisions can form a clear chronology while relegating Kamilla's changing understanding to connective material.",
              "nb": "Voksnes beslutninger kan gi en tydelig kronologi, men reduserer Kamillas endrede forståelse til overgangsmateriale.",
              "fr": "Les décisions adultes donnent une chronologie claire mais réduisent la compréhension de Kamilla à des transitions.",
              "pt": "Decisões adultas dão uma cronologia clara mas reduzem a compreensão de Kamilla a transições."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective. Accumulated observations let the audience discover change alongside the child; organizing only around adult decisions replaces that discovery with explanation. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk. Oppsamlede observasjoner lar publikum oppdage endringen sammen med barnet; organisering bare rundt voksnes beslutninger erstatter oppdagelsen med forklaring. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla. L’accumulation d’observations permet au public de découvrir le changement avec l’enfant ; une structure centrée sur les décisions adultes remplace cette découverte par l’explication. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla. A acumulação de observações permite ao público descobrir a mudança com a criança; uma estrutura centrada nas decisões dos adultos substitui a descoberta pela explicação. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      },
      {
        "id": "scenario_betrayal_1981-sound",
        "area": "sound",
        "prompt": {
          "en": "How can overheard adult dialogue express what Kamilla does not fully understand?",
          "nb": "Hvordan kan delvis overhørt voksentale uttrykke det Kamilla ikke fullt ut forstår?",
          "fr": "Comment des paroles adultes partiellement entendues peuvent-elles exprimer ce que Kamilla ne comprend pas entièrement ?",
          "pt": "Como pode o diálogo dos adultos parcialmente ouvido expressar o que Kamilla não compreende por completo?"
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
              "en": "Keep an offscreen adult voice intelligible while Kamilla's reactions and other sounds suggest that she interprets the words differently.",
              "nb": "La en voksenstemme utenfor bildet være tydelig, mens Kamillas reaksjon og andre lyder viser at hun tolker ordene annerledes.",
              "fr": "Gardez intelligible une voix adulte hors champ tandis que les réactions de Kamilla et les autres sons suggèrent qu’elle interprète les mots autrement.",
              "pt": "Mantenha inteligível uma voz adulta fora de campo enquanto as reações de Kamilla e outros sons sugerem que ela interpreta as palavras de outra forma."
            },
            "consequence": {
              "en": "Intelligible speech can create dramatic irony when viewers understand more than the child. Selectively audible conversation, however, gives stronger access to her uncertainty rather than giving viewers an informational advantage.",
              "nb": "Tydelig tale kan skape dramatisk ironi når publikum forstår mer enn barnet. En selektivt hørbar samtale gir derimot sterkere tilgang til hennes egen usikkerhet fremfor et informasjonsfortrinn for seeren.",
              "fr": "Une parole intelligible peut créer une ironie dramatique lorsque le public comprend davantage que l’enfant. Une conversation partiellement audible donne en revanche un accès plus direct à son incertitude, sans privilégier le savoir du spectateur.",
              "pt": "A fala inteligível pode criar ironia dramática quando o público compreende mais do que a criança. Uma conversa parcialmente audível dá, porém, um acesso mais direto à sua incerteza, sem privilegiar a informação do espectador."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Mix every adult conversation at equal clarity regardless of the child's distance from the speakers.",
              "nb": "Miks alle voksensamtaler like tydelig uansett barnets avstand til dem som snakker.",
              "fr": "Mixez toutes les conversations d’adultes avec la même clarté, quelle que soit la distance de l’enfant.",
              "pt": "Misture todas as conversas dos adultos com igual clareza, independentemente da distância da criança."
            },
            "consequence": {
              "en": "Equal dialogue clarity improves intelligibility but removes the acoustic experience of partial access and distance.",
              "nb": "Lik dialogtydelighet forbedrer forståeligheten, men fjerner den akustiske erfaringen av begrenset tilgang og avstand.",
              "fr": "Une clarté uniforme améliore l’intelligibilité mais supprime l’expérience acoustique de l’accès partiel et de la distance.",
              "pt": "Clareza uniforme melhora a inteligibilidade mas elimina a experiência acústica do acesso parcial e da distância."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Løkkeberg depicts the breakup of a postwar family through Kamilla's childhood perspective. Distance, obstruction and selective intelligibility make the soundtrack share her incomplete knowledge; uniformly clear dialogue gives viewers information beyond her experience. The source establishes the premise or credit; the proposed exercise is an interpretation, not a claim of exact historical technique.",
          "nb": "Løkkeberg skildrer en families oppløsning i etterkrigstiden gjennom Kamillas barneblikk. Avstand, hindringer og selektiv tydelighet lar lydsporet dele hennes ufullstendige kunnskap; like tydelige replikker gir seeren informasjon utover hennes erfaring. Kilden etablerer premiss eller kreditering; øvelsen er en tolkning, ikke en påstand om eksakt historisk teknikk.",
          "fr": "Løkkeberg dépeint la rupture d’une famille d’après-guerre à travers le regard de l’enfant Kamilla. Distance, obstacles et intelligibilité sélective font partager son savoir incomplet ; des dialogues uniformément clairs donnent au public plus d’information qu’à elle. La source établit la prémisse ou le crédit ; l’exercice est une interprétation, non une affirmation technique historique exacte.",
          "pt": "Løkkeberg retrata a rutura de uma família do pós-guerra pelo olhar infantil de Kamilla. Distância, obstáculos e inteligibilidade seletiva fazem partilhar o seu conhecimento incompleto; diálogos uniformemente claros dão ao público mais informação do que a ela. A fonte estabelece a premissa ou o crédito; o exercício é uma interpretação, não uma afirmação sobre técnica histórica exata."
        },
        "sourceIds": [
          "primary"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_farewell_solidarity_1985",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Former radicals confront their own compromises; the film interweaves past, present and dreams.",
      "nb": "Tidligere radikale konfronterer egne kompromisser; filmen veksler mellom fortid, nåtid og drøm.",
      "fr": "D’anciens radicaux affrontent leurs compromis ; le film mêle passé, présent et rêves.",
      "pt": "Antigos radicais confrontam os seus compromissos; o filme entrelaça passado, presente e sonhos."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Adjø solidaritet",
        "publisher": "Cinemateket",
        "url": "https://www.cinemateket.no/filmer/adjo-solidaritet"
      },
      {
        "id": "s1",
        "title": "Adjø solidaritet",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=204225"
      }
    ],
    "questions": [
      {
        "id": "scenario_farewell_solidarity_1985-editing",
        "area": "editing",
        "prompt": {
          "en": "How can shifts in time reveal the tension between youthful political ideals and adult compromises?",
          "nb": "Hvordan kan tidsskifter synliggjøre spenningen mellom ungdommens politiske idealer og voksenlivets kompromisser?",
          "fr": "Comment les changements d’époque peuvent-ils révéler la tension entre idéaux politiques de jeunesse et compromis adultes ?",
          "pt": "Como podem as mudanças temporais revelar a tensão entre ideais políticos da juventude e compromissos adultos?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Juxtapose youthful ideals and adult compromises through motivated temporal transitions.",
              "nb": "Sett ungdomsidealer opp mot voksne kompromisser gjennom motiverte tidsskifter.",
              "fr": "Juxtaposer idéaux de jeunesse et compromis adultes par des transitions temporelles motivées.",
              "pt": "Justapor ideais juvenis e compromissos adultos através de transições temporais motivadas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Arrange the political youth and adult life as two independent chronological blocks without cross-references.",
              "nb": "Ordne den politiske ungdomstiden og voksenlivet i to selvstendige kronologiske blokker uten kryssreferanser.",
              "fr": "Organisez la jeunesse militante et la vie adulte en deux blocs chronologiques indépendants, sans renvois.",
              "pt": "Organize a juventude militante e a vida adulta em dois blocos cronológicos independentes, sem referências cruzadas."
            },
            "consequence": {
              "en": "Separate time blocks clarify chronology but weaken the immediate comparison between ideals and actions.",
              "nb": "Adskilte tidsblokker tydeliggjør kronologien, men svekker den umiddelbare sammenligningen av idealer og handlinger.",
              "fr": "Des blocs temporels séparés clarifient la chronologie mais affaiblissent la comparaison immédiate entre idéaux et actes.",
              "pt": "Blocos temporais separados clarificam a cronologia mas enfraquecem a comparação imediata entre ideais e ações."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal political ideals through objects and conversations in the present without directly dramatizing the characters' youth.",
              "nb": "Vis politiske idealer gjennom gjenstander og samtaler i nåtiden, uten å dramatisere ungdomstiden direkte.",
              "fr": "Révélez les idéaux politiques par des objets et des conversations au présent, sans dramatiser directement la jeunesse des personnages.",
              "pt": "Revele os ideais políticos através de objetos e conversas no presente, sem dramatizar diretamente a juventude das personagens."
            },
            "consequence": {
              "en": "Objects and conversations can make the past present while maintaining a concentrated present-day narrative. Dramatized time shifts offer more scope to juxtapose an earlier action directly with a later compromise.",
              "nb": "Gjenstander og samtaler kan gjøre fortiden nærværende og bevare en konsentrert nåtidsfortelling. Dramatiserte tidsskifter gir større mulighet til å sette en tidligere handling direkte opp mot et senere kompromiss.",
              "fr": "Les objets et les conversations peuvent rendre le passé présent tout en préservant un récit resserré au présent. Les changements d’époque dramatisés permettent davantage de confronter directement une action ancienne à un compromis ultérieur.",
              "pt": "Os objetos e as conversas podem tornar o passado presente, mantendo uma narrativa concentrada na atualidade. As mudanças temporais dramatizadas permitem confrontar mais diretamente uma ação anterior com um compromisso posterior."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Former radicals confront their own compromises; the film interweaves past, present and dreams. A motivated cut between a past ideal and a present decision creates a comparison the viewer can evaluate; isolated chronological blocks weaken that connection. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Tidligere radikale konfronterer egne kompromisser; filmen veksler mellom fortid, nåtid og drøm. Et motivert klipp mellom et tidligere ideal og en beslutning i nåtiden skaper en sammenligning seeren kan vurdere; isolerte tidsblokker svekker forbindelsen. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "D’anciens radicaux affrontent leurs compromis ; le film mêle passé, présent et rêves. Un raccord motivé entre un idéal passé et une décision présente crée une comparaison ; des blocs chronologiques isolés affaiblissent ce lien. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Antigos radicais confrontam os seus compromissos; o filme entrelaça passado, presente e sonhos. Um corte motivado entre um ideal passado e uma decisão presente cria uma comparação; blocos cronológicos isolados enfraquecem essa ligação. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_farewell_solidarity_1985-camera",
        "area": "camera",
        "prompt": {
          "en": "How can composition show the contrast between public authority and private uncertainty?",
          "nb": "Hvordan kan komposisjonen vise kontrasten mellom offentlig autoritet og privat usikkerhet?",
          "fr": "Comment la composition peut-elle montrer le contraste entre autorité publique et incertitude privée ?",
          "pt": "Como pode a composição mostrar o contraste entre autoridade pública e incerteza privada?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use a consistent heroic composition for the characters in both public and private situations.",
              "nb": "Bruk en konsekvent heroisk komposisjon av personene både offentlig og privat.",
              "fr": "Employez une composition constamment héroïque des personnages, en public comme en privé.",
              "pt": "Use uma composição sempre heroica das personagens, tanto em público como em privado."
            },
            "consequence": {
              "en": "A consistently heroic image risks presenting every character's public and private behavior as equally confident.",
              "nb": "Et konsekvent heroisk bilde risikerer å framstille all offentlig og privat atferd som like selvsikker.",
              "fr": "Une image toujours héroïque risque de présenter tous les comportements publics et privés comme également assurés.",
              "pt": "Uma imagem sempre heroica arrisca apresentar todos os comportamentos públicos e privados como igualmente confiantes."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Retain the same symmetrical composition in public and private spaces, varying posture and interpersonal distance.",
              "nb": "Behold samme symmetriske komposisjon i offentlige og private rom, men la kroppsholdning og avstand mellom personene endres.",
              "fr": "Conservez la même composition symétrique dans les espaces publics et privés, en faisant varier les postures et les distances entre les personnages.",
              "pt": "Mantenha a mesma composição simétrica nos espaços públicos e privados, variando a postura e a distância entre as personagens."
            },
            "consequence": {
              "en": "Repeated composition can suggest uncertainty hiding behind a stable public facade. Greater variation in space and framing can make the contrast more immediately visible if that is the scene's primary aim.",
              "nb": "Gjentatt komposisjon kan understreke at usikkerheten skjuler seg bak en stabil offentlig fasade. En større variasjon i rom og utsnitt kan gjøre motsetningen mer umiddelbart synlig dersom det er scenens viktigste mål.",
              "fr": "La répétition de la composition peut suggérer une incertitude cachée derrière une façade publique stable. Une plus grande variation de l’espace et du cadrage peut rendre le contraste plus immédiatement visible si tel est le but principal de la scène.",
              "pt": "A repetição da composição pode sugerir uma incerteza escondida atrás de uma fachada pública estável. Uma maior variação do espaço e do enquadramento pode tornar o contraste mais imediatamente visível se esse for o objetivo principal da cena."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Contrast professional authority and private insecurity through blocking and composition.",
              "nb": "Kontraster profesjonell autoritet og privat usikkerhet gjennom plassering og komposisjon.",
              "fr": "Opposer autorité professionnelle et insécurité privée par le placement et la composition.",
              "pt": "Contrastar autoridade profissional e insegurança privada através da marcação e composição."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Former radicals confront their own compromises; the film interweaves past, present and dreams. Changing placement, scale and access to space gives public status and private vulnerability distinct visual meanings; identical heroic framing erases the contradiction. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Tidligere radikale konfronterer egne kompromisser; filmen veksler mellom fortid, nåtid og drøm. Endringer i plassering, skala og tilgang til rom gir offentlig status og privat sårbarhet ulike visuelle betydninger; identiske heltebilder visker ut motsetningen. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "D’anciens radicaux affrontent leurs compromis ; le film mêle passé, présent et rêves. Varier la disposition, l’échelle et l’accès à l’espace distingue visuellement le statut public et la vulnérabilité privée ; un cadrage héroïque identique efface le contraste. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Antigos radicais confrontam os seus compromissos; o filme entrelaça passado, presente e sonhos. Variar posição, escala e acesso ao espaço distingue visualmente estatuto público e vulnerabilidade privada; enquadramentos heroicos idênticos apagam o contraste. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_farewell_solidarity_1985-research",
        "area": "research",
        "prompt": {
          "en": "How should an ensemble rehearsal plan track the characters' relationships across several periods of their lives?",
          "nb": "Hvordan bør ensemblets prøveplan følge relasjonene gjennom flere perioder av personenes liv?",
          "fr": "Comment un plan de répétition collectif doit-il suivre les relations entre les personnages à différentes périodes de leur vie ?",
          "pt": "Como deve um plano de ensaios de conjunto acompanhar as relações entre personagens em várias fases da vida?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Plan the ensemble using a scene breakdown that tracks generations and time levels.",
              "nb": "Planlegg ensemblet med en sceneoversikt som følger generasjoner og tidsplan.",
              "fr": "Planifier l’ensemble par un découpage suivant générations et niveaux temporels.",
              "pt": "Planear o elenco com uma decomposição de cenas por gerações e níveis temporais."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Develop each actor's scenes separately before comparing how the characters' relationships change over time.",
              "nb": "Utvikle hver skuespillers scener separat før utviklingen i relasjonene over tid sammenlignes.",
              "fr": "Développez séparément les scènes de chaque interprète avant de comparer l’évolution des relations dans le temps.",
              "pt": "Desenvolva separadamente as cenas de cada intérprete antes de comparar a evolução das relações ao longo do tempo."
            },
            "consequence": {
              "en": "Individual rehearsals may develop credible performances but postpone discovery of shared relational inconsistencies.",
              "nb": "Individuelle prøver kan utvikle troverdig spill, men utsetter oppdagelsen av uoverensstemmelser i felles relasjoner.",
              "fr": "Des répétitions individuelles peuvent enrichir le jeu mais retardent la découverte des incohérences relationnelles.",
              "pt": "Ensaios individuais podem enriquecer a interpretação mas atrasam a descoberta de incoerências relacionais."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Schedule the ensemble without tracking characters across periods.",
              "nb": "Planlegg ensemblet uten å følge figurene gjennom tidsperiodene.",
              "fr": "Planifier l’ensemble sans suivre les personnages entre les époques.",
              "pt": "Planear o elenco sem acompanhar personagens entre épocas."
            },
            "consequence": {
              "en": "An ensemble plan without timelines makes changes in relationships hard to maintain across periods.",
              "nb": "En ensembleplan uten tidslinjer gjør relasjonenes utvikling vanskelig å ivareta på tvers av tidsperioder.",
              "fr": "Un plan collectif sans chronologie rend difficile le suivi des relations entre les époques.",
              "pt": "Um plano coletivo sem cronologia dificulta acompanhar relações entre épocas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Former radicals confront their own compromises; the film interweaves past, present and dreams. A shared scene and timeline overview helps actors preserve continuities and deliberate changes across periods; rehearsing roles in isolation can conceal relational inconsistencies. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Tidligere radikale konfronterer egne kompromisser; filmen veksler mellom fortid, nåtid og drøm. En felles scene- og tidsoversikt hjelper skuespillerne å bevare kontinuitet og bevisste endringer; isolerte rolleprøver kan skjule uoverensstemmelser i relasjonene. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "D’anciens radicaux affrontent leurs compromis ; le film mêle passé, présent et rêves. Une vue commune des scènes et de la chronologie aide à préserver continuités et évolutions voulues ; des répétitions isolées peuvent masquer des incohérences relationnelles. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Antigos radicais confrontam os seus compromissos; o filme entrelaça passado, presente e sonhos. Uma visão comum das cenas e da cronologia ajuda a preservar continuidades e mudanças deliberadas; ensaios isolados podem ocultar incoerências relacionais. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_x_1986",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Einarson juxtaposes an unequal relationship with fragmented observations of Oslo's marginal and fashionable milieus.",
      "nb": "Einarson setter en ulik maktrelasjon opp mot fragmenterte observasjoner av Oslos marginale og trendy miljøer.",
      "fr": "Einarson juxtapose une relation inégale à des observations fragmentées des milieux marginaux et branchés d’Oslo.",
      "pt": "Einarson contrapõe uma relação desigual a observações fragmentadas dos meios marginais e da moda em Oslo."
    },
    "sources": [
      {
        "id": "s0",
        "title": "X",
        "publisher": "Cinemateket",
        "url": "https://www.cinemateket.no/filmer/x"
      },
      {
        "id": "s1",
        "title": "X",
        "publisher": "Norsk filmklubbforbund",
        "url": "https://filmklubb.no/film/x/"
      }
    ],
    "questions": [
      {
        "id": "scenario_x_1986-editing",
        "area": "editing",
        "prompt": {
          "en": "How can fragmented observations of Oslo's different social environments connect without imposing a conventional plot?",
          "nb": "Hvordan kan fragmenterte observasjoner av Oslos ulike sosiale miljøer knyttes sammen uten å påtvinge dem et konvensjonelt plott?",
          "fr": "Comment relier des observations fragmentaires des différents milieux sociaux d’Oslo sans leur imposer une intrigue conventionnelle ?",
          "pt": "Como ligar observações fragmentadas dos diferentes meios sociais de Oslo sem lhes impor um enredo convencional?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Connect city episodes by association while preserving their distinct perspectives.",
              "nb": "Knytt byepisoder sammen gjennom assosiasjoner uten å viske ut perspektivene.",
              "fr": "Relier les épisodes urbains par association en préservant leurs perspectives.",
              "pt": "Ligar episódios urbanos por associação, preservando as suas perspetivas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Group the fragments by location rather than by the changing relationships and associations between the characters.",
              "nb": "Grupper fragmentene etter opptakssted fremfor skiftende relasjoner og assosiasjoner mellom personene.",
              "fr": "Regroupez les fragments par lieu plutôt que par les relations et associations changeantes entre les personnages.",
              "pt": "Agrupe os fragmentos por local em vez das relações e associações mutáveis entre as personagens."
            },
            "consequence": {
              "en": "Grouping by location clarifies geography but does not necessarily reveal the social connections between the fragments.",
              "nb": "Gruppering etter sted tydeliggjør geografien, men viser ikke nødvendigvis de sosiale forbindelsene mellom fragmentene.",
              "fr": "Un classement par lieux clarifie la géographie sans nécessairement révéler les liens sociaux entre fragments.",
              "pt": "Agrupar por locais clarifica a geografia sem necessariamente revelar ligações sociais entre fragmentos."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a recurring walk through the city as a loose frame for the fragments, without giving every encounter a fixed causal chain.",
              "nb": "La en tilbakevendende byvandring fungere som løs ramme rundt fragmentene, uten å gi hvert møte en fast årsakskjede.",
              "fr": "Utilisez une déambulation urbaine récurrente comme cadre souple des fragments, sans imposer à chaque rencontre une chaîne causale fixe.",
              "pt": "Use uma caminhada urbana recorrente como moldura flexível dos fragmentos, sem impor a cada encontro uma cadeia causal fixa."
            },
            "consequence": {
              "en": "A walk can provide orientation and rhythmic recognition without conventional plotting. The frame may nevertheless privilege one person's route over shifting associations between social settings.",
              "nb": "En vandring kan skape orientering og rytmisk gjenkjennelse uten et konvensjonelt plott. Rammen kan likevel gi én persons rute større betydning enn de skiftende assosiasjonene mellom miljøene.",
              "fr": "La déambulation peut fournir des repères et une reconnaissance rythmique sans intrigue conventionnelle. Le cadre risque toutefois de privilégier le parcours d’une personne au détriment des associations changeantes entre les milieux.",
              "pt": "A caminhada pode oferecer orientação e reconhecimento rítmico sem uma intriga convencional. A moldura poderá, contudo, privilegiar o percurso de uma pessoa em detrimento das associações variáveis entre os meios sociais."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Einarson juxtaposes an unequal relationship with fragmented observations of Oslo's marginal and fashionable milieus. Associative cuts can connect gestures, spaces and social contrasts while leaving each perspective distinct; grouping solely by location may flatten those relationships. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Einarson setter en ulik maktrelasjon opp mot fragmenterte observasjoner av Oslos marginale og trendy miljøer. Assosiative klipp kan knytte gester, rom og sosiale kontraster sammen samtidig som perspektivene forblir ulike; gruppering bare etter sted kan flate ut relasjonene. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Einarson juxtapose une relation inégale à des observations fragmentées des milieux marginaux et branchés d’Oslo. Les raccords associatifs relient gestes, espaces et contrastes sociaux tout en préservant les perspectives ; un regroupement uniquement géographique peut aplatir ces relations. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Einarson contrapõe uma relação desigual a observações fragmentadas dos meios marginais e da moda em Oslo. Cortes associativos ligam gestos, espaços e contrastes sociais preservando perspetivas distintas; agrupar apenas por local pode reduzir essas relações. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_x_1986-sound",
        "area": "sound",
        "prompt": {
          "en": "How can contrasting music from different urban environments change the viewer's interpretation of the images?",
          "nb": "Hvordan kan kontrasterende musikk fra ulike bymiljøer endre seerens tolkning av bildene?",
          "fr": "Comment des musiques contrastées issues de différents milieux urbains peuvent-elles modifier l’interprétation des images ?",
          "pt": "Como pode música contrastante de diferentes meios urbanos alterar a interpretação das imagens?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Present music from each setting as sound within the scene, keeping city ambience between musical passages.",
              "nb": "La musikk fra hvert miljø høres som lyd i selve scenen, og behold byens reallyd mellom musikkinnslagene.",
              "fr": "Faites entendre la musique de chaque milieu à l’intérieur de la scène, en conservant les sons urbains entre les passages musicaux.",
              "pt": "Apresente a música de cada meio como som dentro da cena, mantendo o ambiente urbano entre as passagens musicais."
            },
            "consequence": {
              "en": "Music grounded in the setting can give each milieu its own identity and preserve its acoustic character. Testing music across different images also lets learners investigate how sound changes interpretation independently of location.",
              "nb": "Stedstilknyttet musikk kan gi miljøene egen identitet og bevare deres akustiske særpreg. Ved også å prøve musikken på tvers av bilder kan eleven undersøke hvordan lyd endrer tolkningen uavhengig av opptaksstedet.",
              "fr": "Une musique ancrée dans le lieu peut donner à chaque milieu son identité et préserver son caractère acoustique. L’essayer sur différentes images permet aussi d’étudier comment le son transforme l’interprétation indépendamment du lieu.",
              "pt": "A música ligada ao local pode dar identidade própria a cada meio e preservar o seu caráter acústico. Experimentá-la também sobre imagens diferentes permite estudar como o som altera a interpretação independentemente do local."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use one uninterrupted musical atmosphere across the different urban subcultures.",
              "nb": "Bruk én uavbrutt musikalsk atmosfære på tvers av de ulike urbane subkulturene.",
              "fr": "Utilisez une seule ambiance musicale continue pour les différents milieux urbains.",
              "pt": "Use uma única atmosfera musical contínua nos diferentes meios urbanos."
            },
            "consequence": {
              "en": "A single atmosphere creates sonic continuity but may erase distinctions between different urban environments.",
              "nb": "Én felles atmosfære skaper lydlig kontinuitet, men kan viske ut skillet mellom ulike bymiljøer.",
              "fr": "Une ambiance unique crée une continuité sonore mais peut effacer les distinctions entre milieux urbains.",
              "pt": "Uma atmosfera única cria continuidade sonora mas pode apagar distinções entre meios urbanos."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test how contrasting local band music changes the meaning of urban images.",
              "nb": "Prøv hvordan kontrasterende lokal bandmusikk endrer meningen i bybildene.",
              "fr": "Tester comment des musiques de groupes locaux modifient le sens des images urbaines.",
              "pt": "Testar como músicas de bandas locais alteram o sentido das imagens urbanas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Einarson juxtaposes an unequal relationship with fragmented observations of Oslo's marginal and fashionable milieus. Testing different tracks against the same image makes their social associations and rhythmic effects perceptible; a single continuous atmosphere may obscure the contrasts. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Einarson setter en ulik maktrelasjon opp mot fragmenterte observasjoner av Oslos marginale og trendy miljøer. Å prøve ulike musikkspor mot samme bilde synliggjør sosiale assosiasjoner og rytmiske virkninger; én sammenhengende atmosfære kan skjule kontrastene. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Einarson juxtapose une relation inégale à des observations fragmentées des milieux marginaux et branchés d’Oslo. Comparer plusieurs musiques sur la même image révèle leurs associations sociales et leurs effets rythmiques ; une ambiance continue peut masquer ces contrastes. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Einarson contrapõe uma relação desigual a observações fragmentadas dos meios marginais e da moda em Oslo. Comparar músicas diferentes sobre a mesma imagem revela associações sociais e efeitos rítmicos; uma atmosfera contínua pode ocultar os contrastes. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_x_1986-research",
        "area": "research",
        "prompt": {
          "en": "What preparation addresses the unequal power relationship critically while protecting younger performers?",
          "nb": "Hvilket forarbeid behandler den skjeve maktrelasjonen kritisk samtidig som yngre skuespillere beskyttes?",
          "fr": "Quelle préparation traite de manière critique la relation de pouvoir inégale tout en protégeant les jeunes interprètes ?",
          "pt": "Que preparação trata criticamente a relação desigual de poder protegendo os intérpretes mais jovens?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Research the city's subcultures without examining how the unequal relationship shapes each character's perspective.",
              "nb": "Undersøk byens subkulturer uten å se på hvordan den ujevne relasjonen former personenes perspektiv.",
              "fr": "Étudiez les sous-cultures urbaines sans examiner comment la relation inégale façonne le point de vue des personnages.",
              "pt": "Estude as subculturas urbanas sem examinar como a relação desigual molda a perspetiva das personagens."
            },
            "consequence": {
              "en": "Subculture research may enrich the setting but leaves the central ethical question of power and performer safeguarding unresolved.",
              "nb": "Research på subkulturer kan berike miljøet, men lar det sentrale etiske spørsmålet om makt og beskyttelse av skuespillere stå uløst.",
              "fr": "La recherche sur les sous-cultures enrichit le milieu mais laisse ouverte la question éthique du pouvoir et de la protection des interprètes.",
              "pt": "A pesquisa sobre subculturas enriquece o meio mas deixa por resolver a questão ética do poder e da proteção dos intérpretes."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Address the adult-child power imbalance critically and protect young performers.",
              "nb": "Behandle maktubalansen mellom voksen og barn kritisk og beskytt unge skuespillere.",
              "fr": "Examiner de façon critique le déséquilibre adulte-enfant et protéger les jeunes interprètes.",
              "pt": "Examinar criticamente o desequilíbrio adulto-criança e proteger jovens intérpretes."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat the unequal relationship as an uncomplicated romance.",
              "nb": "Behandle den ujevne relasjonen som en ukomplisert romanse.",
              "fr": "Traiter la relation inégale comme une romance sans problème.",
              "pt": "Tratar a relação desigual como um romance sem problemas."
            },
            "consequence": {
              "en": "Treating an unequal adult-child relationship as uncomplicated romance obscures the power imbalance and risks normalizing harm.",
              "nb": "Å behandle en ujevn voksen-barn-relasjon som ukomplisert romanse skjuler maktubalansen og kan normalisere skade.",
              "fr": "Traiter une relation adulte-enfant inégale comme une romance simple masque le déséquilibre de pouvoir et risque de normaliser le préjudice.",
              "pt": "Tratar uma relação desigual entre adulto e criança como romance simples oculta o desequilíbrio de poder e arrisca normalizar o dano."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Einarson juxtaposes an unequal relationship with fragmented observations of Oslo's marginal and fashionable milieus. Explicitly examining power and establishing age-appropriate safeguards are essential to responsible portrayal; research into subcultures alone does not address these obligations. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Einarson setter en ulik maktrelasjon opp mot fragmenterte observasjoner av Oslos marginale og trendy miljøer. En eksplisitt undersøkelse av makt og alderstilpassede sikkerhetstiltak er avgjørende for ansvarlig framstilling; research på subkulturer alene dekker ikke dette ansvaret. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Einarson juxtapose une relation inégale à des observations fragmentées des milieux marginaux et branchés d’Oslo. Examiner explicitement le pouvoir et établir des protections adaptées à l’âge est essentiel ; étudier les sous-cultures ne suffit pas à ces obligations. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Einarson contrapõe uma relação desigual a observações fragmentadas dos meios marginais e da moda em Oslo. Examinar explicitamente o poder e estabelecer proteções adequadas à idade é essencial; estudar subculturas não basta para cumprir estas obrigações. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_uno_2004",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "David's gym loyalties collide with his dying father's needs; John Andreas Andersen is credited for cinematography and co-direction.",
      "nb": "Davids lojalitet til treningsmiljøet kolliderer med farens sykdom; John Andreas Andersen er kreditert for foto og medregi.",
      "fr": "La loyauté de David envers la salle de sport heurte les besoins de son père mourant ; John Andreas Andersen signe l’image et la coréalisation.",
      "pt": "A lealdade de David ao ginásio colide com as necessidades do pai moribundo; John Andreas Andersen assina a fotografia e a correalização."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Uno",
        "publisher": "Nasjonalbiblioteket",
        "url": "https://www.nb.no/filmografi/show?id=799692"
      },
      {
        "id": "s1",
        "title": "Uno",
        "publisher": "Film Fest Gent",
        "url": "https://www.filmfestival.be/en/film/uno"
      }
    ],
    "questions": [
      {
        "id": "scenario_uno_2004-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the gym and David's home be filmed to express the competing pressures on him?",
          "nb": "Hvordan kan treningsstudioet og Davids hjem filmes for å uttrykke det motstridende presset han står i?",
          "fr": "Comment filmer la salle de sport et le domicile de David pour exprimer les pressions contradictoires qu’il subit ?",
          "pt": "Como filmar o ginásio e a casa de David para expressar as pressões contraditórias que enfrenta?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the same intimate handheld camera in both spaces, varying body language and distance from other people.",
              "nb": "Bruk samme nære håndholdte kamera i begge rommene, men la kroppsspråk og avstand til andre personer variere.",
              "fr": "Utilisez la même caméra portée et proche dans les deux espaces, en faisant varier le langage corporel et la distance aux autres.",
              "pt": "Use a mesma câmara à mão e próxima nos dois espaços, variando a linguagem corporal e a distância às outras pessoas."
            },
            "consequence": {
              "en": "A shared camera approach can preserve closeness to David across settings. Greater variation in group placement and spatial expression can make conflicting pressures more visible without relying on performance alone.",
              "nb": "Et felles kameraopplegg kan bevare nærheten til David på tvers av miljøene. En tydeligere variasjon i gruppenes plassering og romlige uttrykk kan gjøre det motstridende presset mer synlig uten å være avhengig av spillet alene.",
              "fr": "Une approche commune peut préserver la proximité avec David dans les deux milieux. Une variation plus nette des placements collectifs et de l’espace peut rendre les pressions contradictoires plus visibles sans dépendre uniquement du jeu.",
              "pt": "Uma abordagem comum pode preservar a proximidade com David nos dois meios. Uma maior variação da disposição dos grupos e do espaço pode tornar as pressões contraditórias mais visíveis sem depender apenas da interpretação."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Contrast the gym's collective physical presence with the vulnerable domestic space.",
              "nb": "Kontraster treningsstudioets kollektive kroppslighet med det sårbare hjemmet.",
              "fr": "Opposer la présence physique collective du gymnase à l’espace domestique vulnérable.",
              "pt": "Contrastar a presença física coletiva do ginásio com o espaço doméstico vulnerável."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use tight heroic portraits in both environments, reducing the contrast between collective pressure and private vulnerability.",
              "nb": "Bruk tette heroiske portretter i begge miljøene slik at kontrasten mellom gruppepress og privat sårbarhet blir mindre.",
              "fr": "Employez des portraits héroïques serrés dans les deux milieux, atténuant le contraste entre pression collective et vulnérabilité privée.",
              "pt": "Use retratos heroicos fechados nos dois ambientes, reduzindo o contraste entre pressão coletiva e vulnerabilidade privada."
            },
            "consequence": {
              "en": "Heroic portraits emphasize strength but can conceal the contrast between group pressure and family vulnerability.",
              "nb": "Heroiske portretter fremhever styrke, men kan skjule kontrasten mellom gruppepress og familiens sårbarhet.",
              "fr": "Des portraits héroïques valorisent la force mais peuvent masquer le contraste entre pression collective et vulnérabilité familiale.",
              "pt": "Retratos heroicos valorizam força mas podem ocultar o contraste entre pressão coletiva e vulnerabilidade familiar."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "David's gym loyalties collide with his dying father's needs; John Andreas Andersen is credited for cinematography and co-direction. Different group arrangements and intimate distances can make collective expectations and family vulnerability felt; identical heroic portraits diminish the contrast. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Davids lojalitet til treningsmiljøet kolliderer med farens sykdom; John Andreas Andersen er kreditert for foto og medregi. Ulik gruppeplassering og intim avstand kan gjøre gruppeforventninger og familiens sårbarhet merkbare; identiske helteportretter svekker kontrasten. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La loyauté de David envers la salle de sport heurte les besoins de son père mourant ; John Andreas Andersen signe l’image et la coréalisation. Des dispositions collectives et distances intimes différentes rendent sensibles les attentes du groupe et la vulnérabilité familiale ; des portraits héroïques identiques réduisent ce contraste. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A lealdade de David ao ginásio colide com as necessidades do pai moribundo; John Andreas Andersen assina a fotografia e a correalização. Disposições coletivas e distâncias íntimas diferentes tornam percetíveis expectativas do grupo e vulnerabilidade familiar; retratos heroicos idênticos reduzem o contraste. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_uno_2004-editing",
        "area": "editing",
        "prompt": {
          "en": "How can the turning point make loyalty to the gym community collide directly with a family obligation?",
          "nb": "Hvordan kan vendepunktet la lojaliteten til treningsmiljøet kollidere direkte med en familieforpliktelse?",
          "fr": "Comment le tournant dramatique peut-il faire entrer directement en conflit la loyauté envers le groupe sportif et une obligation familiale ?",
          "pt": "Como pode o ponto de viragem colocar diretamente em conflito a lealdade ao grupo do ginásio e uma obrigação familiar?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build the turning point around the incompatible deadlines of loyalty and family.",
              "nb": "Bygg vendepunktet rundt de uforenlige tidsfristene for lojalitet og familie.",
              "fr": "Construire le tournant autour des échéances incompatibles de loyauté et de famille.",
              "pt": "Construir a viragem em torno dos prazos incompatíveis de lealdade e família."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let one obligation dominate the turning point, revealing its consequences for the other in a subsequent scene.",
              "nb": "La én forpliktelse dominere vendepunktet, og avslør konsekvensene for den andre i en etterfølgende scene.",
              "fr": "Laissez une obligation dominer le tournant narratif, puis révélez ses conséquences pour l’autre dans une scène ultérieure.",
              "pt": "Deixe uma obrigação dominar o ponto de viragem e revele as consequências para a outra numa cena posterior."
            },
            "consequence": {
              "en": "A delayed consequence can create surprise and give the decision new meaning retrospectively. Simultaneous deadlines, by contrast, make the impossible choice visible before David acts, not just afterward.",
              "nb": "En forsinket konsekvens kan skape overraskelse og gi beslutningen en ny betydning i ettertid. Samtidige tidsfrister gjør derimot det umulige valget synlig før David handler, ikke bare etterpå.",
              "fr": "Une conséquence différée peut créer une surprise et donner rétrospectivement un nouveau sens à la décision. Des échéances simultanées rendent au contraire le choix impossible perceptible avant l’action de David, et non seulement après.",
              "pt": "Uma consequência adiada pode criar surpresa e atribuir retrospetivamente um novo sentido à decisão. Prazos simultâneos tornam, pelo contrário, a escolha impossível visível antes de David agir, e não apenas depois."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Follow each obligation in a self-contained sequence rather than juxtaposing their competing deadlines.",
              "nb": "Følg hver forpliktelse i en selvstendig sekvens fremfor å stille de konkurrerende tidsfristene opp mot hverandre.",
              "fr": "Suivez chaque obligation dans une séquence autonome au lieu de juxtaposer les échéances concurrentes.",
              "pt": "Siga cada obrigação numa sequência autónoma em vez de justapor os prazos concorrentes."
            },
            "consequence": {
              "en": "Self-contained sequences clarify each obligation but reduce the pressure created when both demand action at once.",
              "nb": "Selvstendige sekvenser tydeliggjør hver forpliktelse, men reduserer presset som oppstår når begge krever handling samtidig.",
              "fr": "Des séquences autonomes clarifient chaque obligation mais réduisent la pression de devoir agir simultanément.",
              "pt": "Sequências autónomas clarificam cada obrigação mas reduzem a pressão de agir simultaneamente."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "David's gym loyalties collide with his dying father's needs; John Andreas Andersen is credited for cinematography and co-direction. Competing deadlines make every delay meaningful and force a choice; resolving or isolating one obligation removes the immediate conflict. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Davids lojalitet til treningsmiljøet kolliderer med farens sykdom; John Andreas Andersen er kreditert for foto og medregi. Konkurrerende tidsfrister gjør hver forsinkelse betydningsfull og tvinger fram et valg; å løse eller isolere én forpliktelse fjerner den umiddelbare konflikten. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La loyauté de David envers la salle de sport heurte les besoins de son père mourant ; John Andreas Andersen signe l’image et la coréalisation. Des échéances concurrentes donnent du poids à chaque retard et imposent un choix ; résoudre ou isoler une obligation supprime le conflit immédiat. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A lealdade de David ao ginásio colide com as necessidades do pai moribundo; John Andreas Andersen assina a fotografia e a correalização. Prazos concorrentes dão peso a cada atraso e impõem uma escolha; resolver ou isolar uma obrigação elimina o conflito imediato. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_uno_2004-research",
        "area": "research",
        "prompt": {
          "en": "What actor preparation can help the camera team understand David's divided loyalties before the shot plan is fixed?",
          "nb": "Hvilke skuespillerprøver kan hjelpe fototeamet å forstå Davids delte lojalitet før bildeplanen låses?",
          "fr": "Quelle préparation des acteurs aide l’équipe image à comprendre les loyautés divisées de David avant de fixer le découpage ?",
          "pt": "Que preparação dos atores ajuda a equipa de imagem a compreender as lealdades divididas de David antes de fixar os planos?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce the protagonist to an action stereotype with no family obligations.",
              "nb": "Reduser hovedpersonen til en actionstereotyp uten familieforpliktelser.",
              "fr": "Réduire le protagoniste à un stéréotype d’action sans obligations familiales.",
              "pt": "Reduzir o protagonista a um estereótipo de ação sem obrigações familiares."
            },
            "consequence": {
              "en": "Reducing David to an action stereotype discards the family commitments that give his dilemma emotional weight.",
              "nb": "Å redusere David til en actionstereotyp fjerner familieforpliktelsene som gir dilemmaet følelsesmessig tyngde.",
              "fr": "Réduire David à un stéréotype d’action écarte les engagements familiaux qui donnent du poids au dilemme.",
              "pt": "Reduzir David a um estereótipo de ação elimina compromissos familiares que dão peso ao dilema."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Rehearse physical confidence in the training environment but leave family scenes until the camera setup is fixed.",
              "nb": "Øv på fysisk selvsikkerhet i treningsmiljøet, men utsett familiescenene til bildeplanen er låst.",
              "fr": "Répétez l’assurance physique dans le milieu sportif, mais reportez les scènes familiales jusqu’au verrouillage du dispositif caméra.",
              "pt": "Ensaie a confiança física no ginásio, mas adie as cenas familiares até fixar o plano de câmara."
            },
            "consequence": {
              "en": "Physical confidence rehearsals can establish group behavior but leave the contrasting family performance unexplored until framing is fixed.",
              "nb": "Prøver på fysisk selvsikkerhet kan etablere gruppeatferd, men lar det kontrasterende familiespillet stå uprøvd til utsnittene er låst.",
              "fr": "Travailler l’assurance physique établit le comportement collectif mais laisse le jeu familial inexploré avant de fixer les cadres.",
              "pt": "Ensaiar confiança física estabelece comportamento coletivo mas deixa a interpretação familiar por explorar antes de fixar os enquadramentos."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse the moral dilemma with actors before planning coverage.",
              "nb": "Prøv det moralske dilemmaet med skuespillerne før bildeplanlegging.",
              "fr": "Répéter le dilemme moral avec les acteurs avant le découpage.",
              "pt": "Ensaiar o dilema moral com os atores antes de planear a cobertura."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "David's gym loyalties collide with his dying father's needs; John Andreas Andersen is credited for cinematography and co-direction. Rehearsing both obligations reveals changes in gesture, hesitation and attention that can guide framing; training-room performance alone misses the family stakes. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Davids lojalitet til treningsmiljøet kolliderer med farens sykdom; John Andreas Andersen er kreditert for foto og medregi. Å prøve begge forpliktelsene avdekker endringer i gester, nøling og oppmerksomhet som kan styre utsnittene; spill i treningsrommet alene overser familiens betydning. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La loyauté de David envers la salle de sport heurte les besoins de son père mourant ; John Andreas Andersen signe l’image et la coréalisation. Répéter les deux obligations révèle gestes, hésitations et attention utiles au cadrage ; le jeu dans la salle de sport seul néglige les enjeux familiaux. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A lealdade de David ao ginásio colide com as necessidades do pai moribundo; John Andreas Andersen assina a fotografia e a correalização. Ensaiar ambas as obrigações revela gestos, hesitações e atenção úteis ao enquadramento; trabalhar apenas no ginásio ignora os conflitos familiares. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_reprise_2006",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Trier describes literary-inspired voiceover and montage as ways of expressing trains of thought; the opening imagines possible futures for two writers.",
      "nb": "Trier beskriver litterært inspirert fortellerstemme og montasje som uttrykk for tankerekker; åpningen forestiller seg to forfatteres mulige framtider.",
      "fr": "Trier décrit la voix off et le montage inspirés de la littérature comme des formes de pensée ; l’ouverture imagine les futurs possibles de deux écrivains.",
      "pt": "Trier descreve voz-off e montagem inspiradas na literatura como formas de pensamento; a abertura imagina futuros possíveis de dois escritores."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Reprise",
        "publisher": "Film Comment",
        "url": "https://www.filmcomment.com/interview-joachim-trier-director-of-oslo-august-31st/"
      },
      {
        "id": "s1",
        "title": "Reprise",
        "publisher": "16:9",
        "url": "https://16-9.dk/2018/08/ting-der-er-svaere/"
      }
    ],
    "questions": [
      {
        "id": "scenario_reprise_2006-editing",
        "area": "editing",
        "prompt": {
          "en": "How can an opening montage show possible futures without presenting them as events that have already happened?",
          "nb": "Hvordan kan en åpningsmontasje vise mulige framtider uten å framstille dem som hendelser som allerede har skjedd?",
          "fr": "Comment un montage d’ouverture peut-il montrer des futurs possibles sans les présenter comme des événements déjà survenus ?",
          "pt": "Como pode uma montagem inicial mostrar futuros possíveis sem os apresentar como acontecimentos já ocorridos?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Collect the imagined futures in a single closing montage after the present-day choice has been resolved.",
              "nb": "Samle de forestilte framtidene i én avsluttende montasje etter at valget i nåtiden er avgjort.",
              "fr": "Rassemblez les futurs imaginés dans un montage final, après la résolution du choix au présent.",
              "pt": "Reúna os futuros imaginados numa montagem final, depois de resolver a escolha no presente."
            },
            "consequence": {
              "en": "A final montage could work as a reflection, but postponing it removes the uncertainty from the opening decision.",
              "nb": "En avsluttende montasje kan fungere som refleksjon, men utsettelsen fjerner usikkerheten fra åpningsvalget.",
              "fr": "Un montage final peut servir de réflexion, mais le reporter retire l’incertitude de la décision initiale.",
              "pt": "Uma montagem final pode funcionar como reflexão, mas adiá-la retira a incerteza da decisão inicial."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Present every imagined future as confirmed chronological fact.",
              "nb": "Vis alle forestilte framtider som bekreftede kronologiske fakta.",
              "fr": "Présenter chaque avenir imaginé comme un fait chronologique confirmé.",
              "pt": "Apresentar cada futuro imaginado como facto cronológico confirmado."
            },
            "consequence": {
              "en": "Treating imagined futures as factual events removes the distinction between possibility and actual chronology.",
              "nb": "Å behandle forestilte framtider som faktiske hendelser fjerner skillet mellom mulighet og faktisk kronologi.",
              "fr": "Traiter les futurs imaginés comme des faits supprime la distinction entre possibilité et chronologie réelle.",
              "pt": "Tratar futuros imaginados como factos elimina a distinção entre possibilidade e cronologia real."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Create a montage of possible futures, then return to the present decision.",
              "nb": "Lag en montasje av mulige framtider, og vend tilbake til valget i nåtiden.",
              "fr": "Créer un montage de futurs possibles, puis revenir à la décision présente.",
              "pt": "Criar uma montagem de futuros possíveis e regressar à decisão presente."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Trier describes literary-inspired voiceover and montage as ways of expressing trains of thought; the opening imagines possible futures for two writers. Returning to the unresolved present makes imagined outcomes conditional and connects speculation to a decision; presenting them as fixed chronology eliminates that uncertainty. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Trier beskriver litterært inspirert fortellerstemme og montasje som uttrykk for tankerekker; åpningen forestiller seg to forfatteres mulige framtider. Tilbakevending til den uavklarte nåtiden gjør de forestilte utfallene betingede og knytter spekulasjon til et valg; fast kronologi fjerner usikkerheten. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Trier décrit la voix off et le montage inspirés de la littérature comme des formes de pensée ; l’ouverture imagine les futurs possibles de deux écrivains. Revenir au présent non résolu rend les futurs imaginés conditionnels et relie la spéculation à une décision ; une chronologie fixe supprime cette incertitude. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Trier descreve voz-off e montagem inspiradas na literatura como formas de pensamento; a abertura imagina futuros possíveis de dois escritores. Regressar ao presente por resolver torna os futuros imaginados condicionais e liga a especulação a uma decisão; a cronologia fixa elimina a incerteza. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_reprise_2006-sound",
        "area": "sound",
        "prompt": {
          "en": "How can voice-over introduce imagined possibilities that extend beyond the images of the present moment?",
          "nb": "Hvordan kan fortellerstemmen introdusere forestilte muligheter som går utover bildene av øyeblikket i nåtiden?",
          "fr": "Comment la voix off peut-elle introduire des possibilités imaginées au-delà des images du moment présent ?",
          "pt": "Como pode a voz off introduzir possibilidades imaginadas para além das imagens do momento presente?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Let narration open possibilities beyond what the images immediately show.",
              "nb": "La fortellerstemmen åpne muligheter utover det bildene umiddelbart viser.",
              "fr": "Laisser la narration ouvrir des possibilités au-delà des images visibles.",
              "pt": "Deixar a narração abrir possibilidades além do que as imagens mostram."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let the narrator describe the characters’ hopes in the present tense while the images remain in the immediate situation.",
              "nb": "La fortellerstemmen beskrive hovedpersonenes håp i presens, mens bildene blir værende i den konkrete situasjonen.",
              "fr": "Faites décrire au narrateur les espoirs des personnages au présent, tandis que les images restent dans la situation immédiate.",
              "pt": "Deixe o narrador descrever no presente as esperanças das personagens, enquanto as imagens permanecem na situação imediata."
            },
            "consequence": {
              "en": "Such a voice can bring us closer to the characters’ current expectations. It opens fewer concrete alternative futures than a narration that allows imagined events to unfold.",
              "nb": "En slik stemme kan skape nærhet til personenes nåværende forventninger. Den åpner færre konkrete alternative framtidsforløp enn en forteller som lar forestilte hendelser utspille seg.",
              "fr": "Cette voix peut rapprocher le public des attentes présentes des personnages. Elle ouvre moins d’avenirs alternatifs concrets qu’une narration laissant se déployer des événements imaginés.",
              "pt": "Essa voz pode aproximar-nos das expectativas atuais das personagens. Abre menos futuros alternativos concretos do que uma narração que permite desenvolver acontecimentos imaginados."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Record a neutral retrospective narrator who explains only events confirmed by the plot.",
              "nb": "Spill inn en nøytral, tilbakeskuende forteller som bare forklarer hendelser plottet bekrefter.",
              "fr": "Enregistrez une narration rétrospective neutre qui explique uniquement les événements confirmés par l’intrigue.",
              "pt": "Grave uma narração retrospetiva neutra que explique apenas acontecimentos confirmados pelo enredo."
            },
            "consequence": {
              "en": "A factual retrospective voice gives a stable account but restricts the imaginative freedom of an uncertain present.",
              "nb": "En retrospektiv faktastemme gir et stabilt hendelsesforløp, men begrenser den forestillingsmessige friheten i en usikker nåtid.",
              "fr": "Une voix rétrospective factuelle stabilise le récit mais réduit la liberté imaginative du présent incertain.",
              "pt": "Uma voz retrospetiva factual estabiliza o relato mas reduz a liberdade imaginativa do presente incerto."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Trier describes literary-inspired voiceover and montage as ways of expressing trains of thought; the opening imagines possible futures for two writers. A speculative voice can create alternative trajectories rather than simply confirm visible events; a retrospective factual narrator narrows the field of possibility. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Trier beskriver litterært inspirert fortellerstemme og montasje som uttrykk for tankerekker; åpningen forestiller seg to forfatteres mulige framtider. En spekulativ stemme kan skape alternative utviklingsforløp fremfor bare å bekrefte synlige hendelser; en retrospektiv faktastemme innsnevrer mulighetsrommet. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Trier décrit la voix off et le montage inspirés de la littérature comme des formes de pensée ; l’ouverture imagine les futurs possibles de deux écrivains. Une voix spéculative peut créer des trajectoires alternatives plutôt que confirmer les faits visibles ; une narration rétrospective factuelle réduit les possibilités. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Trier descreve voz-off e montagem inspiradas na literatura como formas de pensamento; a abertura imagina futuros possíveis de dois escritores. Uma voz especulativa pode criar trajetórias alternativas em vez de confirmar factos visíveis; uma narração retrospetiva factual reduz as possibilidades. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_reprise_2006-camera",
        "area": "camera",
        "prompt": {
          "en": "What visual comparison can make a present-day action and its imagined consequences recognizable as different narrative possibilities?",
          "nb": "Hvilken visuell sammenligning kan gjøre en handling i nåtiden og dens forestilte konsekvenser gjenkjennelige som ulike fortellermuligheter?",
          "fr": "Quelle comparaison visuelle peut distinguer une action présente et ses conséquences imaginées comme deux possibilités narratives ?",
          "pt": "Que comparação visual permite distinguir uma ação presente e as suas consequências imaginadas como possibilidades narrativas diferentes?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Apply the same observational visual treatment to the present and imagined future, without testing their contrast.",
              "nb": "Gi nåtid og forestilt framtid samme observerende bildeuttrykk, uten å prøve ut kontrasten.",
              "fr": "Appliquez le même traitement visuel observationnel au présent et au futur imaginé, sans tester leur contraste.",
              "pt": "Aplique o mesmo tratamento visual observacional ao presente e ao futuro imaginado, sem testar o contraste."
            },
            "consequence": {
              "en": "Identical visual treatment might serve a deliberate ambiguity, but without testing it cannot establish whether viewers recognize the two modes.",
              "nb": "Identisk bildeuttrykk kan tjene bevisst tvetydighet, men uten testing vet man ikke om seerne gjenkjenner de to nivåene.",
              "fr": "Un traitement identique peut servir une ambiguïté voulue, mais sans essai on ignore si le public reconnaît les deux modes.",
              "pt": "Tratamento idêntico pode servir ambiguidade deliberada, mas sem teste não se sabe se o público reconhece os dois modos."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Contrast an ordinary present-day action with visually distinct imagined episodes.",
              "nb": "Kontraster en hverdagslig handling i nåtiden med visuelt ulike forestilte episoder.",
              "fr": "Opposer une action quotidienne présente à des épisodes imaginés visuellement distincts.",
              "pt": "Contrastar uma ação quotidiana presente com episódios imaginados visualmente distintos."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the same lenses and lighting for present and future images, marking temporal levels with graphic intertitles.",
              "nb": "Bruk samme optikk og lys i nåtid og framtidsbilder, men marker tidsnivåene med grafiske mellomtitler.",
              "fr": "Employez la même optique et la même lumière pour le présent et les images du futur, en signalant les niveaux temporels par des intertitres graphiques.",
              "pt": "Use a mesma ótica e iluminação no presente e nas imagens do futuro, assinalando os níveis temporais com intertítulos gráficos."
            },
            "consequence": {
              "en": "Intertitles can offer clear orientation and a literary style. The visual treatment itself, however, carries less responsibility for distinguishing the narrative possibilities.",
              "nb": "Mellomtitlene kan gi svært tydelig orientering og skape litterær stil. Det visuelle uttrykket får imidlertid mindre selvstendig ansvar for å skille fortellermulighetene.",
              "fr": "Les intertitres peuvent fournir des repères clairs et un style littéraire. Le traitement visuel lui-même joue toutefois un rôle moindre dans la distinction des possibilités narratives.",
              "pt": "Os intertítulos podem oferecer uma orientação clara e um estilo literário. Contudo, o tratamento visual assume menor responsabilidade na distinção das possibilidades narrativas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Trier describes literary-inspired voiceover and montage as ways of expressing trains of thought; the opening imagines possible futures for two writers. Testing contrasting visual treatments gives viewers a way to recognize changes in narrative mode; identical coverage without a test risks accidental confusion. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Trier beskriver litterært inspirert fortellerstemme og montasje som uttrykk for tankerekker; åpningen forestiller seg to forfatteres mulige framtider. Å prøve kontrasterende bildeuttrykk gir seeren et middel til å gjenkjenne skifter i fortellermåte; identiske opptak uten test kan skape utilsiktet forvirring. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Trier décrit la voix off et le montage inspirés de la littérature comme des formes de pensée ; l’ouverture imagine les futurs possibles de deux écrivains. Tester des traitements visuels contrastés aide le public à reconnaître les changements de mode narratif ; des prises identiques non testées risquent de créer une confusion involontaire. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Trier descreve voz-off e montagem inspiradas na literatura como formas de pensamento; a abertura imagina futuros possíveis de dois escritores. Testar tratamentos visuais contrastantes ajuda o público a reconhecer mudanças de modo narrativo; planos idênticos sem teste podem criar confusão involuntária. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_out_of_nature_2014",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Martin's mountain trip exposes his inner monologue; Cineuropa credits Øystein Mamen for photography and Frida Eggum Michaelsen for editing.",
      "nb": "Martins fjelltur avdekker hans indre monolog; Cineuropa krediterer Øystein Mamen for foto og Frida Eggum Michaelsen for klipp.",
      "fr": "La randonnée de Martin révèle son monologue intérieur ; Cineuropa crédite Øystein Mamen à l’image et Frida Eggum Michaelsen au montage.",
      "pt": "A caminhada de Martin revela o seu monólogo interior; Cineuropa credita Øystein Mamen na fotografia e Frida Eggum Michaelsen na montagem."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Mot naturen",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/film/262749"
      },
      {
        "id": "context2",
        "title": "Mot naturen – Norway",
        "publisher": "Nordic Council",
        "url": "https://www.norden.org/en/nominee/mot-naturen-out-nature-norway"
      }
    ],
    "questions": [
      {
        "id": "scenario_out_of_nature_2014-sound",
        "area": "sound",
        "prompt": {
          "en": "How can Martin's inner voice make an apparently uneventful walk dramatically active?",
          "nb": "Hvordan kan Martins indre stemme gjøre en tilsynelatende begivenhetsløs fjelltur dramatisk aktiv?",
          "fr": "Comment la voix intérieure de Martin peut-elle rendre dramatiquement active une marche apparemment sans événement ?",
          "pt": "Como pode a voz interior de Martin tornar dramaticamente ativa uma caminhada aparentemente sem acontecimentos?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Limit the voice-over to practical reflections about the route and physical surroundings.",
              "nb": "Begrens fortellerstemmen til praktiske refleksjoner om ruten og de fysiske omgivelsene.",
              "fr": "Limitez la voix intérieure aux réflexions pratiques sur l’itinéraire et le paysage.",
              "pt": "Limite a voz interior a reflexões práticas sobre o percurso e a paisagem."
            },
            "consequence": {
              "en": "Practical route commentary can orient viewers but leaves Martin's more complex inner concerns outside the scene.",
              "nb": "Praktisk rutekommentar kan orientere seeren, men holder Martins mer sammensatte indre bekymringer utenfor scenen.",
              "fr": "Commenter l’itinéraire oriente le public mais laisse les préoccupations intérieures complexes de Martin hors scène.",
              "pt": "Comentar o percurso orienta o público mas deixa fora da cena as preocupações interiores complexas de Martin."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Let Martin's inner voice connect concrete sensory impressions to brief memories that arise during the walk.",
              "nb": "La Martins indre stemme knytte konkrete sanseinntrykk til korte minner som oppstår underveis på turen.",
              "fr": "Faites relier par la voix intérieure de Martin des impressions sensorielles concrètes aux brefs souvenirs qui surgissent pendant la marche.",
              "pt": "Deixe a voz interior de Martin ligar impressões sensoriais concretas a breves memórias que surgem durante a caminhada."
            },
            "consequence": {
              "en": "Sensory-triggered memories can add associative depth and connect thoughts to place. If the voice always follows the surroundings, the productive contrast between the external walk and his inner conflicts becomes less distinct.",
              "nb": "Sanseutløste minner kan skape assosiativ dybde og knytte tanker til stedet. Dersom stemmen alltid følger omgivelsene, blir den produktive motsetningen mellom den ytre turen og hans indre konflikter mindre tydelig.",
              "fr": "Les souvenirs déclenchés par les sensations peuvent enrichir les associations et relier la pensée au lieu. Si la voix suit toujours l’environnement, le contraste fécond entre la marche extérieure et ses conflits intérieurs devient moins marqué.",
              "pt": "As memórias desencadeadas pelos sentidos podem enriquecer as associações e ligar o pensamento ao lugar. Se a voz seguir sempre o ambiente, o contraste produtivo entre a caminhada exterior e os conflitos interiores torna-se menos evidente."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Allow the inner voice to contradict the outwardly uneventful walk.",
              "nb": "La den indre stemmen motsi den tilsynelatende begivenhetsløse turen.",
              "fr": "Laisser la voix intérieure contredire la marche apparemment sans événement.",
              "pt": "Deixar a voz interior contradizer a caminhada aparentemente sem acontecimentos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Martin's mountain trip exposes his inner monologue; Cineuropa credits Øystein Mamen for photography and Frida Eggum Michaelsen for editing. A contrast between ordinary movement and complicated thought produces two simultaneous dramatic layers; literal route commentary merely duplicates the visible journey. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Martins fjelltur avdekker hans indre monolog; Cineuropa krediterer Øystein Mamen for foto og Frida Eggum Michaelsen for klipp. Kontrasten mellom hverdagslig bevegelse og sammensatte tanker skaper to samtidige dramatiske nivåer; bokstavelig rutekommentar gjentar bare den synlige turen. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La randonnée de Martin révèle son monologue intérieur ; Cineuropa crédite Øystein Mamen à l’image et Frida Eggum Michaelsen au montage. Le contraste entre mouvement ordinaire et pensée complexe crée deux niveaux dramatiques simultanés ; un commentaire de l’itinéraire répète seulement le trajet visible. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A caminhada de Martin revela o seu monólogo interior; Cineuropa credita Øystein Mamen na fotografia e Frida Eggum Michaelsen na montagem. O contraste entre movimento comum e pensamento complexo cria dois níveis dramáticos simultâneos; comentar literalmente o percurso apenas repete a caminhada visível. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "scenario_out_of_nature_2014-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the camera portray Martin's ordinary physical experience without turning his walk into an adventure spectacle?",
          "nb": "Hvordan kan kameraet skildre Martins alminnelige kroppslige erfaring uten å gjøre turen til et eventyrskue?",
          "fr": "Comment la caméra peut-elle représenter l’expérience physique ordinaire de Martin sans transformer sa marche en spectacle d’aventure ?",
          "pt": "Como pode a câmara representar a experiência física comum de Martin sem transformar a caminhada num espetáculo de aventura?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Replace the walker with panoramic landscapes alone.",
              "nb": "Erstatt vandreren med bare panoramabilder.",
              "fr": "Remplacer le marcheur par de seuls panoramas.",
              "pt": "Substituir o caminhante apenas por panoramas."
            },
            "consequence": {
              "en": "Panoramas without the walker lose the bodily experience at the center of the character study.",
              "nb": "Panoramaer uten vandreren mister den kroppslige erfaringen som står sentralt i karakterstudien.",
              "fr": "Des panoramas sans marcheur perdent l’expérience corporelle au cœur de l’étude du personnage.",
              "pt": "Panoramas sem o caminhante perdem a experiência corporal no centro do estudo da personagem."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Frame the walker mainly as a heroic silhouette against expansive landscapes.",
              "nb": "Komponer vandreren hovedsakelig som en heroisk silhuett mot store landskap.",
              "fr": "Cadrez le marcheur principalement comme une silhouette héroïque devant de vastes paysages.",
              "pt": "Enquadre o caminhante sobretudo como uma silhueta heroica perante paisagens grandiosas."
            },
            "consequence": {
              "en": "Heroic silhouettes emphasize spectacle and scale rather than the everyday effort that the exercise seeks to portray.",
              "nb": "Heroiske silhuetter fremhever skue og skala fremfor den hverdagslige anstrengelsen øvelsen vil skildre.",
              "fr": "Des silhouettes héroïques privilégient spectacle et échelle plutôt que l’effort quotidien étudié.",
              "pt": "Silhuetas heroicas privilegiam espetáculo e escala em vez do esforço quotidiano estudado."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Frame the ordinary physical effort rather than turning the trip into a heroic spectacle.",
              "nb": "Vis den alminnelige kroppslige anstrengelsen framfor å gjøre turen til et heroisk skue.",
              "fr": "Cadrer l’effort physique ordinaire plutôt que transformer la randonnée en spectacle héroïque.",
              "pt": "Enquadrar o esforço físico comum em vez de transformar a caminhada num espetáculo heroico."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Martin's mountain trip exposes his inner monologue; Cineuropa credits Øystein Mamen for photography and Frida Eggum Michaelsen for editing. Attention to pace, bodily effort and ordinary gestures supports the character study; a heroic silhouette makes the landscape spectacle dominate his mundane experience. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Martins fjelltur avdekker hans indre monolog; Cineuropa krediterer Øystein Mamen for foto og Frida Eggum Michaelsen for klipp. Oppmerksomhet på tempo, fysisk anstrengelse og hverdagsgester støtter karakterstudien; en heroisk silhuett lar naturskuet dominere den alminnelige erfaringen. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La randonnée de Martin révèle son monologue intérieur ; Cineuropa crédite Øystein Mamen à l’image et Frida Eggum Michaelsen au montage. L’attention au rythme, à l’effort et aux gestes ordinaires soutient l’étude du personnage ; une silhouette héroïque laisse le spectacle naturel dominer son expérience. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A caminhada de Martin revela o seu monólogo interior; Cineuropa credita Øystein Mamen na fotografia e Frida Eggum Michaelsen na montagem. A atenção ao ritmo, esforço e gestos comuns apoia o estudo da personagem; uma silhueta heroica deixa o espetáculo natural dominar a experiência quotidiana. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "scenario_out_of_nature_2014-editing",
        "area": "editing",
        "prompt": {
          "en": "Which editing principle can connect the rhythms of walking to Martin's changing train of thought?",
          "nb": "Hvilket klippeprinsipp kan knytte vandringens rytme til Martins skiftende tankerekker?",
          "fr": "Quel principe de montage peut relier le rythme de la marche aux changements de pensée de Martin ?",
          "pt": "Que princípio de montagem pode ligar o ritmo da caminhada às mudanças de pensamento de Martin?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Organize the film as an uninterrupted chronological travelogue, postponing digressive thoughts to the ending.",
              "nb": "Ordne filmen som en sammenhengende kronologisk turberetning og utsett tankesprangene til avslutningen.",
              "fr": "Organisez le film comme un récit de randonnée chronologique continu et reportez les digressions à la fin.",
              "pt": "Organize o filme como um relato cronológico contínuo da caminhada e adie as digressões para o final."
            },
            "consequence": {
              "en": "A chronological travelogue clarifies the route but postpones the very digressions that give the walk its dramatic form.",
              "nb": "En kronologisk turberetning tydeliggjør ruten, men utsetter nettopp tankesprangene som gir turen dramatisk form.",
              "fr": "Un récit de voyage chronologique clarifie le trajet mais reporte les digressions qui donnent sa forme dramatique à la marche.",
              "pt": "Um relato cronológico de viagem clarifica o percurso mas adia as digressões que dão forma dramática à caminhada."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use long uninterrupted walking shots while the inner voice changes subject at its own pace.",
              "nb": "Bruk lange, sammenhengende vandringsbilder mens den indre stemmen skifter emne i sitt eget tempo.",
              "fr": "Utilisez de longs plans continus de la marche tandis que la voix intérieure change de sujet à son propre rythme.",
              "pt": "Use planos longos e contínuos da caminhada enquanto a voz interior muda de assunto ao seu próprio ritmo."
            },
            "consequence": {
              "en": "Long shots can let thoughts break with the body's steady rhythm and leave room for uncomfortable silence. Cutting at shifts in attention offers more ways to shape how thought and image affect each other.",
              "nb": "Lange bilder kan la tankene bryte med kroppens jevne rytme og gi plass til ubehagelig stillhet. Klipping ved skifter i oppmerksomhet gir flere muligheter til å forme hvordan tanke og bilde påvirker hverandre.",
              "fr": "Les plans longs peuvent laisser la pensée rompre avec le rythme régulier du corps et ménager des silences inconfortables. Un montage suivant les changements d’attention offre davantage de moyens de façonner les interactions entre pensée et image.",
              "pt": "Os planos longos podem permitir que o pensamento rompa com o ritmo regular do corpo e dar espaço a silêncios desconfortáveis. A montagem que acompanha as mudanças de atenção oferece mais formas de moldar a interação entre pensamento e imagem."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Cut between walking and thought according to changing attention, not just distance travelled.",
              "nb": "Klipp mellom vandring og tanker etter skiftende oppmerksomhet, ikke bare tilbakelagt avstand.",
              "fr": "Monter marche et pensée selon l’attention changeante, pas seulement la distance parcourue.",
              "pt": "Montar caminhada e pensamento segundo a atenção variável, não apenas a distância percorrida."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Martin's mountain trip exposes his inner monologue; Cineuropa credits Øystein Mamen for photography and Frida Eggum Michaelsen for editing. Cutting on changes of attention makes thought a structural element; a strictly geographical chronology treats the inner monologue as an accessory. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Martins fjelltur avdekker hans indre monolog; Cineuropa krediterer Øystein Mamen for foto og Frida Eggum Michaelsen for klipp. Klipp ved skifter i oppmerksomhet gjør tanken til et strukturelt element; en strengt geografisk kronologi gjør den indre monologen til et vedheng. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La randonnée de Martin révèle son monologue intérieur ; Cineuropa crédite Øystein Mamen à l’image et Frida Eggum Michaelsen au montage. Monter selon les changements d’attention fait de la pensée un élément structurel ; une chronologie strictement géographique réduit le monologue intérieur à un accessoire. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A caminhada de Martin revela o seu monólogo interior; Cineuropa credita Øystein Mamen na fotografia e Frida Eggum Michaelsen na montagem. Montar segundo as mudanças de atenção torna o pensamento um elemento estrutural; uma cronologia estritamente geográfica reduz o monólogo interior a um acessório. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_thelma_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Jakob Ihre describes digital anamorphic photography and naturalistic lighting; Trier explains the increased use of storyboards for effects sequences.",
      "nb": "Jakob Ihre beskriver digitalt anamorfisk foto og naturalistisk lys; Trier forklarer den økte bruken av storyboards for effektsekvenser.",
      "fr": "Jakob Ihre décrit la photographie numérique anamorphique et l’éclairage naturaliste ; Trier explique le recours accru aux storyboards pour les effets.",
      "pt": "Jakob Ihre descreve fotografia digital anamórfica e luz naturalista; Trier explica o maior uso de storyboards para sequências de efeitos."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Thelma",
        "publisher": "Seventh Row",
        "url": "https://seventh-row.com/2017/11/22/jakob-ihre-thelma/"
      },
      {
        "id": "s1",
        "title": "Thelma",
        "publisher": "No Film School",
        "url": "https://nofilmschool.com/2017/10/joachim-trier-thelma-interview"
      }
    ],
    "questions": [
      {
        "id": "scenario_thelma_2017-camera",
        "area": "camera",
        "prompt": {
          "en": "What lens test explores the trade-off between wide anamorphic composition and intimate facial framing?",
          "nb": "Hvilken optikktest undersøker avveiningen mellom bred anamorfisk komposisjon og intime ansiktsutsnitt?",
          "fr": "Quel essai optique explore le compromis entre composition anamorphique large et cadrage intime des visages ?",
          "pt": "Que teste de objetivas explora o compromisso entre composição anamórfica ampla e enquadramento íntimo de rostos?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Test spherical lenses with a wide crop for establishing shots, retaining the same lens family for portraits.",
              "nb": "Test sfærisk optikk med bred beskjæring i totalbildene, og behold samme objektivserie til portrettene.",
              "fr": "Testez des objectifs sphériques avec un recadrage large pour les plans d’ensemble, en gardant la même famille d’objectifs pour les portraits.",
              "pt": "Teste objetivas esféricas com recorte panorâmico nos planos gerais e mantenha a mesma família de objetivas nos retratos."
            },
            "consequence": {
              "en": "Cropped spherical photography can provide a wide format and efficient lens continuity. Without a parallel anamorphic test, the crew learns less about how distinct optical characteristics affect space and faces.",
              "nb": "Sfærisk optikk med beskjæring kan gi et bredt format og effektiv objektivkontinuitet. Uten en parallell anamorfisk test får teamet mindre kunnskap om hvordan optikkens særegne egenskaper påvirker rom og ansikter.",
              "fr": "Le recadrage sphérique peut offrir un format large et une continuité optique efficace. Sans essai anamorphique parallèle, l’équipe comprend moins bien les effets des caractéristiques optiques sur l’espace et les visages.",
              "pt": "A fotografia esférica recortada pode oferecer um formato amplo e continuidade ótica eficiente. Sem um teste anamórfico paralelo, a equipa aprende menos sobre os efeitos das características óticas no espaço e nos rostos."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose the lens package solely for facial close-ups, without testing distortion or wide framing.",
              "nb": "Velg optikk utelukkende etter ansiktsnærbilder, uten å prøve forvrengning eller bred komposisjon.",
              "fr": "Choisissez les objectifs uniquement pour les gros plans de visages, sans tester la distorsion ni le cadre large.",
              "pt": "Escolha as objetivas apenas para primeiros planos de rostos, sem testar distorção nem enquadramentos largos."
            },
            "consequence": {
              "en": "Choosing lenses only by close-ups may optimize portraits while leaving wide-frame spatial distortion untested.",
              "nb": "Å velge optikk bare etter nærbilder kan optimalisere portretter, men lar romlig forvrengning i brede bilder stå uprøvd.",
              "fr": "Choisir les optiques uniquement sur les gros plans peut optimiser les portraits tout en laissant la distorsion des plans larges non testée.",
              "pt": "Escolher objetivas só por primeiros planos pode otimizar retratos mas deixa por testar a distorção dos planos amplos."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test anamorphic distortion and wide framing against intimate character portraits.",
              "nb": "Test anamorfisk forvrengning og bred komposisjon mot intime portretter.",
              "fr": "Tester la distorsion anamorphique et le cadre large face aux portraits intimes.",
              "pt": "Testar distorção anamórfica e enquadramento amplo perante retratos íntimos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jakob Ihre describes digital anamorphic photography and naturalistic lighting; Trier explains the increased use of storyboards for effects sequences. Testing both framing scales reveals how optical distortion, spatial context and intimacy interact; choosing solely from close-ups leaves the wide-image behavior unknown. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Jakob Ihre beskriver digitalt anamorfisk foto og naturalistisk lys; Trier forklarer den økte bruken av storyboards for effektsekvenser. Testing av begge utsnittsskalaer viser samspillet mellom optisk forvrengning, romlig kontekst og nærhet; valg bare fra nærbilder sier lite om bredformatets egenskaper. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Jakob Ihre décrit la photographie numérique anamorphique et l’éclairage naturaliste ; Trier explique le recours accru aux storyboards pour les effets. Tester les deux échelles révèle l’interaction entre distorsion, contexte spatial et intimité ; choisir uniquement sur des gros plans laisse le comportement du cadre large inconnu. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Jakob Ihre descreve fotografia digital anamórfica e luz naturalista; Trier explica o maior uso de storyboards para sequências de efeitos. Testar ambas as escalas revela a interação entre distorção, contexto espacial e intimidade; escolher apenas por primeiros planos deixa desconhecido o comportamento do quadro amplo. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_thelma_2017-research",
        "area": "research",
        "prompt": {
          "en": "How should a crew prepare an effects sequence that must fit a real location and its lighting?",
          "nb": "Hvordan bør filmteamet forberede en effektsekvens som skal passe inn på et virkelig opptakssted og dets lys?",
          "fr": "Comment préparer une séquence d’effets qui doit s’intégrer à un lieu réel et à son éclairage ?",
          "pt": "Como deve a equipa preparar uma sequência de efeitos que precisa de integrar um local real e a sua iluminação?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Build a simple digital previsualization and schedule extra coverage on location, leaving the lighting test until the final stage.",
              "nb": "Bygg en enkel digital forhåndsvisualisering og planlegg ekstra dekningsbilder på location, med lysprøven som siste avklaring.",
              "fr": "Créez une prévisualisation numérique simple et prévoyez des plans de couverture supplémentaires sur le lieu de tournage, en réservant l’essai lumière à la dernière étape.",
              "pt": "Crie uma pré-visualização digital simples e planeie cobertura adicional no local de rodagem, deixando o teste de luz para a última etapa."
            },
            "consequence": {
              "en": "Previsualization and extra coverage can provide flexibility under time pressure. A late lighting test nonetheless raises the risk of costly adjustments between the effect and real lighting in postproduction.",
              "nb": "Forhåndsvisualisering og dekningsbilder kan gi fleksibilitet ved tidspress. En sen lysavklaring øker likevel risikoen for at effekten og den virkelige belysningen må tilpasses hverandre dyrt i etterarbeidet.",
              "fr": "La prévisualisation et la couverture supplémentaire offrent de la souplesse sous pression temporelle. Un essai lumière tardif augmente néanmoins le risque d’ajustements coûteux entre l’effet et l’éclairage réel en postproduction.",
              "pt": "A pré-visualização e a cobertura adicional podem dar flexibilidade sob pressão de tempo. Um teste de luz tardio aumenta, contudo, o risco de ajustes dispendiosos entre o efeito e a iluminação real na pós-produção."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Prepare effects reference images but leave their interaction with location lighting outside the preproduction tests.",
              "nb": "Forbered referansebilder for effektene, men hold samspillet med lys på opptaksstedet utenfor forarbeidstestene.",
              "fr": "Préparez des images de référence pour les effets sans tester leur interaction avec la lumière des lieux avant le tournage.",
              "pt": "Prepare imagens de referência para os efeitos sem testar a interação com a luz dos locais antes da rodagem."
            },
            "consequence": {
              "en": "Reference images guide the design, but untested interaction with real lighting leaves integration risks unresolved.",
              "nb": "Referansebilder styrer designet, men uprøvd samspill med virkelig lys lar integrasjonsrisikoen stå uløst.",
              "fr": "Les références guident la conception, mais l’interaction non testée avec la lumière réelle laisse des risques d’intégration.",
              "pt": "Referências orientam o design, mas a interação não testada com luz real deixa riscos de integração."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Storyboard effects and coordinate location, lighting and post-production before shooting.",
              "nb": "Lag storyboard for effekter og samordne innspillingssted, lys og etterarbeid før opptak.",
              "fr": "Storyboarder les effets et coordonner lieux, lumière et postproduction avant le tournage.",
              "pt": "Criar storyboards dos efeitos e coordenar locais, luz e pós-produção antes da rodagem."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jakob Ihre describes digital anamorphic photography and naturalistic lighting; Trier explains the increased use of storyboards for effects sequences. A storyboard and coordinated tests expose dependencies among camera, location, lighting and postproduction while changes are still affordable; reference images alone do not test integration. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Jakob Ihre beskriver digitalt anamorfisk foto og naturalistisk lys; Trier forklarer den økte bruken av storyboards for effektsekvenser. Storyboard og samordnede tester avdekker avhengigheter mellom kamera, opptakssted, lys og etterarbeid mens endringer fortsatt er rimelige; referansebilder alene tester ikke integrasjonen. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Jakob Ihre décrit la photographie numérique anamorphique et l’éclairage naturaliste ; Trier explique le recours accru aux storyboards pour les effets. Un storyboard et des essais coordonnés révèlent les dépendances entre caméra, lieu, lumière et postproduction tant que les changements restent abordables ; les références seules ne testent pas l’intégration. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Jakob Ihre descreve fotografia digital anamórfica e luz naturalista; Trier explica o maior uso de storyboards para sequências de efeitos. Um storyboard e testes coordenados revelam dependências entre câmara, local, luz e pós-produção enquanto as alterações são viáveis; referências isoladas não testam a integração. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_thelma_2017-sound",
        "area": "sound",
        "prompt": {
          "en": "What sound comparison tests whether a slow zoom becomes unsettling through sustained texture rather than a conventional musical cue?",
          "nb": "Hvilken lydsammenligning tester om en langsom zoom blir urovekkende gjennom vedvarende lydtekstur fremfor et konvensjonelt musikksignal?",
          "fr": "Quelle comparaison sonore permet de vérifier si un zoom lent devient inquiétant par une texture continue plutôt que par un signal musical conventionnel ?",
          "pt": "Que comparação sonora testa se um zoom lento se torna inquietante por uma textura contínua em vez de um sinal musical convencional?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Add unrelated musical stingers to every camera movement.",
              "nb": "Legg tilfeldige musikalske støt til alle kamerabevegelser.",
              "fr": "Ajouter des accents musicaux sans rapport à chaque mouvement de caméra.",
              "pt": "Adicionar acentos musicais sem relação a cada movimento de câmara."
            },
            "consequence": {
              "en": "Random musical accents turn camera movement into a repeated effect rather than a motivated change in feeling.",
              "nb": "Tilfeldige musikalske aksenter gjør kamerabevegelsen til en gjentatt effekt fremfor en motivert følelsesendring.",
              "fr": "Des accents musicaux aléatoires font du mouvement caméra un effet répété plutôt qu’un changement émotionnel motivé.",
              "pt": "Acentos musicais aleatórios tornam o movimento de câmara um efeito repetido em vez de mudança emocional motivada."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Assign a fixed musical cue to every zoom regardless of the character's changing state.",
              "nb": "Gi hver zoom et fast musikalsk signal uavhengig av personens skiftende tilstand.",
              "fr": "Attribuez un signal musical fixe à chaque zoom, indépendamment de l’état changeant du personnage.",
              "pt": "Atribua um sinal musical fixo a cada zoom, independentemente do estado variável da personagem."
            },
            "consequence": {
              "en": "A fixed cue creates a consistent signature but prevents a comparison of how different sound treatments alter the same image.",
              "nb": "Et fast signal skaper en konsekvent signatur, men hindrer sammenligning av hvordan ulike lydbehandlinger endrer samme bilde.",
              "fr": "Un signal fixe crée une signature constante mais empêche de comparer l’effet de traitements sonores sur la même image.",
              "pt": "Um sinal fixo cria assinatura constante mas impede comparar o efeito de tratamentos sonoros sobre a mesma imagem."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test a sustained low-frequency texture during a motivated zoom and compare it with silence.",
              "nb": "Prøv en vedvarende lavfrekvent lydtekstur under en motivert zoom, og sammenlign med stillhet.",
              "fr": "Tester une texture grave soutenue pendant un zoom motivé et la comparer au silence.",
              "pt": "Testar uma textura grave sustentada durante um zoom motivado e compará-la com silêncio."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Jakob Ihre describes digital anamorphic photography and naturalistic lighting; Trier explains the increased use of storyboards for effects sequences. Comparing the same movement with a sustained low texture and silence isolates the soundtrack's contribution; a fixed cue supplies a predetermined emotion. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Jakob Ihre beskriver digitalt anamorfisk foto og naturalistisk lys; Trier forklarer den økte bruken av storyboards for effektsekvenser. Å sammenligne samme bevegelse med en vedvarende lav lydtekstur og stillhet isolerer lydsporets bidrag; et fast signal tilfører en forhåndsbestemt følelse. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Jakob Ihre décrit la photographie numérique anamorphique et l’éclairage naturaliste ; Trier explique le recours accru aux storyboards pour les effets. Comparer le même mouvement avec une texture grave continue et le silence isole l’apport du son ; un signal fixe impose une émotion prédéterminée. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Jakob Ihre descreve fotografia digital anamórfica e luz naturalista; Trier explica o maior uso de storyboards para sequências de efeitos. Comparar o mesmo movimento com textura grave contínua e silêncio isola o contributo do som; um sinal fixo impõe uma emoção predeterminada. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_what_will_people_say_2017",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Iram Haq's director statement stresses Nisha's perspective, complex family relationships and an extended casting process; the film uses Norwegian and Urdu.",
      "nb": "Iram Haqs reginotat vektlegger Nishas perspektiv, komplekse familierelasjoner og en lang castingprosess; filmen bruker norsk og urdu.",
      "fr": "La note d’Iram Haq privilégie le point de vue de Nisha, la complexité familiale et un long casting ; le film utilise le norvégien et l’ourdou.",
      "pt": "A nota de Iram Haq privilegia a perspetiva de Nisha, a complexidade familiar e uma seleção prolongada; o filme usa norueguês e urdu."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Hva vil folk si",
        "publisher": "Mer Film",
        "url": "https://www.merfilm.no/en/films/what-will-people-say"
      },
      {
        "id": "s1",
        "title": "Hva vil folk si",
        "publisher": "European Film Academy",
        "url": "https://www.europeanfilmawards.eu/efa-movie/what-will-people-say/"
      }
    ],
    "questions": [
      {
        "id": "scenario_what_will_people_say_2017-research",
        "area": "research",
        "prompt": {
          "en": "How can casting and rehearsals maintain Nisha's agency while portraying complex family relationships without excusing coercion?",
          "nb": "Hvordan kan casting og prøver bevare Nishas handlekraft samtidig som komplekse familierelasjoner framstilles uten å unnskylde tvang?",
          "fr": "Comment le casting et les répétitions peuvent-ils préserver l’autonomie de Nisha tout en représentant des relations familiales complexes sans excuser la contrainte ?",
          "pt": "Como podem o casting e os ensaios preservar a autonomia de Nisha e representar relações familiares complexas sem desculpar a coerção?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Cast and direct the family as interchangeable cultural stereotypes.",
              "nb": "Velg og instruer familien som utskiftbare kulturelle stereotypier.",
              "fr": "Distribuer et diriger la famille comme des stéréotypes culturels interchangeables.",
              "pt": "Selecionar e dirigir a família como estereótipos culturais intercambiáveis."
            },
            "consequence": {
              "en": "Interchangeable stereotypes erase individual motivations and risk reducing the family to a generalized cultural explanation.",
              "nb": "Utskiftbare stereotypier visker ut individuelle motivasjoner og kan redusere familien til en generalisert kulturforklaring.",
              "fr": "Des stéréotypes interchangeables effacent les motivations individuelles et risquent de réduire la famille à une explication culturelle générale.",
              "pt": "Estereótipos intercambiáveis apagam motivações individuais e arriscam reduzir a família a uma explicação cultural generalizada."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Build casting and rehearsal around Nisha's agency and the family's complexity without excusing coercion.",
              "nb": "Bygg casting og prøver rundt Nishas handlekraft og familiens kompleksitet uten å unnskylde tvang.",
              "fr": "Construire casting et répétitions autour de l’autonomie de Nisha et de la complexité familiale sans excuser la coercition.",
              "pt": "Construir seleção e ensaios em torno da autonomia de Nisha e da complexidade familiar sem desculpar a coerção."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Develop the family scenes primarily around a single parent's motivation rather than the relationships within the ensemble.",
              "nb": "Utvikle familiescenene hovedsakelig rundt én forelders motivasjon fremfor relasjonene i ensemblet.",
              "fr": "Développez les scènes familiales surtout autour de la motivation d’un seul parent, plutôt que des relations dans l’ensemble.",
              "pt": "Desenvolva as cenas familiares sobretudo em torno da motivação de um progenitor, em vez das relações no elenco."
            },
            "consequence": {
              "en": "Building scenes around only one parent's motivation can produce clarity but loses the competing relationships that affect Nisha's choices.",
              "nb": "Å bygge scenene rundt bare én forelders motivasjon kan gi klarhet, men mister de konkurrerende relasjonene som påvirker Nishas valg.",
              "fr": "Construire les scènes autour d’un seul parent clarifie mais perd les relations concurrentes qui influencent les choix de Nisha.",
              "pt": "Construir cenas em torno de um só progenitor clarifica mas perde relações concorrentes que afetam as escolhas de Nisha."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Iram Haq's director statement stresses Nisha's perspective, complex family relationships and an extended casting process; the film uses Norwegian and Urdu. Building individual motivations and playing relationships within the ensemble allows complexity without losing the central character's perspective; concentrating on one parent narrows the conflict. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Iram Haqs reginotat vektlegger Nishas perspektiv, komplekse familierelasjoner og en lang castingprosess; filmen bruker norsk og urdu. Å utvikle individuelle motivasjoner og spille relasjonene i ensemblet gir kompleksitet uten å miste hovedfigurens perspektiv; vekt på én forelder innsnevrer konflikten. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La note d’Iram Haq privilégie le point de vue de Nisha, la complexité familiale et un long casting ; le film utilise le norvégien et l’ourdou. Construire les motivations individuelles et travailler les relations d’ensemble permet la complexité sans perdre le point de vue central ; se concentrer sur un parent réduit le conflit. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A nota de Iram Haq privilegia a perspetiva de Nisha, a complexidade familiar e uma seleção prolongada; o filme usa norueguês e urdu. Construir motivações individuais e trabalhar relações de conjunto permite complexidade sem perder a perspetiva central; concentrar-se num progenitor reduz o conflito. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_what_will_people_say_2017-camera",
        "area": "camera",
        "prompt": {
          "en": "How can framing communicate changes in Nisha's freedom when her surroundings change?",
          "nb": "Hvordan kan utsnitt formidle endringer i Nishas frihet når omgivelsene hennes endres?",
          "fr": "Comment le cadrage peut-il communiquer les changements de liberté de Nisha lorsque son environnement change ?",
          "pt": "Como pode o enquadramento comunicar mudanças na liberdade de Nisha quando o seu ambiente muda?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Maintain Nisha's perceptual access as her surroundings and freedom change.",
              "nb": "Bevar Nishas perspektiv når omgivelser og frihet endres.",
              "fr": "Préserver le point de vue perceptif de Nisha quand son environnement et sa liberté changent.",
              "pt": "Preservar a perspetiva de Nisha quando o ambiente e a liberdade mudam."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Emphasize new locations through objective establishing shots, leaving Nisha's changing experience to dialogue.",
              "nb": "Fremhev nye opptakssteder gjennom objektive oversiktsbilder, og overlat Nishas endrede opplevelse til dialogen.",
              "fr": "Mettez en valeur les nouveaux lieux par des plans d’ensemble objectifs, en confiant l’expérience changeante de Nisha au dialogue.",
              "pt": "Realce os novos locais através de planos gerais objetivos, deixando a experiência mutável de Nisha para o diálogo."
            },
            "consequence": {
              "en": "Objective establishing shots orient viewers geographically but leave the changing restrictions on Nisha's freedom largely to exposition.",
              "nb": "Objektive oversiktsbilder orienterer seeren geografisk, men overlater endringene i Nishas frihet hovedsakelig til forklaring.",
              "fr": "Des plans généraux objectifs orientent géographiquement mais laissent les restrictions changeantes à l’exposition verbale.",
              "pt": "Planos gerais objetivos orientam geograficamente mas deixam as restrições variáveis à explicação verbal."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use recurring wide shots of Nisha in different spaces, with the same camera position as a visual reference.",
              "nb": "Bruk tilbakevendende totalbilder av Nisha i ulike rom, med samme kameraposisjon som visuell referanse.",
              "fr": "Utilisez des plans larges récurrents de Nisha dans différents espaces, avec la même position de caméra comme référence visuelle.",
              "pt": "Use planos gerais recorrentes de Nisha em espaços diferentes, mantendo a mesma posição de câmara como referência visual."
            },
            "consequence": {
              "en": "Repeated composition can make changes in freedom of movement comparable. Closer framing and her own eyelines can additionally show how she experiences restrictions, rather than merely where she is.",
              "nb": "Gjentatt komposisjon kan gjøre endringer i bevegelsesfrihet sammenlignbare. Nærmere utsnitt og hennes egen blikkretning kan i tillegg vise hvordan hun opplever begrensningene, ikke bare hvor hun befinner seg.",
              "fr": "La répétition du cadre peut rendre comparables les changements de liberté de mouvement. Des plans rapprochés et ses propres regards peuvent aussi montrer comment elle vit les contraintes, et non seulement où elle se trouve.",
              "pt": "A repetição do enquadramento pode tornar comparáveis as mudanças na liberdade de movimento. Planos mais próximos e os seus próprios olhares podem também mostrar como vive as restrições, e não apenas onde se encontra."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Iram Haq's director statement stresses Nisha's perspective, complex family relationships and an extended casting process; the film uses Norwegian and Urdu. Linking spatial access, eyeline and movement to Nisha's experience makes restrictions visible; detached establishing shots leave this change largely to verbal explanation. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Iram Haqs reginotat vektlegger Nishas perspektiv, komplekse familierelasjoner og en lang castingprosess; filmen bruker norsk og urdu. Å knytte romlig tilgang, blikk og bevegelse til Nishas erfaring gjør begrensningene synlige; løsrevne oversiktsbilder overlater endringen til muntlig forklaring. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La note d’Iram Haq privilégie le point de vue de Nisha, la complexité familiale et un long casting ; le film utilise le norvégien et l’ourdou. Relier accès spatial, regard et mouvement à l’expérience de Nisha rend visibles les restrictions ; des plans généraux détachés laissent ce changement à l’explication verbale. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A nota de Iram Haq privilegia a perspetiva de Nisha, a complexidade familiar e uma seleção prolongada; o filme usa norueguês e urdu. Relacionar acesso espacial, olhar e movimento com a experiência de Nisha torna visíveis as restrições; planos gerais desligados deixam a mudança à explicação verbal. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_what_will_people_say_2017-sound",
        "area": "sound",
        "prompt": {
          "en": "What dialogue and subtitle approach preserves the dramatic meaning of changes between Norwegian and Urdu?",
          "nb": "Hvilken dialog- og underteksttilnærming bevarer den dramatiske betydningen av vekslingen mellom norsk og urdu?",
          "fr": "Quelle approche du dialogue et des sous-titres préserve le sens dramatique des passages entre norvégien et ourdou ?",
          "pt": "Que abordagem de diálogo e legendagem preserva o sentido dramático das mudanças entre norueguês e urdu?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Translate every exchange into the same neutral register, even where forms of address reveal intimacy or authority.",
              "nb": "Oversett alle replikkvekslinger til samme nøytrale register, også der tiltaleformer viser nærhet eller autoritet.",
              "fr": "Traduisez chaque échange dans le même registre neutre, même lorsque les formes d’adresse signalent intimité ou autorité.",
              "pt": "Traduza cada diálogo no mesmo registo neutro, mesmo quando as formas de tratamento revelam intimidade ou autoridade."
            },
            "consequence": {
              "en": "Uniform subtitle register can improve consistency while masking forms of address that communicate relational differences.",
              "nb": "Et ensartet undertekstregister kan gi konsistens, men skjule tiltaleformer som formidler forskjeller i relasjonene.",
              "fr": "Un registre de sous-titres uniforme peut améliorer la cohérence tout en masquant les formes d’adresse qui expriment les différences relationnelles.",
              "pt": "Um registo uniforme de legendas pode melhorar a consistência mas ocultar formas de tratamento que exprimem diferenças relacionais."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Preserve language changes and plan subtitles that retain relationship and register.",
              "nb": "Bevar språkvekslinger og planlegg undertekster som ivaretar relasjoner og språklig register.",
              "fr": "Préserver les changements de langue et prévoir des sous-titres respectant relations et registres.",
              "pt": "Preservar mudanças de língua e planear legendas que mantenham relações e registo."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Preserve the original languages and use brief explanatory subtitles at language switches, with a consistent register for readability.",
              "nb": "Bevar originalspråkene og bruk korte forklarende undertekster ved språkskifter, med et konsistent register for lesbarhet.",
              "fr": "Préservez les langues originales et utilisez de courts sous-titres explicatifs lors des changements de langue, avec un registre cohérent pour la lisibilité.",
              "pt": "Preserve as línguas originais e use legendas explicativas breves nas mudanças de língua, com um registo coerente para facilitar a leitura."
            },
            "consequence": {
              "en": "Short subtitles can help viewers follow rapid exchanges. A consistent register must nevertheless be reviewed with language specialists so that differences in politeness, intimacy and authority are not lost.",
              "nb": "Korte undertekster kan hjelpe seeren å følge raske replikkvekslinger. Et konsistent register må likevel prøves mot språkkompetanse, slik at forskjeller i høflighet, nærhet og autoritet ikke forsvinner.",
              "fr": "Des sous-titres courts peuvent faciliter le suivi des échanges rapides. Un registre cohérent doit néanmoins être vérifié avec des spécialistes des langues pour ne pas effacer les différences de politesse, de proximité et d’autorité.",
              "pt": "Legendas curtas podem ajudar o público a acompanhar trocas rápidas de falas. Um registo coerente deve, contudo, ser revisto com especialistas linguísticos para não apagar diferenças de cortesia, proximidade e autoridade."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Iram Haq's director statement stresses Nisha's perspective, complex family relationships and an extended casting process; the film uses Norwegian and Urdu. Retaining language changes and testing forms of address helps preserve intimacy, authority and exclusion; a single neutral translation register can erase those relationships. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Iram Haqs reginotat vektlegger Nishas perspektiv, komplekse familierelasjoner og en lang castingprosess; filmen bruker norsk og urdu. Å bevare språkvekslinger og prøve tiltaleformer bidrar til å bevare nærhet, autoritet og utestengelse; ett nøytralt oversettelsesregister kan viske ut relasjonene. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "La note d’Iram Haq privilégie le point de vue de Nisha, la complexité familiale et un long casting ; le film utilise le norvégien et l’ourdou. Conserver les changements de langue et tester les formes d’adresse préserve intimité, autorité et exclusion ; un registre de traduction neutre peut effacer ces relations. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "A nota de Iram Haq privilegia a perspetiva de Nisha, a complexidade familiar e uma seleção prolongada; o filme usa norueguês e urdu. Preservar mudanças de língua e testar formas de tratamento mantém intimidade, autoridade e exclusão; um registo neutro de tradução pode apagar essas relações. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_beware_of_children_2019",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Haugerud follows a school community after a child's death, with conflicting accounts and interwoven private and public relationships.",
      "nb": "Haugerud følger et skolemiljø etter et barns død, med motstridende forklaringer og sammenvevde private og offentlige relasjoner.",
      "fr": "Haugerud suit une communauté scolaire après la mort d’un enfant, avec des récits contradictoires et des liens privés et publics entremêlés.",
      "pt": "Haugerud acompanha uma comunidade escolar após a morte de uma criança, com relatos contraditórios e relações privadas e públicas interligadas."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Barn",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/movie/beware-of-children-1"
      },
      {
        "id": "s1",
        "title": "Barn",
        "publisher": "Plattform Produktion",
        "url": "https://www.plattformproduktion.se/barn"
      }
    ],
    "questions": [
      {
        "id": "scenario_beware_of_children_2019-editing",
        "area": "editing",
        "prompt": {
          "en": "How can editing keep competing accounts of a school tragedy open long enough for their consequences to emerge?",
          "nb": "Hvordan kan klippingen holde konkurrerende forklaringer på en skoletragedie åpne lenge nok til at konsekvensene kommer fram?",
          "fr": "Comment le montage peut-il laisser ouvertes les versions concurrentes d’une tragédie scolaire assez longtemps pour que leurs conséquences émergent ?",
          "pt": "Como pode a montagem manter abertas versões concorrentes de uma tragédia escolar até emergirem as suas consequências?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Reveal an authoritative solution before the conversations begin.",
              "nb": "Avslør en autoritativ løsning før samtalene begynner.",
              "fr": "Révéler une solution incontestable avant les conversations.",
              "pt": "Revelar uma solução incontestável antes das conversas."
            },
            "consequence": {
              "en": "A definitive answer in advance turns later conversations into confirmation rather than competing interpretations.",
              "nb": "Et endelig svar på forhånd gjør senere samtaler til bekreftelse fremfor konkurrerende tolkninger.",
              "fr": "Une réponse définitive d’avance transforme les conversations en confirmations plutôt qu’en interprétations concurrentes.",
              "pt": "Uma resposta definitiva antecipada transforma conversas em confirmações em vez de interpretações concorrentes."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Distribute information among adults without prematurely declaring one account definitive.",
              "nb": "Fordel informasjon mellom de voksne uten for tidlig å erklære én forklaring som endelig.",
              "fr": "Distribuer l’information entre adultes sans déclarer trop tôt une version définitive.",
              "pt": "Distribuir informação entre adultos sem declarar prematuramente uma versão definitiva."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Present the school's explanation as the framing account before introducing the other adults' experiences.",
              "nb": "Presenter skolens forklaring som den overordnede hendelsesversjonen før de andre voksnes erfaringer introduseres.",
              "fr": "Présentez l’explication de l’école comme récit-cadre avant d’introduire l’expérience des autres adultes.",
              "pt": "Apresente a explicação da escola como versão enquadradora antes de introduzir as experiências dos restantes adultos."
            },
            "consequence": {
              "en": "The school's initial framing gives viewers a useful anchor but can make other accounts seem secondary before they have been heard.",
              "nb": "Skolens innledende versjon gir seerne et holdepunkt, men kan gjøre andre forklaringer sekundære før de er hørt.",
              "fr": "Le cadrage initial de l’école donne un repère mais peut rendre les autres récits secondaires avant leur écoute.",
              "pt": "O enquadramento inicial da escola dá uma referência mas pode tornar outros relatos secundários antes de serem ouvidos."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Haugerud follows a school community after a child's death, with conflicting accounts and interwoven private and public relationships. Distributing information among characters lets later scenes reframe earlier claims; establishing an official version at the outset makes competing experiences subordinate. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Haugerud følger et skolemiljø etter et barns død, med motstridende forklaringer og sammenvevde private og offentlige relasjoner. Å fordele informasjon mellom figurer lar senere scener endre forståelsen av tidligere påstander; en offisiell versjon etablert først underordner konkurrerende erfaringer. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Haugerud suit une communauté scolaire après la mort d’un enfant, avec des récits contradictoires et des liens privés et publics entremêlés. Répartir l’information entre les personnages permet aux scènes ultérieures de recontextualiser les affirmations ; une version officielle initiale subordonne les expériences concurrentes. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Haugerud acompanha uma comunidade escolar após a morte de uma criança, com relatos contraditórios e relações privadas e públicas interligadas. Distribuir informação entre personagens permite que cenas posteriores recontextualizem afirmações anteriores; uma versão oficial inicial subordina experiências concorrentes. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_beware_of_children_2019-camera",
        "area": "camera",
        "prompt": {
          "en": "How can group framing make conflicting private and professional obligations visible during a meeting?",
          "nb": "Hvordan kan gruppebilder synliggjøre motstridende private og profesjonelle forpliktelser under et møte?",
          "fr": "Comment les cadrages de groupe peuvent-ils rendre visibles des obligations privées et professionnelles contradictoires lors d’une réunion ?",
          "pt": "Como podem enquadramentos de grupo tornar visíveis obrigações privadas e profissionais contraditórias numa reunião?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Stage group conversations so conflicting obligations appear in reactions and distances.",
              "nb": "Iscenesett gruppesamtaler slik at motstridende forpliktelser vises i reaksjoner og avstand.",
              "fr": "Mettre en scène les conversations de groupe pour montrer les obligations contradictoires dans les réactions et distances.",
              "pt": "Encenar conversas de grupo para mostrar obrigações contraditórias nas reações e distâncias."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use long takes with slow reframing toward the next speaker, keeping the others partly visible as listeners.",
              "nb": "Bruk lange tagninger med langsomme omramminger mot den som tar ordet, og behold de andre som delvis synlige lyttere.",
              "fr": "Utilisez des plans longs avec de lents recadrages vers la personne qui prend la parole, en gardant les autres partiellement visibles.",
              "pt": "Use planos longos com reenquadramentos lentos para quem toma a palavra, mantendo os restantes parcialmente visíveis como ouvintes."
            },
            "consequence": {
              "en": "Reframing can clarify who takes over the conversation without abrupt cuts. A wider shared frame, however, gives viewers more freedom to notice simultaneous reactions and conflicting loyalties.",
              "nb": "Omrammingen kan gjøre det tydelig hvem som overtar samtalen uten brå klipp. Et videre fellesbilde gir imidlertid seeren større frihet til å oppdage samtidige reaksjoner og motstridende lojaliteter.",
              "fr": "Le recadrage peut montrer qui prend la parole sans coupe brusque. Un cadre collectif plus large laisse toutefois au public davantage de liberté pour observer les réactions simultanées et les loyautés contradictoires.",
              "pt": "O reenquadramento pode mostrar quem assume a palavra sem cortes bruscos. Um enquadramento coletivo mais amplo dá, contudo, maior liberdade ao público para observar reações simultâneas e lealdades contraditórias."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use individual speaker coverage with minimal reaction shots during group disagreements.",
              "nb": "Dekk hver taler enkeltvis med få reaksjonsbilder når gruppen er uenig.",
              "fr": "Filmez chaque orateur séparément avec peu de plans de réaction lors des désaccords collectifs.",
              "pt": "Filme cada interlocutor isoladamente com poucos planos de reação durante os desacordos do grupo."
            },
            "consequence": {
              "en": "Separate speaker coverage improves clarity of individual statements but can lose the group's simultaneous reactions and spatial alliances.",
              "nb": "Enkeltvis talerdekning tydeliggjør utsagn, men kan miste gruppens samtidige reaksjoner og romlige allianser.",
              "fr": "Des plans individuels clarifient les propos mais peuvent perdre les réactions simultanées et alliances spatiales du groupe.",
              "pt": "Planos individuais clarificam afirmações mas podem perder reações simultâneas e alianças espaciais do grupo."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Haugerud follows a school community after a child's death, with conflicting accounts and interwoven private and public relationships. Showing listeners, shifting distances and reactions makes power and divided loyalties visible alongside the speaker; single-person coverage loses simultaneous information. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Haugerud følger et skolemiljø etter et barns død, med motstridende forklaringer og sammenvevde private og offentlige relasjoner. Å vise lyttere, skiftende avstander og reaksjoner gjør makt og delt lojalitet synlig ved siden av taleren; enkeltbilder mister samtidig informasjon. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Haugerud suit une communauté scolaire après la mort d’un enfant, avec des récits contradictoires et des liens privés et publics entremêlés. Montrer les auditeurs, distances changeantes et réactions rend visibles pouvoir et loyautés divisées ; des plans individuels perdent l’information simultanée. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Haugerud acompanha uma comunidade escolar após a morte de uma criança, com relatos contraditórios e relações privadas e públicas interligadas. Mostrar ouvintes, distâncias variáveis e reações torna visíveis poder e lealdades divididas; planos individuais perdem informação simultânea. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_beware_of_children_2019-sound",
        "area": "sound",
        "prompt": {
          "en": "How can dialogue rehearsals preserve overlapping perspectives without making the competing statements unintelligible?",
          "nb": "Hvordan kan dialogprøver bevare overlappende perspektiver uten at de motstridende utsagnene blir uforståelige?",
          "fr": "Comment répéter les dialogues pour préserver les perspectives qui se chevauchent sans rendre les propos concurrents inintelligibles ?",
          "pt": "Como ensaiar o diálogo para preservar perspetivas sobrepostas sem tornar ininteligíveis as afirmações concorrentes?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Record clean isolated dialogue tracks and construct interruptions in sound editing after rehearsing the scene's rhythm.",
              "nb": "Spill inn separate, rene dialogspor og bygg opp avbrytelsene i lydredigeringen etter en prøve av scenens rytme.",
              "fr": "Enregistrez des pistes de dialogue isolées et propres, puis construisez les interruptions au montage sonore après avoir répété le rythme de la scène.",
              "pt": "Grave pistas de diálogo isoladas e limpas e construa as interrupções na montagem sonora após ensaiar o ritmo da cena."
            },
            "consequence": {
              "en": "Isolated tracks can give precise control over intelligibility and overlap. If interruptions are shaped only after filming, some spontaneous interplay may be lost; joint dialogue rehearsals also allow actors to react to each other.",
              "nb": "Separate spor kan gi presis kontroll over forståelighet og overlapping. Dersom avbrytelsene først formes etter opptak, kan noe av det spontane samspillet gå tapt; felles dialogprøver lar også skuespillerne reagere på hverandre.",
              "fr": "Des pistes isolées permettent de contrôler précisément l’intelligibilité et les chevauchements. Si les interruptions ne sont façonnées qu’après le tournage, une part du jeu spontané peut se perdre ; les répétitions collectives permettent aussi aux acteurs de réagir les uns aux autres.",
              "pt": "As pistas isoladas permitem controlar com precisão a inteligibilidade e a sobreposição. Se as interrupções forem moldadas apenas depois da rodagem, poderá perder-se parte da interação espontânea; ensaios coletivos permitem também que os atores reajam uns aos outros."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Rehearse overlapping speech and pauses so different interpretations remain audible.",
              "nb": "Øv på overlappende tale og pauser slik at ulike tolkninger forblir hørbare.",
              "fr": "Répéter chevauchements de paroles et pauses pour garder audibles les interprétations divergentes.",
              "pt": "Ensaiar sobreposição de falas e pausas para manter audíveis interpretações divergentes."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Record each speaker separately and remove all overlaps to maximize the clarity of individual statements.",
              "nb": "Spill inn hver taler separat og fjern alle overlapp for å maksimere tydeligheten i enkeltutsagnene.",
              "fr": "Enregistrez chaque interlocuteur séparément et supprimez tous les chevauchements pour clarifier les propos individuels.",
              "pt": "Grave cada interlocutor separadamente e elimine todas as sobreposições para maximizar a clareza de cada afirmação."
            },
            "consequence": {
              "en": "Removing every overlap maximizes verbal clarity but eliminates interruptions and pauses that reveal interpersonal tension.",
              "nb": "Å fjerne all overlapping maksimerer verbal tydelighet, men eliminerer avbrytelser og pauser som viser mellommenneskelig spenning.",
              "fr": "Supprimer tout chevauchement maximise la clarté verbale mais élimine interruptions et pauses révélant la tension interpersonnelle.",
              "pt": "Eliminar toda sobreposição maximiza clareza verbal mas elimina interrupções e pausas que revelam tensão interpessoal."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Haugerud follows a school community after a child's death, with conflicting accounts and interwoven private and public relationships. Controlled overlaps and meaningful pauses allow disagreement to remain audible as behavior; removing every interruption can erase the dynamics of the conversation. The proposed exercise is an interpretation, not a claim about undocumented crew methods.",
          "nb": "Haugerud følger et skolemiljø etter et barns død, med motstridende forklaringer og sammenvevde private og offentlige relasjoner. Kontrollert overlapping og meningsfulle pauser lar uenighet høres som atferd; å fjerne alle avbrytelser kan viske ut samtalens dynamikk. Øvelsen er en tolkning, ikke en påstand om udokumenterte arbeidsmetoder.",
          "fr": "Haugerud suit une communauté scolaire après la mort d’un enfant, avec des récits contradictoires et des liens privés et publics entremêlés. Des chevauchements maîtrisés et des pauses signifiantes rendent le désaccord audible comme comportement ; supprimer toutes les interruptions peut effacer la dynamique. L’exercice est une interprétation, non une affirmation sur des méthodes non documentées.",
          "pt": "Haugerud acompanha uma comunidade escolar após a morte de uma criança, com relatos contraditórios e relações privadas e públicas interligadas. Sobreposições controladas e pausas significativas tornam audível a discordância como comportamento; eliminar todas as interrupções pode apagar a dinâmica. O exercício é uma interpretação, não uma afirmação sobre métodos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_hope_2019",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Sødahl describes a detailed autobiographically inspired script, actor autonomy and filming from the first on-set rehearsal.",
      "nb": "Sødahl beskriver et detaljert selvbiografisk inspirert manus, skuespillernes frihet og opptak fra første prøve på settet.",
      "fr": "Sødahl décrit un scénario autobiographique détaillé, l’autonomie des acteurs et le tournage dès la première répétition sur le plateau.",
      "pt": "Sødahl descreve um guião autobiográfico detalhado, autonomia dos atores e filmagem desde o primeiro ensaio no cenário."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Håp",
        "publisher": "Film International",
        "url": "https://filmint.nu/maria-sodahl-interview-hope-robin-gregory/"
      },
      {
        "id": "s1",
        "title": "Håp",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/interview/maria-sodahl-on-hope-and-giving-love-a-second-chance"
      }
    ],
    "questions": [
      {
        "id": "scenario_hope_2019-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the camera team leave room for an actor's spontaneous movement during a filmed first rehearsal?",
          "nb": "Hvordan kan fototeamet gi rom for skuespillerens spontane bevegelse under en filmet førsteprøve?",
          "fr": "Comment l’équipe image peut-elle laisser une place aux mouvements spontanés de l’interprète lors d’une première répétition filmée ?",
          "pt": "Como pode a equipa de imagem dar espaço aos movimentos espontâneos do intérprete durante um primeiro ensaio filmado?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Fix a rigid shot list and ask the actors to adapt their spontaneous movement to it.",
              "nb": "Lås en rigid bildeliste og be skuespillerne tilpasse spontane bevegelser til den.",
              "fr": "Fixez un découpage rigide et demandez aux acteurs d’y adapter leurs mouvements spontanés.",
              "pt": "Fixe uma lista rígida de planos e peça aos atores que adaptem os movimentos espontâneos a ela."
            },
            "consequence": {
              "en": "A rigid shot list simplifies camera coordination but can force spontaneous acting to fit a fixed frame.",
              "nb": "En rigid bildeliste forenkler kamerakoordineringen, men kan tvinge spontant spill inn i et fast utsnitt.",
              "fr": "Un découpage rigide facilite la coordination caméra mais peut contraindre le jeu spontané à un cadre fixe.",
              "pt": "Uma lista rígida de planos facilita a coordenação mas pode obrigar a interpretação espontânea a caber num quadro fixo."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Prepare flexible framing that can respond to the actors' first filmed performance.",
              "nb": "Forbered fleksibel komposisjon som kan følge skuespillernes første filmede spill.",
              "fr": "Préparer un cadrage souple qui réagit au premier jeu filmé des acteurs.",
              "pt": "Preparar enquadramentos flexíveis que respondam à primeira interpretação filmada."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Prepare a generous fixed master shot with agreed movement zones, allowing actors to improvise within the frame.",
              "nb": "Forbered et romslig, fast hovedbilde med avtalte bevegelsessoner, slik at skuespillerne kan improvisere innenfor rammen.",
              "fr": "Préparez un plan d’ensemble fixe et ample avec des zones de déplacement convenues, permettant aux acteurs d’improviser dans le cadre.",
              "pt": "Prepare um plano geral fixo e amplo com zonas de movimento acordadas, permitindo aos atores improvisar dentro do enquadramento."
            },
            "consequence": {
              "en": "A fixed master can protect the continuity of the first take and reduce technical pressure. Flexible reframing can additionally capture small unexpected reactions that become less visible in a wide shot.",
              "nb": "Et fast hovedbilde kan beskytte den første tagningens kontinuitet og redusere teknisk stress. Fleksibel omramming kan i tillegg fange små, uventede reaksjoner som blir mindre synlige i et bredt utsnitt.",
              "fr": "Un plan fixe peut préserver la continuité de la première prise et réduire la pression technique. Un recadrage flexible peut en outre capter de petites réactions imprévues moins visibles dans un plan large.",
              "pt": "Um plano fixo pode preservar a continuidade da primeira tomada e reduzir a pressão técnica. Um reenquadramento flexível pode ainda captar pequenas reações inesperadas menos visíveis num plano aberto."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Sødahl describes a detailed autobiographically inspired script, actor autonomy and filming from the first on-set rehearsal. Flexible coverage preserves the unexpected timing of the performance while maintaining workable framing; a rigid shot list can force the actor to reproduce predetermined gestures. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Sødahl beskriver et detaljert selvbiografisk inspirert manus, skuespillernes frihet og opptak fra første prøve på settet. Fleksible opptak bevarer spillets uventede timing samtidig som utsnittet fungerer; en rigid bildeliste kan tvinge skuespilleren til å gjenta forhåndsbestemte gester. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Sødahl décrit un scénario autobiographique détaillé, l’autonomie des acteurs et le tournage dès la première répétition sur le plateau. Une couverture souple préserve le rythme imprévu du jeu tout en maintenant un cadrage utilisable ; un découpage rigide peut imposer des gestes prédéterminés. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Sødahl descreve um guião autobiográfico detalhado, autonomia dos atores e filmagem desde o primeiro ensaio no cenário. Uma cobertura flexível preserva o ritmo imprevisto da interpretação e mantém um enquadramento utilizável; planos rígidos podem impor gestos predeterminados. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_hope_2019-research",
        "area": "research",
        "prompt": {
          "en": "How can actors work with an autobiographically inspired screenplay without being required to impersonate the director's real family?",
          "nb": "Hvordan kan skuespillere arbeide med et selvbiografisk inspirert manus uten å måtte etterligne regissørens virkelige familie?",
          "fr": "Comment les interprètes peuvent-ils travailler un scénario d’inspiration autobiographique sans devoir imiter la famille réelle de la réalisatrice ?",
          "pt": "Como podem os intérpretes trabalhar um argumento de inspiração autobiográfica sem ter de imitar a família real da realizadora?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use biographical detail as the principal criterion for casting rather than exploring dramatic relationships.",
              "nb": "Bruk biografiske detaljer som hovedkriterium for rollebesetning fremfor å utforske dramatiske relasjoner.",
              "fr": "Utilisez les détails biographiques comme principal critère de casting plutôt que d’explorer les relations dramatiques.",
              "pt": "Use os pormenores biográficos como principal critério de casting em vez de explorar as relações dramáticas."
            },
            "consequence": {
              "en": "Biographical resemblance offers a reference but does not guarantee chemistry or believable reactions between performers.",
              "nb": "Biografisk likhet gir en referanse, men garanterer ikke kjemi eller troverdige reaksjoner mellom skuespillerne.",
              "fr": "La ressemblance biographique offre une référence mais ne garantit ni complicité ni réactions crédibles entre interprètes.",
              "pt": "Semelhança biográfica oferece referência mas não garante química nem reações credíveis entre intérpretes."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Demand exact imitation of real family members.",
              "nb": "Krev eksakt etterligning av virkelige familiemedlemmer.",
              "fr": "Exiger l’imitation exacte des membres réels de la famille.",
              "pt": "Exigir imitação exata dos familiares reais."
            },
            "consequence": {
              "en": "Exact imitation can displace the actors' exploration of the fictional relationships and intrude on private experience.",
              "nb": "Eksakt etterligning kan fortrenge skuespillernes utforskning av de fiktive relasjonene og gripe inn i privat erfaring.",
              "fr": "L’imitation exacte peut évincer l’exploration des relations fictives et empiéter sur l’expérience privée.",
              "pt": "Imitação exata pode afastar a exploração das relações ficcionais e invadir a experiência privada."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Let performers build fictional characters rather than impersonate the director's family.",
              "nb": "La skuespillerne bygge fiktive personer framfor å etterligne regissørens familie.",
              "fr": "Laisser les acteurs construire des personnages fictifs plutôt qu’imiter la famille de la réalisatrice.",
              "pt": "Deixar os atores construir personagens ficcionais em vez de imitar a família da realizadora."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Sødahl describes a detailed autobiographically inspired script, actor autonomy and filming from the first on-set rehearsal. Developing fictional relationships allows performers to discover credible reactions within the script; biographical resemblance alone cannot establish dramatic intimacy. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Sødahl beskriver et detaljert selvbiografisk inspirert manus, skuespillernes frihet og opptak fra første prøve på settet. Å utvikle fiktive relasjoner lar skuespillerne finne troverdige reaksjoner innenfor manuset; biografisk likhet alene etablerer ikke dramatisk nærhet. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Sødahl décrit un scénario autobiographique détaillé, l’autonomie des acteurs et le tournage dès la première répétition sur le plateau. Construire des relations fictives permet de découvrir des réactions crédibles dans le scénario ; la ressemblance biographique seule ne crée pas l’intimité dramatique. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Sødahl descreve um guião autobiográfico detalhado, autonomia dos atores e filmagem desde o primeiro ensaio no cenário. Construir relações ficcionais permite descobrir reações credíveis no argumento; a semelhança biográfica não cria por si só intimidade dramática. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_hope_2019-editing",
        "area": "editing",
        "prompt": {
          "en": "How should an editor compare alternative performances when small emotional shifts matter more than technical perfection?",
          "nb": "Hvordan bør klipperen sammenligne ulike tagninger når små følelsesskifter betyr mer enn teknisk perfeksjon?",
          "fr": "Comment comparer des prises différentes lorsque de subtils changements émotionnels importent davantage que la perfection technique ?",
          "pt": "Como deve a montagem comparar tomadas alternativas quando pequenas mudanças emocionais importam mais do que a perfeição técnica?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Preserve the longest uninterrupted takes of each conversation and assess subtle reactions within that continuity.",
              "nb": "Bevar de lengste sammenhengende tagningene av hver samtale, og vurder de små reaksjonene innenfor denne kontinuiteten.",
              "fr": "Conservez les prises continues les plus longues de chaque conversation et évaluez les réactions subtiles dans cette continuité.",
              "pt": "Preserve as tomadas contínuas mais longas de cada conversa e avalie as reações subtis dentro dessa continuidade."
            },
            "consequence": {
              "en": "Long takes can preserve hesitation, listening and natural rhythm. Comparing across takes nevertheless gives the editor more opportunities to assess how emotional shifts affect the next scene.",
              "nb": "Lange tagninger kan bevare nøling, lytting og naturlig rytme. En sammenligning på tvers av tagninger gir likevel klipperen flere muligheter til å vurdere hvordan følelsesmessige skift påvirker neste scene.",
              "fr": "Les prises longues peuvent préserver les hésitations, l’écoute et le rythme naturel. La comparaison entre plusieurs prises offre néanmoins davantage de possibilités d’évaluer l’effet des changements émotionnels sur la scène suivante.",
              "pt": "As tomadas longas podem preservar a hesitação, a escuta e o ritmo natural. A comparação entre tomadas dá, contudo, mais possibilidades de avaliar como as mudanças emocionais afetam a cena seguinte."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare takes for changing emotional relations while preserving the detailed script's structure.",
              "nb": "Sammenlign tagninger for skiftende følelsesrelasjoner samtidig som manusstrukturen bevares.",
              "fr": "Comparer les prises selon les relations émotionnelles en préservant la structure du scénario.",
              "pt": "Comparar tomadas pelas relações emocionais preservando a estrutura do guião."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Select the technically cleanest take for every scene before evaluating emotional continuity between scenes.",
              "nb": "Velg den teknisk reneste tagningen i hver scene før den følelsesmessige kontinuiteten vurderes.",
              "fr": "Choisissez la prise techniquement la plus propre de chaque scène avant d’évaluer la continuité émotionnelle.",
              "pt": "Escolha a tomada tecnicamente mais limpa de cada cena antes de avaliar a continuidade emocional."
            },
            "consequence": {
              "en": "Technical neatness can improve continuity of image and sound while overlooking the emotional trajectory between scenes.",
              "nb": "Teknisk ryddighet kan bedre bilde- og lydkontinuiteten, men overse den følelsesmessige utviklingen mellom scenene.",
              "fr": "La propreté technique améliore la continuité image-son mais peut négliger l’évolution émotionnelle entre scènes.",
              "pt": "Limpeza técnica melhora continuidade de imagem e som mas pode ignorar a evolução emocional entre cenas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Sødahl describes a detailed autobiographically inspired script, actor autonomy and filming from the first on-set rehearsal. Assessing each take within the evolving relationship reveals whether an exchange changes the next scene's emotional meaning; technical neatness is only one consideration. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Sødahl beskriver et detaljert selvbiografisk inspirert manus, skuespillernes frihet og opptak fra første prøve på settet. Å vurdere hver tagning innenfor relasjonens utvikling viser om en replikkveksling endrer neste scenes følelsesmessige mening; teknisk ryddighet er bare ett hensyn. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Sødahl décrit un scénario autobiographique détaillé, l’autonomie des acteurs et le tournage dès la première répétition sur le plateau. Évaluer chaque prise dans l’évolution de la relation révèle si un échange modifie le sens émotionnel de la scène suivante ; la propreté technique n’est qu’un critère. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Sødahl descreve um guião autobiográfico detalhado, autonomia dos atores e filmagem desde o primeiro ensaio no cenário. Avaliar cada tomada na evolução da relação revela se uma troca altera o sentido emocional da cena seguinte; a limpeza técnica é apenas um critério. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_painter_and_the_thief_2020",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Ree says the overlapping perspectives emerged during editing after years of observation; he regards documentary structure as an ethical choice.",
      "nb": "Ree forteller at de overlappende perspektivene oppsto i klippen etter flere års observasjon; han ser dokumentarens struktur som et etisk valg.",
      "fr": "Ree explique que les perspectives croisées sont nées au montage après des années d’observation ; il considère la structure documentaire comme un choix éthique.",
      "pt": "Ree explica que as perspetivas sobrepostas surgiram na montagem após anos de observação; considera a estrutura documental uma escolha ética."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Kunstneren og tyven",
        "publisher": "POV Magazine",
        "url": "https://povmagazine.com/strokes-of-insight-benjamin-ree-discusses-the-painter-and-the-thief/"
      },
      {
        "id": "s1",
        "title": "Kunstneren og tyven",
        "publisher": "Nerve",
        "url": "https://www.subu.org.uk/nerve/article/7365/An-Interview-with-Benjamin-Ree-the-director-of-The-Painter-and-The-Thief/"
      }
    ],
    "questions": [
      {
        "id": "scenario_the_painter_and_the_thief_2020-editing",
        "area": "editing",
        "prompt": {
          "en": "How can a documentary revisit a shared event to reveal the participants' different experiences without misrepresenting chronology?",
          "nb": "Hvordan kan en dokumentar vende tilbake til en felles hendelse og vise deltakernes ulike erfaringer uten å forvrenge kronologien?",
          "fr": "Comment un documentaire peut-il revenir sur un événement partagé pour révéler des expériences différentes sans déformer la chronologie ?",
          "pt": "Como pode um documentário regressar a um acontecimento partilhado para revelar experiências distintas sem deturpar a cronologia?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Retell the shared event only from the first participant's point of view, then advance the chronology.",
              "nb": "Gjenfortell den felles hendelsen bare fra den første deltakerens perspektiv før kronologien går videre.",
              "fr": "Racontez l’événement commun uniquement du point de vue du premier participant avant de poursuivre la chronologie.",
              "pt": "Reconte o acontecimento partilhado apenas do ponto de vista do primeiro participante antes de avançar na cronologia."
            },
            "consequence": {
              "en": "A single viewpoint gives a clear chronology but excludes what the second participant's account might change.",
              "nb": "Ett perspektiv gir en tydelig kronologi, men utelukker det den andre deltakerens erfaring kan endre.",
              "fr": "Un point de vue unique clarifie la chronologie mais exclut ce que le récit du second participant pourrait modifier.",
              "pt": "Uma perspetiva única clarifica a cronologia mas exclui o que o relato do segundo participante poderia alterar."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Revisit a shared event from the second participant's perspective while keeping its chronology intelligible.",
              "nb": "Gå tilbake til en felles hendelse fra den andre deltakerens perspektiv, med forståelig kronologi.",
              "fr": "Revenir à un événement commun du point de vue du second participant en gardant sa chronologie lisible.",
              "pt": "Revisitar um acontecimento comum pela perspetiva do segundo participante mantendo a cronologia legível."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep the event at one point in the chronology, adding both participants' later, explicitly dated reflections within the same sequence.",
              "nb": "Behold hendelsen på ett sted i kronologien, men legg inn begge deltakernes senere, tydelig daterte refleksjoner i samme sekvens.",
              "fr": "Conservez l’événement à un seul endroit de la chronologie et insérez dans la même séquence les réflexions ultérieures des deux participants, clairement datées.",
              "pt": "Mantenha o acontecimento num único ponto da cronologia e insira na mesma sequência as reflexões posteriores dos dois participantes, claramente datadas."
            },
            "consequence": {
              "en": "This can maintain a clear chronology and make room for both voices without implying false simultaneity. Returning to the event later can instead let a different perspective gradually challenge the viewer's initial interpretation.",
              "nb": "Denne løsningen kan gi oversiktlig kronologi og plass til begge stemmer uten å antyde falsk samtidighet. En senere tilbakevending til hendelsen kan derimot la seerens første tolkning utfordres gradvis av et annet perspektiv.",
              "fr": "Cette solution peut préserver une chronologie lisible et accueillir les deux voix sans suggérer de fausse simultanéité. Revenir plus tard sur l’événement peut en revanche permettre à une autre perspective de remettre progressivement en question la première interprétation du public.",
              "pt": "Esta solução pode manter uma cronologia clara e dar espaço às duas vozes sem sugerir falsa simultaneidade. Regressar mais tarde ao acontecimento pode, por sua vez, permitir que outra perspetiva questione gradualmente a interpretação inicial do público."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ree says the overlapping perspectives emerged during editing after years of observation; he regards documentary structure as an ethical choice. Returning to the event with clear temporal cues expands the viewer's understanding without inventing causal links; misleading reaction shots undermine factual integrity. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Ree forteller at de overlappende perspektivene oppsto i klippen etter flere års observasjon; han ser dokumentarens struktur som et etisk valg. Å vende tilbake til hendelsen med tydelige tidsmarkører utvider forståelsen uten å finne på årsakssammenhenger; misvisende reaksjonsbilder svekker dokumentarens integritet. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Ree explique que les perspectives croisées sont nées au montage après des années d’observation ; il considère la structure documentaire comme un choix éthique. Revenir à l’événement avec des repères temporels élargit la compréhension sans inventer de liens causaux ; des plans de réaction trompeurs compromettent l’intégrité documentaire. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Ree explica que as perspetivas sobrepostas surgiram na montagem após anos de observação; considera a estrutura documental uma escolha ética. Regressar ao acontecimento com referências temporais amplia a compreensão sem inventar nexos causais; planos de reação enganosos comprometem a integridade documental. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_the_painter_and_the_thief_2020-research",
        "area": "research",
        "prompt": {
          "en": "What ethical review should accompany a documentary edit that changes how two real participants are perceived?",
          "nb": "Hvilken etisk gjennomgang bør følge en dokumentarklipp som endrer hvordan to virkelige deltakere blir oppfattet?",
          "fr": "Quel examen éthique doit accompagner un montage documentaire qui modifie la perception de deux participants réels ?",
          "pt": "Que revisão ética deve acompanhar uma montagem documental que altera a perceção de dois participantes reais?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Assess proposed cuts chiefly by narrative clarity, without consulting participants about sensitive changes in emphasis.",
              "nb": "Vurder foreslåtte klipp hovedsakelig etter fortellerklarhet, uten å rådføre deg med deltakerne om følsomme endringer i vektlegging.",
              "fr": "Évaluez les montages surtout selon la clarté narrative, sans consulter les participants sur les changements sensibles d’accent.",
              "pt": "Avalie as montagens sobretudo pela clareza narrativa, sem consultar os participantes sobre alterações sensíveis de ênfase."
            },
            "consequence": {
              "en": "Narrative clarity alone cannot assess foreseeable harm from a sensitive shift in emphasis.",
              "nb": "Fortellerklarhet alene kan ikke vurdere mulig skade fra en følsom endring i vektlegging.",
              "fr": "La clarté narrative seule ne permet pas d’évaluer le préjudice prévisible d’un changement sensible d’accent.",
              "pt": "Clareza narrativa por si só não permite avaliar dano previsível de uma mudança sensível de ênfase."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reduce one participant to a villain regardless of contradictory evidence.",
              "nb": "Reduser én deltaker til skurk uansett motstridende belegg.",
              "fr": "Réduire un participant à un méchant malgré les preuves contraires.",
              "pt": "Reduzir um participante a vilão apesar das provas contrárias."
            },
            "consequence": {
              "en": "Predetermining a villain can distort the evidence and undermine the dignity of a real participant.",
              "nb": "Å bestemme en skurk på forhånd kan forvrenge dokumentasjonen og undergrave en virkelig deltakers verdighet.",
              "fr": "Prédéterminer un coupable peut déformer les éléments disponibles et compromettre la dignité d’un participant réel.",
              "pt": "Predeterminar um vilão pode distorcer os elementos disponíveis e comprometer a dignidade de um participante real."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Maintain consent and consider how competing edits affect each real participant's dignity.",
              "nb": "Ivaretak samtykke og vurder hvordan ulike klipp påvirker hver virkelig deltakers verdighet.",
              "fr": "Maintenir le consentement et évaluer l’effet des montages sur la dignité de chaque participant réel.",
              "pt": "Manter o consentimento e avaliar o efeito das montagens na dignidade de cada participante real."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ree says the overlapping perspectives emerged during editing after years of observation; he regards documentary structure as an ethical choice. Reviewing consent, context and foreseeable harm alongside narrative clarity helps preserve dignity; a compelling story does not by itself justify a damaging distortion. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Ree forteller at de overlappende perspektivene oppsto i klippen etter flere års observasjon; han ser dokumentarens struktur som et etisk valg. Å vurdere samtykke, kontekst og mulig skade ved siden av fortellerklarhet bidrar til å bevare verdighet; en sterk fortelling rettferdiggjør ikke i seg selv en skadelig forvrengning. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Ree explique que les perspectives croisées sont nées au montage après des années d’observation ; il considère la structure documentaire comme un choix éthique. Examiner consentement, contexte et préjudice prévisible en plus de la clarté narrative préserve la dignité ; un récit captivant ne justifie pas à lui seul une déformation nuisible. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Ree explica que as perspetivas sobrepostas surgiram na montagem após anos de observação; considera a estrutura documental uma escolha ética. Avaliar consentimento, contexto e dano previsível juntamente com clareza narrativa preserva a dignidade; uma narrativa cativante não justifica por si só uma distorção nociva. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_the_painter_and_the_thief_2020-camera",
        "area": "camera",
        "prompt": {
          "en": "How can an observational documentary preserve the unpredictability of encounters between its participants?",
          "nb": "Hvordan kan en observerende dokumentar bevare uforutsigbarheten i møtene mellom deltakerne?",
          "fr": "Comment un documentaire d’observation peut-il préserver l’imprévisibilité des rencontres entre ses participants ?",
          "pt": "Como pode um documentário de observação preservar a imprevisibilidade dos encontros entre os participantes?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Restrict coverage to prearranged interviews, using spontaneous encounters only as incidental illustrations.",
              "nb": "Begrens opptakene til avtalte intervjuer og bruk spontane møter bare som illustrerende innslag.",
              "fr": "Limitez les prises de vues aux entretiens prévus, les rencontres spontanées servant seulement d’illustrations.",
              "pt": "Limite a cobertura a entrevistas agendadas, usando encontros espontâneos apenas como ilustrações."
            },
            "consequence": {
              "en": "Interview-only coverage offers retrospective explanation but may miss spontaneous changes in the relationship.",
              "nb": "Bare intervjuer gir retrospektiv forklaring, men kan gå glipp av spontane endringer i relasjonen.",
              "fr": "Des entretiens seuls offrent une explication rétrospective mais peuvent manquer les évolutions spontanées de la relation.",
              "pt": "Só entrevistas oferecem explicação retrospetiva mas podem perder mudanças espontâneas na relação."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Allow time for unplanned exchanges without staging emotional reactions.",
              "nb": "Gi tid til uplanlagte møter uten å iscenesette følelsesreaksjoner.",
              "fr": "Laisser du temps aux échanges imprévus sans mettre en scène les réactions émotionnelles.",
              "pt": "Dar tempo a encontros imprevistos sem encenar reações emocionais."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Agree on open filming windows with participants without prescribing topics or reactions in advance.",
              "nb": "Avtal åpne opptaksperioder med deltakerne uten å bestemme samtaleemner eller reaksjoner på forhånd.",
              "fr": "Convenez de plages de tournage ouvertes avec les participants, sans fixer à l’avance les sujets ni les réactions.",
              "pt": "Combine períodos de rodagem abertos com os participantes, sem determinar previamente os temas ou as reações."
            },
            "consequence": {
              "en": "Agreed windows can respect consent and make filming manageable while leaving the content open. Some spontaneous encounters may still fall outside those windows; flexible arrangements can accommodate them without overriding boundaries.",
              "nb": "Avtalte perioder kan ivareta samtykke og gjøre opptakene gjennomførbare, samtidig som innholdet forblir åpent. Noen spontane møter kan likevel falle utenfor disse periodene; fleksible avtaler kan gi rom for dem uten å tilsidesette grenser.",
              "fr": "Des plages convenues peuvent respecter le consentement et rendre le tournage réalisable tout en laissant le contenu ouvert. Certaines rencontres spontanées peuvent toutefois survenir en dehors de ces plages ; des accords souples peuvent les accueillir sans outrepasser les limites.",
              "pt": "Os períodos acordados podem respeitar o consentimento e tornar a rodagem exequível, mantendo o conteúdo em aberto. Alguns encontros espontâneos poderão ocorrer fora desses períodos; acordos flexíveis podem acolhê-los sem ultrapassar os limites."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Ree says the overlapping perspectives emerged during editing after years of observation; he regards documentary structure as an ethical choice. Allowing time for unscripted interaction can reveal changes in the relationship that interviews cannot anticipate; directing a false reaction compromises the evidence. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Ree forteller at de overlappende perspektivene oppsto i klippen etter flere års observasjon; han ser dokumentarens struktur som et etisk valg. Tid til umanusert samspill kan avdekke endringer i relasjonen som intervjuer ikke kan forutse; å instruere en falsk reaksjon svekker dokumentasjonen. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Ree explique que les perspectives croisées sont nées au montage après des années d’observation ; il considère la structure documentaire comme un choix éthique. Laisser du temps aux interactions non scénarisées peut révéler des évolutions imprévisibles dans les entretiens ; diriger une fausse réaction compromet le témoignage. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Ree explica que as perspetivas sobrepostas surgiram na montagem após anos de observação; considera a estrutura documental uma escolha ética. Dar tempo a interações não encenadas pode revelar mudanças imprevisíveis em entrevistas; dirigir uma reação falsa compromete o testemunho. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_ninjababy_2021",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Flikke describes integrating drawings from development, Inga H. Sætre working alongside editor Karen Gravås, and Mikrofilm assisting compositing.",
      "nb": "Flikke beskriver tegninger integrert fra utviklingen, Inga H. Sætres samarbeid med klipper Karen Gravås og Mikrofilms hjelp med compositing.",
      "fr": "Flikke décrit l’intégration des dessins dès le développement, la collaboration d’Inga H. Sætre avec Karen Gravås au montage et l’aide de Mikrofilm au compositing.",
      "pt": "Flikke descreve desenhos integrados desde o desenvolvimento, colaboração de Inga H. Sætre com Karen Gravås na montagem e apoio da Mikrofilm na composição."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Ninjababy",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/yngvild-sve-flikke-on-ninjababy-and-playing-with-animation-live-action"
      },
      {
        "id": "s1",
        "title": "Ninjababy",
        "publisher": "Screen",
        "url": "https://www.screendaily.com/features/norways-yngvild-sve-flikke-talks-berlinale-title-ninjababy/5157639.article"
      }
    ],
    "questions": [
      {
        "id": "scenario_ninjababy_2021-animation",
        "area": "animation",
        "prompt": {
          "en": "At what stage should animated interruptions be developed if they are meant to function as Rakel's inner dialogue rather than decoration?",
          "nb": "På hvilket stadium bør de animerte avbruddene utvikles dersom de skal fungere som Rakels indre dialog fremfor dekorasjon?",
          "fr": "À quel stade développer les interruptions animées si elles doivent servir de dialogue intérieur à Rakel plutôt que de décoration ?",
          "pt": "Em que fase devem ser desenvolvidas as interrupções animadas se devem funcionar como diálogo interior de Rakel e não como decoração?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Develop animated interruptions as Rakel's inner dialogue before the live-action edit is locked.",
              "nb": "Utvikle animerte avbrudd som Rakels indre dialog før realfilmklippen låses.",
              "fr": "Développer les interventions animées comme dialogue intérieur de Rakel avant de verrouiller le montage réel.",
              "pt": "Desenvolver intervenções animadas como diálogo interior de Rakel antes de fechar a montagem real."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Set the animation timing from the script alone, without testing its relationship to the live performances.",
              "nb": "Fastsett animasjonstimingen ut fra manuset alene, uten å prøve samspillet med realfilmspillet.",
              "fr": "Fixez le rythme de l’animation d’après le scénario seul, sans tester son rapport au jeu filmé.",
              "pt": "Defina o ritmo da animação apenas pelo argumento, sem testar a relação com a interpretação em imagem real."
            },
            "consequence": {
              "en": "Script-only timing can guide planning but may not align with the pauses and reactions discovered during live-action shooting.",
              "nb": "Timing fra manuset alene kan styre planleggingen, men passer ikke nødvendigvis med pauser og reaksjoner som oppdages under realfilmopptak.",
              "fr": "Un rythme fondé uniquement sur le scénario aide à planifier mais peut mal correspondre aux pauses et réactions découvertes au tournage.",
              "pt": "Ritmo baseado apenas no argumento ajuda a planear mas pode não corresponder a pausas e reações descobertas na rodagem."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Add unrelated animated decoration only after picture lock.",
              "nb": "Legg til uvedkommende animert pynt først etter at bildeklippen er låst.",
              "fr": "Ajouter des décorations animées sans rapport après le verrouillage du montage.",
              "pt": "Adicionar decoração animada sem relação apenas após fechar a montagem."
            },
            "consequence": {
              "en": "Adding decoration after picture lock leaves little opportunity for animation to shape Rakel's performance or narrative rhythm.",
              "nb": "Å legge til dekorasjon etter låst bildeklipp gir liten mulighet for animasjonen til å forme Rakels spill eller fortellerrytme.",
              "fr": "Ajouter la décoration après verrouillage laisse peu de place à l’animation pour façonner le jeu de Rakel ou le rythme narratif.",
              "pt": "Adicionar decoração depois de fechar a imagem deixa pouco espaço à animação para moldar a interpretação de Rakel ou o ritmo narrativo."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Flikke describes integrating drawings from development, Inga H. Sætre working alongside editor Karen Gravås, and Mikrofilm assisting compositing. Early collaboration allows the animation to influence performance, framing and rhythm; adding decoration after picture lock restricts animation to filling existing gaps. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Flikke beskriver tegninger integrert fra utviklingen, Inga H. Sætres samarbeid med klipper Karen Gravås og Mikrofilms hjelp med compositing. Tidlig samarbeid lar animasjonen påvirke spill, utsnitt og rytme; dekorasjon etter låst bildeklipp begrenser animasjonen til å fylle eksisterende mellomrom. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Flikke décrit l’intégration des dessins dès le développement, la collaboration d’Inga H. Sætre avec Karen Gravås au montage et l’aide de Mikrofilm au compositing. Une collaboration précoce permet à l’animation d’influencer jeu, cadrage et rythme ; l’ajouter après verrouillage de l’image la limite aux espaces disponibles. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Flikke descreve desenhos integrados desde o desenvolvimento, colaboração de Inga H. Sætre com Karen Gravås na montagem e apoio da Mikrofilm na composição. A colaboração precoce permite à animação influenciar interpretação, enquadramento e ritmo; adicioná-la depois de fechar a imagem limita-a aos espaços disponíveis. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_ninjababy_2021-editing",
        "area": "editing",
        "prompt": {
          "en": "How can the timing of a drawing and a live-action reaction be developed as a single comic beat?",
          "nb": "Hvordan kan timingen til en tegning og en realfilmreaksjon utvikles som ett komisk poeng?",
          "fr": "Comment élaborer le rythme d’un dessin et d’une réaction filmée comme un seul temps comique ?",
          "pt": "Como desenvolver o ritmo de um desenho e de uma reação filmada como um único momento cómico?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve the live-action rhythm first, then require every animated beat to fit the fixed gaps.",
              "nb": "Godkjenn realfilmrytmen først, og krev deretter at alle animerte innslag passer i de låste mellomrommene.",
              "fr": "Validez d’abord le rythme des prises de vues réelles, puis imposez aux animations de s’insérer dans les espaces fixés.",
              "pt": "Aprove primeiro o ritmo da imagem real e obrigue depois os momentos animados a caber nos espaços fixos."
            },
            "consequence": {
              "en": "Fixed gaps simplify handoff but may compromise the timing needed for the drawing and live-action reaction to form one comic beat.",
              "nb": "Faste mellomrom forenkler overleveringen, men kan svekke timingen som trengs for at tegning og realfilmreaksjon danner ett komisk poeng.",
              "fr": "Des espaces fixes simplifient le transfert mais peuvent compromettre le rythme nécessaire pour unir dessin et réaction en un temps comique.",
              "pt": "Espaços fixos simplificam a passagem mas podem comprometer o ritmo necessário para unir desenho e reação num momento cómico."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Let animator and editor iterate on the timing of drawings and live performances together.",
              "nb": "La animatør og klipper prøve ut timingen mellom tegningene og realfilmspillet sammen.",
              "fr": "Faire itérer ensemble l’animatrice et la monteuse sur le rythme des dessins et du jeu réel.",
              "pt": "Deixar animadora e montadora testar juntas o ritmo dos desenhos e da interpretação real."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Make a precisely timed animatic before shooting and have the actors perform against the planned interruptions.",
              "nb": "Lag en animatic med nøyaktig timing før opptak, og la skuespillerne spille mot de planlagte avbruddene.",
              "fr": "Réalisez une animatique minutée avant le tournage et faites jouer les acteurs en fonction des interruptions prévues.",
              "pt": "Crie um animático com tempos precisos antes da rodagem e faça os atores interpretar em função das interrupções planeadas."
            },
            "consequence": {
              "en": "A precise animatic can reduce costs and give actors a clear rhythmic reference. If an unexpected reaction works better on set, the team still needs freedom to adjust both the drawing and the live-action edit.",
              "nb": "En presis animatic kan redusere kostnader og gi skuespillerne et tydelig rytmisk holdepunkt. Hvis en uventet reaksjon fungerer bedre i opptak, må teamet likevel kunne justere både tegningen og realfilmklippet.",
              "fr": "Une animatique précise peut réduire les coûts et offrir aux acteurs un repère rythmique clair. Si une réaction imprévue fonctionne mieux au tournage, l’équipe doit cependant pouvoir ajuster le dessin et le montage des prises de vues réelles.",
              "pt": "Um animático preciso pode reduzir custos e dar aos atores uma referência rítmica clara. Se uma reação inesperada funcionar melhor na rodagem, a equipa precisa ainda de liberdade para ajustar o desenho e a montagem das imagens reais."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Flikke describes integrating drawings from development, Inga H. Sætre working alongside editor Karen Gravås, and Mikrofilm assisting compositing. Joint timing tests let animators and editors adjust both anticipation and reaction; fixing one layer first makes the other subordinate to an arbitrary duration. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Flikke beskriver tegninger integrert fra utviklingen, Inga H. Sætres samarbeid med klipper Karen Gravås og Mikrofilms hjelp med compositing. Felles timingtester lar animatør og klipper justere både forventning og reaksjon; å låse ett nivå først underordner det andre en vilkårlig varighet. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Flikke décrit l’intégration des dessins dès le développement, la collaboration d’Inga H. Sætre avec Karen Gravås au montage et l’aide de Mikrofilm au compositing. Des essais communs permettent d’ajuster anticipation et réaction ; fixer une couche d’abord subordonne l’autre à une durée arbitraire. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Flikke descreve desenhos integrados desde o desenvolvimento, colaboração de Inga H. Sætre com Karen Gravås na montagem e apoio da Mikrofilm na composição. Testes conjuntos permitem ajustar antecipação e reação; fixar primeiro uma camada subordina a outra a uma duração arbitrária. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_ninjababy_2021-sound",
        "area": "sound",
        "prompt": {
          "en": "Which voice rehearsal would best test whether the imaginary character's interruptions work against Rakel's live dialogue?",
          "nb": "Hvilken stemmeprøve tester best om fantasifigurens avbrudd fungerer mot Rakels realfilmdialog?",
          "fr": "Quel essai vocal permet de vérifier si les interruptions du personnage imaginaire fonctionnent avec le dialogue filmé de Rakel ?",
          "pt": "Que ensaio de voz permite verificar se as interrupções da personagem imaginária funcionam com o diálogo filmado de Rakel?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Record temporary animated dialogue with the editor and use its rhythm as the basis for final casting.",
              "nb": "Spill inn midlertidig animasjonsdialog med klipperen og bruk denne rytmen som grunnlag for den endelige rollebesetningen.",
              "fr": "Enregistrez un dialogue animé provisoire avec le monteur et utilisez son rythme comme base du choix définitif de la voix.",
              "pt": "Grave diálogo provisório da animação com o montador e use o ritmo como base para a escolha definitiva da voz."
            },
            "consequence": {
              "en": "A scratch voice is inexpensive and useful for finding rhythm. It can, however, make the edit dependent on a single performance; testing different voices against Rakel’s dialogue may reveal other comic possibilities.",
              "nb": "En prøvestemme er rimelig og nyttig for å finne rytmen. Den kan imidlertid gjøre klippet avhengig av én bestemt framføring; ulike stemmer mot Rakels dialog kan avsløre andre komiske muligheter.",
              "fr": "Une voix témoin coûte peu et aide à trouver le rythme. Elle peut toutefois rendre le montage dépendant d’une seule interprétation ; essayer différentes voix face au dialogue de Rakel peut révéler d’autres possibilités comiques.",
              "pt": "Uma voz provisória é económica e útil para encontrar o ritmo. Pode, contudo, tornar a montagem dependente de uma única interpretação; testar diferentes vozes face ao diálogo de Rakel pode revelar outras possibilidades cómicas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Record the imaginary character's voice with a fixed delivery before rehearsing its exchanges with Rakel.",
              "nb": "Spill inn fantasifigurens stemme med fast framføring før replikkvekslingene med Rakel prøves.",
              "fr": "Enregistrez la voix du personnage imaginaire avec un jeu fixe avant de répéter ses échanges avec Rakel.",
              "pt": "Grave a voz da personagem imaginária com uma interpretação fixa antes de ensaiar as trocas com Rakel."
            },
            "consequence": {
              "en": "A fixed early recording can save studio time but leaves little flexibility to respond to Rakel's actual timing.",
              "nb": "Et fast, tidlig stemmeopptak kan spare studiotid, men gir liten fleksibilitet til å svare på Rakels faktiske timing.",
              "fr": "Un enregistrement précoce fixe économise du studio mais laisse peu de souplesse pour répondre au rythme réel de Rakel.",
              "pt": "Uma gravação inicial fixa poupa estúdio mas deixa pouca flexibilidade para responder ao ritmo real de Rakel."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test contrasting voice performances for the imagined character against Rakel's dialogue.",
              "nb": "Test ulike stemmeframføringer for fantasifiguren mot Rakels dialog.",
              "fr": "Tester des interprétations vocales contrastées du personnage imaginé face au dialogue de Rakel.",
              "pt": "Testar interpretações vocais contrastantes da personagem imaginada perante o diálogo de Rakel."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Flikke describes integrating drawings from development, Inga H. Sætre working alongside editor Karen Gravås, and Mikrofilm assisting compositing. Comparing different deliveries against Rakel's timing tests interruption, emphasis and comic tension; an isolated voice recording cannot establish that interplay. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Flikke beskriver tegninger integrert fra utviklingen, Inga H. Sætres samarbeid med klipper Karen Gravås og Mikrofilms hjelp med compositing. Sammenligning av ulike framføringer mot Rakels timing tester avbrudd, betoning og komisk spenning; et isolert stemmeopptak kan ikke etablere dette samspillet. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Flikke décrit l’intégration des dessins dès le développement, la collaboration d’Inga H. Sætre avec Karen Gravås au montage et l’aide de Mikrofilm au compositing. Comparer plusieurs interprétations avec le rythme de Rakel teste interruption, accentuation et tension comique ; un enregistrement isolé ne révèle pas cette interaction. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Flikke descreve desenhos integrados desde o desenvolvimento, colaboração de Inga H. Sætre com Karen Gravås na montagem e apoio da Mikrofilm na composição. Comparar interpretações diferentes com o ritmo de Rakel testa interrupção, ênfase e tensão cómica; uma gravação isolada não revela essa interação. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_innocents_2021",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Vogt and Grøvlen contrast tactile close-ups with expansive exterior views and create unease in bright summer light.",
      "nb": "Vogt og Grøvlen kontrasterer taktile nærbilder med vide eksteriørbilder og skaper uro i lyst sommervær.",
      "fr": "Vogt et Grøvlen opposent gros plans tactiles et vues extérieures larges pour créer le malaise en pleine lumière estivale.",
      "pt": "Vogt e Grøvlen contrastam grandes planos táteis com planos exteriores amplos e criam inquietação sob a luz do verão."
    },
    "sources": [
      {
        "id": "s0",
        "title": "De uskyldige",
        "publisher": "Nordisk Film & TV Fond",
        "url": "https://nordiskfilmogtvfond.com/news/stories/eskil-vogt-on-the-mystery-of-childhood-and-creating-unease-in-broad-daylight"
      },
      {
        "id": "s1",
        "title": "De uskyldige",
        "publisher": "Close-Up Film",
        "url": "https://close-upfilm.co.uk/eskil-vogt-chats-about-the-innocents/"
      }
    ],
    "questions": [
      {
        "id": "scenario_the_innocents_2021-camera",
        "area": "camera",
        "prompt": {
          "en": "How can a brightly lit ordinary setting become unsettling through the contrast between a child's sensory detail and the surrounding space?",
          "nb": "Hvordan kan et lyst, alminnelig miljø bli urovekkende gjennom kontrasten mellom barnets sansedetaljer og rommet rundt?",
          "fr": "Comment un lieu ordinaire et lumineux peut-il devenir inquiétant par le contraste entre les détails sensoriels d’un enfant et l’espace environnant ?",
          "pt": "Como pode um ambiente comum e luminoso tornar-se inquietante pelo contraste entre detalhes sensoriais da criança e o espaço envolvente?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Use a consistent adult-height medium shot to make every child's encounter equally observable.",
              "nb": "Bruk gjennomgående halvnære bilder i voksenhøyde for å gjøre alle barnas møter like observerbare.",
              "fr": "Utilisez systématiquement des plans moyens à hauteur d’adulte pour rendre chaque rencontre des enfants également observable.",
              "pt": "Use sistematicamente planos médios à altura de um adulto para tornar todos os encontros das crianças igualmente observáveis."
            },
            "consequence": {
              "en": "Uniform adult-height coverage gives visual consistency but weakens the contrast between a child's sensory world and wider space.",
              "nb": "Ensartet dekning i voksenhøyde gir visuell konsistens, men svekker kontrasten mellom barnets sanseverden og rommet rundt.",
              "fr": "Des cadres uniformes à hauteur d’adulte assurent la cohérence mais affaiblissent le contraste entre le monde sensoriel de l’enfant et l’espace.",
              "pt": "Planos uniformes à altura dos adultos asseguram coerência mas enfraquecem o contraste entre mundo sensorial da criança e espaço."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Alternate tactile details at child height with wide views that reveal the ordinary surroundings.",
              "nb": "Veksle mellom taktile detaljer i barnehøyde og totalbilder som viser de alminnelige omgivelsene.",
              "fr": "Alterner détails tactiles à hauteur d’enfant et plans larges révélant le cadre ordinaire.",
              "pt": "Alternar detalhes táteis à altura da criança e planos amplos revelando o ambiente comum."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep the bright surroundings but use long static wide shots in which small background movements gradually become significant.",
              "nb": "Behold lyse omgivelser, men bruk lange, statiske totalbilder der små bevegelser i bakgrunnen gradvis blir viktige.",
              "fr": "Conservez les environs lumineux, mais utilisez de longs plans larges fixes où de petits mouvements à l’arrière-plan prennent progressivement de l’importance.",
              "pt": "Mantenha os espaços luminosos, mas use planos gerais fixos e longos em que pequenos movimentos no fundo ganham importância gradualmente."
            },
            "consequence": {
              "en": "A static wide shot can create unease through duration and the audience's own search for details. Without closer sensory framing, it explores less directly the contrast between the child's limited experience and the ordinary space around them.",
              "nb": "Et statisk totalbilde kan skape uro gjennom varighet og publikums egen leting etter detaljer. Uten nærmere sanseutsnitt undersøker løsningen i mindre grad kontrasten mellom barnets begrensede opplevelse og det alminnelige rommet rundt.",
              "fr": "Un plan large fixe peut créer de l’inquiétude par la durée et l’attention du public aux détails. Sans cadrages sensoriels rapprochés, il explore moins directement le contraste entre l’expérience limitée de l’enfant et l’espace ordinaire qui l’entoure.",
              "pt": "Um plano geral fixo pode criar inquietação pela duração e pela procura de pormenores pelo público. Sem enquadramentos sensoriais próximos, explora menos diretamente o contraste entre a experiência limitada da criança e o espaço comum que a rodeia."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vogt and Grøvlen contrast tactile close-ups with expansive exterior views and create unease in bright summer light. Child-height details restrict perception while wide shots restore ordinary context; the contrast generates unease without relying on darkness as a conventional horror signal. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Vogt og Grøvlen kontrasterer taktile nærbilder med vide eksteriørbilder og skaper uro i lyst sommervær. Detaljer i barnehøyde begrenser persepsjonen mens totalbilder gjenoppretter den alminnelige konteksten; kontrasten skaper uro uten å bruke mørke som konvensjonelt skrekksignal. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Vogt et Grøvlen opposent gros plans tactiles et vues extérieures larges pour créer le malaise en pleine lumière estivale. Les détails à hauteur d’enfant limitent la perception tandis que les plans larges rétablissent le contexte ordinaire ; ce contraste crée l’inquiétude sans signal horrifique conventionnel. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Vogt e Grøvlen contrastam grandes planos táteis com planos exteriores amplos e criam inquietação sob a luz do verão. Detalhes à altura da criança limitam a perceção enquanto planos amplos restabelecem o contexto comum; o contraste cria inquietação sem recorrer à escuridão convencional. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_the_innocents_2021-research",
        "area": "research",
        "prompt": {
          "en": "How should a team prepare unsettling scenes involving child performers without exposing them to genuine fear or distress?",
          "nb": "Hvordan bør et filmteam forberede urovekkende scener med barneskuespillere uten å utsette dem for reell frykt eller belastning?",
          "fr": "Comment préparer des scènes inquiétantes avec des enfants interprètes sans les exposer à une peur ou une détresse réelles ?",
          "pt": "Como deve uma equipa preparar cenas inquietantes com intérpretes infantis sem os expor a medo ou sofrimento reais?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Prepare age-appropriate fictional scenes and protect child performers from distressing material.",
              "nb": "Forbered alderstilpassede fiktive scener og skjerm barneskuespillere mot belastende materiale.",
              "fr": "Préparer des scènes fictives adaptées à l’âge et protéger les jeunes interprètes des éléments éprouvants.",
              "pt": "Preparar cenas ficcionais adequadas à idade e proteger jovens intérpretes de material perturbador."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Assume authentic fear requires genuinely frightening the child actors.",
              "nb": "Anta at troverdig frykt krever å skremme barneskuespillerne på ordentlig.",
              "fr": "Supposer qu’une peur crédible exige d’effrayer réellement les enfants acteurs.",
              "pt": "Supor que medo credível exige assustar realmente os atores infantis."
            },
            "consequence": {
              "en": "Deliberately frightening children is not a safe performance method and must not be used to obtain a reaction.",
              "nb": "Å skremme barn med vilje er ikke en trygg spillmetode og må ikke brukes for å framkalle en reaksjon.",
              "fr": "Effrayer délibérément les enfants n’est pas une méthode de jeu sûre et ne doit pas servir à obtenir une réaction.",
              "pt": "Assustar deliberadamente crianças não é um método seguro e não deve ser usado para obter uma reação."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Focus the rehearsal plan on technical precision, postponing the discussion of emotional boundaries until shooting.",
              "nb": "Konsentrer prøveplanen om teknisk presisjon og utsett samtalen om følelsesmessige grenser til opptak.",
              "fr": "Concentrez les répétitions sur la précision technique et reportez la discussion des limites émotionnelles au tournage.",
              "pt": "Concentre os ensaios na precisão técnica e adie a discussão dos limites emocionais para a rodagem."
            },
            "consequence": {
              "en": "Postponing emotional boundaries until shooting leaves child performers without necessary preparation and safeguards.",
              "nb": "Å utsette følelsesmessige grenser til opptak lar barneskuespillerne stå uten nødvendig forberedelse og beskyttelse.",
              "fr": "Reporter les limites émotionnelles au tournage prive les enfants de préparation et de protections nécessaires.",
              "pt": "Adiar limites emocionais até à rodagem priva crianças de preparação e proteções necessárias."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vogt and Grøvlen contrast tactile close-ups with expansive exterior views and create unease in bright summer light. Age-appropriate explanations, agreed boundaries and safe performance methods are prerequisites; frightening children or postponing safeguards until shooting is not a legitimate production shortcut. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Vogt og Grøvlen kontrasterer taktile nærbilder med vide eksteriørbilder og skaper uro i lyst sommervær. Alderstilpassede forklaringer, avtalte grenser og trygge spillmetoder er forutsetninger; å skremme barn eller utsette sikkerhetstiltak til opptak er ingen legitim snarvei. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Vogt et Grøvlen opposent gros plans tactiles et vues extérieures larges pour créer le malaise en pleine lumière estivale. Des explications adaptées à l’âge, des limites convenues et des méthodes sûres sont indispensables ; effrayer les enfants ou reporter les protections au tournage n’est pas acceptable. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Vogt e Grøvlen contrastam grandes planos táteis com planos exteriores amplos e criam inquietação sob a luz do verão. Explicações adequadas à idade, limites acordados e métodos seguros são indispensáveis; assustar crianças ou adiar proteções até à rodagem não é aceitável. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_the_innocents_2021-editing",
        "area": "editing",
        "prompt": {
          "en": "Which montage test can compare subtle sensory unease with a more conventional suspense sequence?",
          "nb": "Hvilken montasjetest kan sammenligne subtil sanselig uro med en mer konvensjonell spenningssekvens?",
          "fr": "Quel essai de montage peut comparer une inquiétude sensorielle subtile à une séquence de suspense plus conventionnelle ?",
          "pt": "Que teste de montagem pode comparar inquietação sensorial subtil com uma sequência de suspense mais convencional?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Keep the same shot order but compare a version that holds sensory details longer with a faster version.",
              "nb": "Behold samme bilderekkefølge, men sammenlign en versjon med lang varighet på sansedetaljene med en raskere versjon.",
              "fr": "Conservez le même ordre des plans, mais comparez une version où les détails sensoriels durent davantage à une version plus rapide.",
              "pt": "Mantenha a mesma ordem dos planos, mas compare uma versão que prolonga os detalhes sensoriais com uma versão mais rápida."
            },
            "consequence": {
              "en": "A duration test isolates the role of rhythm and may reveal how long a shot needs to be held to create unease. It does not, however, explore as directly how the detail-to-wide contrast works compared with a different suspense structure.",
              "nb": "En varighetstest isolerer rytmens betydning og kan avsløre hvor lenge et bilde trenger å holdes for å skape uro. Den undersøker imidlertid ikke like direkte hvordan kontrasten mellom detalj og totalbilde virker sammenlignet med en annen spenningsstruktur.",
              "fr": "Un essai de durée isole le rôle du rythme et peut révéler combien de temps tenir un plan pour créer de l’inquiétude. Il explore toutefois moins directement le contraste entre détail et plan large par rapport à une autre structure de suspense.",
              "pt": "Um teste de duração isola o papel do ritmo e pode revelar quanto tempo manter um plano para criar inquietação. Contudo, explora menos diretamente o contraste entre detalhe e plano geral face a outra estrutura de suspense."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Compare a cut from a small sensory detail to an indifferent wide view with conventional suspense coverage.",
              "nb": "Sammenlign et klipp fra en liten sansedetalj til et nøytralt totalbilde med konvensjonell spenningsklipping.",
              "fr": "Comparer un passage du détail sensoriel au plan large indifférent à un montage de suspense classique.",
              "pt": "Comparar a passagem de um detalhe sensorial a um plano amplo indiferente com montagem convencional de suspense."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Keep sensory inserts together in a separate montage rather than contrasting them with ordinary surroundings.",
              "nb": "Samle sansedetaljene i en egen montasje fremfor å kontrastere dem med de alminnelige omgivelsene.",
              "fr": "Regroupez les inserts sensoriels dans un montage séparé au lieu de les opposer au décor ordinaire.",
              "pt": "Agrupe os planos sensoriais numa montagem separada em vez de os contrastar com o ambiente comum."
            },
            "consequence": {
              "en": "A separate montage of details may create atmosphere but eliminates the immediate contrast with ordinary surroundings.",
              "nb": "En separat detaljmontasje kan skape atmosfære, men fjerner den umiddelbare kontrasten til alminnelige omgivelser.",
              "fr": "Un montage séparé de détails crée une ambiance mais élimine le contraste immédiat avec le décor ordinaire.",
              "pt": "Uma montagem separada de detalhes cria atmosfera mas elimina o contraste imediato com o ambiente comum."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Vogt and Grøvlen contrast tactile close-ups with expansive exterior views and create unease in bright summer light. Juxtaposing a sensory detail with an ordinary wide view tests whether the cut itself produces uncertainty; separating all details into one montage removes that immediate contrast. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Vogt og Grøvlen kontrasterer taktile nærbilder med vide eksteriørbilder og skaper uro i lyst sommervær. Å sammenstille en sansedetalj med et alminnelig totalbilde tester om selve klippet skaper usikkerhet; å samle alle detaljene i én montasje fjerner den umiddelbare kontrasten. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Vogt et Grøvlen opposent gros plans tactiles et vues extérieures larges pour créer le malaise en pleine lumière estivale. Juxtaposer un détail sensoriel à un plan large ordinaire teste si le raccord crée l’incertitude ; regrouper les détails supprime ce contraste immédiat. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Vogt e Grøvlen contrastam grandes planos táteis com planos exteriores amplos e criam inquietação sob a luz do verão. Justapor um detalhe sensorial a um plano amplo comum testa se o corte cria incerteza; agrupar os detalhes elimina o contraste imediato. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_gritt_2021",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Guttormsen describes experimenting with production form; the Frilanslivet profile describes years of shooting and editing and collaboration with Birgitte Larsen.",
      "nb": "Guttormsen beskriver eksperimentering med produksjonsform; Frilanslivet omtaler flere års opptak og klipping og samarbeidet med Birgitte Larsen.",
      "fr": "Guttormsen décrit une expérimentation de la forme de production ; Frilanslivet évoque des années de tournage et montage et la collaboration avec Birgitte Larsen.",
      "pt": "Guttormsen descreve experiências com a forma de produção; Frilanslivet refere anos de filmagem e montagem e a colaboração com Birgitte Larsen."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Gritt",
        "publisher": "MUBI Notebook",
        "url": "https://mubi.com/en/notebook/posts/itonje-soimer-guttormsen-introduces-her-film-gritt"
      },
      {
        "id": "s1",
        "title": "Gritt",
        "publisher": "Frilanslivet",
        "url": "https://www.frilanslivet.no/podcastepisoder/episode-117-itonje-soimer-guttormsen-gritt-regissor"
      }
    ],
    "questions": [
      {
        "id": "scenario_gritt_2021-research",
        "area": "research",
        "prompt": {
          "en": "How can a long experimental production remain responsive to artistic discoveries while protecting the team's working conditions?",
          "nb": "Hvordan kan en lang eksperimentell produksjon forbli åpen for kunstneriske oppdagelser og samtidig ivareta teamets arbeidsvilkår?",
          "fr": "Comment une longue production expérimentale peut-elle rester ouverte aux découvertes artistiques tout en protégeant les conditions de travail de l’équipe ?",
          "pt": "Como pode uma produção experimental prolongada manter-se aberta a descobertas artísticas protegendo as condições de trabalho da equipa?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build a sustainable experiment schedule with feedback between performer and director.",
              "nb": "Bygg en bærekraftig forsøksplan med tilbakemeldinger mellom skuespiller og regissør.",
              "fr": "Établir un calendrier expérimental durable avec retours entre interprète et réalisatrice.",
              "pt": "Construir um calendário experimental sustentável com retorno entre intérprete e realizadora."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Treat prolonged uncertainty as a reason to remove all planning and rest.",
              "nb": "Bruk langvarig usikkerhet som grunn til å fjerne all planlegging og hvile.",
              "fr": "Prendre l’incertitude prolongée comme raison de supprimer toute planification et repos.",
              "pt": "Usar incerteza prolongada como razão para eliminar todo o planeamento e descanso."
            },
            "consequence": {
              "en": "Removing planning and rest risks exhaustion and makes repeated experiments harder to sustain responsibly.",
              "nb": "Å fjerne planlegging og hvile risikerer utmattelse og gjør gjentatte forsøk vanskeligere å gjennomføre ansvarlig.",
              "fr": "Supprimer planification et repos risque l’épuisement et rend les expériences répétées difficiles à soutenir.",
              "pt": "Eliminar planeamento e descanso arrisca esgotamento e dificulta sustentar experiências repetidas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Set a single rehearsal schedule at the beginning and assess the material only after the final session.",
              "nb": "Fastsett én prøveplan ved oppstart og vurder materialet først etter siste prøve.",
              "fr": "Fixez un seul calendrier de répétition au départ et n’évaluez les matériaux qu’après la dernière séance.",
              "pt": "Fixe um único calendário de ensaios no início e avalie o material apenas depois da última sessão."
            },
            "consequence": {
              "en": "A single fixed schedule makes logistics predictable but delays feedback until it can no longer shape earlier experiments.",
              "nb": "Én fast prøveplan gjør logistikken forutsigbar, men utsetter tilbakemeldinger til de ikke lenger kan forme tidligere forsøk.",
              "fr": "Un calendrier fixe facilite la logistique mais retarde les retours jusqu’à ce qu’ils ne puissent plus orienter les essais précédents.",
              "pt": "Um calendário fixo facilita logística mas adia o retorno até já não poder orientar experiências anteriores."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Guttormsen describes experimenting with production form; the Frilanslivet profile describes years of shooting and editing and collaboration with Birgitte Larsen. Scheduled cycles of rehearsal, review and rest allow discoveries to inform the next experiment; removing all structure or reviewing only at the end limits both learning and sustainability. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Guttormsen beskriver eksperimentering med produksjonsform; Frilanslivet omtaler flere års opptak og klipping og samarbeidet med Birgitte Larsen. Planlagte sykluser med prøver, gjennomgang og hvile lar oppdagelser forme neste forsøk; å fjerne all struktur eller evaluere bare til slutt begrenser både læring og bærekraft. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Guttormsen décrit une expérimentation de la forme de production ; Frilanslivet évoque des années de tournage et montage et la collaboration avec Birgitte Larsen. Des cycles prévus de répétition, bilan et repos permettent aux découvertes d’informer l’essai suivant ; supprimer toute structure ou évaluer seulement à la fin limite apprentissage et durabilité. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Guttormsen descreve experiências com a forma de produção; Frilanslivet refere anos de filmagem e montagem e a colaboração com Birgitte Larsen. Ciclos planeados de ensaio, avaliação e descanso permitem que descobertas orientem a experiência seguinte; eliminar estrutura ou avaliar só no fim limita aprendizagem e sustentabilidade. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_gritt_2021-camera",
        "area": "camera",
        "prompt": {
          "en": "How can the same performance gesture acquire different meanings in a rehearsal space and a public institution?",
          "nb": "Hvordan kan den samme performancegesten få ulik betydning i et prøverom og en offentlig institusjon?",
          "fr": "Comment le même geste performatif peut-il prendre des sens différents dans un espace de répétition et une institution publique ?",
          "pt": "Como pode o mesmo gesto performativo adquirir sentidos diferentes numa sala de ensaio e numa instituição pública?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Explore how a performance-art gesture changes meaning between a rehearsal space and a public institution.",
              "nb": "Utforsk hvordan en performancegest endrer mening mellom prøverom og offentlig institusjon.",
              "fr": "Explorer comment un geste performatif change de sens entre espace de répétition et institution publique.",
              "pt": "Explorar como um gesto performativo muda de sentido entre espaço de ensaio e instituição pública."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Film the gesture with the same framing and camera movement in both locations, including the reactions of people nearby.",
              "nb": "Film gesten med samme utsnitt og kamerabevegelse på begge steder, men ta med reaksjonene fra menneskene rundt.",
              "fr": "Filmez le geste avec le même cadrage et le même mouvement de caméra dans les deux lieux, en incluant les réactions des personnes présentes.",
              "pt": "Filme o gesto com o mesmo enquadramento e movimento de câmara nos dois locais, incluindo as reações das pessoas presentes."
            },
            "consequence": {
              "en": "A controlled camera approach makes the gesture comparable, while reactions show different social expectations. A wider examination of architecture and placement can also reveal how institutional power and rules shape the situation.",
              "nb": "Et kontrollert kamerauttrykk gjør gesten sammenlignbar, mens reaksjonene viser ulike sosiale forventninger. En bredere undersøkelse av arkitektur og plassering kan i tillegg synliggjøre hvordan institusjonens makt og regler former situasjonen.",
              "fr": "Une approche contrôlée rend le geste comparable, tandis que les réactions montrent des attentes sociales différentes. Une exploration plus large de l’architecture et des placements peut aussi révéler comment le pouvoir et les règles institutionnelles façonnent la situation.",
              "pt": "Uma abordagem controlada torna o gesto comparável, enquanto as reações mostram expectativas sociais diferentes. Uma exploração mais ampla da arquitetura e das posições pode também revelar como o poder e as regras institucionais moldam a situação."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Document the performance gesture in identical close-ups at each location, omitting how institutions surround it.",
              "nb": "Dokumenter performancegesten i identiske nærbilder på hvert sted, uten å vise de institusjonelle omgivelsene.",
              "fr": "Documentez le geste performatif par des gros plans identiques dans chaque lieu, sans montrer le cadre institutionnel.",
              "pt": "Documente o gesto performativo com primeiros planos idênticos em cada local, sem mostrar o contexto institucional."
            },
            "consequence": {
              "en": "Matching close-ups make the gesture easy to compare but hide differences in audience, space and social authority.",
              "nb": "Like nærbilder gjør gesten enkel å sammenligne, men skjuler forskjeller i publikum, rom og sosial autoritet.",
              "fr": "Des gros plans identiques facilitent la comparaison du geste mais masquent les différences de public, d’espace et d’autorité.",
              "pt": "Primeiros planos idênticos facilitam comparar o gesto mas ocultam diferenças de público, espaço e autoridade."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Guttormsen describes experimenting with production form; the Frilanslivet profile describes years of shooting and editing and collaboration with Birgitte Larsen. Showing the gesture's spatial and social context makes the audience perceive how institutional surroundings affect its meaning; identical close-ups suppress those relationships. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Guttormsen beskriver eksperimentering med produksjonsform; Frilanslivet omtaler flere års opptak og klipping og samarbeidet med Birgitte Larsen. Å vise gestens romlige og sosiale kontekst gjør det mulig å oppfatte hvordan institusjonelle omgivelser påvirker betydningen; identiske nærbilder skjuler relasjonene. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Guttormsen décrit une expérimentation de la forme de production ; Frilanslivet évoque des années de tournage et montage et la collaboration avec Birgitte Larsen. Montrer le contexte spatial et social du geste révèle comment l’institution affecte son sens ; des gros plans identiques effacent ces relations. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Guttormsen descreve experiências com a forma de produção; Frilanslivet refere anos de filmagem e montagem e a colaboração com Birgitte Larsen. Mostrar o contexto espacial e social do gesto revela como a instituição afeta o seu sentido; primeiros planos idênticos apagam essas relações. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_gritt_2021-editing",
        "area": "editing",
        "prompt": {
          "en": "How can editing make creative uncertainty and failed experiments part of an artist's active journey rather than mere setbacks?",
          "nb": "Hvordan kan klippingen gjøre kreativ usikkerhet og mislykkede forsøk til en del av kunstnerens aktive utvikling fremfor bare tilbakeslag?",
          "fr": "Comment le montage peut-il intégrer l’incertitude créative et les essais infructueux au parcours actif de l’artiste plutôt qu’en faire de simples revers ?",
          "pt": "Como pode a montagem integrar a incerteza criativa e experiências falhadas no percurso ativo da artista em vez de as tratar como meros reveses?"
        },
        "options": [
          {
            "id": "alternative-b",
            "label": {
              "en": "Arrange the material as a linear series of finished performances, leaving failed experiments between scenes unexamined.",
              "nb": "Ordne materialet som en lineær rekke ferdige performancer, uten å undersøke mislykkede forsøk mellom scenene.",
              "fr": "Organisez les matériaux en série linéaire de performances achevées, sans examiner les essais infructueux entre les scènes.",
              "pt": "Organize o material numa série linear de performances concluídas, sem analisar as experiências falhadas entre cenas."
            },
            "consequence": {
              "en": "A sequence of finished performances offers clear milestones but may hide how unsuccessful experiments shaped later discoveries.",
              "nb": "En rekke ferdige performancer gir tydelige milepæler, men kan skjule hvordan mislykkede forsøk formet senere oppdagelser.",
              "fr": "Une série de performances achevées offre des repères mais peut masquer comment les échecs ont façonné les découvertes suivantes.",
              "pt": "Uma série de performances concluídas oferece marcos mas pode ocultar como experiências falhadas moldaram descobertas posteriores."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Test alternate arrangements of creative setbacks and moments of discovery while retaining the artist's agency.",
              "nb": "Prøv ulike plasseringer av kreative tilbakeslag og oppdagelser, samtidig som kunstnerens handlekraft bevares.",
              "fr": "Tester divers agencements des revers et découvertes en préservant l’autonomie de l’artiste.",
              "pt": "Testar diferentes arranjos de reveses e descobertas preservando a autonomia da artista."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Arrange creative attempts chronologically and let recurring gestures show how the idea develops over time.",
              "nb": "Ordne kreative forsøk i kronologisk rekkefølge, og la gjentatte gester vise hvordan ideen utvikler seg over tid.",
              "fr": "Organisez les tentatives créatives chronologiquement et laissez des gestes récurrents montrer l’évolution de l’idée.",
              "pt": "Organize as tentativas criativas cronologicamente e deixe gestos recorrentes mostrar a evolução da ideia."
            },
            "consequence": {
              "en": "Chronology can clarify the process and reveal gradual changes. Comparing alternative placements can uncover other relationships between setbacks, discoveries and the artist's later decisions.",
              "nb": "Kronologi kan gjøre prosessen forståelig og synliggjøre gradvise endringer. En sammenligning av alternative plasseringer kan avdekke andre forbindelser mellom tilbakeslag, oppdagelser og kunstnerens senere beslutninger.",
              "fr": "La chronologie peut clarifier le processus et rendre visibles les changements progressifs. Comparer d’autres placements peut révéler des liens différents entre les échecs, les découvertes et les décisions ultérieures de l’artiste.",
              "pt": "A cronologia pode esclarecer o processo e tornar visíveis as mudanças graduais. Comparar outras colocações pode revelar relações diferentes entre contratempos, descobertas e decisões posteriores da artista."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Guttormsen describes experimenting with production form; the Frilanslivet profile describes years of shooting and editing and collaboration with Birgitte Larsen. Testing where setbacks appear in relation to new decisions can reveal their role in the creative process; showing only finished work obscures the artist's agency in development. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Guttormsen beskriver eksperimentering med produksjonsform; Frilanslivet omtaler flere års opptak og klipping og samarbeidet med Birgitte Larsen. Å prøve plasseringen av tilbakeslag i forhold til nye beslutninger kan vise deres rolle i den kreative prosessen; bare ferdige verk skjuler kunstnerens handlekraft i utviklingen. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Guttormsen décrit une expérimentation de la forme de production ; Frilanslivet évoque des années de tournage et montage et la collaboration avec Birgitte Larsen. Tester la place des revers par rapport aux décisions nouvelles révèle leur rôle créatif ; ne montrer que les œuvres achevées masque l’autonomie de l’artiste dans le processus. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Guttormsen descreve experiências com a forma de produção; Frilanslivet refere anos de filmagem e montagem e a colaboração com Birgitte Larsen. Testar a posição dos reveses face a novas decisões revela o seu papel criativo; mostrar só trabalhos concluídos oculta a autonomia da artista no processo. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_let_the_river_flow_2023",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Giæver discusses Sámi identity, assimilation and the use of differently colored English subtitles to distinguish Sámi and Norwegian speech.",
      "nb": "Giæver diskuterer samisk identitet, fornorskning og ulik farge på engelske undertekster for å skille samisk og norsk tale.",
      "fr": "Giæver évoque l’identité sámie, l’assimilation et les sous-titres anglais de couleurs différentes pour distinguer les langues.",
      "pt": "Giæver aborda identidade sámi, assimilação e legendas inglesas de cores diferentes para distinguir as línguas."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Ellos eatnu – La elva leve",
        "publisher": "Cineuropa",
        "url": "https://cineuropa.org/en/interview/439932"
      },
      {
        "id": "context2",
        "title": "Ellos eatnu – La elva leve",
        "publisher": "Mer Film",
        "url": "https://www.merfilm.no/filmer/ellos-eatnu-la-elva-leve"
      }
    ],
    "questions": [
      {
        "id": "scenario_let_the_river_flow_2023-research",
        "area": "research",
        "prompt": {
          "en": "What research can distinguish documented history of the Alta conflict from fictional choices while respecting Sámi perspectives?",
          "nb": "Hvilket forarbeid kan skille dokumentert Altahistorie fra fiktive valg og samtidig ivareta samiske perspektiver?",
          "fr": "Quelle recherche distingue l’histoire documentée du conflit d’Alta des choix fictionnels tout en respectant les perspectives samies ?",
          "pt": "Que pesquisa distingue a história documentada do conflito de Alta das escolhas ficcionais respeitando perspetivas sámi?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Consult Sámi expertise and separate documented Alta conflict history from fictional character decisions.",
              "nb": "Rådfør deg med samisk kompetanse og skill dokumentert Altahistorie fra fiktive rollevalg.",
              "fr": "Consulter des spécialistes sámis et distinguer l’histoire documentée d’Alta des choix fictifs.",
              "pt": "Consultar especialistas sámi e distinguir a história documentada de Alta das decisões ficcionais."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the fictional protagonist as the sole source for historical claims.",
              "nb": "Bruk den fiktive hovedpersonen som eneste kilde til historiske påstander.",
              "fr": "Utiliser le protagoniste fictif comme seule source historique.",
              "pt": "Usar a protagonista ficcional como única fonte histórica."
            },
            "consequence": {
              "en": "A fictional character cannot independently substantiate historical claims about the Alta conflict or assimilation.",
              "nb": "En fiktiv figur kan ikke uavhengig underbygge historiske påstander om Altakonflikten eller fornorskning.",
              "fr": "Un personnage fictif ne peut pas établir indépendamment des faits historiques sur le conflit d’Alta ou l’assimilation.",
              "pt": "Uma personagem ficcional não pode estabelecer independentemente factos históricos sobre o conflito de Alta ou a assimilação."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Use only a general chronology of the protest, leaving language policy and individual cultural experiences outside the research.",
              "nb": "Bruk bare en generell kronologi over protesten, og hold språkpolitikk og individuelle kulturelle erfaringer utenfor researchen.",
              "fr": "Utilisez uniquement une chronologie générale de la protestation, sans étudier la politique linguistique ni les expériences culturelles individuelles.",
              "pt": "Use apenas uma cronologia geral do protesto, sem estudar a política linguística nem as experiências culturais individuais."
            },
            "consequence": {
              "en": "A general protest timeline clarifies events but leaves linguistic policy and different lived experiences outside the research.",
              "nb": "En generell protesttidslinje tydeliggjør hendelser, men holder språkpolitikk og ulike levde erfaringer utenfor researchen.",
              "fr": "Une chronologie générale clarifie les événements mais exclut politique linguistique et expériences vécues diverses.",
              "pt": "Uma cronologia geral clarifica acontecimentos mas exclui política linguística e experiências vividas diversas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Giæver discusses Sámi identity, assimilation and the use of differently colored English subtitles to distinguish Sámi and Norwegian speech. Historical documentation and Sámi expertise provide distinct forms of knowledge; a general protest chronology or fictional protagonist alone cannot account for individual experiences of assimilation. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Giæver diskuterer samisk identitet, fornorskning og ulik farge på engelske undertekster for å skille samisk og norsk tale. Historisk dokumentasjon og samisk kompetanse gir ulike former for kunnskap; en generell protestkronologi eller fiktiv hovedfigur alene kan ikke redegjøre for individuelle erfaringer med fornorskning. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Giæver évoque l’identité sámie, l’assimilation et les sous-titres anglais de couleurs différentes pour distinguer les langues. Les documents historiques et l’expertise samie apportent des connaissances distinctes ; une chronologie générale ou une protagoniste fictive seule ne suffit pas à rendre compte des expériences d’assimilation. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Giæver aborda identidade sámi, assimilação e legendas inglesas de cores diferentes para distinguir as línguas. Documentação histórica e conhecimento sámi oferecem saberes distintos; uma cronologia geral ou uma protagonista ficcional isolada não explica experiências individuais de assimilação. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "scenario_let_the_river_flow_2023-sound",
        "area": "sound",
        "prompt": {
          "en": "How can subtitles preserve the significance of language switching while remaining accessible to viewers who cannot distinguish colors?",
          "nb": "Hvordan kan undertekster bevare betydningen av språkveksling og samtidig være tilgjengelige for seere som ikke skiller farger?",
          "fr": "Comment les sous-titres peuvent-ils préserver le sens des changements de langue tout en restant accessibles aux personnes qui ne distinguent pas les couleurs ?",
          "pt": "Como podem as legendas preservar o sentido das mudanças de língua e continuar acessíveis a quem não distingue cores?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use a brief language label at the start of each sequence, preserve original speech and give subtitles a shared readable style.",
              "nb": "Bruk en kort språkmarkør i starten av hver sekvens, behold originaltalen og la undertekstene ha en felles, lettlest stil.",
              "fr": "Utilisez une brève indication de langue au début de chaque séquence, conservez la parole originale et adoptez un style de sous-titres commun et lisible.",
              "pt": "Use uma breve indicação da língua no início de cada sequência, preserve a fala original e adote um estilo comum e legível de legendas."
            },
            "consequence": {
              "en": "An opening label can reduce visual clutter and work when the language remains stable. Rapid switches within a sequence may require repeated markers that do not rely on color; this should be tested with viewers and relevant language specialists.",
              "nb": "En innledende markør kan redusere visuelt rot og fungere når språket forblir stabilt. Ved raske språkvekslinger innenfor en sekvens kan gjentatte, ikke-fargeavhengige markører være nødvendige; dette må prøves med seere og relevant språkkompetanse.",
              "fr": "Une indication initiale peut réduire la surcharge visuelle lorsque la langue reste stable. Des alternances rapides au sein d’une séquence peuvent nécessiter des repères répétés indépendants de la couleur ; il faut les tester avec le public et les spécialistes linguistiques concernés.",
              "pt": "Uma indicação inicial pode reduzir a sobrecarga visual quando a língua permanece estável. Alternâncias rápidas dentro de uma sequência podem exigir marcadores repetidos que não dependam da cor; devem ser testados com espectadores e especialistas linguísticos relevantes."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Mark language shifts solely through subtitle color without testing readability for viewers who cannot distinguish the colors.",
              "nb": "Marker språkveksling utelukkende med undertekstfarge, uten å teste lesbarheten for seere som ikke kan skille fargene.",
              "fr": "Signalez les changements de langue uniquement par la couleur des sous-titres, sans tester la lisibilité pour les personnes qui ne distinguent pas ces couleurs.",
              "pt": "Assinale as mudanças de língua apenas pela cor das legendas, sem testar a legibilidade para quem não distingue essas cores."
            },
            "consequence": {
              "en": "Color alone can communicate a distinction to some viewers while leaving others unable to identify the language change.",
              "nb": "Farge alene kan formidle et skille til noen seere, mens andre ikke kan identifisere språkvekslingen.",
              "fr": "La couleur seule communique la distinction à certains spectateurs mais empêche d’autres d’identifier le changement de langue.",
              "pt": "A cor por si só comunica a distinção a alguns espectadores mas impede outros de identificar a mudança de língua."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Preserve the original language transitions and test accessible subtitle differentiation.",
              "nb": "Bevar språkvekslingene i originalen og test tilgjengelig differensiering av undertekster.",
              "fr": "Préserver les transitions linguistiques originales et tester une différenciation accessible des sous-titres.",
              "pt": "Preservar transições linguísticas originais e testar diferenciação acessível das legendas."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Giæver discusses Sámi identity, assimilation and the use of differently colored English subtitles to distinguish Sámi and Norwegian speech. Keeping the original languages audible and testing supplementary non-color cues preserves the distinction for more viewers; color alone does not guarantee accessibility. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Giæver diskuterer samisk identitet, fornorskning og ulik farge på engelske undertekster for å skille samisk og norsk tale. Å bevare originalspråkene hørbare og teste supplerende markører som ikke er fargeavhengige, bevarer skillet for flere seere; farge alene garanterer ikke tilgjengelighet. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Giæver évoque l’identité sámie, l’assimilation et les sous-titres anglais de couleurs différentes pour distinguer les langues. Garder les langues originales audibles et tester des repères non chromatiques préserve la distinction pour davantage de spectateurs ; la couleur seule ne garantit pas l’accessibilité. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Giæver aborda identidade sámi, assimilação e legendas inglesas de cores diferentes para distinguir as línguas. Manter audíveis as línguas originais e testar sinais não cromáticos preserva a distinção para mais espectadores; a cor por si só não garante acessibilidade. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "scenario_let_the_river_flow_2023-editing",
        "area": "editing",
        "prompt": {
          "en": "How can a film connect an individual's changing sense of belonging to collective political action without treating her as representative of an entire people?",
          "nb": "Hvordan kan en film knytte en persons endrede tilhørighet til kollektiv politisk handling uten å gjøre henne til representant for et helt folk?",
          "fr": "Comment relier l’évolution de l’appartenance d’une personne à l’action politique collective sans en faire la représentante de tout un peuple ?",
          "pt": "Como ligar a mudança no sentido de pertença de uma pessoa à ação política coletiva sem a tornar representante de todo um povo?"
        },
        "options": [
          {
            "id": "alternative-a",
            "label": {
              "en": "Use the protagonist's experience as the connecting thread while giving other Sámi characters scenes of their own that challenge her understanding.",
              "nb": "La hovedpersonens erfaring være den sammenbindende tråden, men gi andre samiske karakterer egne scener som utfordrer hennes forståelse.",
              "fr": "Faites de l’expérience de la protagoniste le fil conducteur, tout en donnant à d’autres personnages sames des scènes propres qui mettent sa compréhension à l’épreuve.",
              "pt": "Use a experiência da protagonista como fio condutor, dando a outras personagens sámi cenas próprias que questionem a sua compreensão."
            },
            "consequence": {
              "en": "Independent perspectives can prevent one fictional person from standing for all Sámi people. If the collective scenes do not influence the protagonist's choices, however, the connection between personal belonging and political action may weaken.",
              "nb": "Selvstendige perspektiver kan hindre at én fiktiv person blir stående som representant for alle samer. Dersom de kollektive scenene ikke får påvirke hovedpersonens valg, kan sammenhengen mellom personlig tilhørighet og politisk handling bli svakere.",
              "fr": "Des perspectives autonomes peuvent empêcher qu’une personne fictive représente tous les Sames. Si les scènes collectives n’influencent pas les choix de la protagoniste, le lien entre appartenance personnelle et action politique peut toutefois s’affaiblir.",
              "pt": "Perspetivas autónomas podem impedir que uma pessoa fictícia represente todos os sámi. Se as cenas coletivas não influenciarem as escolhas da protagonista, a ligação entre pertença pessoal e ação política poderá, contudo, enfraquecer."
            }
          },
          {
            "id": "supported",
            "label": {
              "en": "Connect the protagonist's changing sense of belonging with collective action without making her represent all Sámi people.",
              "nb": "Knytt hovedpersonens endrede tilhørighet til kollektiv handling uten å gjøre henne til representant for alle samer.",
              "fr": "Relier le sentiment d’appartenance changeant à l’action collective sans faire du personnage le représentant de tous les Sámis.",
              "pt": "Ligar a mudança de pertença à ação coletiva sem fazer da personagem representante de todos os sámi."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Separate the personal journey from the collective protest into independent blocks with little thematic interaction.",
              "nb": "Skill den personlige reisen fra den kollektive protesten i selvstendige blokker med lite tematisk samspill.",
              "fr": "Séparez le parcours personnel de la protestation collective en blocs indépendants interagissant peu sur le plan thématique.",
              "pt": "Separe o percurso pessoal do protesto coletivo em blocos independentes com pouca interação temática."
            },
            "consequence": {
              "en": "Separate personal and collective blocks make each strand clear but reduce the opportunities to show how they transform one another.",
              "nb": "Adskilte personlige og kollektive blokker tydeliggjør hver linje, men gir færre muligheter til å vise hvordan de forandrer hverandre.",
              "fr": "Des blocs personnels et collectifs distincts clarifient chaque fil mais réduisent les occasions de montrer leur transformation mutuelle.",
              "pt": "Blocos pessoais e coletivos distintos clarificam cada linha mas reduzem oportunidades de mostrar a transformação mútua."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Giæver discusses Sámi identity, assimilation and the use of differently colored English subtitles to distinguish Sámi and Norwegian speech. Interweaving individual decisions with distinct collective perspectives makes belonging dynamic and preserves diversity; separating the two stories weakens their thematic relationship. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Giæver diskuterer samisk identitet, fornorskning og ulik farge på engelske undertekster for å skille samisk og norsk tale. Å flette individuelle beslutninger sammen med ulike kollektive perspektiver gjør tilhørigheten dynamisk og bevarer mangfold; å skille fortellingene svekker deres tematiske forbindelse. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Giæver évoque l’identité sámie, l’assimilation et les sous-titres anglais de couleurs différentes pour distinguer les langues. Entrelacer décisions individuelles et perspectives collectives distinctes rend l’appartenance dynamique et préserve la diversité ; séparer les récits affaiblit leur lien thématique. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Giæver aborda identidade sámi, assimilação e legendas inglesas de cores diferentes para distinguir as línguas. Entrelaçar decisões individuais e perspetivas coletivas distintas torna a pertença dinâmica e preserva a diversidade; separar as histórias enfraquece a ligação temática. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_armand_2024",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Tøndel describes advance dialogue rehearsals, chronological filming and a school location selected for its unsettling architecture.",
      "nb": "Tøndel beskriver dialogprøver i forkant, kronologisk innspilling og et skolested valgt for sin urovekkende arkitektur.",
      "fr": "Tøndel décrit des répétitions de dialogue préalables, un tournage chronologique et une école choisie pour son architecture inquiétante.",
      "pt": "Tøndel descreve ensaios prévios de diálogo, filmagem cronológica e uma escola escolhida pela arquitetura inquietante."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Armand",
        "publisher": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/2024/armand-as-seen-by-halfdan-ullmann-tondel/"
      },
      {
        "id": "s1",
        "title": "Armand",
        "publisher": "Hammer to Nail",
        "url": "https://www.hammertonail.com/interviews/armand/"
      }
    ],
    "questions": [
      {
        "id": "scenario_armand_2024-research",
        "area": "research",
        "prompt": {
          "en": "How should a producer evaluate chronological shooting against location-based scheduling for an escalating ensemble confrontation?",
          "nb": "Hvordan bør en produsent vurdere kronologisk opptak mot stedsbasert opptaksplanlegging i en eskalerende ensemblekonfrontasjon?",
          "fr": "Comment évaluer un tournage chronologique par rapport à un plan de travail par lieux dans une confrontation collective qui s’intensifie ?",
          "pt": "Como deve a produção avaliar a rodagem cronológica face ao planeamento por locais numa confrontação coletiva em escalada?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Compare the scheduling trade-offs of chronological filming for an escalating ensemble confrontation.",
              "nb": "Sammenlign planleggingskostnadene og fordelene ved kronologisk opptak av en eskalerende ensemblekonflikt.",
              "fr": "Comparer les compromis de planification d’un tournage chronologique pour une confrontation collective croissante.",
              "pt": "Comparar compromissos de planeamento da filmagem cronológica para um confronto coletivo crescente."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Choose a hybrid schedule, shooting key confrontation scenes in order and grouping the remainder by availability.",
              "nb": "Velg en hybridplan med kronologisk opptak av konfrontasjonens nøkkelscener og grupper resten etter tilgjengelighet.",
              "fr": "Choisissez un plan hybride : tournez les scènes clés de confrontation dans l’ordre et regroupez le reste selon les disponibilités.",
              "pt": "Escolha um plano híbrido, rodando as cenas-chave de confronto por ordem e agrupando as restantes segundo as disponibilidades."
            },
            "consequence": {
              "en": "A hybrid schedule can preserve progression in key scenes and reduce waiting time. Before choosing it, the producer should assess whether breaks in sequence affect ensemble continuity more than the savings justify.",
              "nb": "En hybridplan kan bevare utviklingen i de viktigste scenene og redusere ventetid. Før den velges, bør produsenten undersøke om bruddene i rekkefølgen påvirker ensemblets følelsesmessige kontinuitet mer enn besparelsen forsvarer.",
              "fr": "Un plan hybride peut préserver la progression des scènes essentielles et réduire l’attente. Avant de l’adopter, la production devrait examiner si les ruptures de chronologie nuisent à la continuité du jeu au-delà des économies réalisées.",
              "pt": "Um plano híbrido pode preservar a progressão das cenas-chave e reduzir tempos de espera. Antes de o escolher, a produção deve avaliar se as quebras de sequência prejudicam a continuidade emocional do elenco mais do que as poupanças justificam."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Schedule scenes by location alone, without comparing the emotional continuity of different shooting orders.",
              "nb": "Planlegg scenene bare etter opptakssted, uten å sammenligne følelsesmessig kontinuitet ved ulike opptaksrekkefølger.",
              "fr": "Planifiez les scènes uniquement selon les lieux, sans comparer la continuité émotionnelle des différents ordres de tournage.",
              "pt": "Planeie as cenas apenas por local, sem comparar a continuidade emocional das diferentes ordens de rodagem."
            },
            "consequence": {
              "en": "Grouping by location can reduce moves, but without a continuity comparison the producer cannot evaluate its cost to performance.",
              "nb": "Gruppering etter sted kan redusere flytting, men uten kontinuitetssammenligning kan produsenten ikke vurdere kostnaden for spillet.",
              "fr": "Regrouper par lieu réduit les déplacements mais sans comparaison de continuité on ne peut évaluer le coût pour le jeu.",
              "pt": "Agrupar por local reduz deslocações mas sem comparação de continuidade não permite avaliar o custo para a interpretação."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Tøndel describes advance dialogue rehearsals, chronological filming and a school location selected for its unsettling architecture. Comparing costs, availability and emotional continuity makes the scheduling trade-off explicit; a location-only plan may save time while losing advantages for evolving performances. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Tøndel beskriver dialogprøver i forkant, kronologisk innspilling og et skolested valgt for sin urovekkende arkitektur. Sammenligning av kostnader, tilgjengelighet og følelsesmessig kontinuitet gjør avveiningen eksplisitt; en plan bare etter sted kan spare tid, men miste fordeler for spillets utvikling. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Tøndel décrit des répétitions de dialogue préalables, un tournage chronologique et une école choisie pour son architecture inquiétante. Comparer coûts, disponibilité et continuité émotionnelle explicite le compromis ; un plan par lieux peut gagner du temps tout en perdant des avantages pour l’évolution du jeu. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Tøndel descreve ensaios prévios de diálogo, filmagem cronológica e uma escola escolhida pela arquitetura inquietante. Comparar custos, disponibilidade e continuidade emocional explicita o compromisso; um plano por locais pode poupar tempo mas perder vantagens para a evolução da interpretação. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_armand_2024-camera",
        "area": "camera",
        "prompt": {
          "en": "What location-scouting test can reveal how a school building might intensify the shifting tension of an ensemble meeting?",
          "nb": "Hvilken befaringstest kan vise hvordan en skolebygning kan forsterke den skiftende spenningen i et ensemblemøte?",
          "fr": "Quel repérage permet de voir comment un bâtiment scolaire pourrait intensifier la tension changeante d’une réunion collective ?",
          "pt": "Que teste de reconhecimento permite perceber como um edifício escolar pode intensificar a tensão mutável de uma reunião coletiva?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Scout corridors and classrooms for shadows, depth and changing interpersonal distance.",
              "nb": "Befar korridorer og klasserom for skygger, dybde og skiftende avstand mellom personer.",
              "fr": "Repérer couloirs et salles pour les ombres, la profondeur et les distances interpersonnelles variables.",
              "pt": "Visitar corredores e salas para sombras, profundidade e distâncias interpessoais variáveis."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Prioritize a flexible classroom with room for lighting rigs and camera movement, creating spatial tension through blocking and production design.",
              "nb": "Prioriter et fleksibelt klasserom med plass til lysrigg og kamerabevegelse, og skap romlig spenning gjennom blokkering og scenografi.",
              "fr": "Privilégiez une salle de classe flexible offrant de la place pour la lumière et les mouvements de caméra, en créant la tension spatiale par les placements et les décors.",
              "pt": "Privilegie uma sala de aula flexível com espaço para iluminação e movimentos de câmara, criando tensão espacial através da marcação dos atores e da cenografia."
            },
            "consequence": {
              "en": "A flexible space makes repeated takes and repositioning easier. It can work when control is paramount, but the crew must create tension rather than investigate what the existing architecture contributes.",
              "nb": "Et fleksibelt rom gjør gjentatte opptak og omplasseringer enklere. Det kan fungere når kontroll er viktigst, men teamet må da skape spenningen selv fremfor å undersøke hva den eksisterende arkitekturen tilfører.",
              "fr": "Un espace flexible facilite les prises répétées et les changements de placement. Il convient lorsque le contrôle prime, mais l’équipe doit alors créer la tension plutôt qu’examiner l’apport de l’architecture existante.",
              "pt": "Um espaço flexível facilita a repetição de planos e mudanças de posição. Pode funcionar quando o controlo é prioritário, mas a equipa terá de criar a tensão em vez de investigar o contributo da arquitetura existente."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Choose neutral, uniformly lit school interiors that minimize the changing spatial tension.",
              "nb": "Velg nøytrale, jevnt belyste skoleinteriører som minimerer den skiftende romlige spenningen.",
              "fr": "Choisissez des intérieurs scolaires neutres et uniformément éclairés qui réduisent les variations de tension spatiale.",
              "pt": "Escolha interiores escolares neutros e uniformemente iluminados que reduzam as variações da tensão espacial."
            },
            "consequence": {
              "en": "Neutral and uniformly lit interiors simplify coverage but limit the use of depth, shadows and architectural tension.",
              "nb": "Nøytrale, jevnt belyste interiører forenkler opptakene, men begrenser bruken av dybde, skygger og arkitektonisk spenning.",
              "fr": "Des intérieurs neutres et uniformément éclairés simplifient les prises mais limitent profondeur, ombres et tension architecturale.",
              "pt": "Interiores neutros e uniformemente iluminados simplificam planos mas limitam profundidade, sombras e tensão arquitetónica."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Tøndel describes advance dialogue rehearsals, chronological filming and a school location selected for its unsettling architecture. Testing blocking, shadows, sightlines and distances in the actual architecture reveals opportunities for spatial conflict; selecting a neutral interior removes those opportunities before rehearsal. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Tøndel beskriver dialogprøver i forkant, kronologisk innspilling og et skolested valgt for sin urovekkende arkitektur. Å teste plassering, skygger, siktlinjer og avstander i den faktiske arkitekturen avdekker muligheter for romlig konflikt; et nøytralt interiør fjerner mulighetene før prøvene. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Tøndel décrit des répétitions de dialogue préalables, un tournage chronologique et une école choisie pour son architecture inquiétante. Tester disposition, ombres, lignes de regard et distances dans l’architecture réelle révèle les possibilités de conflit spatial ; choisir un intérieur neutre les élimine avant les répétitions. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Tøndel descreve ensaios prévios de diálogo, filmagem cronológica e uma escola escolhida pela arquitetura inquietante. Testar disposição, sombras, linhas de visão e distâncias na arquitetura real revela possibilidades de conflito espacial; escolher um interior neutro elimina-as antes dos ensaios. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      },
      {
        "id": "scenario_armand_2024-editing",
        "area": "editing",
        "prompt": {
          "en": "How can a transition from dialogue to choreography express the breakdown of ordinary social behavior during a meeting?",
          "nb": "Hvordan kan en overgang fra dialog til koreografi uttrykke at vanlig sosial atferd bryter sammen under et møte?",
          "fr": "Comment une transition du dialogue vers la chorégraphie peut-elle exprimer l’effondrement des comportements sociaux ordinaires lors d’une réunion ?",
          "pt": "Como pode uma transição do diálogo para a coreografia expressar a rutura do comportamento social habitual durante uma reunião?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test a transition from dialogue into choreography as the meeting loses its ordinary social form.",
              "nb": "Test en overgang fra dialog til koreografi når møtet mister sin vanlige sosiale form.",
              "fr": "Tester une transition du dialogue à la chorégraphie lorsque la réunion perd sa forme sociale ordinaire.",
              "pt": "Testar transição de diálogo para coreografia quando a reunião perde a forma social habitual."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Insert a dance sequence unrelated to the dramatic escalation.",
              "nb": "Sett inn en dansesekvens uten forbindelse til den dramatiske eskaleringen.",
              "fr": "Insérer une danse sans rapport avec l’escalade dramatique.",
              "pt": "Inserir uma dança sem relação com a escalada dramática."
            },
            "consequence": {
              "en": "An unrelated dance passage can feel like spectacle rather than a consequence of the dramatic confrontation.",
              "nb": "En uvedkommende dansesekvens kan oppleves som et skue fremfor en konsekvens av den dramatiske konfrontasjonen.",
              "fr": "Une danse sans rapport peut sembler un spectacle plutôt qu’une conséquence de la confrontation dramatique.",
              "pt": "Uma dança desligada pode parecer espetáculo em vez de consequência da confrontação dramática."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Place choreographic passages into separate interludes, irrespective of the changing dynamics of the meeting.",
              "nb": "Plasser koreografiske partier i egne mellomspill uavhengig av møtets skiftende dynamikk.",
              "fr": "Placez les passages chorégraphiques dans des intermèdes séparés, indépendamment de la dynamique changeante de la réunion.",
              "pt": "Coloque as passagens coreográficas em interlúdios separados, independentemente da dinâmica variável da reunião."
            },
            "consequence": {
              "en": "Separate choreographic interludes establish formal contrast but may leave the audience unable to connect that shift to the meeting's escalation.",
              "nb": "Separate koreografiske mellomspill etablerer formkontrast, men kan gjøre det vanskelig å knytte skiftet til møtets eskalering.",
              "fr": "Des intermèdes chorégraphiques distincts créent un contraste formel mais peuvent empêcher de le relier à l’escalade de la réunion.",
              "pt": "Interlúdios coreográficos distintos criam contraste formal mas podem impedir ligá-lo à escalada da reunião."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Tøndel describes advance dialogue rehearsals, chronological filming and a school location selected for its unsettling architecture. Motivating the formal shift through the changing rhythm and emotional pressure of the exchange connects choreography to the conflict; an unrelated interlude separates form from dramatic consequence. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Tøndel beskriver dialogprøver i forkant, kronologisk innspilling og et skolested valgt for sin urovekkende arkitektur. Å motivere formskiftet gjennom samtalens skiftende rytme og følelsespress knytter koreografien til konflikten; et uvedkommende mellomspill skiller form fra dramatisk konsekvens. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Tøndel décrit des répétitions de dialogue préalables, un tournage chronologique et une école choisie pour son architecture inquiétante. Motiver le changement formel par le rythme et la pression émotionnelle de l’échange relie la chorégraphie au conflit ; un intermède sans lien sépare forme et conséquence dramatique. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Tøndel descreve ensaios prévios de diálogo, filmagem cronológica e uma escola escolhida pela arquitetura inquietante. Motivar a mudança formal pelo ritmo e pressão emocional da troca liga a coreografia ao conflito; um interlúdio desligado separa forma e consequência dramática. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0",
          "s1"
        ]
      }
    ]
  },
  {
    "scenarioId": "scenario_the_ugly_stepsister_2025",
    "status": "editorial_learning_exercise_not_case_verified",
    "introduction": {
      "en": "Makeup artists Sauerberg and Foldberg describe character prosthetics, effects makeup and stylized designs inspired by historical beauty practices rather than literal reconstruction.",
      "nb": "Sminkekunstnerne Sauerberg og Foldberg beskriver karakterproteser, effektsminke og stilisert design inspirert av historisk skjønnhetspraksis snarere enn bokstavelig rekonstruksjon.",
      "fr": "Les maquilleurs Sauerberg et Foldberg décrivent prothèses de personnage, maquillages d’effets et créations stylisées inspirées des pratiques de beauté historiques.",
      "pt": "Os maquilhadores Sauerberg e Foldberg descrevem próteses de personagem, maquilhagem de efeitos e designs estilizados inspirados em práticas de beleza históricas."
    },
    "sources": [
      {
        "id": "s0",
        "title": "Den stygge stesøsteren",
        "publisher": "Eye For Film",
        "url": "https://www.eyeforfilm.co.uk/feature/2026-01-10-interview-with-anne-catherine-sauerberg-and-thomas-foldberg-about-the-ugly-stepsister-feature-story-by-jennie-kermode"
      },
      {
        "id": "context2",
        "title": "Interview with the hair and makeup team",
        "publisher": "InSession Film",
        "url": "https://insessionfilm.com/chasing-the-gold-interview-the-ugly-stepsister-director-emilie-blichfeldt-and-hair-and-makeup-designers-anne-cathrine-sauerberg-thomas-foldberg/"
      }
    ],
    "questions": [
      {
        "id": "scenario_the_ugly_stepsister_2025-research",
        "area": "research",
        "prompt": {
          "en": "What preparation is essential before filming an elaborate prosthetic transformation inspired by historical beauty practices?",
          "nb": "Hvilket forarbeid er avgjørende før en omfattende proteseforvandling inspirert av historiske skjønnhetspraksiser filmes?",
          "fr": "Quelle préparation est indispensable avant de filmer une transformation prothétique élaborée inspirée de pratiques historiques de beauté ?",
          "pt": "Que preparação é indispensável antes de filmar uma transformação protética elaborada inspirada em práticas históricas de beleza?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Plan safe prosthetic makeup with specialist artists, consent and performer comfort checks.",
              "nb": "Planlegg trygg protesesminke med spesialister, samtykke og kontroll av skuespillerens komfort.",
              "fr": "Planifier un maquillage prothétique sûr avec spécialistes, consentement et contrôle du confort.",
              "pt": "Planear maquilhagem protética segura com especialistas, consentimento e controlo do conforto."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Reproduce painful historical procedures on performers for authenticity.",
              "nb": "Gjenskap smertefulle historiske prosedyrer på skuespillere for autentisitet.",
              "fr": "Reproduire des procédures historiques douloureuses sur les interprètes pour l’authenticité.",
              "pt": "Reproduzir procedimentos históricos dolorosos nos intérpretes em nome da autenticidade."
            },
            "consequence": {
              "en": "Recreating harmful historical practices on performers is unsafe and not justified by visual authenticity.",
              "nb": "Å gjenskape skadelige historiske praksiser på skuespillere er utrygt og rettferdiggjøres ikke av visuell autentisitet.",
              "fr": "Reproduire des pratiques historiques nuisibles sur les interprètes est dangereux et ne se justifie pas par l’authenticité visuelle.",
              "pt": "Reproduzir práticas históricas nocivas em intérpretes é perigoso e não se justifica pela autenticidade visual."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Finalize the prosthetic designs from historical illustrations before scheduling fit and comfort tests with the performer.",
              "nb": "Lås protesedesignet ut fra historiske illustrasjoner før tilpasning og komforttest med skuespilleren planlegges.",
              "fr": "Finalisez les prothèses d’après les illustrations historiques avant de planifier les essais d’ajustement et de confort avec l’interprète.",
              "pt": "Finalize as próteses a partir de ilustrações históricas antes de planear testes de ajuste e conforto com a intérprete."
            },
            "consequence": {
              "en": "Fixing a design before fitting tests may require expensive redesign and puts performer comfort outside the design process.",
              "nb": "Å låse designet før tilpasningstester kan kreve kostbar omarbeiding og holder skuespillerens komfort utenfor designprosessen.",
              "fr": "Fixer la conception avant les essais d’ajustement peut exiger une refonte coûteuse et exclut le confort de l’interprète du processus.",
              "pt": "Fixar o design antes dos testes de ajuste pode exigir alterações dispendiosas e exclui o conforto do intérprete do processo."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Makeup artists Sauerberg and Foldberg describe character prosthetics, effects makeup and stylized designs inspired by historical beauty practices rather than literal reconstruction. Specialist fitting, performer consent and comfort tests must shape the design from the beginning; historical reference does not justify harmful procedures or delaying safety checks. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Sminkekunstnerne Sauerberg og Foldberg beskriver karakterproteser, effektsminke og stilisert design inspirert av historisk skjønnhetspraksis snarere enn bokstavelig rekonstruksjon. Spesialisttilpasning, skuespillerens samtykke og komforttester må forme designet fra starten; historiske referanser rettferdiggjør verken skadelige prosedyrer eller utsatte sikkerhetskontroller. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Les maquilleurs Sauerberg et Foldberg décrivent prothèses de personnage, maquillages d’effets et créations stylisées inspirées des pratiques de beauté historiques. L’ajustement spécialisé, le consentement et les essais de confort doivent guider la conception dès le début ; la référence historique ne justifie ni procédures nuisibles ni contrôles tardifs. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Os maquilhadores Sauerberg e Foldberg descrevem próteses de personagem, maquilhagem de efeitos e designs estilizados inspirados em práticas de beleza históricas. A adaptação especializada, o consentimento e os testes de conforto devem orientar o design desde o início; referências históricas não justificam procedimentos nocivos nem controlos tardios. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "scenario_the_ugly_stepsister_2025-camera",
        "area": "camera",
        "prompt": {
          "en": "Which combined camera test can reveal whether prosthetic texture, costume and stylized lighting support the same visual transformation?",
          "nb": "Hvilken samlet kameratest kan vise om protesetekstur, kostyme og stilisert lys støtter den samme visuelle forvandlingen?",
          "fr": "Quel essai caméra combiné peut révéler si texture des prothèses, costume et éclairage stylisé soutiennent la même transformation visuelle ?",
          "pt": "Que teste de câmara combinado pode revelar se textura protética, figurino e luz estilizada apoiam a mesma transformação visual?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Test costume, prosthetic texture and lighting together to support the fairy-tale transformation.",
              "nb": "Test kostyme, protesetekstur og lys sammen for å støtte eventyrforvandlingen.",
              "fr": "Tester ensemble costume, texture des prothèses et lumière pour soutenir la transformation féerique.",
              "pt": "Testar figurino, textura das próteses e luz em conjunto para apoiar a transformação de conto de fadas."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Approve wardrobe and makeup under separate neutral test lights without assessing their combined appearance.",
              "nb": "Godkjenn kostyme og sminke under separate nøytrale testlys uten å vurdere det samlede uttrykket.",
              "fr": "Validez costumes et maquillage sous des éclairages neutres séparés, sans évaluer leur apparence combinée.",
              "pt": "Aprove figurinos e maquilhagem sob luzes neutras separadas, sem avaliar a sua aparência conjunta."
            },
            "consequence": {
              "en": "Separate department approval can hide conflicts in color, silhouette and material appearance until the combined screen test.",
              "nb": "Separat godkjenning av fagområdene kan skjule konflikter i farge, silhuett og materialuttrykk fram til den samlede skjermtesten.",
              "fr": "Valider séparément les départements peut masquer les conflits de couleur, silhouette et matière jusqu’à l’essai combiné.",
              "pt": "Aprovar departamentos separadamente pode ocultar conflitos de cor, silhueta e matéria até ao teste combinado."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Try several lighting directions on finished test prosthetics before adapting the costume, using the results to select fabric and color.",
              "nb": "Prøv en rekke lysretninger på ferdige testproteser før kostymet tilpasses, og bruk resultatet til å velge stoff og farge.",
              "fr": "Essayez plusieurs directions de lumière sur des prothèses d’essai terminées avant d’adapter le costume, puis utilisez les résultats pour choisir tissu et couleur.",
              "pt": "Experimente várias direções de luz em próteses de teste acabadas antes de adaptar o figurino e use os resultados para escolher tecido e cor."
            },
            "consequence": {
              "en": "An early prosthetic test can reveal texture problems and inform costume choices. It cannot alone show how lighting, fabric, silhouette and makeup interact; a combined camera test is still needed.",
              "nb": "En tidlig protesetest kan avdekke teksturproblemer og informere kostymevalget. Den kan likevel ikke alene vise hvordan lys, stoff, silhuett og sminke virker sammen; en samlet kameratest er fortsatt nødvendig.",
              "fr": "Un essai précoce des prothèses peut révéler des problèmes de texture et orienter le costume. Il ne montre pas à lui seul l’interaction entre lumière, tissu, silhouette et maquillage ; un essai caméra conjoint reste nécessaire.",
              "pt": "Um teste precoce das próteses pode revelar problemas de textura e orientar o figurino. Não mostra, por si só, a interação entre luz, tecido, silhueta e maquilhagem; continua a ser necessário um teste de câmara conjunto."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Makeup artists Sauerberg and Foldberg describe character prosthetics, effects makeup and stylized designs inspired by historical beauty practices rather than literal reconstruction. Testing the complete look under intended lenses and lighting exposes interactions in texture, color and silhouette; approving departments separately leaves those interactions untested. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Sminkekunstnerne Sauerberg og Foldberg beskriver karakterproteser, effektsminke og stilisert design inspirert av historisk skjønnhetspraksis snarere enn bokstavelig rekonstruksjon. Testing av det samlede uttrykket med planlagt optikk og lys avdekker samspill i tekstur, farge og silhuett; separat godkjenning av fagområdene lar samspillet stå uprøvd. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Les maquilleurs Sauerberg et Foldberg décrivent prothèses de personnage, maquillages d’effets et créations stylisées inspirées des pratiques de beauté historiques. Tester l’ensemble sous les optiques et l’éclairage prévus révèle les interactions de texture, couleur et silhouette ; valider séparément laisse ces interactions non testées. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Os maquilhadores Sauerberg e Foldberg descrevem próteses de personagem, maquilhagem de efeitos e designs estilizados inspirados em práticas de beleza históricas. Testar o conjunto com as objetivas e luz previstas revela interações de textura, cor e silhueta; aprovar departamentos separadamente deixa essas interações por testar. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      },
      {
        "id": "scenario_the_ugly_stepsister_2025-editing",
        "area": "editing",
        "prompt": {
          "en": "How can the transformation montage emphasize the consequences of beauty pressure rather than present the final look as a simple reward?",
          "nb": "Hvordan kan forvandlingsmontasjen understreke konsekvensene av skjønnhetspress fremfor å framstille sluttresultatet som en enkel belønning?",
          "fr": "Comment le montage de transformation peut-il souligner les conséquences de la pression esthétique plutôt que présenter le résultat comme une simple récompense ?",
          "pt": "Como pode a montagem da transformação salientar as consequências da pressão estética em vez de apresentar o resultado como simples recompensa?"
        },
        "options": [
          {
            "id": "supported",
            "label": {
              "en": "Build the transformation through recurring visual motifs that connect beauty pressure with its consequences.",
              "nb": "Bygg forvandlingen gjennom tilbakevendende bildemotiver som knytter skjønnhetspress til konsekvensene.",
              "fr": "Construire la transformation par des motifs visuels récurrents reliant pression esthétique et conséquences.",
              "pt": "Construir a transformação por motivos visuais recorrentes que ligam pressão estética às consequências."
            }
          },
          {
            "id": "alternative-b",
            "label": {
              "en": "Organize the transformation as a conventional makeover montage focused on the completed visual result.",
              "nb": "Ordne forvandlingen som en konvensjonell makeover-montasje med vekt på det ferdige visuelle resultatet.",
              "fr": "Organisez la transformation comme un montage de relooking classique centré sur le résultat visuel final.",
              "pt": "Organize a transformação como uma montagem convencional de mudança de visual centrada no resultado final."
            },
            "consequence": {
              "en": "A conventional makeover montage can imply that the final appearance is a reward, undermining the intended critique of beauty pressure.",
              "nb": "En konvensjonell makeovermontasje kan antyde at sluttutseendet er en belønning, og dermed svekke den tilsiktede kritikken av skjønnhetspress.",
              "fr": "Un montage de relooking conventionnel peut faire du résultat une récompense et affaiblir la critique de la pression esthétique.",
              "pt": "Uma montagem convencional de mudança de visual pode sugerir que o resultado é recompensa, enfraquecendo a crítica da pressão estética."
            }
          },
          {
            "id": "alternative-a",
            "label": {
              "en": "Use an otherwise conventional transformation montage but interrupt its rhythm with increasingly long shots of the character's emotional reactions.",
              "nb": "Bruk en ellers konvensjonell forvandlingsmontasje, men bryt rytmen med stadig lengre bilder av figurens følelsesmessige reaksjoner.",
              "fr": "Utilisez un montage de transformation par ailleurs conventionnel, mais interrompez son rythme par des plans de plus en plus longs des réactions émotionnelles du personnage.",
              "pt": "Use uma montagem de transformação convencional nos restantes aspetos, mas interrompa o ritmo com planos cada vez mais longos das reações emocionais da personagem."
            },
            "consequence": {
              "en": "Breaking a familiar genre pattern can reveal tension between the expected reward and actual experience. Recurring visual motifs linked to concrete consequences can additionally make the development legible across the entire story.",
              "nb": "Et brudd i en kjent sjangerform kan avsløre spenningen mellom forventet belønning og faktisk erfaring. Gjentatte bildemotiver knyttet til konkrete konsekvenser kan i tillegg gjøre utviklingen lesbar på tvers av hele fortellingen.",
              "fr": "Rompre une forme familière peut révéler la tension entre récompense attendue et expérience réelle. Des motifs visuels récurrents liés à des conséquences concrètes peuvent aussi rendre l’évolution lisible dans l’ensemble du récit.",
              "pt": "Romper uma forma familiar pode revelar a tensão entre a recompensa esperada e a experiência real. Motivos visuais recorrentes ligados a consequências concretas podem ainda tornar a evolução percetível ao longo de toda a narrativa."
            }
          }
        ],
        "bestSupportedOptionId": "supported",
        "explanation": {
          "en": "Makeup artists Sauerberg and Foldberg describe character prosthetics, effects makeup and stylized designs inspired by historical beauty practices rather than literal reconstruction. Recurring visual motifs can change meaning as the character faces the consequences of each decision; a conventional makeover montage may frame the result as uncomplicated success. The exercise applies the documented idea in an original production test; it does not establish undocumented historical methods.",
          "nb": "Sminkekunstnerne Sauerberg og Foldberg beskriver karakterproteser, effektsminke og stilisert design inspirert av historisk skjønnhetspraksis snarere enn bokstavelig rekonstruksjon. Gjentatte bildemotiver kan endre betydning når figuren møter konsekvensene av hvert valg; en konvensjonell makeovermontasje kan framstille resultatet som ukomplisert suksess. Øvelsen anvender den dokumenterte ideen i en egen produksjonstest; den fastslår ikke udokumenterte historiske metoder.",
          "fr": "Les maquilleurs Sauerberg et Foldberg décrivent prothèses de personnage, maquillages d’effets et créations stylisées inspirées des pratiques de beauté historiques. Des motifs visuels récurrents changent de sens lorsque le personnage affronte les conséquences de ses choix ; un montage de relooking conventionnel peut présenter le résultat comme un succès sans nuance. L’exercice applique l’idée documentée dans un test original ; il n’établit pas de méthodes historiques non documentées.",
          "pt": "Os maquilhadores Sauerberg e Foldberg descrevem próteses de personagem, maquilhagem de efeitos e designs estilizados inspirados em práticas de beleza históricas. Motivos visuais recorrentes mudam de sentido à medida que a personagem enfrenta consequências das escolhas; uma montagem convencional de mudança de visual pode apresentar o resultado como sucesso sem nuances. O exercício aplica a ideia documentada num teste original; não estabelece métodos históricos não documentados."
        },
        "sourceIds": [
          "s0"
        ]
      }
    ]
  }
] as const satisfies readonly SourceBackedCaseWorkshop[];
