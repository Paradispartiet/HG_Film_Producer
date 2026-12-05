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
  },
  "scenario_peppermint_candy_1999": {
    "reflection": {
      "nb": "Hvordan kan omvendt opptaksrekkefølge, tilbakevendende overgangsbilder og kildekritikk gi publikum en ny forståelse av tidligere valg?",
      "en": "How can reverse shooting order, recurring transition images and source criticism give viewers a new understanding of earlier choices?",
      "fr": "Comment l’ordre inverse de tournage, les transitions récurrentes et la critique des sources renouvellent-ils la compréhension des choix antérieurs ?",
      "pt": "Como podem a ordem inversa de rodagem, as transições recorrentes e a crítica das fontes renovar a compreensão das escolhas anteriores?"
    },
    "reference": {
      "nb": "Omvendt opptaksrekkefølge kan hjelpe skuespilleren med å utforske gradvis hva figuren har mistet. Gjentatte overgangsbilder gir publikum et tidslig holdepunkt, mens kildekritikken skiller fortellingens årsaker fra dokumentert historie.",
      "en": "Reverse shooting order can help the performer gradually explore what the character has lost. Recurring transitions orient viewers in time, while source criticism distinguishes narrative causality from documented history.",
      "fr": "L’ordre inverse peut aider l’acteur à explorer progressivement ce que le personnage a perdu. Les transitions récurrentes orientent le public dans le temps, tandis que la critique des sources distingue causalité narrative et histoire documentée.",
      "pt": "A ordem inversa pode ajudar o ator a explorar gradualmente o que a personagem perdeu. As transições recorrentes orientam o público no tempo, enquanto a crítica das fontes distingue causalidade narrativa e história documentada."
    },
    "consequences": {
      "peppermint-shooting/chronological-shoot": {
        "nb": "Kronologiske opptak kan gjøre utviklingen lettere å planlegge, men endrer skuespillerens mulighet til å oppdage tidligere livsfaser gjennom den omvendte arbeidsprosessen.",
        "en": "Chronological shooting can simplify planning the character arc but changes the performer's opportunity to discover earlier life stages through the reverse workflow.",
        "fr": "Un tournage chronologique facilite la préparation de l’évolution mais modifie la découverte des étapes antérieures par l’interprète.",
        "pt": "A rodagem cronológica pode facilitar o planeamento da evolução mas altera a descoberta das fases anteriores pelo intérprete."
      },
      "peppermint-shooting/random-shoot": {
        "nb": "Tilfeldig opptaksrekkefølge kan gi logistisk frihet, men uten en plan blir det vanskeligere å samordne skuespillets endringer med manusets tidsstruktur.",
        "en": "Random shooting order may provide logistical freedom, but without a plan it becomes harder to coordinate performance changes with the screenplay’s time structure.",
        "fr": "Un ordre aléatoire peut offrir une liberté logistique, mais sans plan il complique la coordination du jeu avec la structure temporelle.",
        "pt": "Uma ordem aleatória pode dar liberdade logística mas, sem plano, dificulta coordenar a interpretação com a estrutura temporal."
      },
      "peppermint-transitions/unrelated-inserts": {
        "nb": "Urelaterte landskapsbilder kan gi en visuell pause, men fjerner det gjennomgående motivet som hjelper seeren å forstå tidsretningen.",
        "en": "Unrelated landscape inserts may offer a visual pause but remove the recurring motif that helps viewers understand the direction of time.",
        "fr": "Des paysages sans rapport peuvent offrir une pause visuelle mais suppriment le motif récurrent qui rend lisible la direction du temps.",
        "pt": "Imagens de paisagem sem relação podem dar uma pausa visual mas eliminam o motivo recorrente que torna legível a direção do tempo."
      },
      "peppermint-transitions/dates-only": {
        "nb": "Datoplakater kan orientere seeren presist, men erstatter den sanselige opplevelsen av tidens baklengse bevegelse med informasjon.",
        "en": "Date cards can orient viewers precisely but replace the sensory experience of backward time with information.",
        "fr": "Les cartons de date orientent précisément le public mais remplacent l’expérience sensible du temps inversé par une information.",
        "pt": "Indicações de data orientam com precisão mas substituem a experiência sensorial do tempo inverso por informação."
      },
      "peppermint-causality/fiction-proves-history": {
        "nb": "Fiktive erfaringer kan belyse historiske spørsmål, men å bruke dem som bevis ville gjøre manusets fortolkning til en udokumentert faktapåstand.",
        "en": "Fictional experiences can illuminate historical questions, but using them as evidence would turn the screenplay’s interpretation into an unsupported factual claim.",
        "fr": "Les expériences fictives éclairent des questions historiques, mais les prendre pour preuves transformerait l’interprétation du scénario en affirmation non étayée.",
        "pt": "Experiências ficcionais esclarecem questões históricas, mas usá-las como prova transformaria a interpretação do argumento numa afirmação factual sem suporte."
      },
      "peppermint-causality/single-cause": {
        "nb": "Én uunngåelig årsak ville redusere rommet for å undersøke personlige valg, ansvar og ulike historiske påvirkninger.",
        "en": "One inevitable cause would reduce the scope for examining individual choices, responsibility and different historical influences.",
        "fr": "Une cause inévitable unique réduirait l’examen des choix individuels, de la responsabilité et des influences historiques diverses.",
        "pt": "Uma causa inevitável única reduziria o espaço para examinar escolhas individuais, responsabilidade e influências históricas distintas."
      }
    }
  },
  "scenario_all_the_beauty_and_the_bloodshed_2022": {
    "reflection": {
      "nb": "Hvordan kan fortrolig lyd, fotografienes integritet og tematisk montasje sammen knytte personlig erindring til aktivisme på en ansvarlig måte?",
      "en": "How can intimate sound, photographic integrity and thematic editing responsibly connect personal recollection with activism?",
      "fr": "Comment son intime, intégrité photographique et montage thématique relient-ils de façon responsable mémoire personnelle et militantisme ?",
      "pt": "Como podem som íntimo, integridade fotográfica e montagem temática ligar responsavelmente memória pessoal e ativismo?"
    },
    "reference": {
      "nb": "Avtalte lydsamtaler gir plass til stemmens nyanser. Fotografienes opprinnelige komposisjon og tematisk sammenstilling kan knytte erindring til aktivisme uten å likestille ulike erfaringer eller sette til side samtykke og rettigheter.",
      "en": "Agreed audio conversations leave room for vocal nuance. Original photographic composition and thematic juxtaposition can connect recollection with activism without equating distinct experiences or setting aside consent and rights.",
      "fr": "Des entretiens sonores convenus laissent place aux nuances vocales. La composition photographique originale et le rapprochement thématique relient mémoire et militantisme sans confondre les expériences ni négliger consentement et droits.",
      "pt": "Conversas sonoras acordadas deixam espaço para nuances vocais. A composição fotográfica original e a justaposição temática ligam memória e ativismo sem confundir experiências nem ignorar consentimento e direitos."
    },
    "consequences": {
      "beauty-audio/large-crew": {
        "nb": "Et større team kan gi flere bildevalg, men kan også endre tryggheten i den fortrolige samtalen og gjøre pauser vanskeligere å bevare.",
        "en": "A larger crew can provide more image options but may alter the comfort of an intimate conversation and make pauses harder to preserve.",
        "fr": "Une équipe élargie offre plus de possibilités visuelles mais peut modifier le confort de l’entretien intime et rendre les silences plus difficiles à préserver.",
        "pt": "Uma equipa maior oferece mais opções visuais mas pode alterar o conforto da conversa íntima e dificultar a preservação das pausas."
      },
      "beauty-audio/script-testimony": {
        "nb": "En annen utøvers manusfestede fortellerstemme ville fjerne den medvirkendes egen rytme og kreve tydelig merking av fortolkningen.",
        "en": "Another performer's scripted narration would remove the participant's own rhythm and require clear labeling of the interpretation.",
        "fr": "Une narration écrite interprétée par autrui supprimerait le rythme propre de la participante et exigerait de signaler clairement l’interprétation.",
        "pt": "Uma narração escrita interpretada por outra pessoa eliminaria o ritmo próprio da participante e exigiria identificação clara da interpretação."
      },
      "beauty-archive/crop-for-motion": {
        "nb": "Systematisk beskjæring og zoom ville endre fotografienes visuelle relasjoner og kunne svekke kunstnerens opprinnelige komposisjon.",
        "en": "Systematic cropping and zooming would change the photographs’ visual relationships and could weaken the artist’s original composition.",
        "fr": "Recadrer et agrandir systématiquement modifierait les rapports visuels des photographies et pourrait affaiblir la composition originale.",
        "pt": "Recortar e ampliar sistematicamente alteraria as relações visuais das fotografias e poderia enfraquecer a composição original."
      },
      "beauty-archive/anonymous-archive": {
        "nb": "Anonymisering av fotografiene som illustrasjoner ville skjule deres opphav og gjøre det vanskeligere å undersøke kontekst, kreditering og brukstillatelse.",
        "en": "Treating the photographs as anonymous illustrations would obscure their authorship and hinder review of context, attribution and permissions.",
        "fr": "Traiter les photographies comme illustrations anonymes masquerait leur auteur et compliquerait l’examen du contexte, des crédits et des autorisations.",
        "pt": "Tratar fotografias como ilustrações anónimas ocultaria a autoria e dificultaria examinar contexto, créditos e autorizações."
      },
      "beauty-interweave/chronology-only": {
        "nb": "Separate kronologiske blokker kan gi oversikt, men ville gjøre forbindelsene mellom tidligere erfaringer og nåtidig aktivisme mindre synlige.",
        "en": "Separate chronological blocks can clarify events but would make connections between earlier experiences and present activism less visible.",
        "fr": "Des blocs chronologiques séparés clarifient les événements mais rendent moins visibles les liens entre expériences passées et militantisme actuel.",
        "pt": "Blocos cronológicos separados clarificam acontecimentos mas tornam menos visíveis as ligações entre experiências anteriores e ativismo atual."
      },
      "beauty-interweave/erase-source": {
        "nb": "Anonyme ekspertkommentarer ville erstatte kunstnerens egne ord og bilder, slik at dokumentarens særegne perspektiv ble svekket.",
        "en": "Anonymous expert commentary would replace the artist’s own words and images, weakening the documentary’s distinctive perspective.",
        "fr": "Des commentaires anonymes remplaceraient les paroles et images de l’artiste, affaiblissant la perspective singulière du documentaire.",
        "pt": "Comentários anónimos substituiriam palavras e imagens da artista, enfraquecendo a perspetiva singular do documentário."
      }
    }
  },
  "scenario_russian_ark_2002": {
    "reflection": {
      "nb": "Hvordan kan sammenhengende opptak, koordinert ensemblearbeid og separat etterarbeid støtte én romlig og tidslig filmopplevelse?",
      "en": "How can continuous capture, coordinated ensemble work and separate postproduction support one spatial and temporal film experience?",
      "fr": "Comment captation continue, coordination de l’ensemble et postproduction distincte soutiennent-elles une expérience filmique spatiale et temporelle unifiée ?",
      "pt": "Como podem captação contínua, coordenação do elenco e pós-produção separada apoiar uma experiência fílmica espacial e temporal unificada?"
    },
    "reference": {
      "nb": "En opptaksløsning med tilstrekkelig kapasitet gjør sammenhengende bildetid mulig. Trygge prøver og avtalte overganger kan samordne skuespill og kamera, mens lydmiks og fargebearbeiding kan finjusteres uten å bryte bildetiden.",
      "en": "A recording system with sufficient capacity enables continuous image time. Safe rehearsals and agreed transitions can coordinate performance and camera, while sound mixing and color processing refine the result without interrupting image time.",
      "fr": "Un système d’enregistrement suffisamment capacitaire permet la continuité de l’image. Des répétitions sûres et des transitions convenues coordonnent jeu et caméra, tandis que mixage et étalonnage affinent le résultat sans rompre cette continuité.",
      "pt": "Um sistema de gravação com capacidade suficiente permite continuidade da imagem. Ensaios seguros e transições combinadas coordenam interpretação e câmara, enquanto mistura e tratamento de cor refinam o resultado sem interromper essa continuidade."
    },
    "consequences": {
      "ark-capture/film-magazine": {
        "nb": "Magasinskifter ville avbryte den planlagte sammenhengende bildetiden dersom opptakssystemet ikke kunne registrere hele forløpet uten stopp.",
        "en": "Magazine changes would interrupt planned continuous image time if the recording system could not capture the entire sequence without stopping.",
        "fr": "Les changements de magasin interrompraient la continuité prévue si le système ne pouvait enregistrer toute la séquence sans arrêt.",
        "pt": "Mudanças de magazine interromperiam a continuidade prevista se o sistema não pudesse gravar toda a sequência sem parar."
      },
      "ark-capture/screening": {
        "nb": "Å slutte fra visningskopien til opptaksmediet ville skjule forskjellen mellom registrering, bearbeiding og distribusjon.",
        "en": "Inferring the capture medium from the screening copy would obscure the distinction between recording, processing and distribution.",
        "fr": "Déduire le support de captation de la copie de projection masquerait la distinction entre enregistrement, traitement et diffusion.",
        "pt": "Inferir o suporte de captação da cópia de exibição ocultaria a distinção entre gravação, tratamento e distribuição."
      },
      "ark-choreography/improvise": {
        "nb": "Helt uplanlagte overganger ville gjøre det vanskelig å samordne flere rom og skuespillergrupper innenfor en sammenhengende tagning.",
        "en": "Entirely unplanned transitions would make it difficult to coordinate multiple rooms and groups of performers in one continuous take.",
        "fr": "Des transitions totalement improvisées compliqueraient la coordination de plusieurs salles et groupes d’interprètes dans un plan continu.",
        "pt": "Transições totalmente improvisadas dificultariam coordenar várias salas e grupos de intérpretes num plano contínuo."
      },
      "ark-choreography/museum": {
        "nb": "Bruk av museumsgjenstander uten tillatelse ville sette bevaring og tillit i fare, uavhengig av hvor godt kamerabevegelsen fungerer.",
        "en": "Using museum objects without permission would jeopardize preservation and trust regardless of how well the camera movement works.",
        "fr": "Employer des objets de musée sans autorisation compromettrait conservation et confiance, quelle que soit la qualité du mouvement de caméra.",
        "pt": "Usar objetos de museu sem autorização comprometeria conservação e confiança, independentemente da qualidade do movimento da câmara."
      },
      "ark-post/untouched": {
        "nb": "Å anta at ett bildeopptak utelukker etterarbeid ville gjøre lydavdelingens og bildebearbeidingens selvstendige bidrag usynlige.",
        "en": "Assuming a single take rules out postproduction would conceal the independent contributions of sound and image finishing.",
        "fr": "Supposer qu’un plan unique exclut la postproduction masquerait les apports distincts du son et de la finition de l’image.",
        "pt": "Supor que um plano único exclui pós-produção ocultaria as contribuições distintas do som e da finalização da imagem."
      },
      "ark-post/runtime": {
        "nb": "Forskjeller i oppgitt spilletid kan kreve kildekontroll, men gir ikke alene grunnlag for å hevde at et bestemt bildeklipp finnes.",
        "en": "Discrepancies in reported runtimes may require verification but do not alone establish that a particular cut exists.",
        "fr": "Des durées divergentes peuvent demander vérification mais ne prouvent pas à elles seules l’existence d’une coupe précise.",
        "pt": "Divergências de duração podem exigir verificação mas não demonstram por si a existência de um corte específico."
      }
    }
  },
  "scenario_atanarjuat_the_fast_runner_2001": {
    "reflection": {
      "nb": "Hvordan kan godkjent manusforarbeid, lokal kreativ ledelse og presis formatdokumentasjon sammen ivareta fortellingens kulturelle og tekniske egenart?",
      "en": "How can authorized adaptation research, local creative leadership and precise format documentation preserve the story’s cultural and technical specificity?",
      "fr": "Comment recherche autorisée pour l’adaptation, direction créative locale et documentation précise des formats préservent-elles la spécificité culturelle et technique du récit ?",
      "pt": "Como podem pesquisa autorizada para adaptação, liderança criativa local e documentação rigorosa dos formatos preservar a especificidade cultural e técnica da narrativa?"
    },
    "reference": {
      "nb": "Fortellernes godkjenning og lokal kreativ myndighet må forme manus og produksjonsvalg. En presis beskrivelse av digitalt opptak og senere kinooverføring gjør det mulig å lære av arbeidsflyten uten å tilegne seg kulturell kunnskap eller dikte opp tekniske detaljer.",
      "en": "Storytellers’ authorization and local creative authority should shape writing and production choices. Accurate documentation of digital capture and later theatrical transfer enables workflow study without appropriating cultural knowledge or inventing technical details.",
      "fr": "L’autorisation des conteurs et l’autorité créative locale doivent orienter écriture et production. Documenter précisément la captation numérique et le transfert en salle permet d’étudier le processus sans s’approprier des savoirs culturels ni inventer des détails techniques.",
      "pt": "A autorização dos narradores e a autoridade criativa local devem orientar escrita e produção. Documentar a captação digital e a transferência para cinema permite estudar o processo sem apropriar conhecimentos culturais nem inventar detalhes técnicos."
    },
    "consequences": {
      "atanarjuat-oral/universal": {
        "nb": "Én versjon behandlet som endelig ville skjule variasjoner i den muntlige tradisjonen og sette andre fortelleres kunnskap til side.",
        "en": "Treating one version as definitive would conceal variation in oral tradition and disregard other storytellers’ knowledge.",
        "fr": "Considérer une seule version comme définitive masquerait les variations de la tradition orale et négligerait les savoirs d’autres conteurs.",
        "pt": "Tratar uma versão como definitiva ocultaria variações da tradição oral e ignoraria os conhecimentos de outros narradores."
      },
      "atanarjuat-oral/documentary": {
        "nb": "Å kalle det dramatiserte manuset et eksakt referat ville viske ut forskjellen mellom fortellertradisjon, adaptasjon og verifiserte historiske hendelser.",
        "en": "Calling the dramatized script an exact record would erase the distinction between storytelling tradition, adaptation and verified historical events.",
        "fr": "Présenter le scénario dramatisé comme un compte rendu exact effacerait la distinction entre tradition narrative, adaptation et faits historiques vérifiés.",
        "pt": "Apresentar o argumento dramatizado como registo exato apagaria a distinção entre tradição narrativa, adaptação e acontecimentos históricos verificados."
      },
      "atanarjuat-crew/external": {
        "nb": "Ekstern kreativ kontroll ville redusere lokalsamfunnets innflytelse over språk, representasjon og hvilke produksjonsvalg som er akseptable.",
        "en": "External creative control would reduce the community’s influence over language, representation and acceptable production choices.",
        "fr": "Un contrôle créatif extérieur réduirait l’influence de la communauté sur la langue, la représentation et les choix de production acceptables.",
        "pt": "O controlo criativo externo reduziria a influência da comunidade sobre língua, representação e escolhas de produção aceitáveis."
      },
      "atanarjuat-crew/fixed": {
        "nb": "Kopiering fra fotografier alene kan gi visuell likhet, men overser skapernes kunnskap, brukskontekst og nødvendige tillatelser.",
        "en": "Copying photographs alone may achieve visual similarity but overlooks makers’ knowledge, context of use and necessary permissions.",
        "fr": "Copier uniquement des photographies peut donner une ressemblance visuelle mais néglige le savoir des créateurs, le contexte d’usage et les autorisations nécessaires.",
        "pt": "Copiar apenas fotografias pode dar semelhança visual mas ignora conhecimento dos criadores, contexto de uso e autorizações necessárias."
      },
      "atanarjuat-format/film": {
        "nb": "En 35 mm-visningskopi kan dokumentere en distribusjonsfase, men beviser ikke at de opprinnelige bildene ble fotografert på film.",
        "en": "A 35 mm exhibition copy can document a distribution stage but does not prove the original images were captured on film.",
        "fr": "Une copie de projection 35 mm documente une étape de diffusion mais ne prouve pas une captation originale sur pellicule.",
        "pt": "Uma cópia de exibição em 35 mm documenta uma fase de distribuição mas não prova a captação original em película."
      },
      "atanarjuat-format/speculate": {
        "nb": "Å utlede eksakt utstyr fra det ferdige bildet ville gjøre en visuell antakelse til en teknisk påstand uten produksjonsdokumentasjon.",
        "en": "Inferring exact equipment from the finished image would turn a visual assumption into a technical claim without production documentation.",
        "fr": "Déduire le matériel exact de l’image achevée transformerait une hypothèse visuelle en affirmation technique sans documentation de production.",
        "pt": "Inferir equipamento exato da imagem final transformaria uma hipótese visual numa afirmação técnica sem documentação de produção."
      }
    }
  },
  "scenario_blacksmith_scene_1893": {
    "reflection": {
      "nb": "Hvordan kan iscenesatt arbeid, fast komposisjon og tilgjengelig dagslys sammen gjøre en kort handling lesbar uten kontinuitetsklipp?",
      "en": "How can staged labor, fixed composition and available daylight make a short action legible without continuity editing?",
      "fr": "Comment travail mis en scène, composition fixe et lumière du jour rendent-ils une courte action lisible sans montage de continuité ?",
      "pt": "Como podem trabalho encenado, composição fixa e luz do dia tornar uma ação curta legível sem montagem de continuidade?"
    },
    "reference": {
      "nb": "En enkel avtalt bevegelsessekvens kan organiseres innenfor et fast bilde, der timing og plassering viser arbeid og pause. En trygg dagslysprøve kan gjøre handlingen synlig samtidig som eleven skiller iscenesettelse, opptak og visning.",
      "en": "A simple agreed movement sequence can be organized in a fixed frame, with timing and placement showing work and pause. A safe daylight test makes the action visible while distinguishing staging, capture and exhibition.",
      "fr": "Une séquence de mouvements convenue s’organise dans un cadre fixe où rythme et placement montrent travail et pause. Un essai sûr à la lumière du jour rend l’action visible tout en distinguant mise en scène, captation et projection.",
      "pt": "Uma sequência de movimentos acordada organiza-se num quadro fixo onde ritmo e marcação mostram trabalho e pausa. Um teste seguro à luz do dia torna a ação visível distinguindo encenação, captação e exibição."
    },
    "consequences": {
      "blacksmith-staging/observed": {
        "nb": "Å beskrive handlingen som uarrangert arbeid ville skjule at gjenkjennelige bevegelser kan være valgt og iscenesatt for kameraet.",
        "en": "Describing the action as unstaged labor would obscure how recognizable movements can be chosen and arranged for the camera.",
        "fr": "Décrire l’action comme travail spontané masquerait que des gestes reconnaissables peuvent être choisis et mis en scène pour la caméra.",
        "pt": "Descrever a ação como trabalho espontâneo ocultaria que gestos reconhecíveis podem ser escolhidos e encenados para a câmara."
      },
      "blacksmith-staging/invent": {
        "nb": "En påstand om bevart dialogmanus ville gi oppdiktet dokumentasjon for en handling som kan analyseres gjennom det synlige spillet.",
        "en": "Claiming a surviving dialogue script would invent documentation for an action that can be analyzed through visible performance.",
        "fr": "Affirmer l’existence d’un dialogue écrit conservé inventerait une documentation pour une action analysable par le jeu visible.",
        "pt": "Afirmar a existência de um guião de diálogo preservado inventaria documentação para uma ação analisável pela interpretação visível."
      },
      "blacksmith-frame/coverage": {
        "nb": "Nærbilder og kontinuitetsklipp kan fremheve detaljer, men ville flytte øvelsens hovedoppgave fra iscenesettelse i ett bilde til montasje.",
        "en": "Close-up coverage and continuity editing can emphasize details but shift the exercise from staging within one frame to montage.",
        "fr": "Des gros plans et raccords soulignent les détails mais déplacent l’exercice de la mise en scène dans un cadre vers le montage.",
        "pt": "Grandes planos e raccords podem destacar detalhes mas deslocam o exercício da encenação num quadro para a montagem."
      },
      "blacksmith-frame/moving": {
        "nb": "Et bevegelig kamera ville endre hvordan utøvernes plassering og bevegelser må organiseres for å være lesbare i den faste rammen.",
        "en": "A moving camera would change how performers’ positions and movements must be organized to remain legible within the fixed frame.",
        "fr": "Une caméra mobile modifierait la manière d’organiser positions et mouvements pour qu’ils restent lisibles dans un cadre fixe.",
        "pt": "Uma câmara móvel alteraria a organização de posições e movimentos necessária à leitura dentro de um quadro fixo."
      },
      "blacksmith-light/sound": {
        "nb": "Et flerspors lydopptak ville rette oppmerksomheten mot et annet teknisk problem enn å gjøre handlingen fotografisk synlig med dagslys.",
        "en": "Multitrack sound recording would address a different technical problem from making action photographically visible using daylight.",
        "fr": "Un enregistrement sonore multipiste traiterait un autre problème technique que la visibilité photographique de l’action en lumière du jour.",
        "pt": "Uma gravação sonora multipista trataria outro problema técnico que não a visibilidade fotográfica da ação à luz do dia."
      },
      "blacksmith-light/projection": {
        "nb": "Å behandle studioet som lerret ville blande sammen arbeidsrommets lysfunksjon under opptak og apparatets senere visningsfunksjon.",
        "en": "Treating the studio as a screen would confuse its lighting function during capture with the apparatus’s later exhibition function.",
        "fr": "Prendre le studio pour un écran confondrait sa fonction lumineuse au tournage avec la fonction ultérieure de visionnement.",
        "pt": "Tratar o estúdio como ecrã confundiria a sua função de iluminação na captação com a função posterior de exibição."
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
