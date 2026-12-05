import type { SourceBackedCaseWorkshop, WorkshopText, WorkshopOption } from "./scenarioProductionSourceWorkshops.js";

type WorkshopDepth = {
  readonly reflection: WorkshopText;
  readonly reference: WorkshopText;
  readonly consequences: Readonly<Partial<Record<string, WorkshopText>>>;
};

// Original pedagogical analysis, not new evidence of historical production methods.
export const internationalWorkshopDepth: Readonly<Partial<Record<string, WorkshopDepth>>> = {
  "scenario_the_celebration_1998": {
    "reflection": {
      "nb": "Hvordan kan nærgående kamera og romlyd forsterke samme familiekonflikt uten at usikker kameradokumentasjon blir til et teknisk dogme?",
      "en": "How can intimate camerawork and room sound reinforce the same family conflict without turning uncertain camera documentation into technical dogma?",
      "fr": "Comment caméra proche et son ambiant renforcent-ils le conflit familial sans ériger une documentation incertaine en dogme technique ?",
      "pt": "Como podem a câmara próxima e o som ambiente reforçar o conflito familiar sem transformar documentação incerta em dogma técnico?"
    },
    "reference": {
      "nb": "Håndholdt foto kan følge skiftende maktforhold mens stemmer og romlyd lar konflikten utspille seg i samme rom. Skill denne praktiske samordningen fra spørsmålet om eksakt kameramodell.",
      "en": "Handheld framing can follow shifting power while voices and ambience keep the conflict in a shared space. Separate that practical coordination from the exact camera-model question.",
      "fr": "Le cadre porté peut suivre les rapports de force tandis que voix et ambiance maintiennent le conflit dans un espace commun. Distinguez cette coordination de la question du modèle précis.",
      "pt": "O enquadramento à mão pode seguir mudanças de poder enquanto vozes e ambiente mantêm o conflito num espaço comum. Distinga essa coordenação da questão do modelo exato."
    },
    "consequences": {
      "festen-camera/studio-crane": {
        "nb": "Kontrollerte kranbilder kan gjøre middagen visuelt ryddigere, men skape større avstand til de nervøse reaksjonene.",
        "en": "Controlled crane shots may clarify the dinner geography but distance the viewer from nervous reactions.",
        "fr": "Des plans de grue peuvent clarifier la géographie du repas mais éloigner le public des réactions nerveuses.",
        "pt": "Planos de grua podem clarificar a geografia do jantar mas afastar o público das reações nervosas."
      },
      "festen-camera/cg-rebuild": {
        "nb": "Digitale figurer ville kreve en ny arbeidsflyt for blikk, timing og kroppslige reaksjoner fremfor å registrere skuespillernes samspill direkte.",
        "en": "Digital characters would require a different workflow for looks, timing and bodily reactions rather than capturing the actors’ interaction directly.",
        "fr": "Des personnages numériques exigeraient un autre processus pour regards, rythme et réactions corporelles plutôt que de capter directement le jeu collectif.",
        "pt": "Personagens digitais exigiriam outro processo para olhares, ritmo e reações corporais em vez de captar diretamente a interação dos atores."
      },
      "festen-sound/grand-score": {
        "nb": "Orkestermusikken kan styre følelsene, men erstatter avbrytelser og stemmekonkurranse som viser makten rundt bordet.",
        "en": "An orchestral score can guide emotion but replaces interruptions and competing voices that reveal power at the table.",
        "fr": "La musique orchestrale peut guider l’émotion mais remplace les interruptions et les voix concurrentes qui révèlent le pouvoir à table.",
        "pt": "A música orquestral pode orientar a emoção mas substitui interrupções e vozes concorrentes que revelam poder à mesa."
      },
      "festen-sound/silent-captions": {
        "nb": "Tekstplakater kan formidle replikkinnhold, men ikke samtidig tale, stemmestyrke eller akustisk press i rommet.",
        "en": "Intertitles can communicate words but not simultaneous speech, vocal force or acoustic pressure in the room.",
        "fr": "Les intertitres transmettent les mots mais pas les paroles simultanées, la force des voix ou la pression acoustique.",
        "pt": "Os intertítulos transmitem palavras mas não a fala simultânea, a força vocal ou a pressão acústica."
      },
      "festen-camera-uncertainty/pc7-certain": {
        "nb": "En sikker PC7-påstand ville skjule BFI-kildens avvik og gjøre det vanskeligere å etterprøve utstyrsopplysningene.",
        "en": "A definitive PC7 claim would conceal the conflicting BFI account and hinder verification of equipment details.",
        "fr": "Une affirmation définitive sur le PC7 masquerait la divergence du BFI et gênerait la vérification du matériel.",
        "pt": "Uma afirmação definitiva sobre o PC7 ocultaria a divergência do BFI e dificultaria verificar o equipamento."
      },
      "festen-camera-uncertainty/pc3-certain": {
        "nb": "En sikker PC3-påstand ville tilsvarende tilsidesette Criterions opplysning og gi eleven en ubegrunnet sikkerhet.",
        "en": "A definitive PC3 claim would likewise disregard Criterion’s account and give the learner unjustified certainty.",
        "fr": "Une affirmation définitive sur le PC3 écarterait également Criterion et donnerait une certitude injustifiée.",
        "pt": "Uma afirmação definitiva sobre o PC3 ignoraria igualmente a Criterion e daria uma certeza injustificada."
      }
    }
  },
  "scenario_waltz_with_bashir_2008": {
    "reflection": {
      "nb": "Hvordan kan intervjuklipp, tegnede minner og uavhengig kildekontroll bevare forskjellen mellom erindring og historisk dokumentasjon?",
      "en": "How can edited interviews, drawn memories and independent verification preserve the distinction between recollection and historical evidence?",
      "fr": "Comment montage des entretiens, souvenirs dessinés et vérification indépendante préservent-ils la distinction entre mémoire et preuve historique ?",
      "pt": "Como podem a montagem de entrevistas, memórias desenhadas e verificação independente preservar a distinção entre recordação e prova histórica?"
    },
    "reference": {
      "nb": "Intervjustemmenes rytme kan danne grunnlag for storyboard og animerte bilder. Kildekontrollen må samtidig skille dokumenterte arbeidsmetoder fra historiske påstander som bildene alene ikke kan bevise.",
      "en": "Interview rhythms can guide storyboards and animation, while independent verification distinguishes documented workflows from historical claims the images alone cannot prove.",
      "fr": "Le rythme des entretiens peut guider storyboards et animation ; la vérification indépendante distingue les méthodes documentées des affirmations historiques que les images seules ne prouvent pas.",
      "pt": "O ritmo das entrevistas pode orientar storyboards e animação; a verificação independente distingue métodos documentados de afirmações históricas que as imagens não provam por si."
    },
    "consequences": {
      "bashir-animation/rotoscoped": {
        "nb": "En rotoskopiforklaring ville lære eleven en annen animasjonsmetode enn den regissøren beskriver, og skjule storyboardets rolle.",
        "en": "A rotoscoping explanation would teach a different method from the director’s account and obscure the storyboard’s role.",
        "fr": "L’explication par rotoscopie enseignerait une autre méthode que celle décrite par le réalisateur et masquerait le rôle du storyboard.",
        "pt": "Uma explicação por rotoscopia ensinaria outro método que o descrito pelo realizador e ocultaria o papel do storyboard."
      },
      "bashir-animation/motion-capture": {
        "nb": "En fotorealistisk bevegelsesfangstmodell ville forveksle den tegnede fortolkningen av minner med en arbeidsflyt for digitale avbildninger av kroppene.",
        "en": "A photoreal motion-capture account would confuse drawn interpretations of memory with a workflow for digital body representations.",
        "fr": "Une explication par capture photoréaliste confondrait l’interprétation dessinée du souvenir avec un processus de représentation numérique des corps.",
        "pt": "Uma explicação por captura fotorrealista confundiria a interpretação desenhada da memória com um processo de representação digital dos corpos."
      },
      "bashir-research/memory-proof": {
        "nb": "Å likestille rekonstruerte minner med bevis ville skjule usikkerheten og gi bildene større historisk autoritet enn kildene tillater.",
        "en": "Equating reconstructed memories with evidence would conceal uncertainty and give the images more historical authority than the sources warrant.",
        "fr": "Assimiler les souvenirs reconstruits à des preuves masquerait l’incertitude et donnerait aux images une autorité historique excessive.",
        "pt": "Equiparar memórias reconstruídas a provas ocultaria a incerteza e daria às imagens autoridade histórica excessiva."
      },
      "bashir-research/no-historical-context": {
        "nb": "Å avvise kildekontroll på grunn av animasjonsformen ville hindre en kritisk undersøkelse av dokumentarens faktiske påstander.",
        "en": "Rejecting verification because of animation would prevent critical examination of the documentary’s factual claims.",
        "fr": "Refuser la vérification en raison de l’animation empêcherait l’examen critique des affirmations factuelles du documentaire.",
        "pt": "Recusar verificação por causa da animação impediria examinar criticamente as afirmações factuais do documentário."
      },
      "bashir-voice/silent-first": {
        "nb": "Et ferdig bildearbeid før vitneutsagnene ville gjøre det vanskelig å la faktiske pauser og nøling styre scenenes rytme.",
        "en": "Finishing the imagery before testimony would make it difficult for actual pauses and hesitations to shape scene rhythm.",
        "fr": "Achever les images avant les témoignages rendrait difficile l’intégration des pauses et hésitations réelles au rythme des scènes.",
        "pt": "Concluir as imagens antes dos testemunhos dificultaria deixar pausas e hesitações reais orientar o ritmo das cenas."
      },
      "bashir-voice/random-dialogue": {
        "nb": "Umerket fiksjonsdialog ville gjøre det uklart hvilke ord som stammer fra intervjuene og hvilke som er skrevet for filmen.",
        "en": "Unattributed fictional dialogue would obscure which words come from interviews and which were written for the film.",
        "fr": "Un dialogue fictif non signalé brouillerait la distinction entre paroles d’entretien et texte écrit pour le film.",
        "pt": "Diálogo ficcional não identificado confundiria palavras de entrevistas com texto escrito para o filme."
      }
    }
  },
  "scenario_tangerine_2015": {
    "reflection": {
      "nb": "Hvordan kan mobilkamerapakken, profesjonell lyd og samarbeid om manus gi et troverdig gateperspektiv uten å redusere produksjonen til et utstyrstriks?",
      "en": "How can a mobile camera package, professional sound and collaborative writing create a credible street perspective without reducing production to an equipment trick?",
      "fr": "Comment le dispositif mobile, le son professionnel et l’écriture collaborative créent-ils un regard de rue crédible sans réduire la production à une astuce matérielle ?",
      "pt": "Como podem o sistema móvel, o som profissional e a escrita colaborativa criar uma perspetiva de rua credível sem reduzir a produção a um truque técnico?"
    },
    "reference": {
      "nb": "Et lite stabilisert kamera kan gi fleksibilitet på opptaksstedet, mens separat lyd sikrer at dialogen kan bearbeides. Samarbeid og manusarbeid må styre hvilke situasjoner kameraet faktisk oppsøker.",
      "en": "A small stabilized camera can provide location flexibility while separate sound allows dialogue to be refined. Collaboration and writing should guide which situations the camera actually seeks.",
      "fr": "Une petite caméra stabilisée offre de la souplesse en extérieur, tandis que le son séparé permet de travailler le dialogue. Collaboration et écriture doivent guider les situations recherchées.",
      "pt": "Uma pequena câmara estabilizada oferece flexibilidade no local, enquanto o som separado permite trabalhar o diálogo. Colaboração e escrita devem orientar as situações procuradas."
    },
    "consequences": {
      "tangerine-camera/celluloid": {
        "nb": "En stor kamerapakke med kran kunne gi kontrollert komposisjon, men kreve mer rigging og endre fleksibiliteten i gateopptakene.",
        "en": "A large crane-based camera package could give controlled composition but require more setup and change the flexibility of street shooting.",
        "fr": "Un dispositif lourd sur grue pourrait offrir un cadre contrôlé mais exiger davantage d’installation et modifier la souplesse du tournage de rue.",
        "pt": "Um sistema pesado com grua poderia dar composição controlada mas exigir mais montagem e alterar a flexibilidade da filmagem de rua."
      },
      "tangerine-camera/unmodified-phone": {
        "nb": "Standardappen alene ville utelate kontrollmulighetene som objektivadapter, opptaksapp og stabilisering tilfører.",
        "en": "The default app alone would omit the controls provided by the lens adapter, recording app and stabilization.",
        "fr": "L’application par défaut seule exclurait les possibilités de contrôle de l’adaptateur, de l’application de tournage et de la stabilisation.",
        "pt": "A aplicação padrão isolada excluiria o controlo do adaptador, da aplicação de gravação e da estabilização."
      },
      "tangerine-sound/phone-mic": {
        "nb": "Bare telefonmikrofonen ville gjøre det vanskeligere å skille stemmene fra trafikk og annen lyd i gaten.",
        "en": "Using only the phone microphone would make it harder to separate voices from traffic and other street sounds.",
        "fr": "Le seul micro du téléphone compliquerait la séparation des voix, de la circulation et des autres bruits de rue.",
        "pt": "Usar apenas o microfone do telefone dificultaria separar vozes do trânsito e de outros sons de rua."
      },
      "tangerine-sound/silent-dub": {
        "nb": "Oppdiktet ettersynkronisering ville miste den faktiske replikkrytmen og responsene mellom skuespillerne under opptaket.",
        "en": "Invented dubbing would lose the actual dialogue rhythm and responses between actors during the shoot.",
        "fr": "Un doublage inventé perdrait le rythme réel des répliques et les réactions entre acteurs pendant le tournage.",
        "pt": "Uma dobragem inventada perderia o ritmo real das falas e as reações entre atores durante a filmagem."
      },
      "tangerine-research/secret-shoot": {
        "nb": "Skjult filming ville undergrave samtykke og tillit, og kunne feilaktig presentere menneskers liv som dokumentarisk bevis.",
        "en": "Secret filming would undermine consent and trust and could misrepresent people’s lives as documentary evidence.",
        "fr": "Filmer en secret minerait le consentement et la confiance et pourrait présenter abusivement des vies comme preuves documentaires.",
        "pt": "Filmar em segredo comprometeria consentimento e confiança e poderia apresentar indevidamente vidas como prova documental."
      },
      "tangerine-research/no-writing": {
        "nb": "Å hoppe over manus og dialog med deltakerne ville gjøre billig utstyr til en erstatning for dramaturgisk og etisk forarbeid.",
        "en": "Skipping writing and participant discussions would make cheap equipment a substitute for dramaturgical and ethical preparation.",
        "fr": "Omettre écriture et échanges avec les participants ferait du matériel bon marché un substitut à la préparation dramaturgique et éthique.",
        "pt": "Omitir escrita e diálogo com participantes faria do equipamento barato um substituto da preparação dramatúrgica e ética."
      }
    }
  },
  "scenario_cure_1997": {
    "reflection": {
      "nb": "Hvordan kan lang tagning, dybdekomposisjon og et åpent sluttpunkt gi seeren rom til å tolke uten en autoritativ forklaring?",
      "en": "How can sustained takes, depth composition and an open ending give viewers room to interpret without an authoritative explanation?",
      "fr": "Comment plans longs, composition en profondeur et fin ouverte laissent-ils au public une marge d’interprétation sans explication autoritaire ?",
      "pt": "Como podem planos longos, composição em profundidade e final aberto dar espaço à interpretação sem explicação autoritária?"
    },
    "reference": {
      "nb": "En vedvarende tagning kan la små ansiktsendringer og handlinger i bakgrunnen konkurrere om oppmerksomheten. Et åpent sluttpunkt viderefører denne usikkerheten uten å presentere fiksjon som vitenskap.",
      "en": "A sustained shot can let subtle facial changes and background actions compete for attention. An open ending extends that uncertainty without presenting fiction as science.",
      "fr": "Un plan prolongé permet aux nuances du visage et aux actions d’arrière-plan de rivaliser pour l’attention. Une fin ouverte prolonge cette incertitude sans présenter la fiction comme science.",
      "pt": "Um plano prolongado permite que mudanças faciais subtis e ações de fundo disputem atenção. Um final aberto prolonga a incerteza sem apresentar ficção como ciência."
    },
    "consequences": {
      "cure-duration/constant-reaction-cuts": {
        "nb": "Et klipp etter hver replikk ville angi hvor seeren skal lete etter reaksjoner og redusere muligheten til å oppdage gradvise endringer selv.",
        "en": "Cutting after every phrase would direct viewers toward reactions and reduce their opportunity to discover gradual changes themselves.",
        "fr": "Couper après chaque réplique dirigerait le regard vers les réactions et réduirait la possibilité de découvrir soi-même les changements graduels.",
        "pt": "Cortar após cada fala dirigiria o olhar para as reações e reduziria a oportunidade de descobrir mudanças graduais."
      },
      "cure-duration/expository-narrator": {
        "nb": "En forklarende forteller ville gi ordene forrang fremfor tvetydige skifter i skuespillerens uttrykk.",
        "en": "An explanatory narrator would privilege words over ambiguous shifts in the actor’s expression.",
        "fr": "Un narrateur explicatif privilégierait les mots au détriment des nuances ambiguës du jeu.",
        "pt": "Um narrador explicativo privilegiaria palavras em vez de mudanças ambíguas na expressão do ator."
      },
      "cure-space/isolated-closeups": {
        "nb": "Isolerte nærbilder kan fremheve ansiktene, men fjerner den romlige avstanden mellom handlingene i forgrunn og bakgrunn.",
        "en": "Isolated close-ups can emphasize faces but remove the spatial distance between foreground and background actions.",
        "fr": "Les gros plans isolés soulignent les visages mais effacent la distance spatiale entre actions de premier plan et d’arrière-plan.",
        "pt": "Grandes planos isolados destacam rostos mas eliminam a distância espacial entre ações em primeiro plano e no fundo."
      },
      "cure-space/caption-emotions": {
        "nb": "Følelsestekster ville gjøre forholdet mellom kropp, plassering og blikk til en ferdig tolkning i stedet for en observasjon.",
        "en": "Emotion captions would turn the relationship between body, position and gaze into a predetermined interpretation rather than an observation.",
        "fr": "Des légendes émotionnelles transformeraient le rapport entre corps, placement et regard en interprétation imposée plutôt qu’en observation.",
        "pt": "Legendas emocionais transformariam a relação entre corpo, posição e olhar numa interpretação prévia em vez de observação."
      },
      "cure-ending/resolve-all-motives": {
        "nb": "En fullstendig motivforklaring kan gi narrativ avslutning, men fjerner muligheten for konkurrerende tolkninger av slutten.",
        "en": "A complete explanation of motives can provide closure but removes competing interpretations of the ending.",
        "fr": "Une explication complète des motivations peut clore le récit mais élimine les interprétations concurrentes de la fin.",
        "pt": "Uma explicação completa dos motivos pode encerrar a narrativa mas elimina interpretações concorrentes do final."
      },
      "cure-ending/prove-hypnosis": {
        "nb": "Å presentere fiksjonen som vitenskapelig bevis ville forveksle en filmfortelling med empirisk dokumentasjon.",
        "en": "Presenting fiction as scientific proof would confuse a film narrative with empirical evidence.",
        "fr": "Présenter la fiction comme preuve scientifique confondrait récit filmique et données empiriques.",
        "pt": "Apresentar ficção como prova científica confundiria narrativa fílmica com evidência empírica."
      }
    }
  },
  "scenario_the_host_2006": {
    "reflection": {
      "nb": "Hvordan kan fysisk vanninteraksjon, samordnet effektsamarbeid og familiens spill få den digitale skapningen til å høre til i et kjent hverdagsrom?",
      "en": "How can practical water interaction, coordinated effects work and family performances make the digital creature belong in a familiar everyday space?",
      "fr": "Comment interaction réelle avec l’eau, coordination des effets et jeu familial inscrivent-ils la créature numérique dans un espace quotidien familier ?",
      "pt": "Como podem interação física com a água, coordenação dos efeitos e interpretação familiar inserir a criatura digital num espaço quotidiano familiar?"
    },
    "reference": {
      "nb": "Filmet vannbevegelse kan gi kompositeringen et fysisk holdepunkt. En felles effektplan og tydelige skuespillerreaksjoner kan knytte skapningens bevegelser til elvemiljøet og familiens drama.",
      "en": "Photographed water motion can provide a physical anchor for compositing. A coordinated effects plan and clear performances can connect the creature’s movement to the riverside and the family drama.",
      "fr": "L’eau filmée peut offrir un ancrage physique au compositing. Une coordination des effets et un jeu lisible relient les mouvements de la créature au fleuve et au drame familial.",
      "pt": "O movimento de água filmado pode ancorar a composição digital. Um plano de efeitos coordenado e interpretações claras ligam os movimentos da criatura ao rio e ao drama familiar."
    },
    "consequences": {
      "host-water/digital-only": {
        "nb": "Helsyntetisk vann ville kreve at effektteamet gjenskapte lys, sprut og kontakt med elvebildet uten den filmede vannbevegelsen som referanse.",
        "en": "Fully synthetic water would require recreating light, splashes and contact with the river image without photographed water motion as a reference.",
        "fr": "Une eau entièrement synthétique exigerait de recréer lumière, éclaboussures et contact avec le fleuve sans référence de mouvement filmé.",
        "pt": "Água totalmente sintética exigiria recriar luz, salpicos e contacto com o rio sem referência do movimento filmado."
      },
      "host-water/avoid-water": {
        "nb": "Separate bilder ville forenkle enkelte sammensetninger, men svekke den synlige forbindelsen mellom skapningens kropp og elven.",
        "en": "Separate shots would simplify some composites but weaken the visible connection between the creature’s body and the river.",
        "fr": "Des plans séparés simplifieraient certaines compositions mais affaibliraient le lien visible entre le corps de la créature et le fleuve.",
        "pt": "Planos separados simplificariam algumas composições mas enfraqueceriam a ligação visível entre o corpo da criatura e o rio."
      },
      "host-pipeline/single-miniature": {
        "nb": "En ren miniatyrløsning ville kreve andre metoder for bevegelse og integrasjon i opptaksbildet enn det beskrevne samarbeidet.",
        "en": "A miniature-only solution would require different movement and live-action integration methods from the documented collaboration.",
        "fr": "Une solution exclusivement miniature exigerait d’autres méthodes de mouvement et d’intégration que la collaboration décrite.",
        "pt": "Uma solução apenas com miniaturas exigiria outros métodos de movimento e integração que a colaboração descrita."
      },
      "host-pipeline/fully-local-cg": {
        "nb": "Én lokal avdeling kunne forenkle overleveringer, men en slik beskrivelse ville utelate de dokumenterte utenlandske bidragene.",
        "en": "A single domestic team might simplify handoffs, but such an account would omit the documented overseas contributions.",
        "fr": "Une seule équipe nationale pourrait simplifier les transferts, mais cette description omettrait les contributions étrangères documentées.",
        "pt": "Uma única equipa nacional poderia simplificar transferências, mas essa descrição omitiria contribuições estrangeiras documentadas."
      },
      "host-family/anonymous-arena": {
        "nb": "Et anonymt fantasisted ville gjøre trusselen mindre direkte knyttet til publikums kjennskap til et vanlig elvemiljø.",
        "en": "An anonymous fantasy setting would connect the threat less directly to viewers’ familiarity with an ordinary riverside.",
        "fr": "Un lieu fantastique anonyme relierait moins directement la menace à la familiarité du public avec un fleuve ordinaire.",
        "pt": "Um cenário fantástico anónimo ligaria menos diretamente a ameaça à familiaridade do público com um rio quotidiano."
      },
      "host-family/effects-first": {
        "nb": "Effekter uten familiens reaksjoner ville svekke de menneskelige holdepunktene som gir skapningen dramatisk betydning.",
        "en": "Effects without family reactions would weaken the human anchors that give the creature dramatic meaning.",
        "fr": "Des effets sans réactions familiales affaibliraient les repères humains donnant à la créature son sens dramatique.",
        "pt": "Efeitos sem reações familiares enfraqueceriam as referências humanas que dão significado dramático à criatura."
      }
    }
  },
  "scenario_still_life_2006": {
    "reflection": {
      "nb": "Hvordan kan stedsopptak, dokumentarobservasjon og surrealistiske innslag sammen uttrykke et landskap i rask forandring?",
      "en": "How can location shooting, documentary observation and surreal elements together express a rapidly changing landscape?",
      "fr": "Comment tournage sur place, observation documentaire et éléments surréalistes expriment-ils ensemble un paysage en mutation rapide ?",
      "pt": "Como podem filmagem no local, observação documental e elementos surrealistas expressar uma paisagem em rápida transformação?"
    },
    "reference": {
      "nb": "Fleksible opptak kan registrere faktiske endringer i landskapet. Observasjonene kan inspirere fiktive handlinger, mens et surrealistisk innslag uttrykker fremmedgjøring uten å bli historisk bevis.",
      "en": "Flexible shooting can capture actual changes in the landscape. Observations can inspire fiction, while a surreal element expresses dislocation without becoming historical evidence.",
      "fr": "Un tournage souple peut saisir les transformations réelles. L’observation peut inspirer la fiction, tandis qu’un élément surréaliste exprime le désarroi sans devenir une preuve historique.",
      "pt": "Uma filmagem flexível pode registar mudanças reais. A observação pode inspirar a ficção, enquanto um elemento surrealista exprime estranheza sem constituir prova histórica."
    },
    "consequences": {
      "still-life-location/fixed-studio": {
        "nb": "En uforanderlig studioby ville gi kontroll, men fjerne muligheten til å registrere pågående riving og nybygging.",
        "en": "An unchanging studio town would offer control but remove opportunities to record ongoing demolition and construction.",
        "fr": "Une ville de studio immuable offrirait du contrôle mais empêcherait de saisir démolitions et constructions en cours.",
        "pt": "Uma cidade de estúdio imutável daria controlo mas impediria registar demolições e construções em curso."
      },
      "still-life-location/archive-only": {
        "nb": "Arkivbilder fra andre byer kan gi historisk kontrast, men kan ikke erstatte de konkrete stedene figurene beveger seg gjennom.",
        "en": "Archives from other cities can offer historical contrast but cannot replace the specific places the characters move through.",
        "fr": "Des archives d’autres villes peuvent offrir un contraste historique mais ne remplacent pas les lieux précis traversés par les personnages.",
        "pt": "Arquivos de outras cidades podem oferecer contraste histórico mas não substituem os lugares concretos percorridos pelas personagens."
      },
      "still-life-diptych/literal-proof": {
        "nb": "Å behandle oppdiktede handlinger som dokumentasjon ville viske ut forskjellen mellom observerte forhold og dramatiserte hendelser.",
        "en": "Treating invented actions as records would erase the distinction between observed conditions and dramatized events.",
        "fr": "Traiter les actions inventées comme documents effacerait la distinction entre conditions observées et événements dramatisés.",
        "pt": "Tratar ações inventadas como registos apagaria a distinção entre condições observadas e acontecimentos dramatizados."
      },
      "still-life-diptych/ignore-observation": {
        "nb": "Å isolere prosjektene helt ville avskjære fiksjonen fra de konkrete miljøene og menneskelige erfaringene som kunne inspirere den.",
        "en": "Keeping the projects entirely separate would cut fiction off from the settings and human experiences that could inspire it.",
        "fr": "Isoler entièrement les projets couperait la fiction des milieux et expériences humaines susceptibles de l’inspirer.",
        "pt": "Isolar totalmente os projetos afastaria a ficção dos ambientes e experiências humanas que a poderiam inspirar."
      },
      "still-life-surreal/document-ufo": {
        "nb": "Å lese den flygende bygningen som faktabevis ville forveksle et subjektivt uttrykk med en dokumentert hendelse.",
        "en": "Reading the flying building as evidence would confuse subjective expression with a documented event.",
        "fr": "Lire le bâtiment volant comme preuve confondrait expression subjective et événement documenté.",
        "pt": "Ler o edifício voador como prova confundiria expressão subjetiva com acontecimento documentado."
      },
      "still-life-surreal/replace-realism": {
        "nb": "Et rent effektspektakel ville fjerne kontrasten mellom hverdagslig observasjon og det uventede fantasibildet.",
        "en": "An effects showcase would remove the contrast between everyday observation and the unexpected imaginary image.",
        "fr": "Une démonstration d’effets supprimerait le contraste entre observation quotidienne et image imaginaire inattendue.",
        "pt": "Uma demonstração de efeitos eliminaria o contraste entre observação quotidiana e imagem imaginária inesperada."
      }
    }
  },
  "scenario_platform_2000": {
    "reflection": {
      "nb": "Hvordan kan kameraavstand, opplevd varighet og styrt improvisasjon gi rom for både miljøet og skuespillernes bidrag?",
      "en": "How can camera distance, experienced duration and guided improvisation leave room for both environment and performers?",
      "fr": "Comment distance de caméra, durée vécue et improvisation dirigée laissent-elles place au milieu et aux interprètes ?",
      "pt": "Como podem distância da câmara, duração vivida e improvisação orientada dar espaço ao ambiente e aos intérpretes?"
    },
    "reference": {
      "nb": "Et vedvarende oversiktsbilde kan la publikum observere personer og omgivelser samtidig. Manusets dramatiske formål gir skuespillerne en ramme for variasjon gjennom pausene og samtalene.",
      "en": "A sustained wide view lets viewers observe people and surroundings simultaneously. The scripted dramatic purpose gives performers a framework for variation through pauses and conversation.",
      "fr": "Un plan large prolongé permet d’observer personnages et milieu ensemble. L’intention dramatique écrite donne aux interprètes un cadre pour varier pauses et conversations.",
      "pt": "Um plano amplo prolongado permite observar pessoas e ambiente em simultâneo. A intenção dramática escrita dá aos intérpretes um quadro para variar pausas e conversas."
    },
    "consequences": {
      "platform-distance/explanatory-closeups": {
        "nb": "Hyppige nærbilder ville peke ut reaksjoner på forhånd og begrense publikums mulighet til å undersøke omgivelsene selv.",
        "en": "Frequent close-ups would preselect reactions and limit viewers’ opportunity to explore the surroundings themselves.",
        "fr": "Des gros plans fréquents présélectionneraient les réactions et limiteraient l’exploration autonome du milieu.",
        "pt": "Grandes planos frequentes pré-selecionariam reações e limitariam a exploração autónoma do ambiente."
      },
      "platform-distance/constant-pov": {
        "nb": "Én bevegelig synsvinkel ville gjøre miljøet avhengig av hva én person ser, fremfor å la flere liv utspille seg i samme bilde.",
        "en": "One moving viewpoint would make the setting dependent on what one character sees rather than allowing several lives to unfold within one frame.",
        "fr": "Un seul point de vue mobile subordonnerait le milieu au regard d’un personnage plutôt que de laisser plusieurs vies se déployer dans le cadre.",
        "pt": "Um único ponto de vista móvel subordinaria o ambiente ao olhar de uma personagem em vez de deixar várias vidas decorrerem no quadro."
      },
      "platform-duration/rapid-montage": {
        "nb": "En høydepunktsmontasje ville bevare hendelser, men gjøre stagnasjon og venting vanskeligere å erfare kroppslig.",
        "en": "A highlights montage would preserve events but make stagnation and waiting harder to experience bodily.",
        "fr": "Un montage de temps forts préserverait les événements mais rendrait stagnation et attente moins sensibles.",
        "pt": "Uma montagem de destaques preservaria acontecimentos mas tornaria estagnação e espera menos sensíveis."
      },
      "platform-duration/time-caption": {
        "nb": "En tidsplakat kan opplyse hvor lenge de venter, men erstatter erfaringen av samtalens pauser med abstrakt informasjon.",
        "en": "A time caption can report how long they wait but substitutes abstract information for the experience of conversational pauses.",
        "fr": "Un carton temporel indique la durée mais substitue une information abstraite à l’expérience des pauses de conversation.",
        "pt": "Um intertítulo temporal indica a duração mas substitui a experiência das pausas da conversa por informação abstrata."
      },
      "platform-performance/no-script-no-purpose": {
        "nb": "Uten dramatisk formål kan improvisasjonen miste retning, slik at langtagningen ikke utvikler den planlagte relasjonen.",
        "en": "Without dramatic purpose, improvisation may lose direction and the long take may fail to develop the intended relationship.",
        "fr": "Sans objectif dramatique, l’improvisation risque de perdre sa direction et le plan long de ne pas développer la relation prévue.",
        "pt": "Sem objetivo dramático, a improvisação pode perder direção e o plano longo não desenvolver a relação prevista."
      },
      "platform-performance/no-variation": {
        "nb": "Et absolutt krav om identiske ord kan gi kontinuitet, men hindre skuespillernes språklige og rytmiske bidrag.",
        "en": "An absolute requirement for identical wording can provide continuity but prevent performers’ linguistic and rhythmic contributions.",
        "fr": "L’exigence absolue de mots identiques peut assurer la continuité mais empêcher les apports linguistiques et rythmiques des interprètes.",
        "pt": "Exigir palavras idênticas pode assegurar continuidade mas impedir contribuições linguísticas e rítmicas dos intérpretes."
      }
    }
  },
  "scenario_raise_the_red_lantern_1991": {
    "reflection": {
      "nb": "Hvordan kan faste gårdsbilder og selektive røde lanterner synliggjøre maktforhold uten at det filmskapte ritualet fremstilles som universell historie?",
      "en": "How can fixed courtyard framing and selective red lanterns reveal power without presenting the invented ritual as universal history?",
      "fr": "Comment cadres fixes de la cour et lanternes rouges sélectives révèlent-ils le pouvoir sans présenter le rituel inventé comme histoire universelle ?",
      "pt": "Como podem enquadramentos fixos do pátio e lanternas vermelhas seletivas revelar poder sem apresentar o ritual inventado como história universal?"
    },
    "reference": {
      "nb": "Gjentatte arkitektoniske komposisjoner kan gjøre små endringer i rødt lys og personplassering betydningsfulle. Ritualets symbolske funksjon kan analyseres samtidig som historiske skikker undersøkes separat.",
      "en": "Recurring architectural compositions make small changes in red light and blocking meaningful. The ritual’s symbolic function can be analyzed while historical practices are investigated separately.",
      "fr": "Les compositions architecturales récurrentes donnent du sens aux variations de lumière rouge et de placement. La fonction symbolique du rituel peut être étudiée séparément des pratiques historiques.",
      "pt": "Composições arquitetónicas recorrentes dão sentido a mudanças de luz vermelha e marcação. A função simbólica do ritual pode ser analisada separadamente das práticas históricas."
    },
    "consequences": {
      "lantern-architecture/isolated-faces": {
        "nb": "Tette ansiktsbilder kan uttrykke følelser, men gjør murenes og inngangenes begrensning av bevegelse mindre synlig.",
        "en": "Tight facial close-ups can express emotion but make walls and entrances less visible as constraints on movement.",
        "fr": "Les gros plans du visage expriment l’émotion mais rendent moins visibles les murs et entrées comme contraintes du mouvement.",
        "pt": "Grandes planos faciais exprimem emoção mas tornam menos visíveis muros e entradas como restrições ao movimento."
      },
      "lantern-architecture/constant-tracking": {
        "nb": "Kontinuerlig kamerabevegelse ville gjøre det vanskeligere å sammenligne de samme romlige mønstrene fra scene til scene.",
        "en": "Continuous camera movement would make it harder to compare the same spatial patterns across scenes.",
        "fr": "Un mouvement continu compliquerait la comparaison des mêmes motifs spatiaux d’une scène à l’autre.",
        "pt": "O movimento contínuo da câmara dificultaria comparar os mesmos padrões espaciais entre cenas."
      },
      "lantern-color/uniform-red": {
        "nb": "Hvis alle gårdsrom alltid er røde, mister lanternene mye av evnen til å markere skiftende status.",
        "en": "If every courtyard is always red, the lanterns lose much of their ability to signal changing status.",
        "fr": "Si toutes les cours sont toujours rouges, les lanternes perdent une grande part de leur capacité à signaler les changements de statut.",
        "pt": "Se todos os pátios forem sempre vermelhos, as lanternas perdem grande parte da capacidade de assinalar mudanças de estatuto."
      },
      "lantern-color/random-palette": {
        "nb": "Tilfeldige fargeskifter ville svekke forbindelsen mellom gjentatte komposisjoner og husholdningens maktordning.",
        "en": "Random color changes would weaken the connection between recurring compositions and the household’s power structure.",
        "fr": "Des changements aléatoires de couleur affaibliraient le lien entre compositions récurrentes et hiérarchie domestique.",
        "pt": "Mudanças aleatórias de cor enfraqueceriam a ligação entre composições recorrentes e a hierarquia doméstica."
      },
      "lantern-ritual/universal-custom": {
        "nb": "En udokumentert generalisering ville gjøre filmens dramatiske oppfinnelse til en uriktig historisk leksjon.",
        "en": "An unsupported generalization would turn the film’s dramatic invention into an inaccurate historical lesson.",
        "fr": "Une généralisation non documentée transformerait l’invention dramatique en leçon historique inexacte.",
        "pt": "Uma generalização sem documentação transformaria a invenção dramática numa lição histórica inexata."
      },
      "lantern-ritual/building-proves-ritual": {
        "nb": "Et autentisk opptakssted dokumenterer bygningen, men beviser ikke at de iscenesatte seremoniene faktisk forekom der.",
        "en": "An authentic filming location documents the building but does not prove that the staged ceremonies occurred there.",
        "fr": "Un lieu de tournage authentique documente le bâtiment mais ne prouve pas que les cérémonies mises en scène s’y déroulaient.",
        "pt": "Um local de filmagem autêntico documenta o edifício mas não prova que as cerimónias encenadas ali ocorriam."
      }
    }
  },
  "scenario_a_city_of_sadness_1989": {
    "reflection": {
      "nb": "Hvordan kan dybdekomposisjon, synkronlyd og familiens flerspråklige perspektiv formidle historiske omveltninger uten å gjøre fiksjonen til arkivbevis?",
      "en": "How can depth staging, synchronized sound and the multilingual family perspective convey historical upheaval without turning fiction into archival evidence?",
      "fr": "Comment profondeur de mise en scène, son synchrone et perspective familiale multilingue transmettent-ils le bouleversement historique sans transformer la fiction en archive ?",
      "pt": "Como podem encenação em profundidade, som síncrono e perspetiva familiar multilingue transmitir mudanças históricas sem transformar ficção em arquivo?"
    },
    "reference": {
      "nb": "Handlinger i dybden kan gi familiemedlemmene forskjellige posisjoner i samme rom. Synkronlyd kan bevare deres samtidige stemmer, mens skrift, språk og hendelser utenfor bildet gir historien flere perspektiver.",
      "en": "Depth staging gives family members distinct positions in a shared room. Synchronized sound can preserve simultaneous voices, while writing, languages and offscreen events provide multiple perspectives.",
      "fr": "La profondeur donne aux membres de la famille des positions distinctes dans une même pièce. Le son synchrone préserve les voix simultanées, tandis qu’écrit, langues et hors-champ multiplient les perspectives.",
      "pt": "A profundidade dá aos familiares posições distintas num espaço comum. O som síncrono preserva vozes simultâneas, enquanto escrita, línguas e fora de campo multiplicam perspetivas."
    },
    "consequences": {
      "sadness-depth/fragment-all": {
        "nb": "Isolerte nærbilder kan tydeliggjøre enkelte reaksjoner, men skjuler hvordan avstand og samtidige handlinger former familierelasjonene.",
        "en": "Isolated close-ups clarify individual reactions but obscure how distance and simultaneous actions shape family relationships.",
        "fr": "Les gros plans isolés clarifient certaines réactions mais masquent le rôle des distances et actions simultanées dans les relations familiales.",
        "pt": "Grandes planos isolados clarificam reações individuais mas ocultam como distâncias e ações simultâneas moldam relações familiares."
      },
      "sadness-depth/explain-relationships": {
        "nb": "En forklarende forteller ville erstatte relasjoner som kan observeres i rommet med ferdig formulerte konklusjoner.",
        "en": "An explanatory narrator would replace relationships observable within the room with predetermined conclusions.",
        "fr": "Un narrateur explicatif remplacerait les relations observables dans la pièce par des conclusions prédéfinies.",
        "pt": "Um narrador explicativo substituiria relações observáveis no espaço por conclusões predefinidas."
      },
      "sadness-sync/studio-replace": {
        "nb": "Fullstendig ettersynkronisering kan gi ren tale, men risikerer å miste den faktiske rytmen i samtidige reaksjoner og romlyd.",
        "en": "Complete dubbing can produce clean speech but risks losing the actual rhythm of simultaneous reactions and room sound.",
        "fr": "Un doublage intégral peut clarifier la parole mais risque de perdre le rythme réel des réactions simultanées et du son ambiant.",
        "pt": "A dobragem integral pode clarificar a fala mas arrisca perder o ritmo real das reações simultâneas e do som ambiente."
      },
      "sadness-sync/music-only": {
        "nb": "Musikk alene ville fjerne språklige forskjeller og stemmenes rytme som bærer viktige deler av familiens samspill.",
        "en": "Music alone would remove linguistic differences and vocal rhythms that carry important parts of family interaction.",
        "fr": "La musique seule supprimerait les différences linguistiques et rythmes vocaux qui portent une part des interactions familiales.",
        "pt": "A música sozinha eliminaria diferenças linguísticas e ritmos vocais que sustentam parte das interações familiares."
      },
      "sadness-history/fiction-as-record": {
        "nb": "En fiktiv replikk behandlet som historisk utskrift ville gi manusets fortolkning en dokumentarisk autoritet den ikke har.",
        "en": "A fictional line treated as a historical transcript would give the script’s interpretation documentary authority it does not possess.",
        "fr": "Une réplique fictive traitée comme transcription historique donnerait à l’interprétation du scénario une autorité documentaire injustifiée.",
        "pt": "Uma fala ficcional tratada como transcrição histórica daria à interpretação do argumento uma autoridade documental injustificada."
      },
      "sadness-history/erase-languages": {
        "nb": "Én forklarende forteller ville gjøre språklige forskjeller og familiens ulike erfaringer mindre tilgjengelige for publikum.",
        "en": "A single explanatory narrator would make linguistic differences and the family’s diverse experiences less accessible to viewers.",
        "fr": "Un narrateur explicatif unique rendrait moins accessibles les différences linguistiques et expériences diverses de la famille.",
        "pt": "Um único narrador explicativo tornaria menos acessíveis as diferenças linguísticas e experiências diversas da família."
      }
    }
  },
  "scenario_vive_l_amour_1994": {
    "reflection": {
      "nb": "Hvordan kan et uferdig opptakssted, sammenhengende skuespillerspill og sparsom omgivelseslyd sammen uttrykke ensomhet?",
      "en": "How can an unfinished location, sustained performance and sparse environmental sound together express loneliness?",
      "fr": "Comment un lieu inachevé, un jeu prolongé et un son ambiant discret expriment-ils ensemble la solitude ?",
      "pt": "Como podem um local inacabado, interpretação prolongada e som ambiente discreto expressar solidão?"
    },
    "reference": {
      "nb": "Et faktisk opptakssted kan endre scenens følelsesmessige retning. Langtagningen gir skuespilleren rom til å utvikle uttrykket, mens bevegelser og miljølyd kan formidle avstand uten forklarende tale.",
      "en": "An actual location can change the scene’s emotional direction. A sustained take gives the actor room to develop expression, while movement and ambience communicate distance without explanatory speech.",
      "fr": "Le lieu réel peut modifier la direction émotionnelle. Le plan prolongé laisse évoluer le jeu, tandis que mouvements et ambiance expriment la distance sans paroles explicatives.",
      "pt": "O local real pode alterar a direção emocional. O plano prolongado permite desenvolver a interpretação, enquanto movimentos e ambiente transmitem distância sem fala explicativa."
    },
    "consequences": {
      "vive-location/force-planned-ending": {
        "nb": "Å skjule byggearbeidet kunne bevare manusets optimisme, men fjerne stedets mulighet til å endre scenens følelsesmessige retning.",
        "en": "Hiding construction could preserve the script’s optimism but remove the location’s ability to alter the scene’s emotional direction.",
        "fr": "Masquer le chantier préserverait l’optimisme du scénario mais supprimerait la capacité du lieu à infléchir l’émotion.",
        "pt": "Ocultar as obras preservaria o otimismo do argumento mas eliminaria a capacidade do lugar de alterar a emoção."
      },
      "vive-location/replace-with-studio": {
        "nb": "Et generisk studio gir kontroll over opptaket, men mister den konkrete spenningen mellom den uferdige parken og den planlagte avslutningen.",
        "en": "A generic studio offers control but loses the specific tension between the unfinished park and the planned ending.",
        "fr": "Un studio générique offre du contrôle mais perd la tension précise entre le parc inachevé et la fin prévue.",
        "pt": "Um estúdio genérico oferece controlo mas perde a tensão específica entre o parque inacabado e o final previsto."
      },
      "vive-duration/reaction-montage": {
        "nb": "Forhåndsbestemte korte bilder ville begrense muligheten for at følelsesforløpet oppstår gjennom skuespillerens egen timing.",
        "en": "Predetermined brief shots would limit the emergence of emotional progression through the actor’s own timing.",
        "fr": "Des plans brefs prédéterminés limiteraient l’émergence de la progression émotionnelle au rythme de l’interprète.",
        "pt": "Planos breves predeterminados limitariam a emergência da progressão emocional ao ritmo da intérprete."
      },
      "vive-duration/narrator-explains": {
        "nb": "En forteller som varsler følelsene ville gjøre publikums opplevelse av varighet og små endringer mindre åpen.",
        "en": "Narration announcing feelings would make the audience’s experience of duration and small changes less open.",
        "fr": "Une narration annonçant les émotions rendrait moins ouverte l’expérience de la durée et des petites variations.",
        "pt": "Uma narração que anuncia emoções tornaria menos aberta a experiência da duração e das pequenas mudanças."
      },
      "vive-space-sound/explain-all": {
        "nb": "Kontinuerlig dialog ville gjøre ensomheten eksplisitt, men redusere betydningen av gester og nesten-møter i leiligheten.",
        "en": "Continuous dialogue would make loneliness explicit but diminish the significance of gestures and near-encounters in the apartment.",
        "fr": "Un dialogue continu expliciterait la solitude mais diminuerait le sens des gestes et rencontres manquées dans l’appartement.",
        "pt": "O diálogo contínuo tornaria a solidão explícita mas reduziria o sentido dos gestos e encontros falhados no apartamento."
      },
      "vive-space-sound/erase-environment": {
        "nb": "Å erstatte omgivelseslyd med fortellerstemme ville fjerne de hørbare sporene av et felles rom der personene likevel lever atskilt.",
        "en": "Replacing ambience with narration would remove audible traces of a shared space where the characters nevertheless live apart.",
        "fr": "Remplacer l’ambiance par une narration supprimerait les traces sonores d’un espace commun où les personnages vivent pourtant séparés.",
        "pt": "Substituir o ambiente por narração eliminaria os vestígios sonoros de um espaço comum onde as personagens vivem contudo separadas."
      }
    }
  }
};

export function applyInternationalWorkshopDepth(workshop: SourceBackedCaseWorkshop): SourceBackedCaseWorkshop {
  const depth = internationalWorkshopDepth[workshop.scenarioId];
  if (!depth) return workshop;
  return { ...workshop, questions: workshop.questions.map(question => {
    const enrich = (option: WorkshopOption): WorkshopOption => {
      const consequence = depth.consequences[question.id + "/" + option.id];
      return option.id !== question.bestSupportedOptionId && consequence ? { ...option, consequence } : option;
    };
    return { ...question, options: [enrich(question.options[0]), enrich(question.options[1]), enrich(question.options[2])] };
  }) };
}
