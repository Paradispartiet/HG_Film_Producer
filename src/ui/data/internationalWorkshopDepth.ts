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
  },
  "scenario_workers_leaving_lumiere_factory_1895": {
    "reflection": {
      "nb": "Hvordan kan en fast ramme, sammenligning av opptaksversjoner og kunnskap om apparatet endre forståelsen av en tilsynelatende enkel aktualitetsfilm?",
      "en": "How can fixed framing, comparison of versions and knowledge of the apparatus change our understanding of an apparently simple actuality film?",
      "fr": "Comment cadre fixe, comparaison des versions et connaissance de l’appareil modifient-ils la compréhension d’une actualité apparemment simple ?",
      "pt": "Como podem enquadramento fixo, comparação de versões e conhecimento do aparelho alterar a compreensão de uma atualidade aparentemente simples?"
    },
    "reference": {
      "nb": "En port gir bevegelsen et synlig holdepunkt innenfor den faste rammen. Sammenligning av kopier viser at innramming og timing kan variere, mens apparatets ulike funksjoner forklarer hvorfor opptak og visning må dokumenteres separat.",
      "en": "A gateway anchors movement within a fixed frame. Comparing copies reveals variations in framing and timing, while the apparatus’s different functions explain why capture and exhibition must be documented separately.",
      "fr": "Une porte donne un repère au mouvement dans le cadre fixe. Comparer les copies révèle des variations de cadrage et de rythme, tandis que les fonctions de l’appareil expliquent pourquoi captation et projection doivent être documentées séparément.",
      "pt": "Um portão dá uma referência ao movimento no quadro fixo. Comparar cópias revela variações de enquadramento e ritmo, enquanto as funções do aparelho explicam por que captação e exibição devem ser documentadas separadamente."
    },
    "consequences": {
      "lumiere-threshold/track": {
        "nb": "Et kamera som følger hver arbeider ville gjøre porten mindre viktig som felles romlig holdepunkt og endre øvelsen fra fast observasjon til individuell forfølgelse.",
        "en": "Following each worker with the camera would diminish the gate as a shared spatial anchor and shift the exercise from fixed observation to individual tracking.",
        "fr": "Suivre chaque ouvrier réduirait le rôle de la porte comme repère spatial commun et déplacerait l’exercice de l’observation fixe vers le suivi individuel.",
        "pt": "Seguir cada trabalhador reduziria o papel do portão como referência espacial comum e mudaria o exercício de observação fixa para acompanhamento individual."
      },
      "lumiere-threshold/reverse": {
        "nb": "Bilde og motbilde kunne forklare bevegelsesretninger, men ville erstatte samtidige passeringer i én ramme med en konstruert klippestruktur.",
        "en": "Shot and reverse shot could clarify directions of movement but would replace simultaneous crossings within one frame with a constructed editing structure.",
        "fr": "Champ et contrechamp pourraient clarifier les directions mais remplaceraient les passages simultanés dans un cadre par une structure montée.",
        "pt": "Campo e contracampo poderiam clarificar direções mas substituiriam passagens simultâneas num quadro por uma estrutura de montagem."
      },
      "lumiere-versions/single": {
        "nb": "Å slå sammen alle kopiene ville skjule synlige forskjeller som er viktige for å identifisere opptaksversjonene.",
        "en": "Treating all copies as one would conceal visible differences important for identifying the filmed versions.",
        "fr": "Confondre toutes les copies masquerait des différences visibles essentielles à l’identification des versions.",
        "pt": "Tratar todas as cópias como uma ocultaria diferenças visíveis importantes para identificar as versões filmadas."
      },
      "lumiere-versions/fiction": {
        "nb": "Ulike opptak av en gjentatt hendelse kan vise valg av timing og innramming, men forskjellene alene gjør ikke aktualitetsfilmen til ren fiksjon.",
        "en": "Different recordings of a repeated event can reveal choices of timing and framing, but variation alone does not make actuality film pure fiction.",
        "fr": "Différentes prises d’un événement répété révèlent des choix de rythme et de cadre, mais leurs différences ne suffisent pas à faire de l’actualité une pure fiction.",
        "pt": "Diferentes registos de um evento repetido revelam escolhas de ritmo e enquadramento, mas a variação por si não transforma a atualidade em pura ficção."
      },
      "lumiere-apparatus/only": {
        "nb": "Hvis opptak og visning behandles som én hendelse, kan datoen for en fremvisning feilaktig bli brukt som dato for selve opptaket.",
        "en": "If capture and exhibition are treated as one event, a screening date may be incorrectly attributed to the recording itself.",
        "fr": "Confondre captation et projection risque d’attribuer à tort la date d’une séance à l’enregistrement lui-même.",
        "pt": "Confundir captação e exibição pode atribuir incorretamente a data de uma sessão à própria gravação."
      },
      "lumiere-apparatus/first": {
        "nb": "Å avvise tidligere systemer ville skjule hvilke tekniske og kommersielle forutsetninger som gjorde projisert film mulig.",
        "en": "Dismissing earlier systems would obscure the technical and commercial conditions that made projected cinema possible.",
        "fr": "Écarter les systèmes antérieurs masquerait les conditions techniques et commerciales qui ont rendu possible le cinéma projeté.",
        "pt": "Ignorar sistemas anteriores ocultaria as condições técnicas e comerciais que tornaram possível o cinema projetado."
      }
    }
  },
  "scenario_fire_1901": {
    "reflection": {
      "nb": "Hvordan kan en lesbar handlingskjede, sammenhengende fiktivt rom og et ufarlig storyboard skape spenning uten fysisk fare?",
      "en": "How can a legible chain of actions, coherent fictional space and a safe storyboard create suspense without physical danger?",
      "fr": "Comment une chaîne d’actions lisible, un espace fictif cohérent et un storyboard sûr créent-ils du suspense sans danger physique ?",
      "pt": "Como podem uma cadeia de ações legível, um espaço fictício coerente e um storyboard seguro criar suspense sem perigo físico?"
    },
    "reference": {
      "nb": "Et storyboard kan dele en oppdiktet hendelse i varsel, respons og ankomst. Gjenkjennelige romlige forbindelser gjør at publikum forstår årsak og konsekvens, mens tegninger lar eleven teste klippet uten å gjenskape en redningssituasjon.",
      "en": "A storyboard can divide an invented event into alert, response and arrival. Recognizable spatial connections help viewers understand cause and effect, while drawings allow editing tests without recreating a rescue situation.",
      "fr": "Un storyboard peut répartir un événement inventé en alerte, réponse et arrivée. Des liens spatiaux reconnaissables rendent lisibles causes et effets, tandis que le dessin permet de tester le montage sans recréer un sauvetage.",
      "pt": "Um storyboard pode dividir um evento inventado em aviso, resposta e chegada. Ligações espaciais reconhecíveis tornam causa e efeito legíveis, enquanto desenhos permitem testar a montagem sem recriar um salvamento."
    },
    "consequences": {
      "fire-action-chain/random": {
        "nb": "Urelaterte bilder ville gjøre det vanskelig å forstå hvordan én handling utløser den neste i redningsfortellingen.",
        "en": "Unrelated shots would make it difficult to understand how one action triggers the next in the rescue narrative.",
        "fr": "Des plans sans rapport rendraient difficile de comprendre comment une action déclenche la suivante dans le récit de sauvetage.",
        "pt": "Planos sem relação dificultariam compreender como uma ação desencadeia a seguinte na narrativa de salvamento."
      },
      "fire-action-chain/static": {
        "nb": "Ett udifferensiert bilde kan vise samtidighet, men gir ikke eleven samme mulighet til å studere overgangen mellom ulike fortellingsstadier.",
        "en": "One undifferentiated shot can show simultaneity but does not give the learner the same opportunity to study transitions between narrative stages.",
        "fr": "Un plan indifférencié peut montrer la simultanéité mais ne permet pas d’étudier de la même façon les transitions entre étapes du récit.",
        "pt": "Um plano indiferenciado pode mostrar simultaneidade mas não permite estudar da mesma forma as transições entre etapas narrativas."
      },
      "fire-location/document": {
        "nb": "En virkelig gate kan gi troverdig geografi, men kan ikke alene bevise at den dramatiserte hendelsen fant sted.",
        "en": "A real street can provide credible geography but cannot alone prove that the dramatized event occurred.",
        "fr": "Une rue réelle peut donner une géographie crédible mais ne prouve pas à elle seule que l’événement dramatisé a eu lieu.",
        "pt": "Uma rua real pode dar geografia credível mas não prova por si que o acontecimento dramatizado ocorreu."
      },
      "fire-location/ignore": {
        "nb": "Uten romlig sammenheng vil seeren kunne miste forståelsen av hvordan personer og steder i den oppdiktede fortellingen henger sammen.",
        "en": "Without spatial coherence, viewers may lose track of how characters and locations in the fictional story relate.",
        "fr": "Sans cohérence spatiale, le public risque de perdre les liens entre personnages et lieux du récit fictif.",
        "pt": "Sem coerência espacial, o público pode perder a relação entre personagens e locais da história fictícia."
      },
      "fire-safe-storyboard/hazard": {
        "nb": "En farlig gjenskaping ville påføre unødvendig risiko uten å være nødvendig for å sammenligne bilderekkefølge og klipperytme.",
        "en": "A hazardous recreation would introduce unnecessary risk without being necessary to compare shot order and editing rhythm.",
        "fr": "Une reconstitution dangereuse introduirait un risque inutile sans être nécessaire pour comparer ordre des plans et rythme du montage.",
        "pt": "Uma recriação perigosa introduziria risco desnecessário sem ser necessária para comparar ordem dos planos e ritmo da montagem."
      },
      "fire-safe-storyboard/spectacle": {
        "nb": "Spektakel alene kan fange oppmerksomheten, men skjuler hvilke fortellerforbindelser som gjør en enkel handlingskjede forståelig.",
        "en": "Spectacle alone may capture attention but obscures the narrative connections that make a simple chain of actions intelligible.",
        "fr": "Le spectacle seul peut attirer l’attention mais masque les liens narratifs qui rendent une chaîne d’actions intelligible.",
        "pt": "O espetáculo por si pode captar atenção mas oculta as ligações narrativas que tornam inteligível uma cadeia de ações."
      }
    }
  },
  "scenario_life_of_an_american_fireman_1903": {
    "reflection": {
      "nb": "Hvordan kan versjonsforskning og sammenligning av gjentatt og vekslende handling gi en mer presis forståelse av tidlig klippehistorie?",
      "en": "How can version research and comparing repeated and alternating actions give a more precise understanding of early editing history?",
      "fr": "Comment l’étude des versions et la comparaison des actions répétées et alternées affinent-elles la compréhension de l’histoire du montage ?",
      "pt": "Como podem o estudo das versões e a comparação de ações repetidas e alternadas aprofundar a compreensão da história da montagem?"
    },
    "reference": {
      "nb": "Identifiser først hvilken kopi analysen gjelder. To tegnede perspektiver på samme ufarlige handling kan deretter demonstrere forskjellen mellom tidslig gjentakelse og veksling, uten at demonstrasjonen i seg selv blir bevis for hvem som oppfant en teknikk.",
      "en": "First identify the copy being analyzed. Two drawn perspectives on the same harmless action can then demonstrate the difference between temporal repetition and alternation, without treating the demonstration as proof of who invented a technique.",
      "fr": "Identifier d’abord la copie étudiée. Deux perspectives dessinées d’une action sans danger illustrent ensuite la différence entre répétition temporelle et alternance sans prétendre prouver qui a inventé une technique.",
      "pt": "Identificar primeiro a cópia analisada. Duas perspetivas desenhadas da mesma ação inofensiva ilustram depois a diferença entre repetição temporal e alternância sem pretender provar quem inventou uma técnica."
    },
    "consequences": {
      "fireman-provenance/date": {
        "nb": "Utgivelsesåret alene kan ikke fastslå at en bevart kopis klipperekkefølge stammer fra den opprinnelige versjonen.",
        "en": "The release year alone cannot establish that a surviving copy’s shot order comes from the original version.",
        "fr": "L’année de sortie ne suffit pas à établir que l’ordre des plans d’une copie conservée provient de la version originale.",
        "pt": "O ano de estreia não basta para estabelecer que a ordem dos planos de uma cópia preservada vem da versão original."
      },
      "fireman-provenance/modern": {
        "nb": "Å foretrekke den mest kjente moderne kopien kan gjøre senere bearbeiding til feilaktig bevis for tidlig filmpraksis.",
        "en": "Preferring the best-known modern copy may turn later alterations into misleading evidence of early film practice.",
        "fr": "Privilégier la copie moderne la plus connue risque de transformer des modifications ultérieures en preuves trompeuses de la pratique ancienne.",
        "pt": "Preferir a cópia moderna mais conhecida pode transformar alterações posteriores em evidência enganadora da prática antiga."
      },
      "fireman-temporal/random": {
        "nb": "Tilfeldig blanding av perspektivene ville gjøre det vanskelig å avgjøre om en opplevd tidsforskjell skyldes klippemetoden eller manglende handlingssammenheng.",
        "en": "Randomly mixing perspectives would make it difficult to determine whether a perceived time difference comes from editing or a lack of action coherence.",
        "fr": "Mélanger les perspectives au hasard compliquerait l’identification de la cause d’un écart temporel perçu : montage ou incohérence de l’action.",
        "pt": "Misturar perspetivas ao acaso dificultaria identificar se uma diferença temporal percebida vem da montagem ou da falta de coerência da ação."
      },
      "fireman-temporal/equate": {
        "nb": "Å likestille gjentakelse og veksling ville skjule hvordan samme hendelse kan oppleves enten på nytt eller som samtidige perspektiver.",
        "en": "Equating repetition and alternation would obscure how the same event can be experienced again or as simultaneous perspectives.",
        "fr": "Assimiler répétition et alternance masquerait la manière dont un même événement peut être revécu ou perçu sous des perspectives simultanées.",
        "pt": "Equiparar repetição e alternância ocultaria como o mesmo evento pode ser revivido ou percebido em perspetivas simultâneas."
      },
      "fireman-history/first": {
        "nb": "En absolutt oppfinnerpåstand ville gjøre et komplekst historisk utviklingsforløp avhengig av én film og overse versjonsbelegget.",
        "en": "An absolute invention claim would reduce a complex historical development to one film and overlook version evidence.",
        "fr": "Une revendication absolue d’invention réduirait une évolution historique complexe à un film et négligerait les preuves de version.",
        "pt": "Uma reivindicação absoluta de invenção reduziria uma evolução histórica complexa a um filme e ignoraria a evidência das versões."
      },
      "fireman-history/dismiss": {
        "nb": "Å avvise originalens betydning fordi den virker uvant i dag ville gjøre senere konvensjoner til eneste målestokk for historisk verdi.",
        "en": "Dismissing the original because it seems unfamiliar today would make later conventions the sole measure of historical value.",
        "fr": "Rejeter l’original parce qu’il paraît inhabituel aujourd’hui ferait des conventions ultérieures le seul critère de valeur historique.",
        "pt": "Rejeitar o original por parecer invulgar hoje faria das convenções posteriores a única medida de valor histórico."
      }
    }
  },
  "scenario_the_great_train_robbery_1903": {
    "reflection": {
      "nb": "Hvordan kan inne- og utebilder, historisk tidsanalyse og dokumentasjon av visningskopien sammen belyse filmens fortellerform?",
      "en": "How can interior and exterior images, historical analysis of time and documentation of the exhibition copy illuminate the film’s narrative form?",
      "fr": "Comment plans intérieurs et extérieurs, analyse historique du temps et documentation de la copie éclairent-ils la forme narrative du film ?",
      "pt": "Como podem planos interiores e exteriores, análise histórica do tempo e documentação da cópia iluminar a forma narrativa do filme?"
    },
    "reference": {
      "nb": "Tegnede inne- og utebilder lar eleven undersøke forbindelser mellom fiktive rom. Sammenligning med samtidens fortellemåter gir et historisk perspektiv på tidsforhold, mens dokumentasjon av visningskopien skiller fortellingens struktur fra presentasjonsvalg.",
      "en": "Drawn interior and exterior images let learners examine connections between fictional spaces. Comparison with contemporary storytelling practices contextualizes temporal relationships, while documenting the exhibition copy distinguishes narrative structure from presentation choices.",
      "fr": "Des plans intérieurs et extérieurs dessinés permettent d’étudier les liens entre espaces fictifs. Les pratiques narratives contemporaines contextualisent les rapports temporels, tandis que documenter la copie distingue structure du récit et choix de présentation.",
      "pt": "Planos interiores e exteriores desenhados permitem estudar ligações entre espaços fictícios. Práticas narrativas contemporâneas contextualizam relações temporais, enquanto documentar a cópia distingue estrutura narrativa e escolhas de apresentação."
    },
    "consequences": {
      "train-space/single": {
        "nb": "Ett uforanderlig interiør kan gi tydelig lokal handling, men utelater øvelsens overgang mellom forskjellige fiktive rom.",
        "en": "A single unchanging interior can clarify local action but omits the exercise’s transition between different fictional spaces.",
        "fr": "Un seul intérieur immuable clarifie l’action locale mais omet la transition entre différents espaces fictifs étudiée dans l’exercice.",
        "pt": "Um único interior imutável clarifica a ação local mas omite a transição entre diferentes espaços fictícios estudada no exercício."
      },
      "train-space/random": {
        "nb": "Urelaterte bilder ville gjøre det uklart hvordan de ulike rommene inngår i den samme oppdiktede fortellingen.",
        "en": "Unrelated images would obscure how the different spaces belong to the same fictional narrative.",
        "fr": "Des images sans rapport masqueraient la manière dont les différents espaces appartiennent au même récit fictif.",
        "pt": "Imagens sem relação ocultariam como os diferentes espaços pertencem à mesma narrativa fictícia."
      },
      "train-time/modern": {
        "nb": "Å bruke moderne kontinuitetsregler som fasit kan føre til at en tidlig films særegne organisering av tid blir feiltolket.",
        "en": "Treating modern continuity rules as definitive may lead to misreading an early film’s distinctive organization of time.",
        "fr": "Prendre les règles modernes de continuité pour référence absolue risque de fausser la lecture de l’organisation temporelle propre au film ancien.",
        "pt": "Tomar regras modernas de continuidade como definitivas pode levar a interpretar mal a organização temporal própria do filme antigo."
      },
      "train-time/inventor": {
        "nb": "Å tilskrive all fortellende klipping til denne filmen ville utelate samtidige og tidligere eksperimenter som er nødvendige for historisk sammenligning.",
        "en": "Attributing all narrative editing to this film would omit earlier and contemporary experiments necessary for historical comparison.",
        "fr": "Attribuer tout le montage narratif à ce film écarterait des expériences antérieures et contemporaines nécessaires à la comparaison historique.",
        "pt": "Atribuir toda a montagem narrativa a este filme excluiria experiências anteriores e contemporâneas necessárias à comparação histórica."
      },
      "train-exhibition/fixed": {
        "nb": "Å anta én fast avslutning ville gjøre variasjoner i historisk presentasjon usynlige og kunne gi en bestemt kopi ubegrunnet autoritet.",
        "en": "Assuming a single fixed ending would conceal variations in historical presentation and could give a particular copy unjustified authority.",
        "fr": "Supposer une fin unique masquerait les variations de présentation historique et pourrait donner à une copie une autorité injustifiée.",
        "pt": "Supor um único final fixo ocultaria variações de apresentação histórica e poderia dar a uma cópia autoridade injustificada."
      },
      "train-exhibition/ignore": {
        "nb": "Hvis visningshistorien ignoreres, kan kuratoren ikke skille hva som er dokumentert om kopiens presentasjon fra tolkningen av fortellingens oppbygning.",
        "en": "Ignoring exhibition history prevents the curator from distinguishing documented presentation of the copy from interpretation of narrative structure.",
        "fr": "Ignorer l’histoire des projections empêche de distinguer la présentation documentée de la copie de l’interprétation de la structure narrative.",
        "pt": "Ignorar a história da exibição impede distinguir a apresentação documentada da cópia da interpretação da estrutura narrativa."
      }
    }
  },
  "scenario_rescued_by_rover_1905": {
    "reflection": {
      "nb": "Hvordan kan gjentatte landemerker, en trygt planlagt handlingsbærende figur og sammenligning av kopier gjøre filmens romlige fortelling forståelig?",
      "en": "How can recurring landmarks, a safely planned action-driving character and comparison of copies clarify the film’s spatial storytelling?",
      "fr": "Comment repères récurrents, personnage moteur de l’action planifié sans risque et comparaison des copies clarifient-ils le récit spatial du film ?",
      "pt": "Como podem referências recorrentes, uma personagem condutora da ação planeada com segurança e comparação de cópias clarificar a narrativa espacial do filme?"
    },
    "reference": {
      "nb": "Gjenta en tegnet rute slik at figurens bevegelse knytter de samme stedene sammen. En leke kan representere hundens initiativ uten å belaste et dyr, mens arkivopplysninger om versjoner holder øvelsen adskilt fra påstander om et bestemt originalnegativ.",
      "en": "Repeat a drawn route so the character’s movement connects the same places. A toy can represent the dog’s initiative without stressing an animal, while archival version records distinguish the exercise from claims about a particular original negative.",
      "fr": "Répéter un trajet dessiné pour que le mouvement du personnage relie les mêmes lieux. Un jouet représente l’initiative du chien sans stresser un animal, tandis que les notices d’archives distinguent l’exercice des affirmations sur un négatif original précis.",
      "pt": "Repetir um percurso desenhado para que o movimento da personagem ligue os mesmos lugares. Um brinquedo representa a iniciativa do cão sem causar stress a um animal, enquanto registos de arquivo distinguem o exercício de afirmações sobre um negativo original específico."
    },
    "consequences": {
      "rover-route/shuffle": {
        "nb": "Hvis landemerker og retninger blandes tilfeldig, mister seeren muligheten til å kjenne igjen ruten når handlingen gjentas.",
        "en": "Randomly shuffling landmarks and directions prevents viewers from recognizing the route when the action repeats.",
        "fr": "Mélanger au hasard repères et directions empêche de reconnaître le trajet lorsque l’action se répète.",
        "pt": "Misturar referências e direções ao acaso impede o público de reconhecer o percurso quando a ação se repete."
      },
      "rover-route/caption": {
        "nb": "Tekstplakater kan navngi stedene, men erstatter den visuelle gjenkjennelsen av ruten som selve øvelsen undersøker.",
        "en": "Intertitles can name locations but replace the visual recognition of the route that the exercise is designed to study.",
        "fr": "Les intertitres peuvent nommer les lieux mais remplacent la reconnaissance visuelle du trajet étudiée par l’exercice.",
        "pt": "Intertítulos podem nomear locais mas substituem o reconhecimento visual do percurso que o exercício pretende estudar."
      },
      "rover-performance/repeat": {
        "nb": "Å kreve stressende dyreprestasjoner ville kompromittere dyrevelferden uten å gi nødvendig innsikt i årsakssammenhengen mellom figurens handlinger.",
        "en": "Demanding stressful animal performances would compromise animal welfare without providing necessary insight into the causal links between the character’s actions.",
        "fr": "Exiger des performances stressantes compromettrait le bien-être animal sans apporter d’éclairage nécessaire sur les liens de causalité entre les actions du personnage.",
        "pt": "Exigir atuações stressantes comprometeria o bem-estar animal sem oferecer conhecimento necessário das ligações causais entre as ações da personagem."
      },
      "rover-performance/erase": {
        "nb": "Å fjerne den handlingsbærende figuren ville gjøre det vanskeligere å undersøke hvordan et initiativ skaper reaksjoner og knytter ulike steder sammen.",
        "en": "Removing the action-driving character would make it harder to examine how an initiative triggers reactions and connects different places.",
        "fr": "Supprimer le personnage moteur compliquerait l’étude de la manière dont une initiative provoque des réactions et relie des lieux différents.",
        "pt": "Retirar a personagem condutora dificultaria estudar como uma iniciativa desencadeia reações e liga diferentes lugares."
      },
      "rover-versions/same": {
        "nb": "Å behandle alle bevarte kopier som identiske kan skjule forskjeller som skyldes at filmen ble tatt opp på nytt.",
        "en": "Treating all surviving copies as identical may conceal differences resulting from the film being shot again.",
        "fr": "Traiter toutes les copies conservées comme identiques peut masquer des différences dues à de nouveaux tournages.",
        "pt": "Tratar todas as cópias preservadas como idênticas pode ocultar diferenças resultantes de novas filmagens."
      },
      "rover-versions/guess": {
        "nb": "En oppdiktet eksakt dato kan gi kopien en falsk presisjon og gjøre det vanskeligere for senere forskere å etterprøve opphavet.",
        "en": "An invented exact date can give the copy false precision and make its provenance harder for later researchers to verify.",
        "fr": "Une date précise inventée donne à la copie une fausse précision et complique la vérification ultérieure de sa provenance.",
        "pt": "Uma data exata inventada dá à cópia falsa precisão e dificulta a verificação posterior da sua proveniência."
      }
    }
  },
  "scenario_the_corbett_fitzsimmons_fight_1897": {
    "reflection": {
      "nb": "Hvordan kan kronologisk hendelsesdekning, visningsformat og arkivbelegg sammen forklare en tidlig langfilm?",
      "en": "How can chronological event coverage, exhibition format and archival evidence together explain an early long film?",
      "fr": "Comment couverture chronologique, format de projection et preuves d’archives éclairent-ils un film ancien de longue durée ?",
      "pt": "Como podem cobertura cronológica, formato de exibição e evidência de arquivo explicar um filme antigo de longa duração?"
    },
    "reference": {
      "nb": "Planlegg en ufarlig tegnet hendelse med sammenhengende tidsforløp. Skill den registrerte bilderekken fra visningens tekniske krav og levende kommentarer, og identifiser hvilke deler som faktisk er bevart.",
      "en": "Plan a harmless drawn event with a coherent timeline. Separate the recorded images from exhibition requirements and live commentary, and identify which portions actually survive.",
      "fr": "Planifiez un événement dessiné sans danger et doté d’une chronologie cohérente. Distinguez les images enregistrées des exigences de projection et du commentaire vivant, et identifiez les fragments conservés.",
      "pt": "Planeie um evento desenhado inofensivo com cronologia coerente. Distinga as imagens registadas dos requisitos de exibição e comentários ao vivo e identifique as partes preservadas."
    },
    "consequences": {
      "corbett-duration/fiction": {
        "nb": "Oppdiktede vendepunkter ville endre hendelsens faktiske rytme og gjøre øvelsen mindre egnet til å undersøke langvarig dekning.",
        "en": "Invented turning points would alter the event’s actual rhythm and make the exercise less useful for studying extended coverage.",
        "fr": "Des rebondissements inventés modifieraient le rythme réel de l’événement et réduiraient l’intérêt de l’exercice sur la couverture prolongée.",
        "pt": "Reviravoltas inventadas alterariam o ritmo real do evento e reduziriam a utilidade do exercício sobre cobertura prolongada."
      },
      "corbett-duration/fragment": {
        "nb": "Et fragment kan studeres i detalj, men alene viser det ikke hvordan dekningen organiserte hele hendelsens varighet.",
        "en": "A fragment can be studied closely, but alone it cannot show how coverage organized the full duration of the event.",
        "fr": "Un fragment peut être étudié en détail, mais ne révèle pas à lui seul l’organisation de toute la durée de l’événement.",
        "pt": "Um fragmento pode ser estudado em detalhe, mas não revela sozinho a organização da duração total do evento."
      },
      "corbett-exhibition/sync": {
        "nb": "Å behandle levende kommentarer som synkronlyd ville blande publikums historiske visningsopplevelse med det registrerte filmmaterialet.",
        "en": "Treating live commentary as synchronized sound would confuse the historical audience’s exhibition experience with the recorded film material.",
        "fr": "Assimiler le commentaire vivant au son synchrone confondrait l’expérience historique de projection avec le matériau filmé.",
        "pt": "Tratar comentários ao vivo como som síncrono confundiria a experiência histórica de exibição com o material filmado."
      },
      "corbett-exhibition/any": {
        "nb": "En antakelse om universell projektorkompatibilitet ville skjule sammenhengen mellom filmformat og nødvendig visningsutstyr.",
        "en": "Assuming universal projector compatibility would obscure the relationship between film format and the necessary exhibition equipment.",
        "fr": "Supposer une compatibilité universelle des projecteurs masquerait le rapport entre format et équipement de projection nécessaire.",
        "pt": "Supor compatibilidade universal dos projetores ocultaria a relação entre formato e equipamento de exibição necessário."
      },
      "corbett-provenance/combine": {
        "nb": "En sammenslått oppføring ville gjøre det vanskelig å skille hvilke produksjonsopplysninger som gjelder originalen og hvilke som gjelder faksimilen.",
        "en": "A merged entry would make it difficult to distinguish production information about the original from information about the facsimile.",
        "fr": "Une notice fusionnée compliquerait la distinction entre les informations de production de l’original et celles du fac-similé.",
        "pt": "Um registo fundido dificultaria distinguir informações de produção do original e do fac-símile."
      },
      "corbett-provenance/complete": {
        "nb": "Å kalle fragmentene komplette ville gi et misvisende grunnlag for å vurdere originalens varighet og oppbygning.",
        "en": "Calling the fragments complete would provide a misleading basis for assessing the original’s duration and structure.",
        "fr": "Présenter les fragments comme complets fausserait l’évaluation de la durée et de la structure originales.",
        "pt": "Apresentar os fragmentos como completos falsearia a avaliação da duração e estrutura originais."
      }
    }
  },
  "scenario_employees_leaving_browns_atlas_works_sheffield_1901": {
    "reflection": {
      "nb": "Hvordan kan lokal gjenkjennelse, organisert bevegelse og visningskontekst sammen forklare aktualitetsfilmens appell?",
      "en": "How can local recognition, organized movement and exhibition context together explain the appeal of actuality film?",
      "fr": "Comment reconnaissance locale, mouvements organisés et contexte de projection expliquent-ils l’attrait du film d’actualité ?",
      "pt": "Como podem reconhecimento local, movimento organizado e contexto de exibição explicar o apelo do filme de atualidades?"
    },
    "reference": {
      "nb": "Gjenkjennelige omgivelser og frivillige deltakere kan gi en lokal øvelse et tydelig publikum. Analyser hvordan plassering og bevegelse former bildet, og skill opptaket fra bestillingen og den senere visningssituasjonen.",
      "en": "Recognizable settings and consenting participants can give a local exercise a clear audience. Analyze how placement and movement shape the image, separating capture from commissioning and subsequent exhibition.",
      "fr": "Des lieux reconnaissables et des participants consentants donnent un public précis à l’exercice local. Analysez placement et mouvement en distinguant tournage, commande et projection ultérieure.",
      "pt": "Locais reconhecíveis e participantes que consentem dão um público definido ao exercício local. Analise posição e movimento, distinguindo filmagem, encomenda e exibição posterior."
    },
    "consequences": {
      "browns-recognition/anonymous": {
        "nb": "Anonyme omgivelser kan beskytte identitet, men vil redusere muligheten til å undersøke lokal gjenkjennelse som visningsattraksjon.",
        "en": "Anonymous settings can protect identity but reduce the opportunity to study local recognition as an exhibition attraction.",
        "fr": "Des lieux anonymes protègent l’identité mais réduisent la possibilité d’étudier la reconnaissance locale comme attraction de projection.",
        "pt": "Locais anónimos protegem a identidade mas reduzem a possibilidade de estudar o reconhecimento local como atração de exibição."
      },
      "browns-recognition/secret": {
        "nb": "Skjult filming ville undergrave samtykke og gjøre gjenkjennelsen til et personvernproblem fremfor en frivillig publikumsopplevelse.",
        "en": "Secret filming would undermine consent and turn recognition into a privacy problem rather than a voluntary audience experience.",
        "fr": "Filmer en secret compromettrait le consentement et ferait de la reconnaissance un problème de vie privée plutôt qu’une expérience volontaire.",
        "pt": "Filmar em segredo comprometeria o consentimento e transformaria o reconhecimento num problema de privacidade, não numa experiência voluntária."
      },
      "browns-staging/neutral": {
        "nb": "Å anta full spontanitet ville skjule at organisering av folkemengden kan påvirke hvem som blir synlig og hvordan gruppen beveger seg.",
        "en": "Assuming complete spontaneity would obscure how crowd organization can affect who is visible and how the group moves.",
        "fr": "Supposer une spontanéité totale masquerait l’influence de l’organisation de la foule sur la visibilité et le mouvement des personnes.",
        "pt": "Supor espontaneidade total ocultaria como a organização da multidão afeta quem é visível e como o grupo se move."
      },
      "browns-staging/identify": {
        "nb": "En sikker identifikasjon uten tilstrekkelig belegg kan føre til feilaktig lokalhistorisk kreditering av bestilleren.",
        "en": "A definitive identification without sufficient evidence could result in incorrect local-historical attribution of the commissioner.",
        "fr": "Une identification certaine sans preuve suffisante risquerait une attribution locale erronée de la commande.",
        "pt": "Uma identificação definitiva sem evidência suficiente poderia atribuir incorretamente a encomenda na história local."
      },
      "browns-audience/sync": {
        "nb": "Å knytte et varierende levende akkompagnement til selve filmopptaket ville gi en udokumentert forestilling om filmens originale lyd.",
        "en": "Assigning variable live accompaniment to the recording itself would create an unsupported account of the film’s original sound.",
        "fr": "Attribuer un accompagnement vivant variable au film enregistré créerait une description non étayée de son son original.",
        "pt": "Atribuir acompanhamento ao vivo variável à própria gravação criaria uma descrição sem suporte do som original do filme."
      },
      "browns-audience/ignore": {
        "nb": "Uten bestillings- og publikumskontekst blir det vanskeligere å forstå hvorfor gjenkjennelige lokale motiver hadde kommersiell verdi.",
        "en": "Without commissioning and audience context, it becomes harder to understand why recognizable local subjects had commercial value.",
        "fr": "Sans contexte de commande et de public, il devient difficile de comprendre la valeur commerciale des motifs locaux reconnaissables.",
        "pt": "Sem contexto da encomenda e do público, torna-se difícil compreender o valor comercial de motivos locais reconhecíveis."
      }
    }
  },
  "scenario_uncle_josh_at_the_moving_picture_show_1902": {
    "reflection": {
      "nb": "Hvordan kan tilskuerens plassering, gradvis komisk opptrapping og kritisk publikumsforskning belyse filmens lek med projiserte bilder?",
      "en": "How can spectator placement, gradual comic escalation and critical audience research illuminate the film’s play with projected images?",
      "fr": "Comment placement du spectateur, progression comique et recherche critique sur le public éclairent-ils le jeu avec les images projetées ?",
      "pt": "Como podem posição do espectador, progressão cómica e pesquisa crítica do público esclarecer o jogo com imagens projetadas?"
    },
    "reference": {
      "nb": "En trygg tegnet modell kan etablere forholdet mellom figur og lerret. Ordne visuelle signaler slik at hver reaksjon bygger videre på den forrige, og behandle den fiktive tilskueren som en komisk konstruksjon fremfor et historisk gjennomsnitt.",
      "en": "A safe drawn model can establish the relationship between character and screen. Arrange visual cues so each reaction builds on the previous one, and treat the fictional spectator as a comic construction rather than a historical average.",
      "fr": "Un modèle dessiné sans danger établit le rapport entre personnage et écran. Ordonnez les signaux visuels pour que chaque réaction prolonge la précédente et traitez le spectateur fictif comme construction comique, non comme moyenne historique.",
      "pt": "Um modelo desenhado seguro estabelece a relação entre personagem e ecrã. Ordene sinais visuais para que cada reação desenvolva a anterior e trate o espectador fictício como construção cómica, não como média histórica."
    },
    "consequences": {
      "josh-space/hide": {
        "nb": "Urelaterte nærbilder ville gjøre det uklart om figurens reaksjon gjelder bildet på lerretet eller noe annet i rommet.",
        "en": "Unrelated close-ups would obscure whether the character is reacting to the projected image or something else in the room.",
        "fr": "Des gros plans sans rapport rendraient incertain si le personnage réagit à l’image projetée ou à autre chose dans la salle.",
        "pt": "Grandes planos sem relação tornariam incerto se a personagem reage à imagem projetada ou a outra coisa na sala."
      },
      "josh-space/destroy": {
        "nb": "Virkelig ødeleggelse av utstyr ville skape unødvendige kostnader og risiko, mens komikkens romforhold kan undersøkes med en tegning.",
        "en": "Actual equipment damage would introduce unnecessary costs and risk, while the comedy’s spatial relationships can be studied using a drawing.",
        "fr": "Endommager réellement le matériel entraînerait coûts et risques inutiles alors qu’un dessin permet d’étudier les rapports spatiaux du comique.",
        "pt": "Danificar realmente equipamento criaria custos e riscos desnecessários, quando um desenho permite estudar relações espaciais da comédia."
      },
      "josh-comedy/unrelated": {
        "nb": "Løsrevne reaksjoner ville fjerne den komiske opptrappingen som oppstår når nye visuelle signaler endrer figurens atferd.",
        "en": "Disconnected reactions would remove the comic escalation created when new visual cues alter the character’s behavior.",
        "fr": "Des réactions isolées supprimeraient la progression comique produite lorsque de nouveaux signaux modifient le comportement du personnage.",
        "pt": "Reações desligadas eliminariam a progressão cómica criada quando novos sinais visuais alteram o comportamento da personagem."
      },
      "josh-comedy/modern": {
        "nb": "En udokumentert påstand om moderne dekningsklipp ville skjule den historisk særegne måten projiserte attraksjoner organiserer komikken på.",
        "en": "An unsupported claim about modern coverage editing would obscure the historically distinctive way projected attractions organize the comedy.",
        "fr": "Une affirmation non étayée sur le découpage moderne masquerait la façon historiquement spécifique dont les attractions projetées structurent le comique.",
        "pt": "Uma afirmação sem suporte sobre montagem moderna ocultaria a forma historicamente específica como atrações projetadas estruturam a comédia."
      },
      "josh-spectators/all": {
        "nb": "En universell påstand om godtroenhet ville gjøre en komisk stereotypi til en feilaktig generalisering om et mangfoldig publikum.",
        "en": "A universal claim about credulity would turn a comic stereotype into a misleading generalization about diverse audiences.",
        "fr": "Une affirmation universelle de crédulité transformerait un stéréotype comique en généralisation trompeuse sur des publics variés.",
        "pt": "Uma afirmação universal de credulidade transformaria um estereótipo cómico numa generalização enganadora sobre públicos diversos."
      },
      "josh-spectators/record": {
        "nb": "Å bruke den iscenesatte reaksjonen som dokumentarisk belegg ville forveksle en fortellerkonvensjon med observerbar historisk publikumsatferd.",
        "en": "Using the staged reaction as documentary evidence would confuse a narrative convention with observable historical audience behavior.",
        "fr": "Prendre la réaction mise en scène pour preuve documentaire confondrait convention narrative et comportement historique observable du public.",
        "pt": "Usar a reação encenada como prova documental confundiria convenção narrativa com comportamento histórico observável do público."
      }
    }
  },
  "scenario_a_trip_to_the_moon_1902": {
    "reflection": {
      "nb": "Hvordan kan et fantasitablå, en optisk forvandlingsøvelse og kunnskap om restaurering gi forståelse av Méliès' visuelle illusjoner?",
      "en": "How can a fantasy tableau, an optical transformation exercise and restoration knowledge build understanding of Méliès’s visual illusions?",
      "fr": "Comment tableau fantastique, exercice de transformation optique et connaissance de la restauration éclairent-ils les illusions visuelles de Méliès ?",
      "pt": "Como podem um quadro fantástico, um exercício de transformação ótica e conhecimento da restauração esclarecer as ilusões visuais de Méliès?"
    },
    "reference": {
      "nb": "En tegnet dekor med tydelig dybde kan gi fantasiverdenen en sammenhengende form. Et gjenstandsbytte i stabil ramme lar eleven undersøke illusjonens prinsipp, mens restaureringshistorien skiller det opprinnelige verket fra senere farge- og lydpresentasjon.",
      "en": "A drawn set with clear depth can give the fantasy world a coherent form. Replacing an object within a stable frame lets learners investigate the illusion, while restoration history distinguishes the original work from later color and sound presentation.",
      "fr": "Un décor dessiné en profondeur donne une forme cohérente au monde fantastique. Remplacer un objet dans un cadre stable permet d’étudier l’illusion, tandis que l’histoire de la restauration distingue l’œuvre originale de ses présentations ultérieures en couleur et en son.",
      "pt": "Um cenário desenhado em profundidade dá forma coerente ao mundo fantástico. Trocar um objeto num quadro estável permite estudar a ilusão, enquanto a história da restauração distingue a obra original das apresentações posteriores em cor e som."
    },
    "consequences": {
      "moon-tableaux/real": {
        "nb": "En dokumentarisk tolkning ville skjule at reisens rom, figurer og hendelser er konstruert for å skape en fantasiverden.",
        "en": "A documentary reading would obscure that the journey’s spaces, characters and events are constructed to create a fantasy world.",
        "fr": "Une lecture documentaire masquerait que lieux, personnages et événements du voyage sont construits pour créer un univers fantastique.",
        "pt": "Uma leitura documental ocultaria que espaços, personagens e acontecimentos da viagem são construídos para criar um mundo fantástico."
      },
      "moon-tableaux/random": {
        "nb": "Urelaterte fragmenter ville gjøre det vanskelig å forstå hvordan dekorens ulike plan og innganger organiserer fantasihandlingen.",
        "en": "Unrelated fragments would make it difficult to understand how different set levels and entrances organize the fantasy action.",
        "fr": "Des fragments sans rapport compliqueraient la compréhension de la façon dont plans du décor et entrées organisent l’action fantastique.",
        "pt": "Fragmentos sem relação dificultariam compreender como planos do cenário e entradas organizam a ação fantástica."
      },
      "moon-transformation/continuous": {
        "nb": "Et uendret sammenhengende opptak gir ingen synlig kontrast mellom før og etter, og isolerer derfor ikke forvandlingsprinsippet.",
        "en": "An unchanged continuous recording provides no visible before-and-after contrast and therefore does not isolate the transformation principle.",
        "fr": "Une prise continue sans changement ne donne aucun contraste visible avant-après et n’isole donc pas le principe de transformation.",
        "pt": "Uma gravação contínua sem mudanças não oferece contraste visível entre antes e depois e não isola o princípio de transformação."
      },
      "moon-transformation/digital": {
        "nb": "Å tilskrive verket digitale effekter ville forveksle en moderne produksjonsmulighet med historiske fotografiske illusjonsmetoder.",
        "en": "Attributing digital effects to the work would confuse a modern production possibility with historical photographic illusion methods.",
        "fr": "Attribuer des effets numériques à l’œuvre confondrait une possibilité moderne avec les méthodes historiques d’illusion photographique.",
        "pt": "Atribuir efeitos digitais à obra confundiria uma possibilidade moderna com métodos históricos de ilusão fotográfica."
      },
      "moon-restoration/original": {
        "nb": "Å kalle den nye musikken original synkronlyd ville plassere et senere restaureringsvalg feilaktig i produksjonen fra 1902.",
        "en": "Calling the new score original synchronized sound would incorrectly place a later restoration choice within the 1902 production.",
        "fr": "Présenter la nouvelle musique comme son synchrone original attribuerait à tort un choix de restauration ultérieur à la production de 1902.",
        "pt": "Chamar à nova música som síncrono original atribuiria incorretamente uma escolha posterior de restauração à produção de 1902."
      },
      "moon-restoration/identical": {
        "nb": "Å likestille alle kopier ville skjule hvilke visuelle detaljer og farger som stammer fra bestemte materialer og restaureringsvalg.",
        "en": "Equating all copies would obscure which visual details and colors derive from particular materials and restoration choices.",
        "fr": "Assimiler toutes les copies masquerait les détails visuels et couleurs issus de matériaux et de choix de restauration précis.",
        "pt": "Equiparar todas as cópias ocultaria quais detalhes visuais e cores derivam de materiais e escolhas de restauração específicos."
      }
    }
  },
  "scenario_grandmas_reading_glass_1900": {
    "reflection": {
      "nb": "Hvordan kan et motivert blikk, et sirkelformet detaljbilde og historisk sammenligning forklare fremveksten av filmspråk for synsvinkel?",
      "en": "How can a motivated gaze, a circular detail image and historical comparison explain the emergence of cinematic language for viewpoint?",
      "fr": "Comment regard motivé, détail circulaire et comparaison historique expliquent-ils l’émergence d’un langage cinématographique du point de vue ?",
      "pt": "Como podem olhar motivado, detalhe circular e comparação histórica explicar o surgimento de uma linguagem cinematográfica do ponto de vista?"
    },
    "reference": {
      "nb": "Vis først at figuren retter oppmerksomheten mot en gjenstand, og la deretter en sirkelformet detalj endre publikums tilgang til den. Sammenlign grepet med andre historiske forsøk uten å forutsette at den tidlige filmen følger alle senere synsvinkelregler.",
      "en": "First show the character directing attention toward an object, then let a circular detail change the viewer’s access to it. Compare the device with other historical experiments without assuming the early film follows every later viewpoint convention.",
      "fr": "Montrez d’abord le personnage orientant son attention vers un objet, puis utilisez un détail circulaire pour modifier l’accès du public. Comparez ce procédé à d’autres expériences historiques sans supposer toutes les conventions ultérieures du point de vue.",
      "pt": "Mostre primeiro a personagem a dirigir a atenção para um objeto e use depois um detalhe circular para alterar o acesso do público. Compare o recurso com outras experiências históricas sem pressupor todas as convenções posteriores do ponto de vista."
    },
    "consequences": {
      "glass-gaze/random": {
        "nb": "En tilfeldig detalj ville gjøre forbindelsen mellom guttens blikk og det forstørrede motivet mindre forståelig.",
        "en": "A random detail would make the connection between the boy’s gaze and the magnified subject less intelligible.",
        "fr": "Un détail aléatoire rendrait moins lisible le lien entre le regard du garçon et le sujet agrandi.",
        "pt": "Um detalhe aleatório tornaria menos legível a ligação entre o olhar do rapaz e o motivo ampliado."
      },
      "glass-gaze/caption": {
        "nb": "Forklarende tekst kan navngi det som ses, men ville erstatte den visuelle forbindelsen mellom blikket og det neste bildet.",
        "en": "Explanatory text can name what is seen but would replace the visual connection between the gaze and the next image.",
        "fr": "Un texte explicatif peut nommer ce qui est vu mais remplacerait le lien visuel entre le regard et l’image suivante.",
        "pt": "Texto explicativo pode nomear o que é visto mas substituiria a ligação visual entre o olhar e a imagem seguinte."
      },
      "glass-mask/same": {
        "nb": "Identisk utsnitt ville fjerne den synlige forskjellen mellom figurens omgivelser og den forstørrede optiske detaljen.",
        "en": "Identical framing would remove the visible difference between the character’s surroundings and the magnified optical detail.",
        "fr": "Un cadrage identique supprimerait la différence visible entre l’environnement du personnage et le détail optique agrandi.",
        "pt": "Um enquadramento idêntico eliminaria a diferença visível entre o ambiente da personagem e o detalhe ótico ampliado."
      },
      "glass-mask/claim": {
        "nb": "En moderne digital forklaring ville erstatte den historiske optiske og fotografiske konteksten med en udokumentert teknisk påstand.",
        "en": "A modern digital explanation would replace the historical optical and photographic context with an unsupported technical claim.",
        "fr": "Une explication numérique moderne remplacerait le contexte optique et photographique historique par une affirmation technique non étayée.",
        "pt": "Uma explicação digital moderna substituiria o contexto ótico e fotográfico histórico por uma afirmação técnica sem suporte."
      },
      "glass-history/first": {
        "nb": "Å gi én filmskaper æren for alle senere synsvinkelgrep ville skjule beslektede eksperimenter og gradvis utvikling av konvensjonene.",
        "en": "Crediting one filmmaker with all later viewpoint devices would obscure related experiments and the gradual development of conventions.",
        "fr": "Attribuer à un seul cinéaste tous les procédés ultérieurs de point de vue masquerait les expériences apparentées et l’évolution graduelle des conventions.",
        "pt": "Atribuir a um único cineasta todos os recursos posteriores de ponto de vista ocultaria experiências relacionadas e a evolução gradual das convenções."
      },
      "glass-history/modern": {
        "nb": "Å behandle tidlige innklipp som identiske med klassisk subjektivt kamera ville gjøre viktige historiske forskjeller i hvordan blikk fremstilles usynlige.",
        "en": "Treating early inserts as identical to classical subjective camera would conceal important historical differences in the representation of gaze.",
        "fr": "Assimiler les inserts anciens à la caméra subjective classique masquerait d’importantes différences historiques dans la représentation du regard.",
        "pt": "Equiparar inserções antigas à câmara subjetiva clássica ocultaria diferenças históricas importantes na representação do olhar."
      }
    }
  },
  "scenario_histoire_d_un_crime_1901": {
    "reflection": {
      "nb": "Hvordan kan sceniske plan, rekkefølge av tablåer og produksjonens historiske rammer belyse filmens fremstilling av erindring?",
      "en": "How can scenic planes, tableau order and historical production context illuminate the film’s representation of memory?",
      "fr": "Comment les plans scéniques, l’ordre des tableaux et le contexte de production éclairent-ils la représentation du souvenir ?",
      "pt": "Como podem planos cénicos, ordem dos quadros e contexto de produção esclarecer a representação da memória?"
    },
    "reference": {
      "nb": "Adskilte sceniske plan kan gjøre nåtid og erindring lesbare samtidig. Tablåenes rekkefølge utvikler fortellingen, mens kunnskap om Pathés produksjonssystem setter grepet i en større historisk sammenheng.",
      "en": "Separate scenic planes can make present experience and memory legible simultaneously. Tableau order develops the narrative, while knowledge of Pathé’s production system places the device in a broader history.",
      "fr": "Des plans scéniques distincts rendent lisibles simultanément présent et souvenir. L’ordre des tableaux développe le récit, tandis que le système de production Pathé inscrit le procédé dans une histoire plus large.",
      "pt": "Planos cénicos distintos tornam legíveis simultaneamente presente e memória. A ordem dos quadros desenvolve a narrativa, enquanto o sistema de produção Pathé situa o recurso numa história mais ampla."
    },
    "consequences": {
      "crime-memory/erase": {
        "nb": "Uten visuelle skiller kan publikum misforstå minnet som en hendelse som foregår samtidig med nåtiden.",
        "en": "Without visual distinctions, viewers may mistake the memory for an event occurring simultaneously in the present.",
        "fr": "Sans distinction visuelle, le public risque de prendre le souvenir pour un événement simultané au présent.",
        "pt": "Sem distinções visuais, o público pode confundir a memória com um acontecimento simultâneo ao presente."
      },
      "crime-memory/literal": {
        "nb": "Å merke en fremstilt erindring som dokumentaropptak ville forveksle figurens subjektive opplevelse med historisk belegg.",
        "en": "Labeling a represented memory as documentary footage would confuse the character’s subjective experience with historical evidence.",
        "fr": "Présenter un souvenir mis en scène comme document confondrait l’expérience subjective du personnage avec une preuve historique.",
        "pt": "Identificar uma memória encenada como documento confundiria a experiência subjetiva da personagem com evidência histórica."
      },
      "crime-tableaux/unrelated": {
        "nb": "Urelaterte tablåer ville gjøre det vanskelig å forstå hvordan en scenes hendelser påvirker den neste.",
        "en": "Unrelated tableaux would obscure how events in one scene affect the next.",
        "fr": "Des tableaux sans rapport obscurciraient l’influence des événements d’une scène sur la suivante.",
        "pt": "Quadros sem relação dificultariam compreender como os acontecimentos de uma cena afetam a seguinte."
      },
      "crime-tableaux/single": {
        "nb": "Én uforanderlig komposisjon kan romme et dramatisk øyeblikk, men gir mindre rom for å utvikle fortellingen gjennom ulike sceniske miljøer.",
        "en": "One unchanging composition can contain a dramatic moment but offers less scope for developing the narrative through different scenic environments.",
        "fr": "Une composition immuable peut contenir un moment dramatique mais offre moins de possibilités de développer le récit dans différents décors.",
        "pt": "Uma composição imutável pode conter um momento dramático mas oferece menos possibilidades de desenvolver a narrativa em cenários distintos."
      },
      "crime-context/first": {
        "nb": "En absolutt førstegangspåstand ville gjøre andre tidlige forsøk med erindring og fortellertid usynlige.",
        "en": "An absolute priority claim would conceal other early experiments with memory and narrative time.",
        "fr": "Une revendication absolue de priorité masquerait d’autres expériences anciennes sur le souvenir et le temps narratif.",
        "pt": "Uma reivindicação absoluta de prioridade ocultaria outras experiências iniciais com memória e tempo narrativo."
      },
      "crime-context/isolated": {
        "nb": "Å ignorere Pathés organisering ville gjøre det vanskeligere å forstå hvordan lengre dramaer kunne bli utviklet som et produksjonsformat.",
        "en": "Ignoring Pathé’s organization would obscure how longer dramas could develop as a production format.",
        "fr": "Ignorer l’organisation de Pathé empêcherait de comprendre le développement de drames plus longs comme format de production.",
        "pt": "Ignorar a organização da Pathé dificultaria compreender o desenvolvimento de dramas mais longos como formato de produção."
      }
    }
  },
  "scenario_attack_on_a_china_mission_bluejackets_to_the_rescue_1900": {
    "reflection": {
      "nb": "Hvordan kan en ufarlig romøvelse, kritisk versjonssammenligning og analyse av imperial representasjon skilles fra påstander om historiske hendelser?",
      "en": "How can a safe spatial exercise, critical version comparison and analysis of imperial representation be distinguished from claims about historical events?",
      "fr": "Comment distinguer un exercice spatial sûr, la comparaison critique des versions et l’analyse de la représentation impériale des affirmations historiques ?",
      "pt": "Como distinguir um exercício espacial seguro, a comparação crítica de versões e a análise da representação imperial de afirmações históricas?"
    },
    "reference": {
      "nb": "Bruk en egen hverdagsfortelling til å undersøke forbindelser mellom tegnede rom. Hold arkivfragmenter, kataloger og rekonstruksjoner adskilt, og analyser filmens imperialistiske perspektiv uten å behandle fiksjonen som autentisk historisk dokumentasjon.",
      "en": "Use an original everyday story to examine connections between drawn spaces. Distinguish archival fragments, catalogues and reconstructions, and analyze the film’s imperial perspective without treating fiction as authentic historical documentation.",
      "fr": "Utilisez un récit quotidien original pour étudier les liens entre espaces dessinés. Distinguez fragments, catalogues et reconstructions, et analysez la perspective impériale sans prendre la fiction pour document historique authentique.",
      "pt": "Use uma narrativa quotidiana original para estudar ligações entre espaços desenhados. Distinga fragmentos, catálogos e reconstruções, e analise a perspetiva imperial sem tomar a ficção como documento histórico autêntico."
    },
    "consequences": {
      "mission-space/unrelated": {
        "nb": "Urelaterte tegninger ville hindre eleven i å undersøke hvordan to fiktive rom kan bli forstått som deler av samme fortelling.",
        "en": "Unrelated drawings would prevent learners from examining how two fictional spaces can be understood as parts of one story.",
        "fr": "Des dessins sans rapport empêcheraient d’étudier comment deux espaces fictifs appartiennent au même récit.",
        "pt": "Desenhos sem relação impediriam estudar como dois espaços fictícios pertencem à mesma narrativa."
      },
      "mission-space/exact": {
        "nb": "Å presentere den nye tegneøvelsen som autentisk ville gi et oppdiktet bildeoppsett en historisk autoritet det ikke har.",
        "en": "Presenting the new drawing exercise as authentic would give an invented image arrangement historical authority it does not possess.",
        "fr": "Présenter le nouvel exercice dessiné comme authentique donnerait à une disposition inventée une autorité historique injustifiée.",
        "pt": "Apresentar o novo exercício desenhado como autêntico daria a uma disposição inventada autoridade histórica injustificada."
      },
      "mission-versions/latest": {
        "nb": "Den nyeste rekonstruksjonen kan inneholde kvalifiserte valg, men datoen beviser ikke at den gjengir den opprinnelige versjonen.",
        "en": "The latest reconstruction may contain informed choices, but its date does not prove that it reproduces the original version.",
        "fr": "La reconstruction récente peut comporter des choix éclairés, mais sa date ne prouve pas qu’elle reproduise la version originale.",
        "pt": "A reconstrução recente pode conter escolhas fundamentadas, mas a data não prova que reproduza a versão original."
      },
      "mission-versions/first": {
        "nb": "En katalogbeskrivelse alene kan ikke avklare alle forskjeller mellom bevarte bilder og rekonstruerte versjoner eller etablere en universell førstegang.",
        "en": "A catalogue description alone cannot resolve every difference between surviving images and reconstructed versions or establish universal priority.",
        "fr": "Une notice de catalogue ne peut à elle seule résoudre les écarts entre images conservées et versions reconstruites ni établir une priorité universelle.",
        "pt": "Uma descrição de catálogo não resolve por si as diferenças entre imagens preservadas e versões reconstruídas nem estabelece prioridade universal."
      },
      "mission-representation/document": {
        "nb": "Å omtale iscenesettelsen som autentiske opptak ville skjule filmens konstruerte perspektiv og feilinformere om hendelsenes dokumentasjon.",
        "en": "Calling the staging authentic footage would obscure the film’s constructed perspective and misrepresent the evidence for the events.",
        "fr": "Qualifier la mise en scène de prises authentiques masquerait la perspective construite du film et déformerait la documentation des événements.",
        "pt": "Chamar à encenação imagens autênticas ocultaria a perspetiva construída do filme e deturparia a documentação dos acontecimentos."
      },
      "mission-representation/repeat": {
        "nb": "Ukritisk gjentakelse av stereotypier ville videreføre filmens skjeve fremstilling fremfor å undersøke hvordan den ble formet av sin imperialistiske kontekst.",
        "en": "Uncritical repetition of stereotypes would perpetuate the film’s distorted representation rather than examining how its imperial context shaped it.",
        "fr": "Répéter les stéréotypes sans critique perpétuerait la représentation biaisée au lieu d’étudier son contexte impérial.",
        "pt": "Repetir estereótipos sem crítica perpetuaria a representação enviesada em vez de investigar o seu contexto imperial."
      }
    }
  },
  "scenario_the_lonely_villa_1909": {
    "reflection": {
      "nb": "Hvordan kan parallell handling og et visuelt kommunikasjonssignal knytte sammen to ufarlige fiktive rom, og hvordan kan grepet plasseres i filmhistorien?",
      "en": "How can parallel action and a visual communication cue connect two harmless fictional spaces, and how can the device be situated in film history?",
      "fr": "Comment action parallèle et signal visuel de communication relient-ils deux espaces fictifs sans danger, et comment situer ce procédé dans l’histoire du cinéma ?",
      "pt": "Como podem ação paralela e um sinal visual de comunicação ligar dois espaços fictícios inofensivos e situar o recurso na história do cinema?"
    },
    "reference": {
      "nb": "En felles hverdagsoppgave gir vekslende bilder en forståelig tidsramme. Et synlig kommunikasjonssignal kan forbinde rommene, mens sammenligning med tidligere internasjonale eksempler forklarer grepet som en historisk utvikling.",
      "en": "A shared everyday task gives alternating images an intelligible timeframe. A visible communication cue can connect the spaces, while comparison with earlier international examples explains the device as a historical development.",
      "fr": "Une tâche quotidienne commune donne aux plans alternés un cadre temporel lisible. Un signal de communication visible relie les espaces, tandis que la comparaison internationale inscrit le procédé dans une évolution historique.",
      "pt": "Uma tarefa quotidiana comum dá aos planos alternados um quadro temporal legível. Um sinal de comunicação visível liga espaços, enquanto a comparação internacional situa o recurso numa evolução histórica."
    },
    "consequences": {
      "villa-parallel/random": {
        "nb": "Tilfeldig veksling ville gjøre det vanskelig å forstå at aktivitetene inngår i en felles oppgave.",
        "en": "Random alternation would obscure that the activities belong to a shared task.",
        "fr": "Une alternance aléatoire masquerait le fait que les activités relèvent d’une tâche commune.",
        "pt": "Uma alternância aleatória ocultaria que as atividades fazem parte de uma tarefa comum."
      },
      "villa-parallel/one": {
        "nb": "Uten en felles tidsramme kan bildene oppleves som separate episoder fremfor samtidige handlinger.",
        "en": "Without a shared timeframe, the images may feel like separate episodes rather than simultaneous actions.",
        "fr": "Sans cadre temporel commun, les images risquent de paraître comme des épisodes séparés plutôt que des actions simultanées.",
        "pt": "Sem um quadro temporal comum, as imagens podem parecer episódios separados em vez de ações simultâneas."
      },
      "villa-communication/audio": {
        "nb": "En antakelse om innspilt telefondialog ville tilskrive stumfilmen et udokumentert lydspor i stedet for å analysere den visuelle kommunikasjonen.",
        "en": "Assuming recorded telephone dialogue would attribute an undocumented soundtrack to the silent film instead of analyzing visual communication.",
        "fr": "Supposer un dialogue téléphonique enregistré attribuerait un son non documenté au film muet au lieu d’analyser la communication visuelle.",
        "pt": "Supor diálogo telefónico gravado atribuiria som não documentado ao filme mudo em vez de analisar comunicação visual."
      },
      "villa-communication/ignore": {
        "nb": "Hvis kommunikasjonsmotivet bare blir dekor, mister øvelsen forbindelsen mellom et synlig signal og reaksjonen i det andre rommet.",
        "en": "If the communication motif becomes mere decoration, the exercise loses the connection between a visible cue and the response in the other space.",
        "fr": "Si le motif de communication devient décoratif, l’exercice perd le lien entre signal visible et réaction dans l’autre espace.",
        "pt": "Se o motivo de comunicação se tornar mera decoração, o exercício perde a ligação entre sinal visível e resposta no outro espaço."
      },
      "villa-history/inventor": {
        "nb": "Å tilskrive all kryssklipping til én regissør ville skjule andre filmskaperes samtidige og tidligere bidrag.",
        "en": "Attributing all crosscutting to one director would conceal earlier and contemporary contributions by other filmmakers.",
        "fr": "Attribuer tout le montage alterné à un réalisateur masquerait les contributions antérieures et contemporaines d’autres cinéastes.",
        "pt": "Atribuir toda a montagem alternada a um realizador ocultaria contribuições anteriores e contemporâneas de outros cineastas."
      },
      "villa-history/ignore": {
        "nb": "Uten internasjonal og industriell kontekst blir det vanskelig å forklare hvorfor fortellermåten kunne spre seg og endres.",
        "en": "Without international and industrial context, it becomes harder to explain why the narrative method could spread and evolve.",
        "fr": "Sans contexte international et industriel, il devient difficile d’expliquer la diffusion et l’évolution du procédé narratif.",
        "pt": "Sem contexto internacional e industrial, torna-se difícil explicar a difusão e evolução do recurso narrativo."
      }
    }
  },
  "scenario_the_story_of_the_kelly_gang_1906": {
    "reflection": {
      "nb": "Hvordan kan sammenhengende programdeler, levende visning og åpenhet om manglende materiale belyse tidlig langfilmproduksjon?",
      "en": "How can connected program sections, live exhibition and transparency about missing material illuminate early feature production?",
      "fr": "Comment parties de programme liées, projection vivante et transparence sur les lacunes éclairent-elles la production des premiers longs métrages ?",
      "pt": "Como podem partes ligadas do programa, exibição ao vivo e transparência sobre lacunas esclarecer a produção das primeiras longas-metragens?"
    },
    "reference": {
      "nb": "Planlegg en egen ufarlig fortelling med tydelige overganger mellom programdelene. Skill det fotograferte verket fra den levende presentasjonen, og beskriv bevart materiale uten å fylle arkivets hull med umerkede antakelser.",
      "en": "Plan an original harmless story with clear transitions between program sections. Distinguish the photographed work from live presentation and describe surviving material without filling archival gaps with unlabeled assumptions.",
      "fr": "Planifiez un récit original sans danger avec des transitions claires entre les parties. Distinguez l’œuvre photographiée de la présentation vivante et décrivez les éléments conservés sans combler les lacunes par des hypothèses non signalées.",
      "pt": "Planeie uma narrativa original inofensiva com transições claras entre partes. Distinga a obra fotografada da apresentação ao vivo e descreva materiais preservados sem preencher lacunas com hipóteses não identificadas."
    },
    "consequences": {
      "kelly-reels/short": {
        "nb": "En løsrevet attraksjon gir lite grunnlag for å undersøke hvordan et lengre program opprettholder fortellingsmessig sammenheng.",
        "en": "A detached attraction offers little basis for studying how a longer program maintains narrative coherence.",
        "fr": "Une attraction isolée offre peu de moyens d’étudier la cohérence narrative d’un programme plus long.",
        "pt": "Uma atração isolada oferece pouca base para estudar a coerência narrativa de um programa mais longo."
      },
      "kelly-reels/exact": {
        "nb": "En oppdiktet rullplan ville skjule forskjellen mellom en moderne planleggingsøvelse og den dokumenterte historiske inndelingen.",
        "en": "An invented reel plan would obscure the difference between a modern planning exercise and the documented historical division.",
        "fr": "Un plan de bobines inventé masquerait la différence entre exercice moderne et découpage historique documenté.",
        "pt": "Um plano de bobinas inventado ocultaria a diferença entre exercício moderno e divisão histórica documentada."
      },
      "kelly-exhibition/sync": {
        "nb": "Å omtale levende fortelling som innspilt lyd ville gi et misvisende bilde av forholdet mellom filmen og den lokale fremføringen.",
        "en": "Calling live narration recorded sound would misrepresent the relationship between the film and the local performance.",
        "fr": "Présenter la narration vivante comme son enregistré déformerait le rapport entre film et présentation locale.",
        "pt": "Apresentar a narração ao vivo como som gravado deturparia a relação entre filme e apresentação local."
      },
      "kelly-exhibition/ignore": {
        "nb": "Å se bort fra visningsvilkårene ville utelate en del av hvordan et tidlig langfilmprogram kunne bli formidlet til publikum.",
        "en": "Ignoring exhibition conditions would omit part of how an early feature program could be presented to audiences.",
        "fr": "Ignorer les conditions de projection omettrait une partie de la manière dont un programme long était présenté au public.",
        "pt": "Ignorar condições de exibição omitiria parte da forma como um programa longo era apresentado ao público."
      },
      "kelly-fragments/complete": {
        "nb": "Hvis fragmentene merkes som komplette, kan publikum feilaktig tro at alle originalens scener og overganger kan analyseres direkte.",
        "en": "If fragments are labeled complete, viewers may wrongly believe that every original scene and transition can be directly analyzed.",
        "fr": "Présenter les fragments comme complets laisserait croire à tort que toutes les scènes et transitions originales sont directement analysables.",
        "pt": "Identificar fragmentos como completos faria crer erradamente que todas as cenas e transições originais são diretamente analisáveis."
      },
      "kelly-fragments/invent": {
        "nb": "Umerkede gjetninger ville gjøre det vanskelig å skille hva arkivet faktisk bevarer fra hva en senere historiker forestiller seg.",
        "en": "Unlabeled guesses would obscure the distinction between what the archive preserves and what a later historian imagines.",
        "fr": "Des conjectures non signalées brouilleraient la distinction entre ce que les archives conservent et ce qu’un historien imagine.",
        "pt": "Conjeturas não identificadas confundiriam a distinção entre o que o arquivo preserva e o que um historiador imagina."
      }
    }
  },
  "scenario_queen_elizabeth_1912": {
    "reflection": {
      "nb": "Hvordan kan kostymets uttrykk, distribusjonens rolle og kildekritikk rundt bevarte kopier forklare stjernefilmens prestisje?",
      "en": "How can costume expression, distribution and critical study of surviving copies explain the prestige of the star film?",
      "fr": "Comment expression du costume, distribution et étude critique des copies conservées expliquent-elles le prestige du film de vedette ?",
      "pt": "Como podem expressão do figurino, distribuição e estudo crítico das cópias preservadas explicar o prestígio do filme de estrela?"
    },
    "reference": {
      "nb": "Kostymeskisser og utsnitt kan gi skuespillerprestasjonen en tydelig visuell ramme. Skill produksjonsarbeidet fra territorielle distribusjonsrettigheter, og knytt oppgitte spilletider og krediteringer til den konkrete kopien som undersøkes.",
      "en": "Costume sketches and framing can give the performance a clear visual framework. Separate production from territorial distribution rights, and relate reported runtimes and credits to the specific copy being examined.",
      "fr": "Les esquisses de costumes et le cadrage donnent au jeu un cadre visuel clair. Distinguez production et droits territoriaux de distribution, puis rattachez durées et crédits à la copie étudiée.",
      "pt": "Esboços de figurino e enquadramento dão à interpretação um quadro visual claro. Distinga produção e direitos territoriais de distribuição e associe durações e créditos à cópia estudada."
    },
    "consequences": {
      "queen-costume/neutral": {
        "nb": "Å ignorere kostymet ville gjøre det vanskeligere å undersøke hvordan silhuett, stoff og utsnitt kan understøtte en stjerneprestasjon.",
        "en": "Ignoring costume would make it harder to examine how silhouette, fabric and framing can support a star performance.",
        "fr": "Ignorer le costume compliquerait l’étude de la silhouette, du tissu et du cadrage dans la mise en valeur d’une vedette.",
        "pt": "Ignorar o figurino dificultaria estudar como silhueta, tecido e enquadramento valorizam uma interpretação de estrela."
      },
      "queen-costume/copy": {
        "nb": "Å merke en ny skisse som autentisk ville gi en moderne designøvelse en uriktig historisk kreditering.",
        "en": "Labeling a new sketch authentic would give a modern design exercise a false historical attribution.",
        "fr": "Présenter une nouvelle esquisse comme authentique attribuerait faussement un exercice moderne à un créateur historique.",
        "pt": "Identificar um novo esboço como autêntico daria a um exercício moderno uma atribuição histórica falsa."
      },
      "queen-rights/same": {
        "nb": "En rettighetskjøper kan påvirke filmens marked uten å ha utført den opprinnelige produksjonens kreative og tekniske arbeid.",
        "en": "A rights buyer can influence a film’s market without having performed the original production’s creative and technical work.",
        "fr": "Un acquéreur de droits peut influencer le marché du film sans avoir réalisé le travail créatif et technique de la production originale.",
        "pt": "Um comprador de direitos pode influenciar o mercado do filme sem ter realizado o trabalho criativo e técnico da produção original."
      },
      "queen-rights/ignore": {
        "nb": "Uten territorielle rettigheter blir det vanskeligere å forstå hvordan samme produksjon kunne få forskjellige økonomiske vilkår i ulike markeder.",
        "en": "Without territorial rights, it is harder to understand how the same production could face different economic conditions across markets.",
        "fr": "Sans les droits territoriaux, il devient difficile de comprendre les conditions économiques différentes d’une même production selon les marchés.",
        "pt": "Sem direitos territoriais, torna-se difícil compreender como a mesma produção poderia ter condições económicas distintas em diferentes mercados."
      },
      "queen-prints/force": {
        "nb": "Én universell varighet ville skjule mulige forskjeller mellom bevarte kopier og katalogenes målegrunnlag.",
        "en": "One universal runtime would conceal possible differences between surviving copies and catalogue measurement conventions.",
        "fr": "Une durée universelle masquerait les différences possibles entre copies conservées et conventions de mesure des catalogues.",
        "pt": "Uma duração universal ocultaria diferenças possíveis entre cópias preservadas e convenções de medição dos catálogos."
      },
      "queen-prints/average": {
        "nb": "Et gjennomsnitt av sprikende spilletider skaper et nytt tall, men dokumenterer ikke varigheten til noen bestemt historisk kopi.",
        "en": "Averaging divergent runtimes creates a new number but does not document the duration of any specific historical copy.",
        "fr": "La moyenne de durées divergentes crée un nouveau chiffre sans documenter la durée d’une copie historique précise.",
        "pt": "Calcular a média de durações divergentes cria um novo número sem documentar a duração de qualquer cópia histórica específica."
      }
    }
  },
  "scenario_traffic_in_souls_1913": {
    "reflection": {
      "nb": "Hvordan kan økonomiske antakelser, tydelige selskapsroller og kritisk lesning av reklame gi et realistisk bilde av langfilmproduksjon?",
      "en": "How can economic assumptions, clear company roles and critical reading of publicity yield a realistic picture of feature production?",
      "fr": "Comment hypothèses économiques, rôles des sociétés et lecture critique de la publicité éclairent-ils la production de longs métrages ?",
      "pt": "Como podem hipóteses económicas, funções empresariais e leitura crítica da publicidade esclarecer a produção de longas-metragens?"
    },
    "reference": {
      "nb": "Et hypotetisk budsjett bør knytte kostnader til visningsavtaler og publikumsrisiko. Skill produsent, distributør og rettighetshaver, og undersøk reklamens påstander uavhengig av filmens fiktive fortelling.",
      "en": "A hypothetical budget should connect costs to exhibition agreements and audience risk. Distinguish producer, distributor and rights holder, and investigate publicity claims independently of the fictional narrative.",
      "fr": "Un budget hypothétique relie coûts, accords de projection et risque de fréquentation. Distinguez producteur, distributeur et titulaire des droits, et examinez les affirmations publicitaires indépendamment du récit fictif.",
      "pt": "Um orçamento hipotético liga custos, acordos de exibição e risco de público. Distinga produtor, distribuidor e titular dos direitos, e examine afirmações publicitárias independentemente da narrativa ficcional."
    },
    "consequences": {
      "traffic-economics/guarantee": {
        "nb": "Lengre spilletid kan gi nye inntektsmuligheter, men øker ikke nødvendigvis etterspørselen eller dekker produksjonskostnadene.",
        "en": "Longer runtime may create new revenue opportunities but does not necessarily increase demand or cover production costs.",
        "fr": "Une durée accrue peut ouvrir de nouvelles recettes sans garantir la demande ni couvrir les coûts de production.",
        "pt": "Uma duração maior pode abrir novas receitas sem garantir procura nem cobrir custos de produção."
      },
      "traffic-economics/cost": {
        "nb": "Uten visningsavtaler mangler budsjettet en forbindelse mellom produksjonsutgiftene og muligheten til å tjene dem inn.",
        "en": "Without exhibition agreements, the budget lacks a link between production expenditure and opportunities to recover it.",
        "fr": "Sans accords de projection, le budget ne relie pas dépenses de production et possibilités de les récupérer.",
        "pt": "Sem acordos de exibição, o orçamento não liga despesas de produção às possibilidades de as recuperar."
      },
      "traffic-roles/merge": {
        "nb": "En samlet selskapskreditering ville skjule hvem som finansierte, produserte, distribuerte eller registrerte rettigheter.",
        "en": "A merged company credit would obscure who financed, produced, distributed or registered rights.",
        "fr": "Un crédit fusionné masquerait qui finance, produit, distribue ou enregistre les droits.",
        "pt": "Um crédito fundido ocultaria quem financia, produz, distribui ou regista direitos."
      },
      "traffic-roles/infer": {
        "nb": "En opphavsrettsregistrering viser et juridisk krav, men gir ikke alene en fullstendig oversikt over produksjonsarbeidet.",
        "en": "A copyright registration records a legal claim but does not alone provide a complete account of production work.",
        "fr": "Un enregistrement de droits établit une revendication juridique, non un relevé complet du travail de production.",
        "pt": "Um registo de direitos documenta uma reivindicação jurídica, não um relato completo do trabalho de produção."
      },
      "traffic-publicity/endorsement": {
        "nb": "En annonsert godkjenning kan påvirke publikums tillit, men må etterprøves før den tilskrives institusjonen.",
        "en": "An advertised endorsement may influence audience trust but requires verification before attribution to the institution.",
        "fr": "Un soutien annoncé peut influencer la confiance du public mais doit être vérifié avant d’être attribué à l’institution.",
        "pt": "Um apoio anunciado pode influenciar a confiança do público mas deve ser verificado antes de ser atribuído à instituição."
      },
      "traffic-publicity/documentary": {
        "nb": "Virkelige gater kan gi melodramaet troverdighet, men den iscenesatte handlingen dokumenterer ikke i seg selv sosiale forhold.",
        "en": "Real streets can lend credibility to melodrama, but staged action does not itself document social conditions.",
        "fr": "Des rues réelles peuvent crédibiliser le mélodrame, mais l’action mise en scène ne documente pas en soi les conditions sociales.",
        "pt": "Ruas reais podem dar credibilidade ao melodrama, mas a ação encenada não documenta por si as condições sociais."
      }
    }
  },
  "scenario_fantomas_1913": {
    "reflection": {
      "nb": "Hvordan kan gjennomgående figurer, presise adaptasjonskrediteringer og tydelig versjonsmerking gjøre en filmserie forståelig som både helhet og enkeltverk?",
      "en": "How can recurring characters, accurate adaptation credits and clear version labels make a film series intelligible as both a whole and individual works?",
      "fr": "Comment personnages récurrents, crédits d’adaptation précis et identification des versions rendent-ils une série lisible comme ensemble et œuvres distinctes ?",
      "pt": "Como podem personagens recorrentes, créditos de adaptação rigorosos e identificação de versões tornar uma série legível como conjunto e obras distintas?"
    },
    "reference": {
      "nb": "Bevar gjenkjennelige relasjoner mellom filmene samtidig som hver del får en egen dramatisk form. Dokumenter litterært opphav og filmadaptasjon, og skill den enkelte filmens varighet fra et samlet visningsprogram.",
      "en": "Maintain recognizable relationships across films while giving each installment a distinct dramatic form. Document literary origins and adaptation, and distinguish individual runtimes from a combined exhibition programme.",
      "fr": "Conservez des relations reconnaissables tout en donnant à chaque film une forme dramatique propre. Documentez origines littéraires et adaptation, puis distinguez les durées individuelles du programme complet.",
      "pt": "Mantenha relações reconhecíveis dando a cada filme forma dramática própria. Documente origem literária e adaptação, e distinga durações individuais do programa completo."
    },
    "consequences": {
      "fantomas-cycle/reset": {
        "nb": "Å nullstille relasjonene ville svekke publikums mulighet til å følge utviklingen av de tilbakevendende figurene.",
        "en": "Resetting relationships would weaken the audience’s ability to follow the development of recurring characters.",
        "fr": "Réinitialiser les relations affaiblirait la capacité du public à suivre l’évolution des personnages récurrents.",
        "pt": "Reiniciar as relações reduziria a capacidade do público de acompanhar a evolução das personagens recorrentes."
      },
      "fantomas-cycle/template": {
        "nb": "En senere TV-formel kan være nyttig som sammenligning, men kan skjule de tidlige enkeltfilmenes selvstendige form.",
        "en": "A later television formula may be useful for comparison but can conceal the early films’ independent form.",
        "fr": "Une formule télévisuelle ultérieure peut servir de comparaison mais masquer l’autonomie formelle des premiers films.",
        "pt": "Uma fórmula televisiva posterior pode servir de comparação mas ocultar a forma autónoma dos primeiros filmes."
      },
      "fantomas-adaptation/erase": {
        "nb": "Uten kildeforfatterne blir det vanskelig å undersøke hvilke figurer og fortellergrep adaptasjonen overtar eller endrer.",
        "en": "Without the source authors, it becomes harder to examine which characters and narrative devices the adaptation inherits or changes.",
        "fr": "Sans les auteurs des sources, il devient difficile d’étudier quels personnages et procédés l’adaptation reprend ou transforme.",
        "pt": "Sem os autores das fontes, torna-se difícil estudar quais personagens e recursos a adaptação retoma ou transforma."
      },
      "fantomas-adaptation/invent": {
        "nb": "Én samlet skaperkreditering ville skjule forskjellen mellom litterær utvikling, filmregi og selskapets produksjonsarbeid.",
        "en": "A single creator credit would obscure the distinction between literary development, direction and company production work.",
        "fr": "Un crédit de créateur unique masquerait les différences entre création littéraire, réalisation et travail de la société.",
        "pt": "Um crédito de criador único ocultaria as diferenças entre criação literária, realização e trabalho da empresa."
      },
      "fantomas-programme/universal": {
        "nb": "Å gi hver film hele programmets varighet ville forvrenge sammenligningen av de enkelte fortellingsdelene.",
        "en": "Assigning the entire programme runtime to each film would distort comparisons between individual installments.",
        "fr": "Attribuer à chaque film la durée du programme entier fausserait la comparaison des différentes parties.",
        "pt": "Atribuir a cada filme a duração do programa inteiro distorceria a comparação das partes individuais."
      },
      "fantomas-programme/sound": {
        "nb": "Moderne akkompagnement kan endre opplevd rytme, men å kalle det originallyd ville plassere et senere visningsvalg i feil tidsperiode.",
        "en": "Modern accompaniment can change perceived rhythm, but calling it original sound would place a later exhibition choice in the wrong period.",
        "fr": "Un accompagnement moderne peut modifier le rythme perçu, mais le qualifier de son original attribuerait un choix ultérieur à la mauvaise époque.",
        "pt": "Acompanhamento moderno pode alterar o ritmo percebido, mas chamá-lo som original colocaria uma escolha posterior na época errada."
      }
    }
  },
  "scenario_cabiria_1914": {
    "reflection": {
      "nb": "Hvordan kan kamerabevegelse, samarbeid mellom fagavdelinger og kritisk skille mellom utgaver forklare filmens visuelle skala?",
      "en": "How can camera movement, departmental collaboration and critical distinction between editions explain the film’s visual scale?",
      "fr": "Comment mouvement de caméra, collaboration des départements et distinction critique des éditions éclairent-ils l’ampleur visuelle du film ?",
      "pt": "Como podem movimento de câmara, colaboração entre departamentos e distinção crítica de edições esclarecer a escala visual do filme?"
    },
    "reference": {
      "nb": "En trygg miniatyrøvelse kan vise hvordan bevegelse avdekker dybde og gjør dekorens skala lesbar. Dokumenter fagavdelingenes bidrag, og skill restaurerte stumfilmversjoner fra senere lydutgaver før du sammenligner uttrykk.",
      "en": "A safe miniature exercise can reveal how movement exposes depth and makes set scale legible. Document departmental contributions and distinguish restored silent editions from later sound versions before comparing their expression.",
      "fr": "Un exercice sûr sur maquette montre comment le mouvement révèle la profondeur et l’échelle du décor. Documentez les contributions des départements et distinguez éditions muettes restaurées et versions sonores ultérieures avant de comparer leurs effets.",
      "pt": "Um exercício seguro com miniatura mostra como o movimento revela profundidade e escala do cenário. Documente contributos dos departamentos e distinga edições mudas restauradas de versões sonoras posteriores antes de comparar efeitos."
    },
    "consequences": {
      "cabiria-space/size": {
        "nb": "Store dekorasjoner kan gi imponerende bilder, men uten tydelig komposisjon kan størrelsen gjøre handlingen vanskeligere å lese.",
        "en": "Large sets can produce impressive images, but without clear composition their size may make the action harder to read.",
        "fr": "De grands décors peuvent impressionner, mais sans composition claire leur taille peut rendre l’action moins lisible.",
        "pt": "Cenários grandes podem impressionar, mas sem composição clara a escala pode dificultar a leitura da ação."
      },
      "cabiria-space/invent": {
        "nb": "En påstand om oppfinnelsen av all kamerabevegelse ville overskygge det konkrete samspillet mellom rom og bevegelig utsnitt.",
        "en": "A claim to have invented all camera movement would overshadow the specific interaction between space and moving framing.",
        "fr": "Une revendication d’invention de tout mouvement de caméra masquerait l’interaction précise entre espace et cadre mobile.",
        "pt": "Uma reivindicação de invenção de todo movimento de câmara ocultaria a interação específica entre espaço e enquadramento móvel."
      },
      "cabiria-team/single": {
        "nb": "Å kreditere bare regissøren ville gjøre scenografi, fotografering og effektarbeid mindre synlige som selvstendige fagbidrag.",
        "en": "Crediting only the director would make set design, cinematography and effects less visible as distinct craft contributions.",
        "fr": "Créditer uniquement le réalisateur rendrait moins visibles décors, image et effets comme contributions distinctes.",
        "pt": "Creditar apenas o realizador tornaria menos visíveis cenografia, fotografia e efeitos como contributos distintos."
      },
      "cabiria-team/guess": {
        "nb": "Udokumenterte rollefordelinger kan føre til at tekniske prestasjoner blir tilskrevet feil personer.",
        "en": "Undocumented role assignments can result in technical achievements being attributed to the wrong people.",
        "fr": "Des rôles attribués sans documentation risquent d’associer les réalisations techniques aux mauvaises personnes.",
        "pt": "Atribuições de funções sem documentação podem associar realizações técnicas às pessoas erradas."
      },
      "cabiria-editions/collapse": {
        "nb": "Å slå sammen utgavene ville skjule hvilke endringer som tilhører senere lydproduksjon og hvilke som knyttes til stumfilmen.",
        "en": "Merging the editions would obscure which changes belong to later sound production and which relate to the silent film.",
        "fr": "Fusionner les éditions masquerait les changements relevant de la production sonore ultérieure ou du film muet.",
        "pt": "Fundir as edições ocultaria quais alterações pertencem à produção sonora posterior ou ao filme mudo."
      },
      "cabiria-editions/sync": {
        "nb": "Et levende musikkprogram kan forme visningsopplevelsen, men er ikke bevis på at lyden var synkront registrert på filmen.",
        "en": "Live music can shape the exhibition experience but is not evidence that sound was synchronously recorded on the film.",
        "fr": "La musique jouée en direct façonne la projection mais ne prouve pas un enregistrement sonore synchrone sur le film.",
        "pt": "Música ao vivo molda a exibição mas não prova gravação sonora síncrona no filme."
      }
    }
  },
  "scenario_afgrunden_1910": {
    "reflection": {
      "nb": "Hvordan kan subtile gester, konsentrert ressursbruk og presis bevaringshistorie belyse Asta Nielsens filmiske uttrykk og stjernekarriere?",
      "en": "How can subtle gestures, focused resources and precise preservation history illuminate Asta Nielsen’s cinematic expression and star career?",
      "fr": "Comment gestes subtils, ressources ciblées et histoire précise de la conservation éclairent-ils le jeu filmique et la carrière d’Asta Nielsen ?",
      "pt": "Como podem gestos subtis, recursos concentrados e história rigorosa da preservação esclarecer a expressão cinematográfica e carreira de Asta Nielsen?"
    },
    "reference": {
      "nb": "Prøv små variasjoner i kroppsspråk mot ulike utsnitt og prioriter tid til skuespillerarbeidet i en realistisk plan. Skill deretter den bevarte versjonens materiale fra den historiske mottakelsen av Nielsen som stjerne.",
      "en": "Test small variations in body language against different framings and prioritize performance time in a realistic plan. Then distinguish the surviving version’s material from Nielsen’s historical reception as a star.",
      "fr": "Testez de petites variations corporelles dans différents cadres et privilégiez le temps de jeu dans un plan réaliste. Distinguez ensuite les matériaux conservés de la réception historique de Nielsen comme vedette.",
      "pt": "Teste pequenas variações corporais em enquadramentos distintos e privilegie tempo de interpretação num plano realista. Distinga depois o material preservado da receção histórica de Nielsen como estrela."
    },
    "consequences": {
      "afgrunden-performance/exaggerate": {
        "nb": "Den samme overdrevne gesten for alle følelser ville gjøre nyansene i skuespillerens uttrykk mindre lesbare.",
        "en": "Using the same exaggerated gesture for every emotion would make nuances in the performer’s expression less legible.",
        "fr": "Employer le même geste exagéré pour chaque émotion rendrait moins lisibles les nuances du jeu.",
        "pt": "Usar o mesmo gesto exagerado para todas as emoções tornaria menos legíveis as nuances da interpretação."
      },
      "afgrunden-performance/ignore": {
        "nb": "Kamerastandpunkter valgt uten hensyn til skuespilleren kan skjule små bevegelser som er viktige for scenens følelsesmessige utvikling.",
        "en": "Camera positions chosen without regard to the performer may conceal small movements important to the scene’s emotional development.",
        "fr": "Des positions de caméra ignorant le jeu peuvent masquer de petits mouvements essentiels à l’évolution émotionnelle de la scène.",
        "pt": "Posições de câmara escolhidas sem considerar a interpretação podem ocultar pequenos movimentos essenciais à evolução emocional da cena."
      },
      "afgrunden-resources/scale": {
        "nb": "Dekor uten fortellingsfunksjon ville binde ressurser som ellers kunne brukes til prøver, spill og valg av opptakssteder.",
        "en": "Sets without narrative function would consume resources otherwise available for rehearsals, performance and location choices.",
        "fr": "Des décors sans fonction narrative mobiliseraient des ressources disponibles pour répétitions, jeu et choix des lieux.",
        "pt": "Cenários sem função narrativa consumiriam recursos disponíveis para ensaios, interpretação e escolha de locais."
      },
      "afgrunden-resources/copy": {
        "nb": "Å presentere en ny opptaksplan som historisk logg ville gi hypotetiske ressursvalg et uriktig dokumentarisk grunnlag.",
        "en": "Presenting a new shooting plan as a historical log would give hypothetical resource choices a false documentary basis.",
        "fr": "Présenter un nouveau plan de tournage comme registre historique donnerait aux choix hypothétiques un faux fondement documentaire.",
        "pt": "Apresentar um novo plano de rodagem como registo histórico daria às escolhas hipotéticas uma falsa base documental."
      },
      "afgrunden-preservation/untouched": {
        "nb": "Å kalle en digital visning urørt ville skjule bevaringsinngrep og materialets dokumenterte begrensninger.",
        "en": "Calling a digital presentation untouched would obscure preservation interventions and the material’s documented limitations.",
        "fr": "Qualifier une présentation numérique d’intacte masquerait les interventions de conservation et les limites documentées du matériau.",
        "pt": "Chamar intacta a uma apresentação digital ocultaria intervenções de preservação e limitações documentadas do material."
      },
      "afgrunden-preservation/first": {
        "nb": "En absolutt oppfinnerpåstand ville redusere en sammensatt skuespillerhistorie til én stjernes suksess.",
        "en": "An absolute invention claim would reduce a complex history of screen acting to one star’s success.",
        "fr": "Une revendication absolue d’invention réduirait une histoire complexe du jeu filmique au succès d’une vedette.",
        "pt": "Uma reivindicação absoluta de invenção reduziria uma história complexa da interpretação cinematográfica ao sucesso de uma estrela."
      }
    }
  },
  "scenario_atlantis_1913": {
    "reflection": {
      "nb": "Hvordan kan adaptasjonsarbeid, vurdering av visuell skala og dokumentasjon av ulike avslutninger belyse en eksportrettet langfilm?",
      "en": "How can adaptation, assessment of visual scale and documentation of different endings illuminate an export-oriented feature?",
      "fr": "Comment adaptation, évaluation de l’ampleur visuelle et documentation des fins différentes éclairent-elles un long métrage destiné à l’exportation ?",
      "pt": "Como podem adaptação, avaliação da escala visual e documentação de finais distintos esclarecer uma longa-metragem orientada para exportação?"
    },
    "reference": {
      "nb": "Kartlegg romanens og filmens ulike kreative bidrag, og sammenlign en enkel tegneøvelse med en trygg miniatyr for å vurdere fortellerverdien av skala. Behandle markedsavslutninger og senere visningsmusikk som separate dokumenterte valg.",
      "en": "Map the novel’s and film’s distinct creative contributions and compare a simple drawing exercise with a safe miniature to assess the narrative value of scale. Treat market-specific endings and later exhibition music as separate documented choices.",
      "fr": "Recensez les contributions distinctes du roman et du film, puis comparez un dessin simple à une maquette sûre pour évaluer la valeur narrative de l’échelle. Traitez fins destinées aux marchés et musique ultérieure comme choix documentés distincts.",
      "pt": "Identifique contributos distintos do romance e do filme e compare um desenho simples com uma miniatura segura para avaliar o valor narrativo da escala. Trate finais destinados a mercados e música posterior como escolhas documentadas distintas."
    },
    "consequences": {
      "atlantis-adaptation/collapse": {
        "nb": "Å kreditere bare studioet ville gjøre det vanskeligere å undersøke hvordan romanen ble omformet gjennom manus og regi.",
        "en": "Crediting only the studio would make it harder to examine how the novel was transformed through writing and direction.",
        "fr": "Créditer uniquement le studio compliquerait l’étude de la transformation du roman par scénario et réalisation.",
        "pt": "Creditar apenas o estúdio dificultaria estudar como o romance foi transformado por argumento e realização."
      },
      "atlantis-adaptation/literal": {
        "nb": "Å anta direkte samsvar mellom alle bilder og romanen ville skjule adaptasjonens valg av perspektiv, utelatelser og visuell form.",
        "en": "Assuming direct correspondence between every image and the novel would obscure adaptation choices of perspective, omission and visual form.",
        "fr": "Supposer une correspondance directe entre chaque image et le roman masquerait les choix de perspective, d’omission et de forme visuelle.",
        "pt": "Supor correspondência direta entre cada imagem e o romance ocultaria escolhas de perspetiva, omissão e forma visual."
      },
      "atlantis-scale/unlimited": {
        "nb": "Større skala kan gi nye visuelle muligheter, men kan også øke kostnader uten å gjøre fortellingen mer engasjerende.",
        "en": "Greater scale can offer new visual possibilities but may increase costs without making the narrative more engaging.",
        "fr": "Une plus grande échelle ouvre des possibilités visuelles mais peut augmenter les coûts sans rendre le récit plus captivant.",
        "pt": "Uma escala maior abre possibilidades visuais mas pode aumentar custos sem tornar a narrativa mais envolvente."
      },
      "atlantis-scale/invent": {
        "nb": "Å tilskrive historisk produksjon en teknikk fra en moderne øvelse ville forveksle en pedagogisk modell med produksjonsbelegg.",
        "en": "Attributing a modern exercise technique to historical production would confuse a pedagogical model with production evidence.",
        "fr": "Attribuer une technique d’exercice moderne à la production historique confondrait modèle pédagogique et preuve de production.",
        "pt": "Atribuir uma técnica de exercício moderno à produção histórica confundiria modelo pedagógico com evidência de produção."
      },
      "atlantis-endings/universal": {
        "nb": "Én universell avslutning ville skjule dokumenterte forskjeller i hvordan fortellingen ble presentert for ulike markeder.",
        "en": "One universal ending would obscure documented differences in how the narrative was presented to different markets.",
        "fr": "Une fin universelle masquerait les différences documentées de présentation du récit selon les marchés.",
        "pt": "Um final universal ocultaria diferenças documentadas na apresentação da narrativa a mercados distintos."
      },
      "atlantis-endings/sound": {
        "nb": "Å kalle senere innspilt musikk originallyd ville gjøre den moderne arkivvisningens lydvalg til en feilaktig påstand om stumfilmproduksjonen.",
        "en": "Calling later recorded music original sound would turn the modern archival presentation’s audio choice into an inaccurate claim about silent-film production.",
        "fr": "Qualifier une musique enregistrée ultérieurement de son original transformerait le choix sonore de la présentation d’archives en affirmation inexacte sur la production muette.",
        "pt": "Chamar música gravada posteriormente de som original transformaria a escolha sonora da apresentação de arquivo numa afirmação incorreta sobre a produção muda."
      }
    }
  },
  "scenario_the_general_1926": {
    "reflection": {
      "nb": "Hvordan kan tydelig fysisk komikk, faglig samarbeid og musikalsk presentasjon understøtte den samme visuelle rytmen?",
      "en": "How can clear physical comedy, craft collaboration and musical presentation support the same visual rhythm?",
      "fr": "Comment comique physique lisible, collaboration technique et présentation musicale soutiennent-ils un même rythme visuel ?",
      "pt": "Como podem comédia física legível, colaboração técnica e apresentação musical apoiar o mesmo ritmo visual?"
    },
    "reference": {
      "nb": "En tegnet hverdagsvits kan gjøre årsak og virkning tydelig i ett rom. Samarbeid mellom regi og foto former rytmen, mens et musikkskjema kan belyse visningspraksisen uten å fastslå ett originallydspor.",
      "en": "A drawn everyday gag can clarify cause and effect within one space. Direction and cinematography shape rhythm, while a cue sheet illuminates exhibition practice without establishing a single original soundtrack.",
      "fr": "Un gag quotidien dessiné clarifie cause et effet dans un espace. Réalisation et photographie façonnent le rythme, tandis qu’une feuille musicale éclaire la projection sans établir une bande-son originale unique.",
      "pt": "Uma gag quotidiana desenhada clarifica causa e efeito num espaço. Realização e fotografia moldam o ritmo, enquanto uma folha musical esclarece a exibição sem estabelecer uma banda sonora original única."
    },
    "consequences": {
      "general-visual-comedy/random": {
        "nb": "Urelaterte nærbilder kan skjule forbindelsen mellom figurens bevegelse og gjenstandens reaksjon, slik at vitsen mister sin årsakssammenheng.",
        "en": "Unrelated close-ups can hide the link between the character’s movement and the object’s response, weakening the gag’s causality.",
        "fr": "Des gros plans sans rapport masquent le lien entre mouvement du personnage et réaction de l’objet, affaiblissant la causalité du gag.",
        "pt": "Grandes planos sem relação podem ocultar a ligação entre movimento da personagem e reação do objeto, enfraquecendo a causalidade da gag."
      },
      "general-visual-comedy/danger": {
        "nb": "Farlig gjenskaping tilfører risiko uten å være nødvendig for å undersøke komisk timing og romlig klarhet med tegninger.",
        "en": "Dangerous reenactment adds risk without being necessary to study comic timing and spatial clarity through drawings.",
        "fr": "Une reconstitution dangereuse ajoute des risques inutiles à l’étude dessinée du rythme comique et de la lisibilité spatiale.",
        "pt": "Uma recriação perigosa acrescenta risco desnecessário ao estudo desenhado do ritmo cómico e da clareza espacial."
      },
      "general-collaboration/solo": {
        "nb": "Å kreditere stjernen alene ville skjule hvordan foto, teknisk ledelse og samregi bidrar til den fysiske komikkens form.",
        "en": "Crediting the star alone would obscure how cinematography, technical direction and co-direction shape physical comedy.",
        "fr": "Créditer uniquement la vedette masquerait le rôle de la photographie, de la direction technique et de la coréalisation dans le comique physique.",
        "pt": "Creditar apenas a estrela ocultaria como fotografia, direção técnica e correalização moldam a comédia física."
      },
      "general-collaboration/guess": {
        "nb": "Oppdiktede ansvarsområder ville gjøre det vanskelig å skille dokumentert samarbeid fra antakelser om hvem som løste en bestemt oppgave.",
        "en": "Invented responsibilities would obscure the distinction between documented collaboration and assumptions about who solved a particular task.",
        "fr": "Des responsabilités inventées brouilleraient la distinction entre collaboration documentée et hypothèses sur l’auteur d’une tâche précise.",
        "pt": "Responsabilidades inventadas confundiriam colaboração documentada com hipóteses sobre quem resolveu determinada tarefa."
      },
      "general-cue-sheet/fixed": {
        "nb": "Et musikkskjema angir mulige musikalske overganger, men er ikke i seg selv et innspilt synkront lydspor.",
        "en": "A cue sheet indicates possible musical transitions but is not itself a recorded synchronized soundtrack.",
        "fr": "Une feuille musicale indique des transitions possibles mais n’est pas une bande sonore synchrone enregistrée.",
        "pt": "Uma folha musical indica transições possíveis mas não é uma banda sonora síncrona gravada."
      },
      "general-cue-sheet/all": {
        "nb": "Å anta identiske fremføringer ville skjule at lokale musikere og visningsvilkår kunne forme publikums opplevelse av komisk rytme.",
        "en": "Assuming identical performances would obscure how local musicians and exhibition conditions could shape the audience’s experience of comic rhythm.",
        "fr": "Supposer des interprétations identiques masquerait l’influence des musiciens locaux et des conditions de projection sur le rythme comique perçu.",
        "pt": "Supor interpretações idênticas ocultaria a influência dos músicos locais e das condições de exibição no ritmo cómico percebido."
      }
    }
  },
  "scenario_the_cheat_1915": {
    "reflection": {
      "nb": "Hvordan kan selektiv lyssetting undersøkes som håndverk samtidig som samarbeid og filmens rasialiserte fremstilling blir kritisk belyst?",
      "en": "How can selective lighting be studied as craft while collaboration and the film’s racialized representation are critically examined?",
      "fr": "Comment étudier l’éclairage sélectif comme savoir-faire tout en examinant collaboration et représentation racialisée du film ?",
      "pt": "Como estudar a iluminação seletiva como técnica examinando criticamente colaboração e representação racializada do filme?"
    },
    "reference": {
      "nb": "Bruk et nøytralt modellinteriør til å sammenligne hvordan skygger styrer blikket. Dokumenter de visuelle fagbidragene, og hold håndverksanalysen adskilt fra kritikken av stereotypier og senere versjonsendringer.",
      "en": "Use a neutral model interior to compare how shadows guide attention. Document visual craft contributions and distinguish craft analysis from criticism of stereotypes and later version changes.",
      "fr": "Comparez l’orientation du regard par les ombres dans une maquette d’intérieur neutre. Documentez les contributions visuelles et distinguez analyse technique, critique des stéréotypes et modifications ultérieures.",
      "pt": "Use uma miniatura de interior neutro para comparar como sombras orientam o olhar. Documente contributos visuais e distinga análise técnica, crítica de estereótipos e alterações posteriores."
    },
    "consequences": {
      "cheat-light/uniform": {
        "nb": "Ensartede toner kan gjøre alle detaljer synlige, men fjerner kontrasten som øvelsen bruker for å styre oppmerksomheten.",
        "en": "Uniform tones can reveal every detail but remove the contrast used to guide attention in the exercise.",
        "fr": "Des tons uniformes rendent visibles les détails mais suppriment le contraste qui guide l’attention dans l’exercice.",
        "pt": "Tons uniformes tornam detalhes visíveis mas eliminam o contraste que orienta a atenção no exercício."
      },
      "cheat-light/exact": {
        "nb": "En ny lysskisse kan forklare en virkning, men kan ikke dokumentere historiske lampeplasseringer uten uavhengig belegg.",
        "en": "A new lighting sketch can explain an effect but cannot document historical lamp positions without independent evidence.",
        "fr": "Un nouveau schéma lumineux explique un effet mais ne documente pas les positions historiques des lampes sans preuve indépendante.",
        "pt": "Um novo esquema de luz explica um efeito mas não documenta posições históricas das lâmpadas sem evidência independente."
      },
      "cheat-collaboration/solo": {
        "nb": "En enkelt regikreditering ville gjøre fotografens og scenografens arbeid med tonalitet og rom mindre synlig.",
        "en": "A sole director credit would obscure the cinematographer’s and designer’s work on tone and space.",
        "fr": "Un crédit unique de réalisation masquerait le travail de la photographie et des décors sur les tons et l’espace.",
        "pt": "Um crédito único de realização ocultaria o trabalho da fotografia e cenografia sobre tons e espaço."
      },
      "cheat-collaboration/distributor": {
        "nb": "Distribusjonsansvar forklarer hvordan filmen når publikum, men etablerer ikke i seg selv opphavet til studiobildenes utforming.",
        "en": "Distribution explains how a film reaches audiences but does not itself establish authorship of studio image design.",
        "fr": "La distribution explique l’accès au public mais n’établit pas en elle-même la paternité de la conception des images de studio.",
        "pt": "A distribuição explica o acesso ao público mas não estabelece por si a autoria da conceção das imagens de estúdio."
      },
      "cheat-context/neutral": {
        "nb": "En nøytral lesning av stereotypien ville videreføre filmens fordommer i stedet for å undersøke hvordan fremstillingen ble konstruert.",
        "en": "Treating the stereotype as neutral would perpetuate the film’s prejudice rather than examine how representation was constructed.",
        "fr": "Traiter le stéréotype comme neutre perpétuerait le préjugé au lieu d’étudier la construction de la représentation.",
        "pt": "Tratar o estereótipo como neutro perpetuaria o preconceito em vez de estudar a construção da representação."
      },
      "cheat-context/collapse": {
        "nb": "Å slå sammen utgavene ville skjule hvordan protester, endret figuridentitet og senere musikk påvirker tolkningen av det bevarte materialet.",
        "en": "Collapsing editions would obscure how protests, changed character identity and later music affect interpretation of the surviving material.",
        "fr": "Fusionner les éditions masquerait l’influence des protestations, du changement d’identité du personnage et de la musique ultérieure sur l’interprétation.",
        "pt": "Fundir edições ocultaria a influência dos protestos, da alteração da identidade da personagem e da música posterior na interpretação."
      }
    }
  },
  "scenario_the_gold_rush_1925": {
    "reflection": {
      "nb": "Hvordan kan samsvar mellom opptakssted og dekor, kreativ kontroll og versjonshistorie forklare filmens sammenhengende uttrykk?",
      "en": "How can matching locations and sets, creative control and version history explain the film’s coherent expression?",
      "fr": "Comment raccord entre lieux et décors, contrôle créatif et histoire des versions éclairent-ils la cohérence expressive du film ?",
      "pt": "Como podem correspondência entre locais e cenários, controlo criativo e história das versões explicar a coerência expressiva do filme?"
    },
    "reference": {
      "nb": "Sammenlign landskapstegning og miniatyr for å undersøke skala og utsnitt. Skill stjerneprodusentens kontroll fra fagteamets arbeid, og vurder hvordan endret klipp, musikk og fortellerstemme påvirker hver utgaves rytme.",
      "en": "Compare landscape drawing and miniature to study scale and framing. Distinguish the star-producer’s control from the craft team’s work, and assess how revised editing, music and narration affect each edition’s rhythm.",
      "fr": "Comparez dessin de paysage et maquette pour étudier échelle et cadre. Distinguez le contrôle de la vedette-productrice du travail technique et évaluez l’effet du montage, de la musique et de la narration sur chaque édition.",
      "pt": "Compare desenho de paisagem e miniatura para estudar escala e enquadramento. Distinga o controlo da estrela-produtora do trabalho técnico e avalie o efeito da montagem, música e narração em cada edição."
    },
    "consequences": {
      "goldrush-world/separate": {
        "nb": "Uten sammenheng i skala og utsnitt kan landskap og konstruert dekor oppleves som to ulike fiktive verdener.",
        "en": "Without consistent scale and framing, landscape and constructed set may feel like two separate fictional worlds.",
        "fr": "Sans cohérence d’échelle et de cadre, paysage et décor construit risquent de sembler appartenir à deux mondes fictifs distincts.",
        "pt": "Sem coerência de escala e enquadramento, paisagem e cenário construído podem parecer dois mundos fictícios distintos."
      },
      "goldrush-world/hazard": {
        "nb": "Farlige historiske forhold er ikke nødvendige for å sammenligne visuell kontinuitet; tegninger og modeller kan isolere samme estetiske spørsmål.",
        "en": "Dangerous historical conditions are unnecessary for comparing visual continuity; drawings and models can isolate the same aesthetic question.",
        "fr": "Des conditions historiques dangereuses ne sont pas nécessaires pour comparer la continuité visuelle ; dessins et maquettes isolent la même question esthétique.",
        "pt": "Condições históricas perigosas são desnecessárias para comparar continuidade visual; desenhos e miniaturas isolam a mesma questão estética."
      },
      "goldrush-independence/solo": {
        "nb": "En solokreditering ville skjule hvordan fotografi og scenografi omsetter den uavhengige produsentens ideer til bilder.",
        "en": "A solo credit would obscure how cinematography and set design translate the independent producer’s ideas into images.",
        "fr": "Un crédit solitaire masquerait la traduction des idées du producteur indépendant en images par la photographie et les décors.",
        "pt": "Um crédito individual ocultaria como fotografia e cenografia traduzem as ideias do produtor independente em imagens."
      },
      "goldrush-independence/studio": {
        "nb": "Å kalle distributøren eneste produsent ville forveksle filmens markedstilgang med dens kreative og organisatoriske tilblivelse.",
        "en": "Calling the distributor the sole producer would confuse market access with the film’s creative and organizational development.",
        "fr": "Présenter le distributeur comme seul producteur confondrait accès au marché et élaboration créative et organisationnelle du film.",
        "pt": "Chamar ao distribuidor único produtor confundiria acesso ao mercado com desenvolvimento criativo e organizacional do filme."
      },
      "goldrush-versions/original": {
        "nb": "Å føre den senere fortellerstemmen tilbake til 1925 ville fordreie stumfilmens opprinnelige presentasjonsform.",
        "en": "Attributing the later narration to 1925 would distort the silent film’s original mode of presentation.",
        "fr": "Attribuer la narration ultérieure à 1925 déformerait le mode de présentation original du film muet.",
        "pt": "Atribuir a narração posterior a 1925 deturparia a forma original de apresentação do filme mudo."
      },
      "goldrush-versions/identical": {
        "nb": "Å behandle utgavene som identiske ville gjøre det vanskelig å undersøke hvordan klippeendringer og ny musikk endrer komisk rytme.",
        "en": "Treating the editions as identical would hinder study of how editing changes and new music alter comic rhythm.",
        "fr": "Traiter les éditions comme identiques empêcherait d’étudier comment modifications du montage et nouvelle musique changent le rythme comique.",
        "pt": "Tratar as edições como idênticas dificultaria estudar como alterações da montagem e música nova mudam o ritmo cómico."
      }
    }
  },
  "scenario_it_1927": {
    "reflection": {
      "nb": "Hvordan kan skuespillerens handlekraft, visuelle valg og studioets markedsføring undersøkes uten å gjøre stjerneidentitet til en skjønnhetsrangering?",
      "en": "How can the character’s agency, visual choices and studio publicity be studied without reducing star identity to a beauty ranking?",
      "fr": "Comment étudier l’autonomie du personnage, les choix visuels et la publicité du studio sans réduire la vedette à un classement de beauté ?",
      "pt": "Como estudar a autonomia da personagem, escolhas visuais e publicidade do estúdio sem reduzir a estrela a uma classificação de beleza?"
    },
    "reference": {
      "nb": "Prøv gester, kostyme og utsnitt som gir figuren egne initiativer. Undersøk hvordan litterært konsept og studioets reklame former stjerneidentiteten, samtidig som ulike kreative krediteringer holdes synlige.",
      "en": "Test gestures, costume and framing that give the character initiative. Examine how literary concepts and studio publicity shape star identity while keeping distinct creative credits visible.",
      "fr": "Testez gestes, costumes et cadres qui donnent au personnage de l’initiative. Étudiez comment concept littéraire et publicité façonnent la vedette tout en conservant les crédits créatifs distincts.",
      "pt": "Teste gestos, figurino e enquadramento que dão iniciativa à personagem. Estude como conceito literário e publicidade moldam a estrela mantendo visíveis os créditos criativos distintos."
    },
    "consequences": {
      "it-performance/rating": {
        "nb": "En skjønnhetspoengsum ville redusere figurens handlekraft og skuespillerens timing til en vurdering av utseendet.",
        "en": "A beauty score would reduce the character’s agency and the performer’s timing to an assessment of appearance.",
        "fr": "Une note de beauté réduirait l’initiative du personnage et le rythme du jeu à une évaluation de l’apparence.",
        "pt": "Uma pontuação de beleza reduziria a iniciativa da personagem e o ritmo da interpretação a uma avaliação da aparência."
      },
      "it-performance/ignore": {
        "nb": "Hvis spill og utsnitt ignoreres, blir det vanskelig å undersøke hvordan konkrete visuelle handlinger gjør figuren gjenkjennelig.",
        "en": "Ignoring performance and framing makes it harder to study how specific visual actions make the character recognizable.",
        "fr": "Ignorer jeu et cadrage complique l’étude des actions visuelles qui rendent le personnage reconnaissable.",
        "pt": "Ignorar interpretação e enquadramento dificulta estudar como ações visuais tornam a personagem reconhecível."
      },
      "it-publicity/fiction": {
        "nb": "Å behandle reklame som objektiv personbeskrivelse ville skjule at stjernebildet også er et kommersielt konstruert uttrykk.",
        "en": "Treating advertising as objective description would obscure that the star image is also a commercially constructed expression.",
        "fr": "Prendre la publicité pour une description objective masquerait la construction commerciale de l’image de la vedette.",
        "pt": "Tratar publicidade como descrição objetiva ocultaria a construção comercial da imagem da estrela."
      },
      "it-publicity/erase": {
        "nb": "Uten litteratur- og mediekontekst blir det vanskelig å forstå hvordan konseptet kunne utvikles på tvers av publisering og filmreklame.",
        "en": "Without literary and media context, it becomes harder to understand how the concept developed across publishing and film publicity.",
        "fr": "Sans contexte littéraire et médiatique, il devient difficile de comprendre le développement du concept entre édition et publicité cinématographique.",
        "pt": "Sem contexto literário e mediático, torna-se difícil compreender o desenvolvimento do conceito entre publicação e publicidade cinematográfica."
      },
      "it-credits/solo": {
        "nb": "Å samle alle kreative krediteringer under ett navn ville gjøre dokumenterte manus- og regibidrag vanskeligere å etterprøve.",
        "en": "Combining creative credits under one name would make documented writing and directing contributions harder to verify.",
        "fr": "Réunir tous les crédits créatifs sous un nom compliquerait la vérification des contributions documentées au scénario et à la réalisation.",
        "pt": "Reunir créditos criativos sob um nome dificultaria verificar contributos documentados de argumento e realização."
      },
      "it-credits/guess": {
        "nb": "En antatt detaljert arbeidsdeling ville gi en falsk presisjon der de historiske krediteringene ikke avklarer alle oppgavene.",
        "en": "An assumed detailed division of labor would create false precision where historical credits do not resolve every task.",
        "fr": "Une répartition détaillée supposée créerait une fausse précision lorsque les crédits historiques ne précisent pas toutes les tâches.",
        "pt": "Uma divisão detalhada presumida criaria falsa precisão quando os créditos históricos não esclarecem todas as tarefas."
      }
    }
  },
  "scenario_wings_1927": {
    "reflection": {
      "nb": "Hvordan kan romlig klarhet, spesialistsamarbeid og dokumentasjon av visningsutgaver gi innsikt i storproduksjonens formspråk?",
      "en": "How can spatial clarity, specialist collaboration and documentation of exhibition editions illuminate large-scale production form?",
      "fr": "Comment lisibilité spatiale, collaboration des spécialistes et documentation des éditions éclairent-elles la forme des grandes productions ?",
      "pt": "Como podem clareza espacial, colaboração de especialistas e documentação das edições esclarecer a forma das grandes produções?"
    },
    "reference": {
      "nb": "En trygg tegneøvelse kan undersøke skala og orientering med landemerker i et fiktivt hverdagsrom. Kartlegg fagrollene som gjør bildene mulige, og skill den tidlige utgivelsens presentasjon fra senere lyd- og restaureringsvalg.",
      "en": "A safe drawing exercise can study scale and orientation using landmarks in a fictional everyday space. Map the craft roles that make images possible, and distinguish early release presentation from later sound and restoration choices.",
      "fr": "Un exercice dessiné sans danger étudie échelle et orientation par des repères dans un espace quotidien fictif. Recensez les métiers de l’image et distinguez la présentation initiale des choix sonores et de restauration ultérieurs.",
      "pt": "Um exercício desenhado seguro estuda escala e orientação através de referências num espaço quotidiano fictício. Identifique as funções técnicas da imagem e distinga apresentação inicial de escolhas posteriores de som e restauração."
    },
    "consequences": {
      "wings-space/risk": {
        "nb": "Virkelig stuntaktivitet ville skape risiko uten å være nødvendig for å sammenligne utsnitt og romlig orientering på papiret.",
        "en": "Actual stunt activity would introduce risk without being necessary to compare framing and spatial orientation on paper.",
        "fr": "De véritables cascades ajouteraient un risque inutile à la comparaison sur papier des cadres et de l’orientation spatiale.",
        "pt": "Acrobacias reais acrescentariam risco desnecessário à comparação em papel de enquadramentos e orientação espacial."
      },
      "wings-space/confuse": {
        "nb": "Uten visuelle forbindelser vil den tegnede scenens skala bli vanskelig å tolke, selv om hvert bilde virker tydelig isolert.",
        "en": "Without visual connections, the drawn scene’s scale becomes difficult to interpret even if each image is clear on its own.",
        "fr": "Sans liens visuels, l’échelle de la scène dessinée devient difficile à interpréter même si chaque image est claire isolément.",
        "pt": "Sem ligações visuais, a escala da cena desenhada torna-se difícil de interpretar mesmo que cada imagem seja clara isoladamente."
      },
      "wings-team/single": {
        "nb": "Å tilskrive alle bidrag regissøren ville skjule den spesialiserte kunnskapen som ligger bak filmfoto, scenografi og klipp.",
        "en": "Attributing every contribution to the director would hide the specialized expertise behind cinematography, design and editing.",
        "fr": "Attribuer tous les apports au réalisateur masquerait les compétences spécialisées en photographie, décors et montage.",
        "pt": "Atribuir todos os contributos ao realizador ocultaria competências especializadas em fotografia, cenografia e montagem."
      },
      "wings-team/award": {
        "nb": "En pris dokumenterer en anerkjennelse, men kan ikke erstatte konkrete kilder om hvordan en bestemt fagoppgave ble løst.",
        "en": "An award documents recognition but cannot substitute for specific sources about how a craft task was performed.",
        "fr": "Un prix documente une reconnaissance mais ne remplace pas les sources précises sur l’exécution d’une tâche technique.",
        "pt": "Um prémio documenta reconhecimento mas não substitui fontes específicas sobre a execução de uma tarefa técnica."
      },
      "wings-versions/original": {
        "nb": "Å tilskrive alle senere lyd- og fargeelementer den første utgivelsen ville skape en uriktig tidslinje for filmens visuelle og akustiske presentasjon.",
        "en": "Attributing later sound and color elements to the initial release would create an inaccurate timeline of the film’s visual and acoustic presentation.",
        "fr": "Attribuer les éléments sonores et colorés ultérieurs à la première sortie créerait une chronologie erronée de la présentation visuelle et sonore.",
        "pt": "Atribuir elementos posteriores de som e cor à estreia criaria uma cronologia incorreta da apresentação visual e sonora."
      },
      "wings-versions/identical": {
        "nb": "En antakelse om identiske versjoner ville skjule hvordan visningsvilkår og restaurering kan endre publikums opplevelse av filmen.",
        "en": "Assuming identical versions would obscure how exhibition conditions and restoration can change the audience’s experience of the film.",
        "fr": "Supposer des versions identiques masquerait la façon dont projection et restauration peuvent modifier l’expérience du public.",
        "pt": "Supor versões idênticas ocultaria como condições de exibição e restauração podem alterar a experiência do público."
      }
    }
  },
  "scenario_the_crowd_1928": {
    "reflection": {
      "nb": "Hvordan kan byens skala, studioplanlegging og ulike avslutninger endre publikums opplevelse av individets plass i samfunnet?",
      "en": "How can urban scale, studio planning and alternative endings change the audience’s sense of the individual’s place in society?",
      "fr": "Comment échelle urbaine, préparation en studio et fins alternatives modifient-elles la perception de la place de l’individu dans la société ?",
      "pt": "Como podem escala urbana, planeamento em estúdio e finais alternativos mudar a perceção do lugar do indivíduo na sociedade?"
    },
    "reference": {
      "nb": "Knytt en tegnet by til et felles arbeidsrom og én figur gjennom gjenkjennelige proporsjoner. Planlegg overgangen mellom sted og studio med samtykkende deltakere, og undersøk hvordan ulike avslutninger kan endre fortellingens sosiale betydning.",
      "en": "Connect a drawn city to a shared workplace and one character through recognizable proportions. Plan the location-to-studio transition with consenting participants, and examine how alternative endings can change the story’s social meaning.",
      "fr": "Reliez une ville dessinée à un espace de travail commun et à un personnage par des proportions reconnaissables. Préparez la transition lieu-studio avec des participants consentants et examinez comment les fins alternatives changent le sens social du récit.",
      "pt": "Ligue uma cidade desenhada a um local de trabalho comum e a uma personagem através de proporções reconhecíveis. Planeie a transição entre local e estúdio com participantes que consentem e examine como finais alternativos mudam o sentido social da narrativa."
    },
    "consequences": {
      "crowd-scale/unrelated": {
        "nb": "Løsrevne bybilder kan skape storbyatmosfære, men gjør det vanskeligere å oppfatte hvordan institusjonens størrelse påvirker den enkelte figuren.",
        "en": "Disconnected city images can create urban atmosphere but make it harder to perceive how institutional scale affects the individual character.",
        "fr": "Des images urbaines disjointes créent une atmosphère mais rendent moins perceptible l’effet de l’échelle institutionnelle sur le personnage.",
        "pt": "Imagens urbanas desligadas criam atmosfera mas tornam menos percetível o efeito da escala institucional sobre a personagem."
      },
      "crowd-scale/claim": {
        "nb": "En moderne tegning kan demonstrere forholdet mellom målestokker, men kan ikke fastslå hvilken historisk effektmetode som skapte originalbildet.",
        "en": "A modern drawing can demonstrate relationships of scale but cannot establish which historical effects method created the original image.",
        "fr": "Un dessin moderne illustre les rapports d’échelle mais ne détermine pas la méthode historique ayant produit l’image originale.",
        "pt": "Um desenho moderno ilustra relações de escala mas não determina o método histórico que produziu a imagem original."
      },
      "crowd-location/hidden": {
        "nb": "Skjult filming ville krenke deltakernes mulighet til å velge om de vil medvirke, uten å være nødvendig for å studere storbymiljøets visuelle form.",
        "en": "Secret filming would undermine participants’ ability to choose whether to appear, without being necessary to study the urban setting’s visual form.",
        "fr": "Filmer en secret compromettrait le choix des participants sans être nécessaire à l’étude de la forme visuelle du milieu urbain.",
        "pt": "Filmar em segredo comprometeria a escolha dos participantes sem ser necessário para estudar a forma visual do ambiente urbano."
      },
      "crowd-location/erase": {
        "nb": "Uten å skille stedsobservasjon fra studiodesign blir det vanskelig å undersøke hvordan de to materialtypene kan forenes til ett troverdig sosialt rom.",
        "en": "Failing to distinguish location observation from studio design hinders study of how the two kinds of material can form one credible social space.",
        "fr": "Ne pas distinguer observation du lieu et décor de studio empêche d’étudier leur combinaison en un espace social crédible.",
        "pt": "Não distinguir observação do local e cenário de estúdio dificulta estudar a sua combinação num espaço social credível."
      },
      "crowd-endings/one": {
        "nb": "En udokumentert fasit om slutten ville skjule hvordan forskjellige utgivelsesvalg kan påvirke tolkningen av hovedfigurens situasjon.",
        "en": "An unsupported definitive ending would conceal how different release choices can affect interpretation of the protagonist’s situation.",
        "fr": "Une fin déclarée définitive sans preuve masquerait l’effet des choix de sortie sur l’interprétation de la situation du protagoniste.",
        "pt": "Um final declarado definitivo sem prova ocultaria o efeito das escolhas de estreia na interpretação da situação do protagonista."
      },
      "crowd-endings/score": {
        "nb": "Å tilskrive den senere musikken originalutgivelsen ville forveksle restaureringens følelsesmessige og rytmiske valg med stumfilmens historiske presentasjon.",
        "en": "Attributing the later score to the original release would confuse the restoration’s emotional and rhythmic choices with historical silent-film presentation.",
        "fr": "Attribuer la musique ultérieure à la sortie originale confondrait les choix affectifs et rythmiques de la restauration avec la présentation historique du muet.",
        "pt": "Atribuir a música posterior à estreia original confundiria escolhas emocionais e rítmicas da restauração com a apresentação histórica do filme mudo."
      }
    }
  },
  "scenario_the_cabinet_of_dr_caligari_1920": {
    "reflection": {
      "nb": "Hvordan kan grafisk scenografi, fortellerperspektiv og kunnskap om restaurering sammen påvirke opplevelsen av en tvetydig fiktiv verden?",
      "en": "How can graphic design, narrative perspective and restoration knowledge together shape the experience of an ambiguous fictional world?",
      "fr": "Comment décor graphique, perspective narrative et connaissance de la restauration façonnent-ils l’expérience d’un monde fictif ambigu ?",
      "pt": "Como podem cenografia gráfica, perspetiva narrativa e conhecimento da restauração moldar a experiência de um mundo fictício ambíguo?"
    },
    "reference": {
      "nb": "La kantete former og malte skygger uttrykke usikkerhet i et nytt tegnet rom. Sammenlign hvordan ulike fortellerrammer endrer betydningen av rommet, og knytt analysen av farger og mellomtekster til den konkrete bevarte eller restaurerte utgaven.",
      "en": "Let angular shapes and painted shadows express uncertainty in a new drawn room. Compare how narrative frames change the room’s meaning, and relate analysis of colors and intertitles to the particular surviving or restored edition.",
      "fr": "Exprimez l’incertitude par des formes anguleuses et des ombres peintes dans un nouvel espace dessiné. Comparez l’effet des cadres narratifs sur son sens et rattachez couleurs et intertitres à l’édition conservée ou restaurée étudiée.",
      "pt": "Exprima incerteza através de formas angulares e sombras pintadas num novo espaço desenhado. Compare o efeito dos enquadramentos narrativos no seu sentido e associe cores e intertítulos à edição preservada ou restaurada estudada."
    },
    "consequences": {
      "caligari-design/neutral": {
        "nb": "Å anta at alle romformer virker likt ville skjule hvordan skjeve linjer og grafiske kontraster kan påvirke publikums opplevelse av balanse og trygghet.",
        "en": "Assuming every spatial form works alike would obscure how oblique lines and graphic contrasts affect viewers’ sense of balance and security.",
        "fr": "Supposer que toutes les formes spatiales agissent pareil masquerait l’effet des lignes obliques et contrastes graphiques sur l’équilibre et la sécurité ressentis.",
        "pt": "Supor que todas as formas espaciais atuam igualmente ocultaria o efeito das linhas oblíquas e contrastes gráficos na sensação de equilíbrio e segurança."
      },
      "caligari-design/copy": {
        "nb": "En ny scenografitegning kan undersøke ekspresjonistiske prinsipper, men kan ikke uten arkivbelegg identifiseres som et autentisk historisk sett.",
        "en": "A new design drawing can explore expressionist principles but cannot be identified as an authentic historical set without archival evidence.",
        "fr": "Un nouveau dessin de décor explore des principes expressionnistes mais ne peut être identifié comme décor historique authentique sans preuve d’archives.",
        "pt": "Um novo desenho cenográfico explora princípios expressionistas mas não pode ser identificado como cenário histórico autêntico sem evidência de arquivo."
      },
      "caligari-frame/fixed": {
        "nb": "Å avvise rammefortellingens betydning ville gjøre det vanskelig å forstå hvordan den samme hendelsen kan tolkes ulikt når fortellerens troverdighet endres.",
        "en": "Dismissing the narrative frame would obscure how the same event can be interpreted differently when the narrator’s credibility changes.",
        "fr": "Écarter le cadre narratif masquerait comment un même événement peut être interprété autrement lorsque la crédibilité du narrateur change.",
        "pt": "Desconsiderar o enquadramento narrativo ocultaria como o mesmo acontecimento pode ser interpretado de modo diferente quando muda a credibilidade do narrador."
      },
      "caligari-frame/diagnose": {
        "nb": "Å bruke stilisert scenografi som diagnose ville forveksle kunstnerisk uttrykk med medisinsk vurdering av virkelige mennesker.",
        "en": "Using stylized design as a diagnosis would confuse artistic expression with medical assessment of real people.",
        "fr": "Utiliser le décor stylisé comme diagnostic confondrait expression artistique et évaluation médicale de personnes réelles.",
        "pt": "Usar cenografia estilizada como diagnóstico confundiria expressão artística com avaliação médica de pessoas reais."
      },
      "caligari-restoration/untouched": {
        "nb": "En digital utgave kan bevare verdifulle bilder, men å kalle den urørt ville skjule erstatningsmateriale og dokumenterte restaureringsvalg.",
        "en": "A digital edition may preserve valuable images, but calling it untouched would conceal replacement material and documented restoration choices.",
        "fr": "Une édition numérique peut préserver des images précieuses, mais la dire intacte masquerait les matériaux de remplacement et les choix de restauration documentés.",
        "pt": "Uma edição digital pode preservar imagens valiosas, mas chamá-la intacta ocultaria materiais de substituição e escolhas de restauração documentadas."
      },
      "caligari-restoration/erase": {
        "nb": "Uten informasjon om rekonstruksjon blir det vanskelig å skille fargetoning og mellomtekster med historisk belegg fra senere presentasjonsvalg.",
        "en": "Without reconstruction information, it becomes difficult to distinguish historically supported tinting and intertitles from later presentation choices.",
        "fr": "Sans information sur la reconstruction, il devient difficile de distinguer teintes et intertitres attestés des choix de présentation ultérieurs.",
        "pt": "Sem informação sobre reconstrução, torna-se difícil distinguir viragens de cor e intertítulos documentados de escolhas posteriores de apresentação."
      }
    }
  },
  "scenario_nosferatu_1922": {
    "reflection": {
      "nb": "Hvordan kan virkelighetsnær arkitektur, silhuetter og utgavespesifikk musikk sammen skape en urovekkende atmosfære?",
      "en": "How can recognizable architecture, silhouettes and edition-specific music together create an unsettling atmosphere?",
      "fr": "Comment architecture reconnaissable, silhouettes et musique propre à une édition créent-elles ensemble une atmosphère inquiétante ?",
      "pt": "Como podem arquitetura reconhecível, silhuetas e música específica de uma edição criar uma atmosfera inquietante?"
    },
    "reference": {
      "nb": "Sammenlign utsnitt av en kjent tegnet bygning og legg til papirformer for å undersøke hvordan skyggenes skala endrer stemningen. Vurder deretter hvordan akkompagnementet i den valgte visningsutgaven påvirker rytmen uten å tilskrive det et synkront originallydspor.",
      "en": "Compare framings of a recognizable drawn building and add paper shapes to explore how shadow scale changes the mood. Then assess how accompaniment in the chosen edition affects rhythm without attributing it to an original synchronized soundtrack.",
      "fr": "Comparez les cadres d’un bâtiment dessiné reconnaissable et ajoutez des formes en papier pour étudier l’effet de l’échelle des ombres. Évaluez ensuite l’accompagnement de l’édition choisie sans l’attribuer à une bande-son originale synchrone.",
      "pt": "Compare enquadramentos de um edifício desenhado reconhecível e acrescente formas de papel para estudar o efeito da escala das sombras. Avalie depois o acompanhamento da edição escolhida sem o atribuir a uma banda sonora original síncrona."
    },
    "consequences": {
      "nosferatu-location/paint": {
        "nb": "Å anta at alle ekspresjonistiske filmer bruker malte kulisser ville skjule hvordan utsnitt kan gjøre virkelige bygninger og landskap fremmede.",
        "en": "Assuming all expressionist films use painted sets would obscure how framing can make real buildings and landscapes unfamiliar.",
        "fr": "Supposer que tous les films expressionnistes utilisent des décors peints masquerait la façon dont le cadre rend étranges bâtiments et paysages réels.",
        "pt": "Supor que todos os filmes expressionistas usam cenários pintados ocultaria como o enquadramento torna estranhos edifícios e paisagens reais."
      },
      "nosferatu-location/copy": {
        "nb": "En egen arkitekturskisse kan illustrere atmosfære, men gir ikke i seg selv belegg for hvor eller hvordan et historisk bilde ble tatt opp.",
        "en": "An original architectural sketch can illustrate atmosphere but does not itself establish where or how a historical shot was captured.",
        "fr": "Une esquisse architecturale originale illustre l’atmosphère mais ne prouve pas où ni comment un plan historique a été tourné.",
        "pt": "Um esboço arquitetónico original ilustra atmosfera mas não prova onde nem como um plano histórico foi filmado."
      },
      "nosferatu-silhouette/flat": {
        "nb": "Identiske konturer ville begrense undersøkelsen av hvordan proporsjoner og bakgrunnskontrast kan skape ulik stemning i samme rom.",
        "en": "Identical contours would limit exploration of how proportions and background contrast can create different moods in one space.",
        "fr": "Des contours identiques limiteraient l’étude de la façon dont proportions et contraste du fond créent des atmosphères différentes dans un espace.",
        "pt": "Contornos idênticos limitariam o estudo de como proporções e contraste do fundo criam atmosferas distintas num espaço."
      },
      "nosferatu-silhouette/equipment": {
        "nb": "Silhuettens utseende gir grunnlag for visuell analyse, men identifiserer ikke alene det eksakte historiske lysutstyret.",
        "en": "A silhouette’s appearance supports visual analysis but does not alone identify the exact historical lighting equipment.",
        "fr": "L’apparence d’une silhouette permet une analyse visuelle mais n’identifie pas à elle seule le matériel d’éclairage historique précis.",
        "pt": "A aparência de uma silhueta permite análise visual mas não identifica por si o equipamento histórico exato de iluminação."
      },
      "nosferatu-edition/recorded": {
        "nb": "Historisk kinomusikk kan gi informasjon om visningen, men er ikke dokumentasjon av innspilt synkron dialog.",
        "en": "Historical cinema music can inform exhibition history but does not document recorded synchronized dialogue.",
        "fr": "La musique historique de cinéma renseigne sur la projection mais ne documente pas un dialogue synchrone enregistré.",
        "pt": "A música histórica de cinema informa sobre exibição mas não documenta diálogo síncrono gravado."
      },
      "nosferatu-edition/universal": {
        "nb": "En antakelse om identiske restaureringer ville skjule hvordan forskjellige bevarte bilder og musikkvalg kan endre atmosfæren.",
        "en": "Assuming identical restorations would obscure how different surviving images and musical choices can change atmosphere.",
        "fr": "Supposer des restaurations identiques masquerait l’effet des images conservées et des choix musicaux sur l’atmosphère.",
        "pt": "Supor restaurações idênticas ocultaria o efeito das imagens preservadas e escolhas musicais sobre a atmosfera."
      }
    }
  },
  "scenario_the_last_laugh_1924": {
    "reflection": {
      "nb": "Hvordan kan motivert kamerabevegelse, visuelt spill og samarbeid mellom fagavdelinger uttrykke en endring i sosial status?",
      "en": "How can motivated camera movement, visual performance and departmental collaboration express a change in social status?",
      "fr": "Comment mouvement motivé de caméra, jeu visuel et collaboration des métiers expriment-ils un changement de statut social ?",
      "pt": "Como podem movimento motivado de câmara, interpretação visual e colaboração entre departamentos expressar uma mudança de estatuto social?"
    },
    "reference": {
      "nb": "Prøv en tegnet scene med både fast utsnitt og en bevegelse som følger figurens opplevelse. La gjenstander og kroppsspråk bære fortellingen, og undersøk hvordan manus, foto, scenografi og regi sammen kan gi bevegelsen en dramatisk funksjon.",
      "en": "Test a drawn scene with both fixed framing and movement motivated by the character’s experience. Let objects and body language carry the story, and examine how writing, cinematography, design and direction can give movement a dramatic function.",
      "fr": "Essayez une scène dessinée avec cadre fixe et mouvement motivé par l’expérience du personnage. Laissez objets et gestes porter le récit et examinez comment scénario, photographie, décors et réalisation donnent au mouvement une fonction dramatique.",
      "pt": "Experimente uma cena desenhada com enquadramento fixo e movimento motivado pela experiência da personagem. Deixe objetos e gestos conduzir a narrativa e examine como argumento, fotografia, cenografia e realização dão ao movimento uma função dramática."
    },
    "consequences": {
      "lastlaugh-motion/random": {
        "nb": "Tilfeldig kamerabevegelse kan skape visuell energi, men svekker forbindelsen mellom bevegelsen og figurens endrede opplevelse av rommet.",
        "en": "Random camera movement may create visual energy but weakens the link between movement and the character’s changing experience of space.",
        "fr": "Un mouvement de caméra aléatoire crée de l’énergie mais affaiblit le lien avec l’expérience changeante de l’espace par le personnage.",
        "pt": "Movimento aleatório de câmara pode criar energia mas enfraquece a ligação com a experiência variável do espaço pela personagem."
      },
      "lastlaugh-motion/first": {
        "nb": "En absolutt oppfinnerpåstand ville gjøre det systematiske samspillet mellom kamerabevegelse og subjektiv fortelling mindre tydelig som filmens særpreg.",
        "en": "An absolute invention claim would obscure the film’s distinctive systematic relationship between camera movement and subjective narration.",
        "fr": "Une revendication absolue d’invention masquerait le rapport systématique distinctif du film entre mouvement de caméra et narration subjective.",
        "pt": "Uma reivindicação absoluta de invenção ocultaria a relação sistemática própria do filme entre movimento de câmara e narração subjetiva."
      },
      "lastlaugh-visual/explain": {
        "nb": "Tekst som forklarer hver gest ville redusere muligheten til å oppdage statusendringen gjennom skuespillet og gjenstandenes betydning.",
        "en": "Text explaining every gesture would reduce opportunities to discover the status change through performance and the meaning of objects.",
        "fr": "Un texte expliquant chaque geste réduirait la possibilité de découvrir le changement de statut par le jeu et le sens des objets.",
        "pt": "Texto que explica cada gesto reduziria a possibilidade de descobrir a mudança de estatuto através da interpretação e do significado dos objetos."
      },
      "lastlaugh-visual/absolute": {
        "nb": "En påstand om fullstendig fravær av mellomtekster ville skjule det dokumenterte unntaket og epilogens særlige fortellermessige funksjon.",
        "en": "Claiming a complete absence of intertitles would conceal the documented exception and the epilogue’s distinct narrative function.",
        "fr": "Affirmer une absence totale d’intertitres masquerait l’exception documentée et la fonction narrative particulière de l’épilogue.",
        "pt": "Afirmar ausência total de intertítulos ocultaria a exceção documentada e a função narrativa particular do epílogo."
      },
      "lastlaugh-team/director": {
        "nb": "En regissørkreditering alene ville gjøre det vanskeligere å se hvordan fotografens, manusforfatterens og scenografenes valg understøtter kamerabevegelsen.",
        "en": "A director-only credit would obscure how choices by the cinematographer, writer and designers support camera movement.",
        "fr": "Créditer seulement le réalisateur masquerait la contribution des choix du chef opérateur, du scénariste et des décorateurs au mouvement de caméra.",
        "pt": "Creditar apenas o realizador ocultaria como escolhas do diretor de fotografia, argumentista e cenógrafos sustentam o movimento de câmara."
      },
      "lastlaugh-team/later": {
        "nb": "Den senere Hollywood-karrieren gir mottakelseshistorisk kontekst, men beviser ikke konkrete arbeidsmetoder eller arbeidsdeling i UFA-produksjonen.",
        "en": "The later Hollywood career provides reception context but does not establish specific workflows or divisions of labor in the UFA production.",
        "fr": "La carrière hollywoodienne ultérieure contextualise la réception mais ne prouve ni méthodes ni répartition du travail dans la production UFA.",
        "pt": "A carreira posterior em Hollywood contextualiza a receção mas não prova métodos nem divisão de trabalho na produção UFA."
      }
    }
  },
  "scenario_metropolis_1927": {
    "reflection": {
      "nb": "Hvordan kan arkitektonisk hierarki, samarbeid om en konstruert filmverden og restaureringshistorie belyse byens sosiale betydning?",
      "en": "How can architectural hierarchy, collaboration on a constructed film world and restoration history illuminate the city’s social meaning?",
      "fr": "Comment hiérarchie architecturale, collaboration sur un univers construit et histoire de la restauration éclairent-elles le sens social de la ville ?",
      "pt": "Como podem hierarquia arquitetónica, colaboração num universo construído e história da restauração esclarecer o sentido social da cidade?"
    },
    "reference": {
      "nb": "Tegn en egen miniatyrby der nivåer, skala og figurplassering viser ulike sosiale vilkår. Samordne manus, foto og scenografi i planleggingen, og identifiser hvilken filmutgave analysen gjelder før du tolker forbindelsen mellom arkitektur, klipp og musikk.",
      "en": "Draw an original miniature city where levels, scale and character placement reveal different social conditions. Coordinate writing, cinematography and design, and identify the edition before interpreting links between architecture, editing and music.",
      "fr": "Dessinez une ville miniature originale où niveaux, échelle et placement des personnages révèlent des conditions sociales différentes. Coordonnez scénario, photographie et décors, puis identifiez l’édition avant d’interpréter architecture, montage et musique.",
      "pt": "Desenhe uma cidade em miniatura original em que níveis, escala e posição das personagens revelem condições sociais distintas. Coordene argumento, fotografia e cenografia e identifique a edição antes de interpretar arquitetura, montagem e música."
    },
    "consequences": {
      "metropolis-city/decor": {
        "nb": "Å behandle arkitekturen som ren dekor ville skjule hvordan vertikale nivåer og figurens størrelse i bildet kan synliggjøre sosial rang.",
        "en": "Treating architecture as mere decoration would conceal how vertical levels and the character’s scale in the image can reveal social rank.",
        "fr": "Traiter l’architecture comme simple décor masquerait comment niveaux verticaux et échelle du personnage révèlent le rang social.",
        "pt": "Tratar arquitetura como mera decoração ocultaria como níveis verticais e escala da personagem na imagem revelam posição social."
      },
      "metropolis-city/exact": {
        "nb": "En egen byskisse kan undersøke makt gjennom rom, men fastslår ikke hvilke historiske apparater som ble brukt til å skape originalens miniatyrbilder.",
        "en": "An original city sketch can explore power through space but cannot establish the historical apparatus used to create the original miniature images.",
        "fr": "Une esquisse de ville étudie le pouvoir par l’espace mais ne détermine pas l’appareil historique ayant créé les images de maquettes originales.",
        "pt": "Um esboço de cidade estuda poder através do espaço mas não determina o aparelho histórico que criou as imagens originais de miniaturas."
      },
      "metropolis-craft/single": {
        "nb": "En samlet regissørkreditering ville skjule hvordan scenografer, fotografer og manusarbeid bidrar til den konstruerte byens uttrykk.",
        "en": "Crediting the director alone would obscure how designers, cinematographers and writing contribute to the constructed city’s expression.",
        "fr": "Créditer uniquement le réalisateur masquerait les apports des décorateurs, de la photographie et du scénario à l’expression de la ville construite.",
        "pt": "Creditar apenas o realizador ocultaria os contributos de cenógrafos, fotografia e argumento para a expressão da cidade construída."
      },
      "metropolis-craft/guess": {
        "nb": "Det ferdige bildet viser en felles prestasjon, men udokumenterte antakelser om detaljert arbeidsdeling kan gi feil kreditering av enkelte fagbidrag.",
        "en": "The finished image shows a collective achievement, but unsupported assumptions about detailed responsibilities can misattribute individual contributions.",
        "fr": "L’image achevée montre une réussite collective, mais des hypothèses non étayées sur les responsabilités risquent de fausser les crédits individuels.",
        "pt": "A imagem final mostra uma realização coletiva, mas hipóteses sem suporte sobre responsabilidades podem atribuir incorretamente contributos individuais."
      },
      "metropolis-restoration/universal": {
        "nb": "Å slå sammen alle versjoner ville gjøre det vanskelig å vite hvilke fortellerforbindelser som bygger på gjenfunnet materiale eller tidligere omklipping.",
        "en": "Combining all editions would obscure which narrative connections depend on recovered footage or earlier re-editing.",
        "fr": "Fusionner toutes les éditions masquerait les liens narratifs qui dépendent de plans retrouvés ou de remontages antérieurs.",
        "pt": "Fundir todas as edições ocultaria quais ligações narrativas dependem de imagens recuperadas ou de remontagens anteriores."
      },
      "metropolis-restoration/erase": {
        "nb": "Hvis manglende materiale og rekonstruksjon ignoreres, kan dagens visningsutgave feilaktig behandles som fullstendig direkte belegg for originalens form.",
        "en": "Ignoring missing material and reconstruction could lead to treating a current exhibition edition as complete direct evidence of the original form.",
        "fr": "Ignorer les lacunes et la reconstruction pourrait conduire à traiter une édition actuelle comme preuve directe complète de la forme originale.",
        "pt": "Ignorar material em falta e reconstrução pode levar a tratar uma edição atual como evidência direta completa da forma original."
      }
    }
  },
  "scenario_pandoras_box_1929": {
    "reflection": {
      "nb": "Hvordan kan skuespillerens gester, skiftende sosiale rom og valg av filmversjon påvirke forståelsen av Lulu?",
      "en": "How can performance gestures, changing social spaces and the edition studied affect our understanding of Lulu?",
      "fr": "Comment les gestes, les espaces sociaux changeants et l’édition étudiée modifient-ils la compréhension de Lulu ?",
      "pt": "Como podem gestos, espaços sociais variáveis e a edição estudada alterar a compreensão de Lulu?"
    },
    "reference": {
      "nb": "Sammenlign små gester i ulike utsnitt og miljøer for å undersøke figurens handlekraft. Skill skuespill, litterært opphav og filmadaptasjon, og kontroller hvilken versjon som ligger til grunn for tolkningen.",
      "en": "Compare small gestures across framings and settings to examine the character’s agency. Distinguish performance, literary origins and adaptation, and identify the edition underlying the interpretation.",
      "fr": "Comparez les petits gestes dans différents cadres et milieux pour étudier l’autonomie du personnage. Distinguez jeu, origine littéraire et adaptation, puis identifiez l’édition interprétée.",
      "pt": "Compare pequenos gestos em diferentes enquadramentos e ambientes para estudar a autonomia da personagem. Distinga interpretação, origem literária e adaptação, e identifique a edição analisada."
    },
    "consequences": {
      "pandora-performance/rating": {
        "nb": "En utseendepoengsum ville skjule hvordan Lulu tar initiativ og reagerer forskjellig i ulike sosiale situasjoner.",
        "en": "An appearance score would obscure how Lulu takes initiative and responds differently across social situations.",
        "fr": "Une note d’apparence masquerait les initiatives de Lulu et ses réactions selon les situations sociales.",
        "pt": "Uma pontuação de aparência ocultaria as iniciativas de Lulu e as suas reações em diferentes situações sociais."
      },
      "pandora-performance/uniform": {
        "nb": "En ensartet stilmodell ville skjule kontrasten mellom Pabsts naturalistiske spill og andre visuelle uttrykk i Weimar-perioden.",
        "en": "A uniform stylistic model would obscure the contrast between Pabst’s naturalistic performance style and other visual approaches of the Weimar period.",
        "fr": "Un modèle stylistique uniforme masquerait le contraste entre le jeu naturaliste chez Pabst et les autres formes visuelles de Weimar.",
        "pt": "Um modelo estilístico uniforme ocultaria o contraste entre a interpretação naturalista de Pabst e outras formas visuais de Weimar."
      },
      "pandora-adaptation/single": {
        "nb": "Å kreditere bare regissøren ville skjule hvordan litterær bearbeiding, skuespill og foto former Lulus filmiske fremstilling.",
        "en": "Crediting only the director would conceal how literary adaptation, acting and cinematography shape Lulu’s screen representation.",
        "fr": "Créditer seulement le réalisateur masquerait les apports de l’adaptation, du jeu et de la photographie à la représentation de Lulu.",
        "pt": "Creditar apenas o realizador ocultaria como adaptação, interpretação e fotografia moldam a representação de Lulu."
      },
      "pandora-adaptation/identity": {
        "nb": "En fiktiv rolle kan analyseres som representasjon, men gir ikke i seg selv belegg for utøverens private identitet.",
        "en": "A fictional role can be analyzed as representation but does not itself establish the performer’s private identity.",
        "fr": "Un rôle fictif s’analyse comme représentation, mais ne prouve pas l’identité privée de l’interprète.",
        "pt": "Um papel ficcional pode ser analisado como representação, mas não prova a identidade privada da intérprete."
      },
      "pandora-versions/same": {
        "nb": "Å likestille nasjonale versjoner ville skjule hvordan sensur og bearbeiding kan endre publikums forståelse av relasjonene.",
        "en": "Equating national editions would obscure how censorship and alterations can change viewers’ understanding of relationships.",
        "fr": "Assimiler les éditions nationales masquerait l’effet de la censure et des modifications sur la compréhension des relations.",
        "pt": "Equiparar edições nacionais ocultaria como censura e alterações afetam a compreensão das relações."
      },
      "pandora-versions/unverified": {
        "nb": "En moderne hjemmevideovarighet beskriver en bestemt utgave og fastslår ikke alene spilletiden ved den opprinnelige utgivelsen.",
        "en": "A modern home-video runtime describes a particular edition and cannot alone establish the original release runtime.",
        "fr": "La durée d’une vidéo domestique moderne décrit une édition particulière sans établir celle de la sortie originale.",
        "pt": "A duração de um vídeo doméstico moderno descreve uma edição específica sem estabelecer a duração da estreia original."
      }
    }
  },
  "scenario_coeur_fidele_1923": {
    "reflection": {
      "nb": "Hvordan kan klipperytme, synsvinkel og fotografisk forvandling gjøre et hverdagsmiljø til en subjektiv opplevelse?",
      "en": "How can editing rhythm, viewpoint and photographic transformation turn an everyday setting into a subjective experience?",
      "fr": "Comment rythme du montage, point de vue et transformation photographique font-ils d’un lieu quotidien une expérience subjective ?",
      "pt": "Como podem ritmo da montagem, ponto de vista e transformação fotográfica converter um ambiente quotidiano numa experiência subjetiva?"
    },
    "reference": {
      "nb": "Varier varighet og utsnitt i en tegnet tivoliscene for å undersøke figurens persepsjon. Bruk fotogeni som et åpent teoretisk spørsmål om filmisk forvandling, og synliggjør hvordan manus og kamerateam bidrar til uttrykket.",
      "en": "Vary duration and framing in a drawn fairground scene to explore the character’s perception. Treat photogénie as an open theoretical question about cinematic transformation and acknowledge writing and camera-team contributions.",
      "fr": "Variez durée et cadre dans une fête foraine dessinée pour étudier la perception du personnage. Abordez la photogénie comme question théorique ouverte sur la transformation filmique et reconnaissez les apports du scénario et de l’équipe image.",
      "pt": "Varie duração e enquadramento numa feira desenhada para estudar a perceção da personagem. Trate a fotogenia como questão teórica aberta sobre transformação cinematográfica e reconheça os contributos do argumento e da equipa de imagem."
    },
    "consequences": {
      "coeur-rhythm/random": {
        "nb": "Tilfeldige varigheter gjør det vanskelig å undersøke hvordan en bestemt rytme kan uttrykke figurens endrede oppmerksomhet.",
        "en": "Random durations make it difficult to study how a particular rhythm can express the character’s changing attention.",
        "fr": "Des durées aléatoires compliquent l’étude du lien entre rythme précis et attention changeante du personnage.",
        "pt": "Durações aleatórias dificultam estudar a ligação entre um ritmo específico e a atenção variável da personagem."
      },
      "coeur-rhythm/copy": {
        "nb": "En ny tegnesekvens kan demonstrere rytmiske prinsipper, men dokumenterer ikke den historiske filmens eksakte klipperekkefølge.",
        "en": "A new drawn sequence can demonstrate rhythmic principles but does not document the historical film’s exact shot order.",
        "fr": "Une nouvelle séquence dessinée illustre des principes rythmiques sans documenter l’ordre exact des plans historiques.",
        "pt": "Uma nova sequência desenhada ilustra princípios rítmicos sem documentar a ordem exata dos planos históricos."
      },
      "coeur-photogenie/preset": {
        "nb": "Et fast kamerafilter ville redusere fotogeni til en overflateeffekt og skjule betydningen av bevegelse og filmisk tid.",
        "en": "A fixed camera filter would reduce photogénie to a surface effect and obscure the role of movement and cinematic time.",
        "fr": "Un filtre fixe réduirait la photogénie à un effet de surface et masquerait le rôle du mouvement et du temps filmique.",
        "pt": "Um filtro fixo reduziria a fotogenia a um efeito superficial e ocultaria o papel do movimento e do tempo cinematográfico."
      },
      "coeur-photogenie/score": {
        "nb": "En numerisk fasit ville erstatte den teoretiske undersøkelsen av hvordan et motiv endrer karakter gjennom filmens form.",
        "en": "A numerical verdict would replace theoretical inquiry into how a subject changes character through film form.",
        "fr": "Une note chiffrée remplacerait l’enquête théorique sur la transformation du sujet par la forme filmique.",
        "pt": "Uma nota numérica substituiria a investigação teórica sobre a transformação do motivo pela forma cinematográfica."
      },
      "coeur-credits/solo": {
        "nb": "En solokreditering ville skjule samarbeidet om manus og kamera som gjør de subjektive bildene og rytmeforsøkene mulige.",
        "en": "A solo credit would conceal the writing and camera collaboration behind subjective imagery and rhythmic experiments.",
        "fr": "Un crédit solitaire masquerait la collaboration entre scénario et équipe image derrière les images subjectives et expériences rythmiques.",
        "pt": "Um crédito individual ocultaria a colaboração entre argumento e equipa de imagem nas imagens subjetivas e experiências rítmicas."
      },
      "coeur-credits/invent": {
        "nb": "Å tilskrive filmen alle teknikkenes opphav ville skjule det særpregede samspillet mellom allerede utviklede og nye formgrep.",
        "en": "Attributing the origin of every technique to the film would obscure its distinctive combination of existing and emerging devices.",
        "fr": "Attribuer au film l’origine de toutes les techniques masquerait sa combinaison singulière de procédés existants et émergents.",
        "pt": "Atribuir ao filme a origem de todas as técnicas ocultaria a sua combinação singular de recursos existentes e emergentes."
      }
    }
  },
  "scenario_the_smiling_madame_beudet_1923": {
    "reflection": {
      "nb": "Hvordan kan kontrasten mellom hjemmets rom og forestilt frihet gjøre en figurs begrensede handlekraft synlig?",
      "en": "How can the contrast between domestic space and imagined freedom make a character’s restricted agency visible?",
      "fr": "Comment le contraste entre espace domestique et liberté imaginée rend-il visible la capacité d’action limitée du personnage ?",
      "pt": "Como pode o contraste entre espaço doméstico e liberdade imaginada tornar visível a autonomia limitada da personagem?"
    },
    "reference": {
      "nb": "La en egen tegnet hverdagsscene veksle mellom observerbart rom og assosiative fantasibilder. Undersøk hvem som får definere bildenes perspektiv, og dokumenter hvilken kopi og hvilke kreative bidrag analysen bygger på.",
      "en": "Let an original drawn everyday scene alternate between observable space and associative fantasy images. Examine whose perspective organizes the images and document the copy and creative contributions underlying the analysis.",
      "fr": "Faites alterner dans une scène quotidienne dessinée espace observable et images associatives de fantaisie. Examinez quel point de vue organise les images et documentez copie et contributions créatives étudiées.",
      "pt": "Faça uma cena quotidiana desenhada alternar entre espaço observável e imagens associativas de fantasia. Examine que perspetiva organiza as imagens e documente a cópia e os contributos criativos estudados."
    },
    "consequences": {
      "beudet-inner/literal": {
        "nb": "En bokstavelig lesning av fantasibildene ville skjule kontrasten mellom det figuren forestiller seg og det hun faktisk kan gjøre.",
        "en": "A literal reading of fantasy images would obscure the contrast between what the character imagines and what she can actually do.",
        "fr": "Une lecture littérale des images imaginaires masquerait le contraste entre ce que le personnage imagine et ce qu’elle peut réellement faire.",
        "pt": "Uma leitura literal das imagens imaginárias ocultaria o contraste entre o que a personagem imagina e o que pode realmente fazer."
      },
      "beudet-inner/erase": {
        "nb": "Uten figurens perspektiv blir de assosiative bildene løsrevet fra erfaringen av hjemmets begrensninger.",
        "en": "Without the character’s perspective, associative images become detached from her experience of domestic constraints.",
        "fr": "Sans le point de vue du personnage, les images associatives se détachent de son expérience des contraintes domestiques.",
        "pt": "Sem a perspetiva da personagem, imagens associativas desligam-se da sua experiência das limitações domésticas."
      },
      "beudet-pointofview/stereotype": {
        "nb": "En fast stereotypi ville gjenta begrensningene filmen undersøker fremfor å la figurens individuelle ønsker forme fortellingen.",
        "en": "A fixed stereotype would repeat the constraints the film examines instead of allowing the character’s individual desires to shape the narrative.",
        "fr": "Un stéréotype figé répéterait les contraintes étudiées au lieu de laisser les désirs individuels du personnage façonner le récit.",
        "pt": "Um estereótipo fixo repetiria as limitações estudadas em vez de deixar os desejos individuais da personagem moldarem a narrativa."
      },
      "beudet-pointofview/first": {
        "nb": "En universell førstegangspåstand ville snevre inn historien om feministiske filmskapere og svekke sammenligningen med beslektede verk.",
        "en": "A universal priority claim would narrow the history of feminist filmmakers and weaken comparisons with related works.",
        "fr": "Une revendication universelle de priorité réduirait l’histoire des cinéastes féministes et affaiblirait la comparaison avec des œuvres apparentées.",
        "pt": "Uma reivindicação universal de prioridade reduziria a história de cineastas feministas e enfraqueceria comparações com obras relacionadas."
      },
      "beudet-versions/average": {
        "nb": "Et gjennomsnitt av to arkivvarigheter gir ikke belegg for varigheten til noen av de konkrete filmkopiene.",
        "en": "A mean of two archival runtimes does not establish the duration of either specific film copy.",
        "fr": "La moyenne de deux durées d’archives n’établit la durée d’aucune des deux copies concrètes.",
        "pt": "A média de duas durações de arquivo não estabelece a duração de nenhuma das duas cópias concretas."
      },
      "beudet-versions/solo": {
        "nb": "Å samle alle kreative roller under Dulacs navn ville skjule hvordan adaptasjon og produksjon også bidrar til filmens form.",
        "en": "Combining every creative role under Dulac’s name would obscure how adaptation and production also contribute to film form.",
        "fr": "Réunir tous les rôles créatifs sous le nom de Dulac masquerait les apports de l’adaptation et de la production à la forme du film.",
        "pt": "Reunir todos os papéis criativos sob o nome de Dulac ocultaria os contributos da adaptação e produção para a forma do filme."
      }
    }
  },
  "scenario_entr_acte_1924": {
    "reflection": {
      "nb": "Hvordan kan visuell forvandling, musikalsk samarbeid og filmens plass i en forestilling påvirke den eksperimentelle rytmen?",
      "en": "How can visual transformation, musical collaboration and a film’s place within a performance affect experimental rhythm?",
      "fr": "Comment transformation visuelle, collaboration musicale et place du film dans un spectacle influencent-elles le rythme expérimental ?",
      "pt": "Como podem transformação visual, colaboração musical e posição do filme num espetáculo influenciar o ritmo experimental?"
    },
    "reference": {
      "nb": "Prøv gjentakelse og ulike bildevarigheter i en enkel papiranimasjon. Planlegg deretter forholdet mellom film, musikk og forestillingsprogram, og skill det historiske arrangementet fra senere klippe- og restaureringsvalg.",
      "en": "Test repetition and different image durations in a simple paper animation. Then plan the relationship between film, music and the performance programme, distinguishing the historical event from later editing and restoration choices.",
      "fr": "Testez répétition et durées différentes dans une animation de papier simple. Planifiez ensuite les relations entre film, musique et programme, en distinguant l’événement historique des choix ultérieurs de montage et restauration.",
      "pt": "Teste repetição e durações diferentes numa animação simples de papel. Planeie depois a relação entre filme, música e programa, distinguindo o evento histórico de escolhas posteriores de montagem e restauração."
    },
    "consequences": {
      "entracte-rhythm/random": {
        "nb": "Helt tilfeldig klipping ville gjøre det vanskelig å undersøke hvordan gjentakelser og kontraster bygger en lekende komisk rytme.",
        "en": "Completely random editing would hinder study of how repetitions and contrasts build playful comic rhythm.",
        "fr": "Un montage totalement aléatoire empêcherait d’étudier comment répétitions et contrastes construisent un rythme comique ludique.",
        "pt": "Uma montagem totalmente aleatória dificultaria estudar como repetições e contrastes constroem um ritmo cómico lúdico."
      },
      "entracte-rhythm/first": {
        "nb": "Å kreditere Clair for alle trickfilmteknikker ville skjule hvordan filmen videreutvikler eldre eksperimenter gjennom en ny sammenstilling.",
        "en": "Crediting Clair with every trick-film technique would obscure how the film develops earlier experiments through new combinations.",
        "fr": "Attribuer à Clair toutes les techniques de trucage masquerait la manière dont le film renouvelle des expériences antérieures par leur combinaison.",
        "pt": "Creditar Clair por todas as técnicas de trucagem ocultaria como o filme desenvolve experiências anteriores através de novas combinações."
      },
      "entracte-commission/ignore": {
        "nb": "Å overse programmet ville gjøre det vanskelig å forstå hvorfor filmens varighet og rytme må fungere i forhold til andre deler av forestillingen.",
        "en": "Ignoring the programme would obscure why the film’s duration and rhythm must work in relation to other parts of the performance.",
        "fr": "Ignorer le programme masquerait pourquoi durée et rythme du film doivent fonctionner avec les autres parties du spectacle.",
        "pt": "Ignorar o programa ocultaria por que duração e ritmo do filme devem funcionar com as outras partes do espetáculo."
      },
      "entracte-commission/solo": {
        "nb": "En regissørkreditering alene ville gjøre musikkens, scenekunstens og billedkunstens bidrag til arrangementet usynlige.",
        "en": "A director-only credit would conceal contributions from music, performing arts and visual art to the event.",
        "fr": "Créditer uniquement le réalisateur masquerait les apports de la musique, des arts de la scène et des arts visuels à l’événement.",
        "pt": "Creditar apenas o realizador ocultaria os contributos da música, artes performativas e artes visuais para o evento."
      },
      "entracte-versions/identical": {
        "nb": "Å anta identiske utgaver ville skjule hvordan fjernet materiale og restaureringsvalg kan endre den eksperimentelle sekvensens varighet og rytme.",
        "en": "Assuming identical editions would obscure how removed footage and restoration choices can alter the experimental sequence’s duration and rhythm.",
        "fr": "Supposer des éditions identiques masquerait l’effet des plans supprimés et des choix de restauration sur la durée et le rythme expérimental.",
        "pt": "Supor edições idênticas ocultaria o efeito de imagens removidas e escolhas de restauração na duração e ritmo experimental."
      },
      "entracte-versions/soundtrack": {
        "nb": "Et historisk musikkakkompagnement kan belyse forestillingens tidsstruktur, men dokumenterer ikke innspilt synkron dialog.",
        "en": "Historical musical accompaniment can illuminate the performance’s temporal structure but does not document recorded synchronized dialogue.",
        "fr": "Un accompagnement musical historique éclaire la structure temporelle du spectacle mais ne documente pas de dialogue synchrone enregistré.",
        "pt": "Um acompanhamento musical histórico esclarece a estrutura temporal do espetáculo mas não documenta diálogo síncrono gravado."
      }
    }
  },
  "scenario_napoleon_1927": {
    "reflection": {
      "nb": "Hvordan kan et panorama, tre selvstendige billedfelt og koordinert fagarbeid gi forskjellige opplevelser av den samme filmvisningen?",
      "en": "How can a panorama, three independent image fields and coordinated craft work create different experiences of the same film exhibition?",
      "fr": "Comment panorama, trois champs d’images autonomes et coordination des métiers créent-ils des expériences différentes d’une même projection ?",
      "pt": "Como podem panorama, três campos de imagem autónomos e coordenação técnica criar experiências diferentes da mesma exibição?"
    },
    "reference": {
      "nb": "Tegn en ufarlig landskapstriptyk i både sammenhengende og kontrasterende paneler. Undersøk hvilke faglige valg som må samordnes for å få panelene til å fungere, og knytt analysen av historiske visninger til den konkrete klippeversjonen.",
      "en": "Draw a harmless landscape triptych with both continuous and contrasting panels. Examine the craft choices that must be coordinated for the panels to work, and relate analysis of historical screenings to the specific edited version.",
      "fr": "Dessinez un triptyque de paysage sans danger en panneaux continus puis contrastés. Examinez les choix techniques à coordonner et rattachez l’analyse des projections historiques à la version montée précise.",
      "pt": "Desenhe um tríptico de paisagem inofensivo com painéis contínuos e contrastantes. Examine escolhas técnicas a coordenar e associe a análise de sessões históricas à versão montada específica."
    },
    "consequences": {
      "napoleon-triptych/single": {
        "nb": "Tre identiske paneler ville fjerne muligheten til å undersøke hvordan tilstøtende bilder utvider rommet eller skaper samtidige kontraster.",
        "en": "Three identical panels would remove the opportunity to examine how adjacent images extend space or create simultaneous contrasts.",
        "fr": "Trois panneaux identiques empêcheraient d’étudier comment les images voisines élargissent l’espace ou créent des contrastes simultanés.",
        "pt": "Três painéis idênticos impediriam estudar como imagens adjacentes ampliam o espaço ou criam contrastes simultâneos."
      },
      "napoleon-triptych/reconstruct": {
        "nb": "Et nytt triptyk kan vise et komposisjonsprinsipp, men fastslår ikke hvordan en bestemt historisk visning organiserte bildene.",
        "en": "A new triptych can demonstrate a compositional principle but does not establish how a particular historical screening arranged its images.",
        "fr": "Un nouveau triptyque illustre un principe de composition sans établir l’agencement des images lors d’une projection historique précise.",
        "pt": "Um novo tríptico ilustra um princípio de composição mas não estabelece como uma sessão histórica específica organizou as imagens."
      },
      "napoleon-team/solo": {
        "nb": "En solokreditering ville skjule det omfattende samarbeidet om fotografi, klipp og romlig utforming som flerbildeløsningen krever.",
        "en": "A solo credit would conceal the extensive collaboration in cinematography, editing and spatial design required by the multi-image form.",
        "fr": "Un crédit solitaire masquerait la collaboration étendue en photographie, montage et conception spatiale exigée par la forme multi-image.",
        "pt": "Um crédito individual ocultaria a colaboração extensa em fotografia, montagem e conceção espacial exigida pela forma de múltiplas imagens."
      },
      "napoleon-team/invent": {
        "nb": "Filmens store omfang gir grunn til å undersøke teamet, men fastslår ikke udokumenterte oppgaver for bestemte medarbeidere.",
        "en": "The film’s scale warrants investigating the team but does not establish undocumented tasks for particular collaborators.",
        "fr": "L’ampleur du film justifie d’étudier l’équipe mais ne prouve pas des tâches non documentées pour des collaborateurs précis.",
        "pt": "A escala do filme justifica investigar a equipa mas não prova tarefas não documentadas de colaboradores específicos."
      },
      "napoleon-editions/universal": {
        "nb": "Å omtale den moderne todelte presentasjonen som urørt ville skjule forskjellen mellom historiske visninger og restaureringens sammenstilling.",
        "en": "Calling the modern two-part presentation untouched would obscure differences between historical screenings and the restoration’s assembly.",
        "fr": "Qualifier la présentation moderne en deux parties d’intacte masquerait les différences entre projections historiques et assemblage de la restauration.",
        "pt": "Chamar intacta à apresentação moderna em duas partes ocultaria diferenças entre sessões históricas e a montagem da restauração."
      },
      "napoleon-editions/average": {
        "nb": "Et gjennomsnitt av katalogvarigheter ville skape en kunstig spilletid som ikke dokumenterer noen bestemt visning eller klippeversjon.",
        "en": "A mean of catalogue runtimes would create an artificial duration that documents no particular screening or edited version.",
        "fr": "Une moyenne des durées de catalogue créerait une durée artificielle qui ne documente aucune projection ni version montée précise.",
        "pt": "Uma média das durações de catálogo criaria uma duração artificial que não documenta nenhuma sessão nem versão montada específica."
      }
    }
  },
  "scenario_un_chien_andalou_1929": {
    "reflection": {
      "nb": "Hvordan kan billedassosiasjoner, felles forfatterskap og alternativ visningskontekst gi en kortfilm en egen drømmelogikk?",
      "en": "How can visual associations, shared authorship and an alternative exhibition context give a short film its own dream logic?",
      "fr": "Comment associations visuelles, écriture collective et contexte de projection alternatif donnent-ils au court métrage sa logique onirique ?",
      "pt": "Como podem associações visuais, autoria partilhada e contexto alternativo de exibição dar a uma curta-metragem uma lógica onírica própria?"
    },
    "reference": {
      "nb": "Sammenlign egne tegninger som forbindes gjennom form og bevegelse snarere enn vanlig kontinuitet. Dokumenter de ulike kreative bidragene, og vurder hvordan en spesialisert visningskontekst gir rom for et slikt formeksperiment.",
      "en": "Compare original drawings connected by shape and movement rather than conventional continuity. Document distinct creative contributions and consider how a specialized exhibition context accommodates this formal experiment.",
      "fr": "Comparez des dessins originaux reliés par la forme et le mouvement plutôt que par la continuité conventionnelle. Documentez les apports créatifs distincts et examinez comment un contexte de projection spécialisé accueille cette expérience formelle.",
      "pt": "Compare desenhos originais ligados pela forma e movimento em vez da continuidade convencional. Documente os contributos criativos distintos e considere como um contexto especializado de exibição acolhe esta experiência formal."
    },
    "consequences": {
      "andalou-association/random": {
        "nb": "Tilfeldig rekkefølge kan skape overraskelser, men gjør det vanskelig å undersøke hvordan en bestemt visuell likhet forbinder ellers ulike motiver.",
        "en": "Random ordering may produce surprises but makes it difficult to study how a particular visual resemblance connects otherwise different motifs.",
        "fr": "Un ordre aléatoire peut surprendre, mais complique l’étude de la ressemblance visuelle qui relie des motifs différents.",
        "pt": "Uma ordem aleatória pode surpreender mas dificulta estudar como uma semelhança visual liga motivos distintos."
      },
      "andalou-association/harm": {
        "nb": "Bokstavelig gjenskaping av skadelige bilder tilfører unødvendig risiko; trygge papirformer kan undersøke overraskelse og diskontinuitet uten skade.",
        "en": "Literal reenactment of harmful imagery adds unnecessary risk; safe paper shapes can explore surprise and discontinuity without harm.",
        "fr": "Reconstituer littéralement des images dangereuses ajoute un risque inutile ; des formes en papier permettent d’étudier surprise et discontinuité sans dommage.",
        "pt": "Recriar literalmente imagens nocivas acrescenta risco desnecessário; formas de papel permitem estudar surpresa e descontinuidade sem danos."
      },
      "andalou-authorship/solo": {
        "nb": "Én kunstners navn ville skjule hvordan manussamarbeid, fotografering og produksjonsarbeid bidrar til de surrealistiske billedforbindelsene.",
        "en": "A single artist’s name would obscure how shared writing, cinematography and production contribute to surreal visual connections.",
        "fr": "Le nom d’un seul artiste masquerait les apports de l’écriture commune, de la photographie et de la production aux associations surréalistes.",
        "pt": "O nome de um só artista ocultaria como escrita conjunta, fotografia e produção contribuem para associações surrealistas."
      },
      "andalou-authorship/ignore": {
        "nb": "Et lite budsjett reduserer ikke betydningen av dokumenterte fagbidrag; å utelate dem ville gi et misvisende bilde av arbeidsprosessen.",
        "en": "A small budget does not diminish documented craft contributions; omitting them would misrepresent the working process.",
        "fr": "Un petit budget ne diminue pas les apports documentés des métiers ; les omettre donnerait une image trompeuse du travail.",
        "pt": "Um orçamento pequeno não diminui contributos técnicos documentados; omiti-los deturparia o processo de trabalho."
      },
      "andalou-exhibition/universal": {
        "nb": "En restaurert tilgangskopi kan gjøre verket tilgjengelig uten å gjenskape de opprinnelige visningsvilkårene eller publikums historiske erfaring.",
        "en": "A restored access copy can make the work available without reproducing original exhibition conditions or the historical audience experience.",
        "fr": "Une copie restaurée rend l’œuvre accessible sans reproduire les conditions initiales de projection ni l’expérience historique du public.",
        "pt": "Uma cópia restaurada torna a obra acessível sem reproduzir condições iniciais de exibição ou a experiência histórica do público."
      },
      "andalou-exhibition/commercial": {
        "nb": "Å anta vanlig langfilmdistribusjon ville skjule hvordan spesialkinoer og alternative finansieringsformer kunne støtte korte avantgardeverk.",
        "en": "Assuming conventional feature distribution would obscure how specialized cinemas and alternative financing could support short avant-garde works.",
        "fr": "Supposer une distribution classique de long métrage masquerait le rôle des salles spécialisées et des financements alternatifs dans les courts métrages d’avant-garde.",
        "pt": "Supor distribuição convencional de longas ocultaria como cinemas especializados e financiamento alternativo apoiavam curtas de vanguarda."
      }
    }
  },
  "scenario_the_passion_of_joan_of_arc_1928": {
    "reflection": {
      "nb": "Hvordan kan ansiktsnærhet, diskontinuerlig klipping og kildekritikk skape emosjonell sammenheng uten å gjøre dramaet til dokumentarisk bevis?",
      "en": "How can facial proximity, discontinuous editing and source criticism create emotional coherence without treating drama as documentary evidence?",
      "fr": "Comment proximité des visages, montage discontinu et critique des sources créent-ils une cohérence émotionnelle sans faire du drame une preuve documentaire ?",
      "pt": "Como podem proximidade facial, montagem descontínua e crítica das fontes criar coerência emocional sem tratar o drama como prova documental?"
    },
    "reference": {
      "nb": "Sammenlign utsnitt og uttrykk i en egen samtale, og prøv to klipperekkefølger som gir ulik romlig orientering, men tydelig følelsesmessig utvikling. Skill rettsprotokollene fra filmens dramatiske komprimering og den bevarte utgaven.",
      "en": "Compare framing and expression in an original conversation, and test two editing orders with different spatial orientation but clear emotional progression. Distinguish trial records from dramatic compression and the surviving edition.",
      "fr": "Comparez cadres et expressions dans une conversation originale, puis essayez deux montages offrant une orientation spatiale différente mais une progression émotionnelle lisible. Distinguez les procès-verbaux de la compression dramatique et de l’édition conservée.",
      "pt": "Compare enquadramento e expressão numa conversa original e teste duas montagens com orientação espacial diferente mas progressão emocional clara. Distinga os registos judiciais da compressão dramática e da edição preservada."
    },
    "consequences": {
      "joan-closeup/cost": {
        "nb": "Et sparsomt utsnitt kan være resultatet av omfattende scenografi og presis lyssetting; bildets enkelhet fastslår ikke produksjonens kostnader.",
        "en": "Sparse framing can result from extensive set design and precise lighting; visual simplicity does not establish production costs.",
        "fr": "Un cadre dépouillé peut résulter de décors importants et d’un éclairage précis ; la simplicité visuelle ne détermine pas les coûts.",
        "pt": "Um enquadramento austero pode resultar de cenografia extensa e iluminação precisa; simplicidade visual não determina custos."
      },
      "joan-closeup/rating": {
        "nb": "En utseendevurdering ville overse hvordan små endringer i blikk og ansiktsuttrykk utvikler skuespillerens emosjonelle fortelling.",
        "en": "An appearance rating would overlook how small changes in gaze and expression develop the performer’s emotional narrative.",
        "fr": "Une note d’apparence négligerait la manière dont de petites variations du regard et de l’expression développent le récit émotionnel.",
        "pt": "Uma avaliação da aparência ignoraria como pequenas mudanças do olhar e expressão desenvolvem a narrativa emocional."
      },
      "joan-editing/rule": {
        "nb": "En ufravikelig kontinuitetsregel ville begrense undersøkelsen av hvordan emosjonell sammenheng kan bestå selv om rommet virker fragmentert.",
        "en": "An inflexible continuity rule would limit exploration of how emotional coherence can persist even when space feels fragmented.",
        "fr": "Une règle de continuité inflexible limiterait l’étude d’une cohérence émotionnelle qui subsiste malgré un espace fragmenté.",
        "pt": "Uma regra inflexível de continuidade limitaria estudar como a coerência emocional subsiste num espaço fragmentado."
      },
      "joan-editing/random": {
        "nb": "Å fjerne alle forbindelser ville gjøre det vanskelig å følge følelsesutviklingen, snarere enn å demonstrere en bevisst diskontinuerlig form.",
        "en": "Removing every connection would make emotional progression difficult to follow rather than demonstrate deliberate discontinuity.",
        "fr": "Supprimer tous les liens rendrait la progression émotionnelle difficile à suivre au lieu de démontrer une discontinuité maîtrisée.",
        "pt": "Eliminar todas as ligações dificultaria acompanhar a progressão emocional em vez de demonstrar uma descontinuidade deliberada."
      },
      "joan-history/literal": {
        "nb": "Selv når replikkene har dokumentariske kilder, er skuespill, bildevalg og tidskomprimering filmatiske fortolkninger.",
        "en": "Even when dialogue has documentary sources, performance, framing and temporal compression are cinematic interpretations.",
        "fr": "Même lorsque les répliques ont des sources documentaires, jeu, cadre et compression temporelle restent des interprétations filmiques.",
        "pt": "Mesmo quando falas têm fontes documentais, interpretação, enquadramento e compressão temporal são interpretações cinematográficas."
      },
      "joan-history/same": {
        "nb": "En antakelse om identiske kopier ville skjule hvordan forkorting og gjenfinning påvirker hvilke billedforbindelser vi faktisk kan analysere.",
        "en": "Assuming identical copies would obscure how shortening and rediscovery affect which visual relationships can actually be analyzed.",
        "fr": "Supposer des copies identiques masquerait comment raccourcissement et redécouverte déterminent les relations visuelles analysables.",
        "pt": "Supor cópias idênticas ocultaria como abreviação e redescoberta afetam as relações visuais que podemos analisar."
      }
    }
  },
  "scenario_mother_1926": {
    "reflection": {
      "nb": "Hvordan kan en gest, en gjenstand og en reaksjon knyttes sammen slik at montasjen utvikler karakteren fremfor bare å illustrere handlingen?",
      "en": "How can a gesture, an object and a reaction be linked so that montage develops character rather than merely illustrating action?",
      "fr": "Comment relier geste, objet et réaction pour que le montage développe le personnage plutôt qu’il n’illustre seulement l’action ?",
      "pt": "Como ligar gesto, objeto e reação para que a montagem desenvolva a personagem em vez de apenas ilustrar a ação?"
    },
    "reference": {
      "nb": "Prøv en kort tegnerekke der en observert gjenstand gir en gest ny betydning og en reaksjon utvikler følelsen videre. Sammenlign dette med alternative montasjeformer, og bevar skillet mellom litterær kilde, filmteamets adaptasjon og den konkrete visningsutgaven.",
      "en": "Try a short drawn sequence in which an observed object changes the meaning of a gesture and a reaction develops the emotion. Compare alternative montage approaches, distinguishing literary source, collaborative adaptation and specific exhibition edition.",
      "fr": "Essayez une courte séquence dessinée où un objet observé modifie le sens d’un geste et une réaction développe l’émotion. Comparez d’autres montages en distinguant source littéraire, adaptation collective et édition projetée.",
      "pt": "Experimente uma sequência desenhada em que um objeto observado altera o sentido de um gesto e uma reação desenvolve a emoção. Compare outras montagens distinguindo fonte literária, adaptação coletiva e edição exibida."
    },
    "consequences": {
      "mother-linkage/arbitrary": {
        "nb": "Tilfeldig blanding kan gi uventede assosiasjoner, men svekker muligheten til å følge hvordan figurens følelser utvikles mellom bildene.",
        "en": "Arbitrary mixing can produce unexpected associations but weakens the ability to follow the character’s emotional development between shots.",
        "fr": "Un mélange arbitraire peut produire des associations inattendues mais affaiblit le suivi de l’évolution émotionnelle entre les plans.",
        "pt": "Uma mistura arbitrária pode produzir associações inesperadas mas enfraquece o acompanhamento da evolução emocional entre planos."
      },
      "mother-linkage/law": {
        "nb": "Å gjøre sammenkobling til en absolutt regel ville skjule hvordan kontrast og andre montasjeformer kan gi et annet dramatisk uttrykk.",
        "en": "Making linkage an absolute rule would conceal how contrast and other montage forms can create a different dramatic expression.",
        "fr": "Faire de la liaison une règle absolue masquerait les expressions dramatiques différentes offertes par le contraste et d’autres formes de montage.",
        "pt": "Tornar a ligação uma regra absoluta ocultaria como contraste e outras montagens criam expressões dramáticas diferentes."
      },
      "mother-adaptation/solo": {
        "nb": "Å kreditere bare regissøren ville skjule forskjellen mellom romanens forfatterskap, adaptasjonen og de visuelle fagbidragene.",
        "en": "Crediting only the director would obscure the distinction between the novel’s authorship, adaptation and visual craft contributions.",
        "fr": "Créditer seulement le réalisateur masquerait la distinction entre auteur du roman, adaptation et apports visuels.",
        "pt": "Creditar apenas o realizador ocultaria a distinção entre autoria do romance, adaptação e contributos visuais."
      },
      "mother-adaptation/literal": {
        "nb": "En filmatisering konstruerer synlige hendelser fra litterært materiale og er derfor ikke et direkte opptak av romanens verden.",
        "en": "An adaptation constructs visible events from literary material and is therefore not a direct recording of the novel’s world.",
        "fr": "Une adaptation construit des événements visibles à partir d’un matériau littéraire et n’est donc pas un enregistrement direct du monde romanesque.",
        "pt": "Uma adaptação constrói acontecimentos visíveis a partir de material literário e não é uma gravação direta do mundo do romance."
      },
      "mother-versions/average": {
        "nb": "Gjennomsnittlig spilletid kan være en statistisk opplysning, men identifiserer ingen av de faktiske arkivkopienes varighet.",
        "en": "An average runtime may be statistical information but identifies neither actual archival copy’s duration.",
        "fr": "Une durée moyenne est une donnée statistique mais n’identifie la durée d’aucune copie d’archives réelle.",
        "pt": "Uma duração média é um dado estatístico mas não identifica a duração de nenhuma cópia de arquivo real."
      },
      "mother-versions/sync": {
        "nb": "Et senere musikkspor kan påvirke den opplevde montasjerytmen uten å være dokumentasjon av opprinnelig synkron dialog.",
        "en": "A later music track can affect perceived montage rhythm without documenting original synchronized dialogue.",
        "fr": "Une musique ultérieure peut modifier le rythme perçu du montage sans documenter un dialogue synchrone original.",
        "pt": "Uma faixa musical posterior pode alterar o ritmo percebido da montagem sem documentar diálogo síncrono original."
      }
    }
  },
  "scenario_the_fall_of_the_romanov_dynasty_1927": {
    "reflection": {
      "nb": "Hvordan kan dokumentert bildeopphav, merket redaksjonell sammenstilling og bevaring av originaler gjøre arkivmontasje etterprøvbar?",
      "en": "How can documented image provenance, labeled editorial juxtaposition and preservation of originals make archival montage verifiable?",
      "fr": "Comment provenance documentée, juxtaposition éditoriale signalée et conservation des originaux rendent-elles le montage d’archives vérifiable ?",
      "pt": "Como podem proveniência documentada, justaposição editorial identificada e preservação dos originais tornar verificável a montagem de arquivo?"
    },
    "reference": {
      "nb": "Registrer kildeidentiteten før utvelgelsen og behold opplysninger om opprinnelig kontekst. Sammenlign to tydelig merkede sammenstillinger av egne tegninger, og bevar alle originale elementer slik at andre kan undersøke de redaksjonelle valgene.",
      "en": "Record source identity before selection and retain the original context. Compare two clearly labeled arrangements of original drawings, preserving every original element so others can examine the editorial choices.",
      "fr": "Enregistrez l’identité des sources avant sélection et conservez leur contexte initial. Comparez deux assemblages clairement signalés de dessins originaux et préservez les éléments pour permettre l’examen des choix éditoriaux.",
      "pt": "Registe a identidade das fontes antes da seleção e preserve o contexto original. Compare dois arranjos claramente identificados de desenhos originais e preserve os elementos para permitir examinar as escolhas editoriais."
    },
    "consequences": {
      "shub-provenance/strip": {
        "nb": "En sømløs kompilasjon uten opphavsinformasjon gjør det vanskelig å etterprøve om bildene stammer fra den konteksten klippet antyder.",
        "en": "A seamless compilation without provenance makes it difficult to verify whether images come from the context implied by the edit.",
        "fr": "Une compilation fluide sans provenance complique la vérification du contexte que suggère le montage.",
        "pt": "Uma compilação fluida sem proveniência dificulta verificar se as imagens vêm do contexto sugerido pela montagem."
      },
      "shub-provenance/invent": {
        "nb": "Oppdiktede datoer og steder ville gi uidentifisert materiale falsk presisjon og kunne føre senere forskere på villspor.",
        "en": "Invented dates and locations would give unidentified material false precision and could mislead later researchers.",
        "fr": "Des dates et lieux inventés donneraient une fausse précision aux éléments non identifiés et risqueraient d’égarer les chercheurs.",
        "pt": "Datas e locais inventados dariam falsa precisão a materiais não identificados e poderiam enganar investigadores posteriores."
      },
      "shub-context/neutral": {
        "nb": "Å fremstille klippet som nøytralt ville skjule hvordan rekkefølge, utvalg og mellomtekster påvirker dokumentarens argument.",
        "en": "Presenting an edit as neutral would obscure how order, selection and intertitles shape the documentary’s argument.",
        "fr": "Présenter le montage comme neutre masquerait comment ordre, sélection et intertitres façonnent l’argument documentaire.",
        "pt": "Apresentar a montagem como neutra ocultaria como ordem, seleção e intertítulos moldam o argumento documental."
      },
      "shub-context/mislabel": {
        "nb": "En uriktig bildetekst kan endre publikums forståelse, men skaper falsk evidens fremfor et etterprøvbart redaksjonelt argument.",
        "en": "An inaccurate caption may change audience understanding but creates false evidence rather than a verifiable editorial argument.",
        "fr": "Une légende inexacte peut modifier la compréhension du public mais crée une fausse preuve plutôt qu’un argument vérifiable.",
        "pt": "Uma legenda incorreta pode mudar a compreensão do público mas cria evidência falsa em vez de argumento verificável."
      },
      "shub-preservation/discard": {
        "nb": "Å kassere uvalgte originaler ville fjerne muligheten for ny kildekritikk og andre fremtidige montasjetolkninger.",
        "en": "Discarding unselected originals would eliminate opportunities for renewed source criticism and future montage interpretations.",
        "fr": "Jeter les originaux écartés supprimerait la possibilité de nouvelles critiques des sources et interprétations du montage.",
        "pt": "Descartar originais não selecionados eliminaria oportunidades de nova crítica das fontes e interpretações futuras da montagem."
      },
      "shub-preservation/same": {
        "nb": "Å anta identiske visningskopier ville skjule hvordan forskjellige varigheter og musikalsk akkompagnement påvirker presentasjonen av arkivmaterialet.",
        "en": "Assuming identical exhibition copies would obscure how different runtimes and musical accompaniment affect presentation of archival material.",
        "fr": "Supposer des copies identiques masquerait l’effet des durées et accompagnements musicaux différents sur la présentation des archives.",
        "pt": "Supor cópias idênticas ocultaria o efeito de durações e acompanhamentos musicais distintos na apresentação do arquivo."
      }
    }
  },
  "scenario_battleship_potemkin_1925": {
    "reflection": {
      "nb": "Hvordan kan kontraster og endret filmvarighet forme tolkningen av en nøytral hendelse uten å gjøre montasjen til historisk dokumentasjon?",
      "en": "How can contrast and altered screen duration shape interpretation of a neutral event without making montage historical evidence?",
      "fr": "Comment contraste et durée filmique modifiée façonnent-ils l’interprétation d’un événement neutre sans faire du montage une preuve historique ?",
      "pt": "Como podem contraste e duração fílmica alterada moldar a interpretação de um evento neutro sem tornar a montagem evidência histórica?"
    },
    "reference": {
      "nb": "Sammenlign ulike kombinasjoner av ufarlige hverdagsbilder og prøv å komprimere eller utvide varigheten av samme aktivitet. Undersøk hvordan formgrepene skaper mening, og hold filmens konstruerte politiske argument adskilt fra uavhengig historisk belegg.",
      "en": "Compare different combinations of harmless everyday images and try compressing or extending the duration of the same activity. Examine how these formal devices produce meaning and distinguish the film’s constructed political argument from independent historical evidence.",
      "fr": "Comparez différentes combinaisons d’images quotidiennes sans danger et comprimez ou étendez la durée de la même activité. Étudiez comment ces procédés produisent du sens et distinguez l’argument politique construit des preuves historiques indépendantes.",
      "pt": "Compare combinações de imagens quotidianas inofensivas e comprima ou prolongue a duração da mesma atividade. Estude como estes recursos produzem sentido e distinga o argumento político construído da evidência histórica independente."
    },
    "consequences": {
      "potemkin-contrast/fixed": {
        "nb": "En antakelse om uforanderlig billedbetydning ville skjule hvordan samme motiv kan tolkes forskjellig avhengig av nabobildene.",
        "en": "Assuming fixed image meaning would obscure how the same motif can be interpreted differently depending on adjacent images.",
        "fr": "Supposer un sens fixe masquerait comment un même motif peut être interprété différemment selon les images voisines.",
        "pt": "Supor sentido fixo ocultaria como o mesmo motivo pode ser interpretado de modo diferente conforme as imagens adjacentes."
      },
      "potemkin-contrast/universal": {
        "nb": "Å forutsi én nødvendig tolkning ville overse at seernes erfaringer og historiske kunnskap kan påvirke hvordan de oppfatter montasjen.",
        "en": "Predicting one inevitable interpretation would overlook how viewers’ experience and historical knowledge can affect their reading of montage.",
        "fr": "Prédire une interprétation inévitable négligerait l’influence de l’expérience et des connaissances historiques des spectateurs.",
        "pt": "Prever uma interpretação inevitável ignoraria como experiência e conhecimento histórico dos espectadores influenciam a leitura da montagem."
      },
      "potemkin-duration/literal": {
        "nb": "Et krav om identisk faktisk og filmisk varighet ville utelukke sammenligningen av komprimert og utvidet tid som øvelsen undersøker.",
        "en": "Requiring real and screen duration to match would exclude the comparison of compressed and extended time that the exercise studies.",
        "fr": "Exiger l’identité des durées réelle et filmique exclurait la comparaison entre temps comprimé et dilaté étudiée dans l’exercice.",
        "pt": "Exigir durações real e fílmica idênticas excluiria a comparação entre tempo comprimido e expandido estudada no exercício."
      },
      "potemkin-duration/record": {
        "nb": "Klippevarigheten er et resultat av formvalg og kan ikke alene brukes til å måle hvor lenge en historisk hendelse faktisk varte.",
        "en": "Edited duration results from formal choices and cannot alone measure how long a historical event actually lasted.",
        "fr": "La durée montée résulte de choix formels et ne mesure pas à elle seule la durée réelle d’un événement historique.",
        "pt": "A duração montada resulta de escolhas formais e não mede por si quanto durou um acontecimento histórico."
      },
      "potemkin-evidence/neutral": {
        "nb": "Å kalle dramatiserte bilder nøytral dokumentasjon ville skjule at iscenesettelse og montasje uttrykker et bestemt politisk perspektiv.",
        "en": "Calling dramatized images neutral documentation would obscure how staging and montage express a particular political perspective.",
        "fr": "Qualifier les images dramatisées de documents neutres masquerait le point de vue politique exprimé par mise en scène et montage.",
        "pt": "Chamar imagens dramatizadas documentação neutra ocultaria como encenação e montagem exprimem uma perspetiva política específica."
      },
      "potemkin-evidence/erase": {
        "nb": "Uten fagkreditering og politisk kontekst blir det vanskeligere å skille filmens kunstneriske konstruksjon fra den historiske hendelsen den fortolker.",
        "en": "Without craft credits and political context, it becomes harder to distinguish the film’s artistic construction from the historical event it interprets.",
        "fr": "Sans crédits techniques ni contexte politique, il devient difficile de distinguer la construction artistique de l’événement historique interprété.",
        "pt": "Sem créditos técnicos nem contexto político torna-se difícil distinguir a construção artística do acontecimento histórico interpretado."
      }
    }
  },
  "scenario_man_with_a_movie_camera_1929": {
    "reflection": {
      "nb": "Hvordan kan en konstruert bydag, synlig klippearbeid og utgavespesifikk musikk gjøre dokumentarens formbevissthet tydelig?",
      "en": "How can a constructed city day, visible editing and edition-specific music reveal the documentary’s awareness of its own form?",
      "fr": "Comment journée urbaine construite, montage rendu visible et musique propre à une édition révèlent-ils la conscience formelle du documentaire ?",
      "pt": "Como podem um dia urbano construído, montagem visível e música específica de uma edição revelar a consciência formal do documentário?"
    },
    "reference": {
      "nb": "Sett sammen egne tegninger av byliv og marker hvor tidsforholdene er konstruert. Synliggjør bidragene fra kamera og klipp, og undersøk hvordan et bestemt akkompagnement former rytmen uten å forveksle rekonstruksjon med originallyd.",
      "en": "Combine original drawings of urban life and mark where temporal relationships are constructed. Make camera and editing contributions visible, and examine how a particular accompaniment shapes rhythm without confusing reconstruction with original recorded sound.",
      "fr": "Assemblez des dessins originaux de la vie urbaine et signalez les rapports temporels construits. Rendez visibles les apports de la caméra et du montage, puis examinez le rythme d’un accompagnement précis sans confondre reconstruction et son original enregistré.",
      "pt": "Combine desenhos originais da vida urbana e assinale relações temporais construídas. Torne visíveis os contributos da câmara e montagem e examine o ritmo de um acompanhamento específico sem confundir reconstrução com som original gravado."
    },
    "consequences": {
      "vertov-city/literal": {
        "nb": "Å kalle den sammensatte bydagen ett uavbrutt opptak ville skjule hvordan valg av steder og tidspunkt skaper dokumentarens struktur.",
        "en": "Calling the assembled city day one continuous recording would obscure how choices of locations and times create the documentary’s structure.",
        "fr": "Présenter la journée urbaine assemblée comme une prise continue masquerait comment les choix de lieux et de moments structurent le documentaire.",
        "pt": "Chamar ao dia urbano montado uma gravação contínua ocultaria como escolhas de locais e momentos estruturam o documentário."
      },
      "vertov-city/covert": {
        "nb": "Skjult filming ville sette samtykket til side uten å være nødvendig for å undersøke bylivets rytmer gjennom tegninger eller avtalte opptak.",
        "en": "Covert filming would disregard consent without being necessary to investigate urban rhythms through drawings or agreed recordings.",
        "fr": "Filmer clandestinement négligerait le consentement sans être nécessaire pour étudier les rythmes urbains par des dessins ou prises convenues.",
        "pt": "Filmar clandestinamente desrespeitaria o consentimento sem ser necessário para estudar ritmos urbanos através de desenhos ou gravações acordadas."
      },
      "vertov-collaboration/solo": {
        "nb": "En solokreditering ville skjule Kaufmans og Svilovas særskilte bidrag til forbindelsen mellom registrerte bilder og den ferdige montasjen.",
        "en": "A solo credit would obscure Kaufman’s and Svilova’s distinct contributions to the relationship between recorded images and finished montage.",
        "fr": "Un crédit solitaire masquerait les contributions distinctes de Kaufman et Svilova au rapport entre images enregistrées et montage achevé.",
        "pt": "Um crédito individual ocultaria os contributos distintos de Kaufman e Svilova para a relação entre imagens registadas e montagem final."
      },
      "vertov-collaboration/invisible": {
        "nb": "Å overse den synlige filmprosessen ville fjerne et sentralt grunnlag for å undersøke hvordan dokumentaren kommenterer sin egen konstruksjon.",
        "en": "Ignoring the visible filmmaking process would remove a central basis for examining how the documentary comments on its own construction.",
        "fr": "Ignorer le processus filmique rendu visible supprimerait une base essentielle pour étudier comment le documentaire commente sa construction.",
        "pt": "Ignorar o processo cinematográfico visível eliminaria uma base central para estudar como o documentário comenta a própria construção."
      },
      "vertov-music/original": {
        "nb": "En rekonstruksjon fra musikknotater kan belyse en historisk visningsintensjon, men er ikke i seg selv et bevart lydopptak fra premieren.",
        "en": "A reconstruction from musical notes can illuminate historical exhibition intentions but is not itself a surviving recording of the premiere.",
        "fr": "Une reconstruction à partir de notes musicales éclaire une intention historique de projection sans être un enregistrement conservé de la première.",
        "pt": "Uma reconstrução a partir de notas musicais esclarece uma intenção histórica de exibição mas não constitui uma gravação preservada da estreia."
      },
      "vertov-music/same": {
        "nb": "Å anta identisk musikk i alle moderne utgaver ville skjule hvordan ulike akkompagnement kan fremheve forskjellige rytmer i montasjen.",
        "en": "Assuming identical music across modern editions would obscure how different accompaniments can emphasize different rhythms in the montage.",
        "fr": "Supposer une musique identique dans les éditions modernes masquerait les rythmes différents que leurs accompagnements peuvent souligner.",
        "pt": "Supor música idêntica nas edições modernas ocultaria ritmos distintos que os acompanhamentos podem salientar na montagem."
      }
    }
  },
  "scenario_earth_1930": {
    "reflection": {
      "nb": "Hvordan kan lyriske naturmotiver, ukrainsk produksjonskontekst og historisk kronologi gi en nyansert forståelse av filmens forhold til bestillingen?",
      "en": "How can lyrical natural motifs, Ukrainian production context and historical chronology provide a nuanced understanding of the film’s relationship to its commission?",
      "fr": "Comment motifs naturels lyriques, contexte de production ukrainien et chronologie historique permettent-ils de nuancer le rapport du film à sa commande ?",
      "pt": "Como podem motivos naturais líricos, contexto de produção ucraniano e cronologia histórica oferecer uma compreensão matizada da relação do filme com a encomenda?"
    },
    "reference": {
      "nb": "Knytt egne naturtegninger sammen gjennom tekstur og varighet og vurder hvordan assosiasjonene går utover bokstavelig handling. Identifiser VUFKUs rolle, og skill filmens politiske bestilling fra dens poetiske form og senere historisk kunnskap.",
      "en": "Connect original nature drawings through texture and duration and consider how their associations go beyond literal action. Identify VUFKU’s role and distinguish the political commission from poetic form and later historical knowledge.",
      "fr": "Reliez des dessins de nature par texture et durée et examinez leurs associations au-delà de l’action littérale. Identifiez le rôle de VUFKU et distinguez commande politique, forme poétique et connaissances historiques ultérieures.",
      "pt": "Ligue desenhos originais da natureza através de textura e duração e examine associações para além da ação literal. Identifique o papel da VUFKU e distinga encomenda política, forma poética e conhecimento histórico posterior."
    },
    "consequences": {
      "earth-lyric/literal": {
        "nb": "Et krav om bokstavelig handling ville begrense muligheten til å la landskap og hverdagsgjenstander skape poetisk mening gjennom gjentakelse.",
        "en": "Requiring literal action would limit opportunities for landscape and everyday objects to produce poetic meaning through repetition.",
        "fr": "Exiger une action littérale limiterait la possibilité pour paysages et objets quotidiens de produire du sens poétique par répétition.",
        "pt": "Exigir ação literal limitaria a possibilidade de paisagens e objetos quotidianos produzirem sentido poético por repetição."
      },
      "earth-lyric/universal": {
        "nb": "Én universell montasjeformel ville skjule hvordan varighet og naturmotiver må tilpasses den enkelte filmens uttrykk.",
        "en": "A universal montage formula would obscure how duration and natural motifs must be adapted to each film’s expression.",
        "fr": "Une formule universelle de montage masquerait l’adaptation de la durée et des motifs naturels à l’expression de chaque film.",
        "pt": "Uma fórmula universal de montagem ocultaria a adaptação da duração e motivos naturais à expressão de cada filme."
      },
      "earth-ukraine/erase": {
        "nb": "Å utelate VUFKU ville gjøre den særskilte ukrainske produksjons- og utdanningshistorien vanskeligere å forstå.",
        "en": "Omitting VUFKU would make the distinctive Ukrainian history of production and training harder to understand.",
        "fr": "Omettre VUFKU compliquerait la compréhension de l’histoire ukrainienne spécifique de la production et de la formation.",
        "pt": "Omitir VUFKU dificultaria compreender a história ucraniana específica da produção e formação."
      },
      "earth-ukraine/solo": {
        "nb": "En isolert regissørfortelling ville skjule institusjonelle rammer som påvirket mulighetene for Dovzhenkos filmarbeid.",
        "en": "An isolated director narrative would conceal the institutional conditions that shaped opportunities for Dovzhenko’s filmmaking.",
        "fr": "Un récit centré sur le seul réalisateur masquerait les conditions institutionnelles ayant façonné les possibilités de travail de Dovjenko.",
        "pt": "Uma narrativa centrada apenas no realizador ocultaria as condições institucionais que moldaram as possibilidades de trabalho de Dovjenko."
      },
      "earth-hindsight/predict": {
        "nb": "Å tilskrive produksjonen full kunnskap om senere hendelser ville forvrenge kronologien og gjøre ettertidens perspektiv til en udokumentert samtidsholdning.",
        "en": "Attributing full knowledge of later events to the production would distort chronology and turn hindsight into an unsupported contemporary position.",
        "fr": "Attribuer à la production une connaissance complète des événements ultérieurs fausserait la chronologie et transformerait le recul historique en position contemporaine non étayée.",
        "pt": "Atribuir à produção conhecimento completo de acontecimentos posteriores distorceria a cronologia e converteria a retrospetiva numa posição contemporânea sem suporte."
      },
      "earth-hindsight/neutral": {
        "nb": "Et politisk bestillingsverk kan undersøkes som historisk uttrykk, men dokumenterer ikke i seg selv kollektiviseringens faktiske resultater.",
        "en": "A politically commissioned work can be examined as historical expression but does not itself document the actual outcomes of collectivization.",
        "fr": "Une œuvre de commande politique peut être étudiée comme expression historique sans documenter en elle-même les résultats réels de la collectivisation.",
        "pt": "Uma obra de encomenda política pode ser estudada como expressão histórica mas não documenta por si os resultados reais da coletivização."
      }
    }
  },
  "scenario_october_1928": {
    "reflection": {
      "nb": "Hvordan kan symbolsk sammenstilling, dokumentert jubileumskontekst og versjonskritikk skille filmens ideer fra historiske fakta?",
      "en": "How can symbolic juxtaposition, documented anniversary context and version criticism distinguish cinematic ideas from historical facts?",
      "fr": "Comment juxtaposition symbolique, contexte commémoratif documenté et critique des versions distinguent-ils les idées filmiques des faits historiques ?",
      "pt": "Como podem justaposição simbólica, contexto comemorativo documentado e crítica de versões distinguir ideias cinematográficas de factos históricos?"
    },
    "reference": {
      "nb": "Sammenlign egne par av nøytrale gjenstander og drøft flere mulige tolkninger. Sett filmens iscenesatte bilder i jubileumsbestillingens politiske sammenheng, og dokumenter klippeendringer og den konkrete visningsutgaven før du trekker historiske slutninger.",
      "en": "Compare original pairs of neutral objects and discuss several possible interpretations. Situate the staged imagery within the political anniversary commission and document editing changes and the specific exhibition edition before drawing historical conclusions.",
      "fr": "Comparez des paires originales d’objets neutres et discutez plusieurs interprétations. Situez les images mises en scène dans la commande commémorative politique et documentez les remontages et l’édition projetée avant toute conclusion historique.",
      "pt": "Compare pares originais de objetos neutros e discuta várias interpretações. Situe as imagens encenadas na encomenda comemorativa política e documente alterações de montagem e a edição exibida antes de tirar conclusões históricas."
    },
    "consequences": {
      "october-concept/fixed": {
        "nb": "En påstand om én uunngåelig tolkning ville skjule hvordan kulturell kunnskap og sammenheng kan påvirke seerens symbolske assosiasjoner.",
        "en": "Claiming one inevitable interpretation would obscure how cultural knowledge and context can influence symbolic associations.",
        "fr": "Affirmer une interprétation inévitable masquerait l’influence des connaissances culturelles et du contexte sur les associations symboliques.",
        "pt": "Afirmar uma interpretação inevitável ocultaria a influência do conhecimento cultural e contexto nas associações simbólicas."
      },
      "october-concept/fact": {
        "nb": "En symbolsk forbindelse kan uttrykke en idé, men den beviser ikke at de sammenstilte motivene har en dokumentert historisk sammenheng.",
        "en": "A symbolic connection can express an idea but does not prove that the juxtaposed motifs have a documented historical relationship.",
        "fr": "Une liaison symbolique exprime une idée mais ne prouve pas un rapport historique documenté entre les motifs juxtaposés.",
        "pt": "Uma ligação simbólica exprime uma ideia mas não prova uma relação histórica documentada entre os motivos justapostos."
      },
      "october-reconstruction/news": {
        "nb": "Å merke iscenesatte bilder som samtidige nyhetsopptak ville gjøre en senere fortolkning til falskt primærkildebelegg.",
        "en": "Labeling staged images as contemporary news footage would turn a later interpretation into false primary-source evidence.",
        "fr": "Présenter des images mises en scène comme actualités contemporaines transformerait une interprétation ultérieure en fausse source primaire.",
        "pt": "Identificar imagens encenadas como atualidades contemporâneas transformaria uma interpretação posterior em falsa fonte primária."
      },
      "october-reconstruction/erase": {
        "nb": "Uten jubileumsbestillingen blir det vanskeligere å vurdere hvorfor bestemte historiske motiver ble valgt og gitt en bestemt politisk betydning.",
        "en": "Without the anniversary commission, it becomes harder to assess why particular historical motifs were selected and given a specific political meaning.",
        "fr": "Sans la commande commémorative, il devient difficile d’évaluer pourquoi certains motifs historiques ont reçu un sens politique précis.",
        "pt": "Sem a encomenda comemorativa, torna-se difícil avaliar por que motivos históricos específicos foram selecionados e receberam um sentido político particular."
      },
      "october-cuts/ignore": {
        "nb": "Å utelate dokumentert politisk omklipping ville skjule hvordan filmens historiske argument kunne forandres etter produksjonsarbeidet.",
        "en": "Omitting documented political re-editing would obscure how the film’s historical argument could change after production work.",
        "fr": "Omettre les remontages politiques documentés masquerait comment l’argument historique du film a pu changer après la production.",
        "pt": "Omitir remontagens políticas documentadas ocultaria como o argumento histórico do filme pôde mudar após a produção."
      },
      "october-cuts/same": {
        "nb": "Å likestille alle utgaver ville gjøre det vanskelig å vite hvilke symbolske forbindelser og historiske referanser som faktisk finnes i den analyserte kopien.",
        "en": "Equating all editions would make it difficult to know which symbolic connections and historical references actually appear in the analyzed copy.",
        "fr": "Assimiler toutes les éditions compliquerait l’identification des liens symboliques et références historiques présents dans la copie étudiée.",
        "pt": "Equiparar todas as edições dificultaria identificar quais ligações simbólicas e referências históricas existem na cópia analisada."
      }
    }
  },
  "scenario_mr_west_bolsheviks_1924": {
    "reflection": {
      "nb": "Hvordan kan konstruert filmgeografi, omformede komiske sjangertrekk og verkstedsamarbeid belyse filmens satire?",
      "en": "How can constructed screen geography, transformed comic genre conventions and workshop collaboration illuminate the film’s satire?",
      "fr": "Comment géographie filmique construite, conventions comiques transformées et collaboration d’atelier éclairent-elles la satire du film ?",
      "pt": "Como podem geografia fílmica construída, convenções cómicas transformadas e colaboração de oficina esclarecer a sátira do filme?"
    },
    "reference": {
      "nb": "Lag to tegninger av adskilte hverdagsrom og test hvordan samsvarende retninger kan få dem til å oppleves som sammenhengende. Undersøk deretter sjangerlån og satire som historiske formvalg, og dokumenter verkstedets samarbeid og den valgte visningsformen separat.",
      "en": "Draw two separate everyday spaces and test how matching directions can make them feel connected. Examine genre borrowing and satire as historical formal choices, and document workshop collaboration separately from the chosen exhibition format.",
      "fr": "Dessinez deux espaces quotidiens distincts et testez comment des directions concordantes les font paraître reliés. Étudiez emprunts génériques et satire comme choix formels historiques, et documentez séparément collaboration d’atelier et mode de projection.",
      "pt": "Desenhe dois espaços quotidianos distintos e teste como direções correspondentes os fazem parecer ligados. Examine empréstimos de género e sátira como escolhas formais históricas e documente separadamente colaboração de oficina e modo de exibição."
    },
    "consequences": {
      "west-geography/actual": {
        "nb": "En overbevisende romlig overgang kan oppstå gjennom klipping selv om de fotograferte eller tegnede stedene ikke ligger ved siden av hverandre.",
        "en": "A convincing spatial transition can emerge through editing even when the photographed or drawn locations are not physically adjacent.",
        "fr": "Une transition spatiale convaincante peut naître du montage même si les lieux photographiés ou dessinés ne sont pas voisins.",
        "pt": "Uma transição espacial convincente pode surgir da montagem mesmo quando os locais fotografados ou desenhados não são adjacentes."
      },
      "west-geography/law": {
        "nb": "Å anta identiske slutninger hos alle seere ville overse hvordan erfaring og visuelle holdepunkter påvirker forståelsen av konstruert rom.",
        "en": "Assuming identical inferences by all viewers would overlook how experience and visual cues influence understanding of constructed space.",
        "fr": "Supposer des déductions identiques chez tous les spectateurs négligerait l’influence de l’expérience et des repères visuels sur l’espace construit.",
        "pt": "Supor inferências idênticas de todos os espectadores ignoraria como experiência e referências visuais influenciam a compreensão do espaço construído."
      },
      "west-genre/copy": {
        "nb": "Å behandle parodien som en eksakt kopi ville skjule hvordan lånte komiske konvensjoner får ny mening i en annen politisk sammenheng.",
        "en": "Treating parody as an exact copy would obscure how borrowed comic conventions acquire new meanings in a different political context.",
        "fr": "Traiter la parodie comme une copie exacte masquerait les nouveaux sens des conventions comiques empruntées dans un autre contexte politique.",
        "pt": "Tratar a paródia como cópia exata ocultaria como convenções cómicas emprestadas ganham novo sentido noutro contexto político."
      },
      "west-genre/literal": {
        "nb": "En bokstavelig lesning av nasjonale stereotypier ville forveksle satiriske karakterkonstruksjoner med faktiske beskrivelser av befolkninger.",
        "en": "A literal reading of national stereotypes would confuse satirical character constructions with factual descriptions of populations.",
        "fr": "Une lecture littérale des stéréotypes nationaux confondrait personnages satiriques et descriptions factuelles de populations.",
        "pt": "Uma leitura literal de estereótipos nacionais confundiria construções satíricas de personagens com descrições factuais de populações."
      },
      "west-workshop/solo": {
        "nb": "Én udifferensiert skaperkreditering ville skjule hvordan skuespillere og verkstedets praktiske eksperimenter bidrar til filmens komiske uttrykk.",
        "en": "One undifferentiated creator credit would conceal how performers and workshop experiments contribute to the film’s comic expression.",
        "fr": "Un crédit unique et indifférencié masquerait les apports des interprètes et expériences d’atelier à l’expression comique du film.",
        "pt": "Um crédito único indiferenciado ocultaria como intérpretes e experiências de oficina contribuem para a expressão cómica do filme."
      },
      "west-workshop/sync": {
        "nb": "Levende piano ved en senere visning kan påvirke vitsenes rytme, men dokumenterer ikke dialog innspilt under stumfilmproduksjonen.",
        "en": "Live piano at a later screening can affect comic timing but does not document dialogue recorded during silent-film production.",
        "fr": "Le piano joué lors d’une projection ultérieure peut influer sur le rythme comique sans documenter un dialogue enregistré au tournage muet.",
        "pt": "Piano ao vivo numa exibição posterior pode influenciar o ritmo cómico mas não documenta diálogo gravado durante a produção muda."
      }
    }
  },
  "scenario_a_page_of_madness_1926": {
    "reflection": {
      "nb": "Hvordan kan overlappende bilder, skiftende varighet og levende fortellerpraksis forme subjektiv persepsjon uten å gjøre filmstil til en diagnose?",
      "en": "How can overlapping images, changing durations and live narration shape subjective perception without turning film style into a diagnosis?",
      "fr": "Comment images superposées, durées variables et narration vivante façonnent-elles la perception subjective sans transformer le style en diagnostic ?",
      "pt": "Como podem imagens sobrepostas, durações variáveis e narração ao vivo moldar a perceção subjetiva sem transformar o estilo em diagnóstico?"
    },
    "reference": {
      "nb": "Prøv ulike varigheter og overlappende tegninger av et vanlig forestilt øyeblikk. Drøft hvordan rytmen skaper usikkerhet uten å trekke medisinske slutninger, og dokumenter japansk litterært og teknisk samarbeid samt forskjellen mellom benshi-visning og den senere bevarte versjonen.",
      "en": "Test different durations and overlapping drawings of an ordinary imagined moment. Discuss how rhythm creates uncertainty without drawing medical conclusions, and document Japanese literary and technical collaboration alongside the distinction between benshi exhibition and the later surviving edition.",
      "fr": "Essayez des durées variées et des dessins superposés d’un instant ordinaire imaginé. Discutez l’incertitude créée par le rythme sans conclusion médicale, et documentez la collaboration littéraire et technique japonaise ainsi que la distinction entre projection avec benshi et version conservée ultérieure.",
      "pt": "Teste durações variadas e desenhos sobrepostos de um momento quotidiano imaginado. Discuta a incerteza criada pelo ritmo sem conclusões médicas e documente colaboração literária e técnica japonesa e a distinção entre exibição com benshi e versão preservada posterior."
    },
    "consequences": {
      "page-subjectivity/diagnose": {
        "nb": "Å bruke visuelle formgrep som diagnose ville blande kunstnerisk fremstilling av persepsjon med medisinsk kunnskap om mennesker.",
        "en": "Using visual devices as diagnosis would confuse artistic representation of perception with medical knowledge about people.",
        "fr": "Utiliser des procédés visuels comme diagnostic confondrait représentation artistique de la perception et connaissance médicale des personnes.",
        "pt": "Usar recursos visuais como diagnóstico confundiria representação artística da perceção com conhecimento médico sobre pessoas."
      },
      "page-subjectivity/stigma": {
        "nb": "En poengsum som kobler psykisk sykdom til frykt ville forsterke stereotypier fremfor å undersøke hvordan klipperytme skaper usikkerhet.",
        "en": "A score linking mental illness to fear would reinforce stereotypes rather than examine how editing rhythm creates uncertainty.",
        "fr": "Une note associant maladie psychique et peur renforcerait les stéréotypes au lieu d’étudier l’incertitude créée par le rythme du montage.",
        "pt": "Uma pontuação que liga doença mental ao medo reforçaria estereótipos em vez de estudar a incerteza criada pelo ritmo da montagem."
      },
      "page-collaboration/solo": {
        "nb": "En kreditering av Kinugasa alene ville skjule hvordan litterært samarbeid og visuelle fagbidrag formet den modernistiske fremstillingen.",
        "en": "Crediting Kinugasa alone would conceal how literary collaboration and visual craft contributions shaped the modernist representation.",
        "fr": "Créditer uniquement Kinugasa masquerait les apports de la collaboration littéraire et des métiers visuels à la représentation moderniste.",
        "pt": "Creditar apenas Kinugasa ocultaria como colaboração literária e contributos visuais moldaram a representação modernista."
      },
      "page-collaboration/erase": {
        "nb": "Å fjerne japanske institusjoner ville gjøre filmens modernisme vanskeligere å forstå i forhold til dens egen litteratur- og visningskultur.",
        "en": "Removing Japanese institutions would make the film’s modernism harder to understand in relation to its own literary and exhibition culture.",
        "fr": "Effacer les institutions japonaises compliquerait la compréhension du modernisme du film dans sa propre culture littéraire et de projection.",
        "pt": "Apagar instituições japonesas dificultaria compreender o modernismo do filme em relação à sua própria cultura literária e de exibição."
      },
      "page-benshi/sync": {
        "nb": "Levende benshi-fortelling kunne gi publikum en verbal tolkningsramme, men er ikke det samme som innspilt synkron dialog i filmen.",
        "en": "Live benshi narration could provide audiences with a verbal interpretive frame but is not the same as synchronized dialogue recorded in the film.",
        "fr": "La narration vivante du benshi pouvait offrir un cadre interprétatif verbal sans être un dialogue synchrone enregistré dans le film.",
        "pt": "A narração ao vivo do benshi podia oferecer um quadro interpretativo verbal mas não equivale a diálogo síncrono gravado no filme."
      },
      "page-benshi/identical": {
        "nb": "Å anta identitet mellom original og gjenoppdaget versjon ville skjule usikkerheten om hvilke billedforbindelser det opprinnelige publikummet kunne se.",
        "en": "Assuming identity between original and rediscovered editions would obscure uncertainty about which visual relationships the original audience could see.",
        "fr": "Supposer l’identité des versions originale et retrouvée masquerait l’incertitude sur les rapports visuels accessibles au public initial.",
        "pt": "Supor identidade entre versões original e redescoberta ocultaria a incerteza sobre relações visuais acessíveis ao público inicial."
      }
    }
  },
  "scenario_laborers_love_1922": {
    "reflection": {
      "nb": "Hvordan kan visuelle ordspill, tospråklige mellomtekster og dokumentasjon av bevart materiale belyse tidlig studiokomedie i Shanghai?",
      "en": "How can visual puns, bilingual intertitles and documentation of surviving material illuminate early Shanghai studio comedy?",
      "fr": "Comment jeux de mots visuels, intertitres bilingues et documentation des éléments conservés éclairent-ils la comédie de studio du Shanghai ancien ?",
      "pt": "Como podem trocadilhos visuais, intertítulos bilingues e documentação do material preservado esclarecer a comédia de estúdio inicial de Xangai?"
    },
    "reference": {
      "nb": "Tegn en ufarlig vits der en gjenstands uventede endring skaper en reaksjon. Sammenlign deretter de to språksporenes formuleringer, og skill Mingxings produksjonshistorie fra filmens bevaring og moderne restaurering.",
      "en": "Draw a harmless gag in which an unexpected change to an object creates a reaction. Compare the wording of the two language tracks, then distinguish Mingxing’s production history from the film’s survival and modern restoration.",
      "fr": "Dessinez un gag sans danger où la transformation inattendue d’un objet provoque une réaction. Comparez ensuite les formulations des deux langues et distinguez l’histoire de Mingxing de la conservation et de la restauration moderne du film.",
      "pt": "Desenhe uma gag inofensiva em que uma mudança inesperada de um objeto provoca uma reação. Compare as formulações das duas línguas e distinga a história da Mingxing da preservação e restauração moderna do filme."
    },
    "consequences": {
      "labor-comedy/risk": {
        "nb": "En risikofylt fysisk vits ville utsette utøverne for unødvendig fare når tegnede rekvisitter kan undersøke den samme komiske timingen.",
        "en": "A risky physical gag would expose performers to unnecessary danger when drawn props can explore the same comic timing.",
        "fr": "Un gag physique risqué exposerait les interprètes à un danger inutile alors que des accessoires dessinés permettent d’étudier le même rythme comique.",
        "pt": "Uma gag física arriscada exporia intérpretes a perigo desnecessário quando adereços desenhados permitem estudar o mesmo ritmo cómico."
      },
      "labor-comedy/copy": {
        "nb": "Nye tegninger kan vise hvordan en visuell overraskelse fungerer, men dokumenterer ikke hvilket trickutstyr studioet faktisk brukte.",
        "en": "New drawings can show how a visual surprise works but do not document which trick equipment the studio actually used.",
        "fr": "De nouveaux dessins illustrent le fonctionnement d’une surprise visuelle sans documenter le matériel de trucage réellement employé.",
        "pt": "Novos desenhos ilustram uma surpresa visual mas não documentam o equipamento de trucagem realmente utilizado."
      },
      "labor-bilingual/erase": {
        "nb": "En umerket erstatningstekst ville skjule forskjellene mellom de historiske kinesiske og engelske formuleringene og gjøre oversettelsesvalgene vanskeligere å analysere.",
        "en": "An unlabeled replacement text would conceal differences between historical Chinese and English wording and make translation choices harder to analyze.",
        "fr": "Un texte de remplacement non signalé masquerait les différences entre formulations chinoises et anglaises historiques et compliquerait l’analyse des choix de traduction.",
        "pt": "Um texto de substituição não identificado ocultaria diferenças entre formulações históricas chinesas e inglesas e dificultaria analisar escolhas de tradução."
      },
      "labor-bilingual/sync": {
        "nb": "Tospråklige mellomtekster viser skriftlig formidling til ulike lesere, men beviser ikke at replikker ble innspilt på to språk.",
        "en": "Bilingual intertitles demonstrate written communication to different readers but do not prove that dialogue was recorded in two languages.",
        "fr": "Les intertitres bilingues témoignent d’une communication écrite à différents lecteurs mais ne prouvent pas l’enregistrement de dialogues en deux langues.",
        "pt": "Intertítulos bilingues demonstram comunicação escrita para leitores distintos mas não provam que diálogos foram gravados em duas línguas."
      },
      "labor-survival/first": {
        "nb": "Å forveksle tidligste kjente bevarte komplette film med første produserte film ville gjøre tapte verk usynlige i filmhistorien.",
        "en": "Confusing the earliest known surviving complete film with the first film produced would erase lost works from film history.",
        "fr": "Confondre le plus ancien film complet connu conservé avec le premier film produit effacerait les œuvres perdues de l’histoire du cinéma.",
        "pt": "Confundir o filme completo preservado mais antigo conhecido com o primeiro produzido apagaria obras perdidas da história do cinema."
      },
      "labor-survival/master": {
        "nb": "En moderne restaurering kan gi tydeligere tilgang til materialet, men dokumenterer ikke alene alle forhold ved den opprinnelige kinovisningen.",
        "en": "A modern restoration can provide clearer access to the material but cannot alone establish every condition of the original theatrical screening.",
        "fr": "Une restauration moderne facilite l’accès au matériau mais ne documente pas à elle seule toutes les conditions de la projection originale.",
        "pt": "Uma restauração moderna facilita o acesso ao material mas não documenta por si todas as condições da exibição original."
      }
    }
  },
  "scenario_a_throw_of_dice_1929": {
    "reflection": {
      "nb": "Hvordan kan landskapets skala, internasjonalt produksjonssamarbeid og et senere musikkspor påvirke en adaptasjons visuelle og rytmiske uttrykk?",
      "en": "How can landscape scale, international production collaboration and a later score influence an adaptation’s visual and rhythmic expression?",
      "fr": "Comment échelle du paysage, collaboration internationale et musique ultérieure influencent-elles l’expression visuelle et rythmique d’une adaptation ?",
      "pt": "Como podem escala da paisagem, colaboração internacional e música posterior influenciar a expressão visual e rítmica de uma adaptação?"
    },
    "reference": {
      "nb": "Sammenlign plasseringen av en figur i to egne landskapstegninger. Dokumenter de indiske og internasjonale produksjonsbidragene separat, og drøft hvordan musikken i den valgte visningen endrer opplevd rytme uten å tilskrive den originalopptaket.",
      "en": "Compare character placement in two original landscape drawings. Document Indian and international production contributions separately, and discuss how music in the chosen screening changes perceived rhythm without attributing it to the original recording.",
      "fr": "Comparez la place d’un personnage dans deux dessins de paysage. Documentez séparément les apports indiens et internationaux, puis examinez le rythme produit par la musique de la projection choisie sans l’attribuer au tournage original.",
      "pt": "Compare a posição de uma personagem em dois desenhos de paisagem. Documente separadamente os contributos indianos e internacionais e discuta o ritmo produzido pela música da exibição escolhida sem a atribuir à gravação original."
    },
    "consequences": {
      "dice-landscape/choice-1": {
        "nb": "Utskiftbare bakgrunner ville skjule hvordan landskapets proporsjoner og avstand til figurene kan gi en dramatisk situasjon særpreg.",
        "en": "Interchangeable backgrounds would obscure how landscape proportions and distance from characters can give a dramatic situation its character.",
        "fr": "Des arrière-plans interchangeables masqueraient comment proportions du paysage et distance des personnages singularisent une situation dramatique.",
        "pt": "Fundos intercambiáveis ocultariam como proporções da paisagem e distância das personagens singularizam uma situação dramática."
      },
      "dice-landscape/choice-2": {
        "nb": "En oppdiktet tegning kan undersøke landskapskomposisjon, men etablerer ikke hvor den historiske filmen ble tatt opp.",
        "en": "An invented drawing can explore landscape composition but does not establish where the historical film was shot.",
        "fr": "Un dessin inventé permet d’étudier la composition paysagère sans établir où le film historique a été tourné.",
        "pt": "Um desenho inventado permite estudar composição paisagística mas não estabelece onde o filme histórico foi rodado."
      },
      "dice-coproduction/choice-0": {
        "nb": "Én nasjonal merkelapp ville skjule hvordan indiske kreative bidrag og internasjonale selskaper inngikk i samme produksjon.",
        "en": "A single national label would obscure how Indian creative contributions and international companies participated in the same production.",
        "fr": "Une étiquette nationale unique masquerait les apports créatifs indiens et la participation de sociétés internationales à la même production.",
        "pt": "Uma etiqueta nacional única ocultaria contributos criativos indianos e participação de empresas internacionais na mesma produção."
      },
      "dice-coproduction/choice-2": {
        "nb": "Uten den lokale konteksten blir det vanskeligere å forstå hvilken rolle indiske produsenter, utøvere og fagarbeidere spilte i filmens tilblivelse.",
        "en": "Without local context, it becomes harder to understand the role Indian producers, performers and craftspeople played in making the film.",
        "fr": "Sans contexte local, il devient difficile de comprendre le rôle des producteurs, interprètes et techniciens indiens dans la création du film.",
        "pt": "Sem contexto local, torna-se difícil compreender o papel de produtores, intérpretes e técnicos indianos na criação do filme."
      },
      "dice-score/choice-0": {
        "nb": "En senere musikkbestilling kan forme den moderne opplevelsen, men dokumenterer ikke synkron dialog fra stumfilmproduksjonen.",
        "en": "A later commissioned score can shape modern viewing but does not document synchronized dialogue from silent-film production.",
        "fr": "Une musique commandée ultérieurement façonne la réception moderne sans documenter de dialogue synchrone du tournage muet.",
        "pt": "Música encomendada posteriormente molda a receção moderna mas não documenta diálogo síncrono da produção muda."
      },
      "dice-score/choice-1": {
        "nb": "Å anta identisk akkompagnement ved alle visninger ville skjule hvordan forskjellige musikalske uttrykk kan endre landskapsbildenes rytme.",
        "en": "Assuming identical accompaniment at every screening would obscure how different musical approaches can change the rhythm of landscape images.",
        "fr": "Supposer un accompagnement identique à chaque projection masquerait l’effet de différentes approches musicales sur le rythme des paysages.",
        "pt": "Supor acompanhamento idêntico em cada exibição ocultaria o efeito de abordagens musicais distintas no ritmo das paisagens."
      }
    }
  },
  "scenario_growth_of_the_soil_1921": {
    "reflection": {
      "nb": "Hvordan kan årstidslys, litterær adaptasjon og dokumentert musikkhistorie belyse forholdet mellom menneske og landskap i Markens grøde?",
      "en": "How can seasonal light, literary adaptation and documented music history illuminate the relationship between people and landscape in Growth of the Soil?",
      "fr": "Comment lumière saisonnière, adaptation littéraire et histoire musicale documentée éclairent-elles le rapport entre êtres humains et paysage dans L’Éveil de la glèbe ?",
      "pt": "Como podem luz sazonal, adaptação literária e história musical documentada esclarecer a relação entre pessoas e paisagem em Growth of the Soil?"
    },
    "reference": {
      "nb": "Prøv to landskapstegninger der årstidslys og figurens størrelse endrer opplevelsen av bygdemiljøet. Skill romanens og filmens kreative valg fra senere mottakelse, og undersøk Halvorsens musikk som et eget historisk lag ved siden av bevarte og rekonstruerte bilder.",
      "en": "Try two landscape drawings where seasonal light and character scale change the perception of the rural setting. Distinguish creative choices in novel and film from later reception, and examine Halvorsen’s music as a historical layer alongside surviving and reconstructed images.",
      "fr": "Essayez deux paysages dessinés où lumière saisonnière et taille du personnage modifient la perception du milieu rural. Distinguez les choix créatifs du roman et du film de leur réception ultérieure et étudiez la musique de Halvorsen à côté des images conservées et reconstruites.",
      "pt": "Experimente dois desenhos de paisagem onde luz sazonal e escala da personagem alterem a perceção do meio rural. Distinga escolhas criativas do romance e filme da receção posterior e examine a música de Halvorsen como camada histórica junto das imagens preservadas e reconstruídas."
    },
    "consequences": {
      "soil-landscape/choice-1": {
        "nb": "Hvis landskapet bare blir bakgrunn, forsvinner muligheten til å undersøke hvordan årstider og menneskelig skala former fortellingens rom.",
        "en": "If landscape becomes mere background, the opportunity to study how seasons and human scale shape narrative space disappears.",
        "fr": "Si le paysage devient un simple fond, on perd la possibilité d’étudier comment saisons et échelle humaine façonnent l’espace narratif.",
        "pt": "Se a paisagem se tornar mero fundo, perde-se a possibilidade de estudar como estações e escala humana moldam o espaço narrativo."
      },
      "soil-landscape/choice-2": {
        "nb": "Fiktiv landskapsfremstilling er ikke dokumentasjon av alle bygdesamfunn; stereotypier ville skjule variasjoner i virkelige menneskers erfaringer.",
        "en": "Fictional landscape representation does not document all rural communities; stereotypes would obscure variations in real people’s experiences.",
        "fr": "La représentation fictive du paysage ne documente pas toutes les communautés rurales ; les stéréotypes masqueraient la diversité des expériences réelles.",
        "pt": "A representação fictícia da paisagem não documenta todas as comunidades rurais; estereótipos ocultariam a diversidade das experiências reais."
      },
      "soil-adaptation/choice-0": {
        "nb": "Å tilskrive alle filmvalg romanforfatteren ville skjule regissørens, fotografens og produksjonens selvstendige arbeid med adaptasjonen.",
        "en": "Attributing every film choice to the novelist would conceal the director’s, cinematographer’s and production team’s distinct adaptation work.",
        "fr": "Attribuer tous les choix filmiques au romancier masquerait le travail propre du réalisateur, de la photographie et de l’équipe de production.",
        "pt": "Atribuir todas as escolhas cinematográficas ao romancista ocultaria o trabalho próprio do realizador, fotografia e equipa de produção."
      },
      "soil-adaptation/choice-2": {
        "nb": "Senere politisk mottakelse er viktig kontekst, men kan ikke alene fastslå hva hvert medlem av filmteamet mente eller planla i 1921.",
        "en": "Later political reception is important context but cannot alone establish what every member of the filmmaking team intended in 1921.",
        "fr": "La réception politique ultérieure est un contexte important mais ne détermine pas à elle seule les intentions de chaque membre de l’équipe en 1921.",
        "pt": "A receção política posterior é contexto importante mas não estabelece por si as intenções de cada membro da equipa em 1921."
      },
      "soil-music/choice-0": {
        "nb": "En orkesterkomposisjon kan dokumentere et musikalsk verk knyttet til filmen uten å være en innspilt dialog som var synkronisert med bildene.",
        "en": "An orchestral composition can document a musical work associated with the film without being recorded dialogue synchronized with the images.",
        "fr": "Une composition orchestrale documente une œuvre musicale liée au film sans constituer un dialogue enregistré et synchronisé aux images.",
        "pt": "Uma composição orquestral documenta uma obra musical ligada ao filme sem constituir diálogo gravado e sincronizado com imagens."
      },
      "soil-music/choice-1": {
        "nb": "Å kalle rekonstruksjonen uendret ville skjule hvilke bevarte film- og fargeelementer som ligger til grunn for den moderne presentasjonen.",
        "en": "Calling the reconstruction unchanged would obscure which surviving film and color elements underpin the modern presentation.",
        "fr": "Qualifier la reconstruction d’inchangée masquerait les éléments filmiques et colorés conservés qui fondent la présentation moderne.",
        "pt": "Chamar inalterada à reconstrução ocultaria os elementos fílmicos e cromáticos preservados que sustentam a apresentação moderna."
      }
    }
  },
  "scenario_orochi_1925": {
    "reflection": {
      "nb": "Hvordan kan utsnitt, klipperytme og et uavhengig produksjonsteam forme dynamisk bevegelse, og hvordan endres opplevelsen av benshi-fortelling?",
      "en": "How can framing, editing rhythm and an independent production team shape dynamic movement, and how does benshi narration alter the experience?",
      "fr": "Comment cadre, rythme du montage et équipe indépendante façonnent-ils le mouvement dynamique, et comment la narration benshi modifie-t-elle l’expérience ?",
      "pt": "Como podem enquadramento, ritmo de montagem e equipa independente moldar movimento dinâmico, e como a narração benshi altera a experiência?"
    },
    "reference": {
      "nb": "Tegn en egen ufarlig bevegelsessekvens og sammenlign virkningen av ulike utsnitt og varigheter. Skill stjerneprodusentens organisatoriske rolle fra foto og scenografi, og vurder den konkrete visningens fortelling som et eget presentasjonslag.",
      "en": "Draw an original harmless movement sequence and compare different framings and durations. Distinguish the star-producer’s organizational role from cinematography and design, and consider the narration in the particular screening as a separate presentation layer.",
      "fr": "Dessinez une séquence de mouvement sans danger et comparez cadres et durées. Distinguez le rôle organisationnel de la vedette-productrice de la photographie et des décors, puis considérez la narration de la projection comme une couche distincte.",
      "pt": "Desenhe uma sequência de movimento inofensiva e compare enquadramentos e durações. Distinga o papel organizacional da estrela-produtora da fotografia e cenografia e considere a narração da exibição como camada distinta."
    },
    "consequences": {
      "orochi-motion/choice-1": {
        "nb": "Farlig kamp ville utsette skuespillerne for risiko uten å være nødvendig for å sammenligne hvordan filmisk varighet former opplevd bevegelse.",
        "en": "Dangerous fighting would expose performers to risk without being necessary to compare how screen duration shapes perceived movement.",
        "fr": "Un combat dangereux exposerait les interprètes à des risques inutiles pour comparer l’effet de la durée filmique sur le mouvement perçu.",
        "pt": "Combate perigoso exporia intérpretes a riscos desnecessários para comparar como duração fílmica molda movimento percebido."
      },
      "orochi-motion/choice-2": {
        "nb": "Å overse klippingen ville skjule hvordan forskjeller i varighet og utsnitt kan gjøre samme ufarlige bevegelse rolig eller energisk.",
        "en": "Ignoring editing would obscure how differences in duration and framing can make the same harmless movement feel calm or energetic.",
        "fr": "Ignorer le montage masquerait comment les durées et cadres différents rendent un même mouvement inoffensif calme ou énergique.",
        "pt": "Ignorar a montagem ocultaria como durações e enquadramentos distintos tornam o mesmo movimento inofensivo calmo ou enérgico."
      },
      "orochi-company/choice-0": {
        "nb": "Stjernens produksjonsansvar innebærer ikke at alle fotografiske og scenografiske beslutninger ble utført av stjernen alene.",
        "en": "The star’s production responsibility does not mean every photographic and design decision was carried out by the star alone.",
        "fr": "La responsabilité de production de la vedette ne signifie pas qu’elle a exécuté seule tous les choix photographiques et scénographiques.",
        "pt": "A responsabilidade de produção da estrela não significa que tenha executado sozinha todas as escolhas fotográficas e cenográficas."
      },
      "orochi-company/choice-2": {
        "nb": "Å utelate det uavhengige selskapet ville skjule en viktig organisatorisk forutsetning for Bandos produksjon og kreative handlingsrom.",
        "en": "Omitting the independent company would conceal an important organizational condition for Bando’s production and creative autonomy.",
        "fr": "Omettre la société indépendante masquerait une condition organisationnelle importante de la production et de l’autonomie créative de Bando.",
        "pt": "Omitir a empresa independente ocultaria uma condição organizacional importante da produção e autonomia criativa de Bando."
      },
      "orochi-edition/choice-0": {
        "nb": "Benshi-fortelling kan tolke handlingen for publikum, men en senere innspilling er ikke synkron dialog dokumentert fra 1925.",
        "en": "Benshi narration can interpret the action for viewers, but a later recording is not synchronized dialogue documented from 1925.",
        "fr": "La narration benshi interprète l’action pour le public, mais un enregistrement ultérieur n’est pas un dialogue synchrone documenté de 1925.",
        "pt": "A narração benshi interpreta a ação para o público, mas uma gravação posterior não é diálogo síncrono documentado de 1925."
      },
      "orochi-edition/choice-1": {
        "nb": "Å likestille alle visningskopier ville skjule hvordan bevaringsarbeid, fortellerstemme og restaureringsvalg kan påvirke publikums erfaring.",
        "en": "Equating all screening copies would obscure how preservation work, narration and restoration choices can affect audience experience.",
        "fr": "Assimiler toutes les copies de projection masquerait l’effet de la conservation, de la narration et de la restauration sur l’expérience du public.",
        "pt": "Equiparar todas as cópias de exibição ocultaria o efeito de preservação, narração e restauração na experiência do público."
      }
    }
  },
  "scenario_the_red_heroine_1929": {
    "reflection": {
      "nb": "Hvordan kan en heltinnes synlige valg, serieproduksjonens bevarte fragmenter og ulike visningshastigheter påvirke tolkningen av tidlig wuxia-film?",
      "en": "How can a heroine’s visible choices, surviving serial fragments and different screening speeds affect interpretation of early wuxia cinema?",
      "fr": "Comment choix visibles de l’héroïne, fragments conservés du feuilleton et vitesses de projection différentes influencent-ils l’interprétation du wuxia ancien ?",
      "pt": "Como podem escolhas visíveis da heroína, fragmentos preservados do seriado e velocidades de exibição distintas influenciar a interpretação do wuxia inicial?"
    },
    "reference": {
      "nb": "Bruk en ufarlig tegnet scene til å undersøke hvordan heltinnen tar egne initiativer. Marker hvilke seriedeler som er bevart og hvilke som mangler, og knytt analysen av opplevd rytme til den konkrete arkivutgavens dokumenterte visningshastighet.",
      "en": "Use a harmless drawn scene to examine how the heroine takes initiative. Mark which serial installments survive and which are missing, and relate analysis of perceived rhythm to the particular archival edition’s documented screening speed.",
      "fr": "Utilisez une scène dessinée sans danger pour étudier les initiatives de l’héroïne. Signalez les épisodes conservés et manquants, puis rattachez l’analyse du rythme perçu à la vitesse de projection documentée de l’édition d’archives.",
      "pt": "Use uma cena desenhada inofensiva para estudar as iniciativas da heroína. Assinale episódios preservados e em falta e associe a análise do ritmo percebido à velocidade de exibição documentada da edição de arquivo."
    },
    "consequences": {
      "redheroine-agency/choice-1": {
        "nb": "Å belønne tvang ville forskyve oppgaven fra heltinnens handlekraft til skade og svekke undersøkelsen av hennes egne beslutninger.",
        "en": "Rewarding coercion would shift the exercise from the heroine’s agency toward harm and weaken exploration of her own decisions.",
        "fr": "Récompenser la contrainte déplacerait l’exercice de l’autonomie de l’héroïne vers le dommage et affaiblirait l’étude de ses décisions.",
        "pt": "Recompensar coerção desviaria o exercício da autonomia da heroína para o dano e enfraqueceria o estudo das suas decisões."
      },
      "redheroine-agency/choice-2": {
        "nb": "Farlige stunt ville tilføre unødvendig risiko når tegnede valg og reaksjoner kan vise heltinnens initiativ uten fysisk fare.",
        "en": "Dangerous stunts would add unnecessary risk when drawn choices and reactions can show the heroine’s initiative without physical danger.",
        "fr": "Des cascades dangereuses ajouteraient un risque inutile lorsque des choix et réactions dessinés montrent l’initiative de l’héroïne sans danger physique.",
        "pt": "Acrobacias perigosas acrescentariam risco desnecessário quando escolhas e reações desenhadas mostram a iniciativa da heroína sem perigo físico."
      },
      "redheroine-fragment/choice-0": {
        "nb": "Oppdiktede episodehandlinger ville gjøre det umulig å skille den bevarte seriens faktiske innhold fra moderne spekulasjon.",
        "en": "Invented episode plots would make it impossible to distinguish the surviving serial’s actual content from modern speculation.",
        "fr": "Des intrigues d’épisodes inventées empêcheraient de distinguer le contenu réellement conservé du feuilleton des spéculations modernes.",
        "pt": "Enredos de episódios inventados impediriam distinguir o conteúdo realmente preservado do seriado de especulação moderna."
      },
      "redheroine-fragment/choice-2": {
        "nb": "Å omtale den bevarte delen som hele serien ville skjule tapet av de øvrige episodene og gi et feilaktig inntrykk av fortellingens fullstendighet.",
        "en": "Calling the surviving installment the entire serial would conceal the loss of the other episodes and misrepresent the completeness of the narrative.",
        "fr": "Présenter l’épisode conservé comme le feuilleton entier masquerait la perte des autres épisodes et donnerait une impression trompeuse de complétude.",
        "pt": "Apresentar o episódio preservado como o seriado inteiro ocultaria a perda dos restantes episódios e falsearia a impressão de completude."
      },
      "redheroine-copies/choice-0": {
        "nb": "Et gjennomsnitt av arkivvarigheter kan ikke fastslå originalens lengde fordi utgavene kan ha ulike visningshastigheter og materialgrunnlag.",
        "en": "A mean of archival runtimes cannot establish original length because editions may differ in screening speed and source material.",
        "fr": "Une moyenne des durées d’archives ne détermine pas la longueur originale car les éditions peuvent différer par vitesse de projection et matériaux.",
        "pt": "Uma média de durações de arquivo não estabelece a duração original porque as edições podem diferir em velocidade de exibição e materiais."
      },
      "redheroine-copies/choice-1": {
        "nb": "Å anta lik hastighet og identisk materiale ville skjule mulige forklaringer på hvorfor en bevegelse eller en sekvens får ulik varighet i arkivvisningene.",
        "en": "Assuming equal speed and identical material would obscure possible explanations for why a movement or sequence lasts differently in archival screenings.",
        "fr": "Supposer vitesse égale et matériau identique masquerait les explications possibles des durées différentes d’un mouvement ou d’une séquence selon les projections.",
        "pt": "Supor velocidade igual e material idêntico ocultaria possíveis explicações para durações diferentes de um movimento ou sequência nas exibições de arquivo."
      }
    }
  },
  "scenario_haxan_1922": {
    "reflection": {
      "nb": "Hvordan kan iscenesatte illustrasjoner, kritisk kildevurdering og dokumentert fargetoning sammen belyse filmens essayform?",
      "en": "How can staged illustrations, critical source evaluation and documented tinting illuminate the film’s essay form?",
      "fr": "Comment illustrations mises en scène, critique des sources et teintes documentées éclairent-elles la forme essayistique du film ?",
      "pt": "Como podem ilustrações encenadas, crítica das fontes e tingimento documentado esclarecer a forma ensaística do filme?"
    },
    "reference": {
      "nb": "Skill mellom historiske kilder, filmens forklaringer og iscenesatte illustrasjoner. Undersøk datidens religiøse og medisinske fortolkninger kritisk, og knytt analysen av fargetoning til dokumenterte bevaringselementer fremfor moderne antakelser.",
      "en": "Distinguish historical sources, the film’s explanations and staged illustrations. Examine period religious and medical interpretations critically, and relate tinting analysis to documented surviving elements rather than modern assumptions.",
      "fr": "Distinguez sources historiques, explications du film et illustrations mises en scène. Examinez de manière critique les interprétations religieuses et médicales de l’époque, et rattachez les teintes aux éléments conservés documentés plutôt qu’aux suppositions modernes.",
      "pt": "Distinga fontes históricas, explicações do filme e ilustrações encenadas. Examine criticamente interpretações religiosas e médicas da época e associe o tingimento a elementos preservados documentados, não a suposições modernas."
    },
    "consequences": {
      "haxan-evidence/choice-1": {
        "nb": "Å presentere iscenesettelsen som direkte dokumentasjon ville skjule hvilke deler av argumentet som bygger på filmens egen visuelle fortolkning.",
        "en": "Presenting staged material as direct documentation would obscure which parts of the argument depend on the film’s own visual interpretation.",
        "fr": "Présenter la mise en scène comme document direct masquerait les parties de l’argument qui reposent sur l’interprétation visuelle du film.",
        "pt": "Apresentar encenação como documentação direta ocultaria as partes do argumento que dependem da interpretação visual do filme."
      },
      "haxan-evidence/choice-2": {
        "nb": "Fortellerens autoritet kan gi en påstand overbevisende form, men erstatter ikke undersøkelse av kildenes opprinnelse og begrensninger.",
        "en": "A narrator’s authority can make a claim persuasive but cannot replace examination of the sources’ origins and limitations.",
        "fr": "L’autorité du narrateur peut rendre une affirmation persuasive sans remplacer l’examen de l’origine et des limites des sources.",
        "pt": "A autoridade do narrador pode tornar uma afirmação convincente mas não substitui o exame da origem e limites das fontes."
      },
      "haxan-ethics/choice-0": {
        "nb": "Å bruke historiske psykiatriske forklaringer som moderne diagnoser ville blande en tidsbundet fortolkning med dagens krav til klinisk vurdering.",
        "en": "Using period psychiatric explanations as modern diagnoses would confuse historically situated interpretations with present clinical standards.",
        "fr": "Utiliser des explications psychiatriques anciennes comme diagnostics modernes confondrait interprétations historiques et critères cliniques actuels.",
        "pt": "Usar explicações psiquiátricas antigas como diagnósticos modernos confundiria interpretações históricas com critérios clínicos atuais."
      },
      "haxan-ethics/choice-2": {
        "nb": "Sjokkpoeng ville redusere historisk forfølgelse til underholdningsverdi fremfor å undersøke hvordan filmen fremstiller og fortolker lidelse.",
        "en": "Shock points would reduce historical persecution to entertainment value rather than examining how the film represents and interprets suffering.",
        "fr": "Des points de choc réduiraient les persécutions historiques au divertissement au lieu d’étudier comment le film représente et interprète la souffrance.",
        "pt": "Pontos de choque reduziriam perseguições históricas a entretenimento em vez de estudar como o filme representa e interpreta sofrimento."
      },
      "haxan-colour/choice-0": {
        "nb": "Et fritt moderne fargevalg kan være interessant som egen øvelse, men gir ikke belegg for hvilke toner den historiske kopien hadde.",
        "en": "A freely chosen modern color scheme can be useful as an exercise but does not establish the tinting of a historical copy.",
        "fr": "Une palette moderne librement choisie peut servir d’exercice sans établir les teintes d’une copie historique.",
        "pt": "Uma paleta moderna livre pode servir de exercício mas não estabelece as tonalidades de uma cópia histórica."
      },
      "haxan-colour/choice-1": {
        "nb": "Å likestille senere klipp ville skjule hvordan forskjeller i bevart materiale og restaurering påvirker filmens billedargument.",
        "en": "Equating later edits would obscure how differences in surviving material and restoration affect the film’s visual argument.",
        "fr": "Assimiler les montages ultérieurs masquerait l’influence des éléments conservés et des restaurations sur l’argument visuel du film.",
        "pt": "Equiparar montagens posteriores ocultaria como diferenças no material preservado e restauração afetam o argumento visual do filme."
      }
    }
  },
  "scenario_the_phantom_carriage_1921": {
    "reflection": {
      "nb": "Hvordan kan gjennomskinnelige billedlag, innvevde minner og et bevisst valg av musikkvisning gjøre fortellingens ulike tidsplan lesbare?",
      "en": "How can translucent image layers, nested memories and a deliberate choice of musical presentation make the narrative’s different temporal planes legible?",
      "fr": "Comment couches d’images translucides, souvenirs imbriqués et choix musical éclairent-ils les différents plans temporels du récit ?",
      "pt": "Como podem camadas translúcidas, memórias encaixadas e escolha musical tornar legíveis os diferentes planos temporais da narrativa?"
    },
    "reference": {
      "nb": "Sammenlign gjennomskinnelige papirfigurer mot kontrasterende bakgrunner, og tegn et kart over fortellingens ramme og innvevde minner. Dokumenter Lagerlöfs, Sjöströms og fagteamets bidrag, og knytt musikkens virkning til den valgte visningsutgaven.",
      "en": "Compare translucent paper figures against contrasting backgrounds and map the narrative frame and nested memories. Document contributions from Lagerlöf, Sjöström and the craft team, relating musical effects to the chosen exhibition edition.",
      "fr": "Comparez des silhouettes de papier translucides sur des fonds contrastés et cartographiez le cadre narratif et les souvenirs imbriqués. Documentez les apports de Lagerlöf, Sjöström et de l’équipe technique, puis rattachez les effets musicaux à l’édition projetée.",
      "pt": "Compare figuras translúcidas de papel sobre fundos contrastantes e mapeie o quadro narrativo e memórias encaixadas. Documente os contributos de Lagerlöf, Sjöström e equipa técnica, associando efeitos musicais à edição exibida."
    },
    "consequences": {
      "phantom-layers/choice-1": {
        "nb": "En papirkomposisjon kan isolere virkningen av overlappende figurer, men fastslår ikke hvordan Jaenzon utførte de historiske eksponeringene.",
        "en": "A paper composition can isolate the effect of overlapping figures but does not establish how Jaenzon executed the historical exposures.",
        "fr": "Une composition en papier isole l’effet des figures superposées sans établir comment Jaenzon a réalisé les expositions historiques.",
        "pt": "Uma composição em papel isola o efeito de figuras sobrepostas mas não estabelece como Jaenzon realizou as exposições históricas."
      },
      "phantom-layers/choice-2": {
        "nb": "Uten forholdet mellom figur og bakgrunn kan overlappende bilder bli vanskelige å skille, slik at den lagdelte fortellerfunksjonen svekkes.",
        "en": "Without figure-background relationships, overlapping images may be hard to distinguish, weakening their layered narrative function.",
        "fr": "Sans rapport entre figure et fond, les images superposées risquent de devenir indiscernables et leur fonction narrative s’affaiblit.",
        "pt": "Sem relações entre figura e fundo, imagens sobrepostas podem tornar-se difíceis de distinguir, enfraquecendo a função narrativa em camadas."
      },
      "phantom-time/choice-0": {
        "nb": "Å fjerne tidsmarkørene ville gjøre det vanskeligere å forstå når en erindret fortelling begynner og når filmen vender tilbake til rammefortellingen.",
        "en": "Removing temporal markers would make it harder to understand when a remembered story begins and when the film returns to its narrative frame.",
        "fr": "Supprimer les repères temporels compliquerait l’identification du début d’un souvenir et du retour au cadre narratif.",
        "pt": "Eliminar referências temporais dificultaria identificar o início de uma memória e o regresso ao quadro narrativo."
      },
      "phantom-time/choice-2": {
        "nb": "Et filmisk minne kan belyse en fiktiv figurs erfaring, men er ikke i seg selv en verifisert historisk kilde.",
        "en": "A cinematic memory can illuminate a fictional character’s experience but is not itself a verified historical source.",
        "fr": "Un souvenir filmique éclaire l’expérience d’un personnage fictif sans constituer une source historique vérifiée.",
        "pt": "Uma memória cinematográfica esclarece a experiência de uma personagem fictícia mas não constitui uma fonte histórica verificada."
      },
      "phantom-scores/choice-0": {
        "nb": "Å samle alle bidrag under regissørens navn ville skjule litterært opphav, fotografiske eksperimenter og scenografiens betydning for bildeverdener som møtes.",
        "en": "Combining all contributions under the director’s name would obscure literary origins, photographic experiments and design’s role in intersecting image worlds.",
        "fr": "Réunir tous les apports sous le nom du réalisateur masquerait l’origine littéraire, les expériences photographiques et le rôle des décors dans les univers visuels superposés.",
        "pt": "Reunir todos os contributos sob o nome do realizador ocultaria origem literária, experiências fotográficas e papel da cenografia nos universos visuais sobrepostos."
      },
      "phantom-scores/choice-1": {
        "nb": "Moderne musikk kan gi overgangene mellom tidsplan en ny rytme, men dokumenterer ikke opprinnelig synkron dialog i stumfilmen.",
        "en": "Modern music can give transitions between temporal planes a new rhythm but does not document original synchronized dialogue in the silent film.",
        "fr": "Une musique moderne peut renouveler le rythme des transitions temporelles sans documenter de dialogue synchrone original du film muet.",
        "pt": "Música moderna pode renovar o ritmo das transições temporais mas não documenta diálogo síncrono original do filme mudo."
      }
    }
  },
  "scenario_the_jazz_singer_1927": {
    "reflection": {
      "nb": "Hvordan kan delvis synkronisert lyd, kinoenes tekniske omstilling og kritisk representasjonsanalyse forklare filmens historiske gjennomslagskraft?",
      "en": "How can partial synchronized sound, cinemas’ technical transition and critical representation analysis explain the film’s historical impact?",
      "fr": "Comment son partiellement synchronisé, transition technique des salles et analyse critique de la représentation éclairent-ils l’impact historique du film ?",
      "pt": "Como podem som parcialmente sincronizado, transição técnica das salas e análise crítica da representação explicar o impacto histórico do filme?"
    },
    "reference": {
      "nb": "Kartlegg hvilke partier som bruker synkronisert lyd og hvilke som følger stumfilmformen. Beskriv forholdet mellom separate lydmedier og kinoenes utstyr på papir, og analyser både den jødiske kulturkonteksten og rasistiske fremføringskonvensjoner uten å etterligne dem.",
      "en": "Map which passages use synchronized sound and which retain silent-film form. Describe the relationship between separate sound media and cinema equipment on paper, and analyze Jewish cultural context and racist performance conventions without reenacting them.",
      "fr": "Repérez les passages sonores synchronisés et ceux qui gardent la forme muette. Décrivez sur papier les rapports entre supports sonores séparés et équipement des salles, puis analysez le contexte culturel juif et les conventions racistes sans les reproduire.",
      "pt": "Identifique passagens com som sincronizado e as que mantêm a forma muda. Descreva em papel a relação entre suportes sonoros separados e equipamento das salas e analise contexto cultural judaico e convenções racistas sem as reproduzir."
    },
    "consequences": {
      "jazzsinger-format/choice-1": {
        "nb": "Å klassifisere hele filmen som kontinuerlig dialog ville skjule vekslingen mellom stumfilmens uttrykk og de synkroniserte lydsekvensene.",
        "en": "Classifying the entire film as continuous dialogue would obscure the alternation between silent-film expression and synchronized sound sequences.",
        "fr": "Classer tout le film comme dialogue continu masquerait l’alternance entre expression muette et séquences sonores synchronisées.",
        "pt": "Classificar todo o filme como diálogo contínuo ocultaria a alternância entre expressão muda e sequências sonoras sincronizadas."
      },
      "jazzsinger-format/choice-2": {
        "nb": "En absolutt førstegangspåstand ville gjøre tidligere lydforsøk usynlige og blande teknisk opphav med kommersiell gjennomslagskraft.",
        "en": "An absolute priority claim would erase earlier sound experiments and confuse technological origins with commercial impact.",
        "fr": "Une revendication absolue de priorité effacerait les expériences sonores antérieures et confondrait origine technique et impact commercial.",
        "pt": "Uma reivindicação absoluta de prioridade apagaria experiências sonoras anteriores e confundiria origem tecnológica com impacto comercial."
      },
      "jazzsinger-disc/choice-0": {
        "nb": "Filmstrimmelen alene gir ikke en fullstendig beskrivelse av Vitaphone-visningen, der separat innspilt lyd måtte samordnes med bildet.",
        "en": "The film strip alone does not fully describe Vitaphone exhibition, in which separately recorded sound had to be coordinated with the image.",
        "fr": "La pellicule seule ne décrit pas entièrement la projection Vitaphone, où le son enregistré séparément devait être coordonné avec l’image.",
        "pt": "A película por si não descreve toda a exibição Vitaphone, em que o som gravado separadamente tinha de ser coordenado com a imagem."
      },
      "jazzsinger-disc/choice-2": {
        "nb": "Å likestille lydsystemene ville skjule forskjeller i lagringsmedier og kompatibilitetskrav som påvirket kinoenes overgang til lydfilm.",
        "en": "Equating sound systems would obscure differences in storage media and compatibility requirements that shaped cinemas’ transition to sound.",
        "fr": "Assimiler les systèmes sonores masquerait les différences de supports et de compatibilité qui ont marqué le passage des salles au sonore.",
        "pt": "Equiparar sistemas sonoros ocultaria diferenças de suportes e compatibilidade que moldaram a transição das salas para o cinema sonoro."
      },
      "jazzsinger-representation/choice-0": {
        "nb": "Å belønne etterligning av rasistiske konvensjoner ville videreføre diskriminerende fremstilling fremfor å undersøke dens historiske funksjon og mottakelse.",
        "en": "Rewarding imitation of racist conventions would perpetuate discriminatory representation rather than examine its historical function and reception.",
        "fr": "Récompenser l’imitation de conventions racistes perpétuerait une représentation discriminatoire au lieu d’en étudier la fonction historique et la réception.",
        "pt": "Recompensar imitação de convenções racistas perpetuaria representação discriminatória em vez de estudar a sua função histórica e receção."
      },
      "jazzsinger-representation/choice-1": {
        "nb": "Stereotypiske aksenter og kostymer ville redusere en sammensatt familie- og religionskontekst til ytre kjennetegn og skjule figurens kulturelle konflikter.",
        "en": "Stereotyped accents and costumes would reduce complex family and religious contexts to outward markers and obscure the character’s cultural conflicts.",
        "fr": "Des accents et costumes stéréotypés réduiraient un contexte familial et religieux complexe à des signes extérieurs et masqueraient les conflits culturels du personnage.",
        "pt": "Sotaques e figurinos estereotipados reduziriam contextos familiares e religiosos complexos a sinais exteriores e ocultariam conflitos culturais da personagem."
      }
    }
  },
  "scenario_blackmail_1929": {
    "reflection": {
      "nb": "Hvordan kan forskjeller mellom stum- og lydutgaver, delt stemmearbeid og selektiv lyd endre publikums oppmerksomhet i samme fortelling?",
      "en": "How can differences between silent and sound editions, divided voice performance and selective sound change audience attention within the same narrative?",
      "fr": "Comment différences entre versions muette et sonore, partage de l’interprétation vocale et son sélectif modifient-ils l’attention du public dans un même récit ?",
      "pt": "Como podem diferenças entre versões muda e sonora, interpretação vocal repartida e som seletivo alterar a atenção do público na mesma narrativa?"
    },
    "reference": {
      "nb": "Sammenlign hver utgaves klipp og synlige prestasjon før du vurderer lydens funksjon. Krediter både Ondra og Barry, og prøv to egne lydplaner der samme ufarlige hverdagslyd får ulik fremtreden for å undersøke subjektiv oppmerksomhet.",
      "en": "Compare each edition’s editing and visible performance before assessing sound’s function. Credit both Ondra and Barry, and test two original sound plans in which the same harmless everyday sound has different prominence to study subjective attention.",
      "fr": "Comparez montage et jeu visible dans chaque version avant d’évaluer le rôle du son. Créditez Ondra et Barry, puis essayez deux plans sonores où un même bruit quotidien inoffensif occupe des places différentes pour étudier l’attention subjective.",
      "pt": "Compare montagem e interpretação visível em cada versão antes de avaliar a função do som. Credite Ondra e Barry e experimente dois planos sonoros próprios em que o mesmo som quotidiano inofensivo ganha relevância diferente para estudar atenção subjetiva."
    },
    "consequences": {
      "blackmail-versions/choice-0": {
        "nb": "Å anta identiske bilder ville skjule hvordan overgangen til lyd også kan påvirke klipperytme, bildevalg og skuespillerens fremføring.",
        "en": "Assuming identical images would obscure how the transition to sound can also affect editing rhythm, framing and performance.",
        "fr": "Supposer des images identiques masquerait comment le passage au son peut modifier rythme du montage, cadrage et jeu.",
        "pt": "Supor imagens idênticas ocultaria como a transição para o som pode alterar ritmo de montagem, enquadramento e interpretação."
      },
      "blackmail-versions/choice-2": {
        "nb": "En gjennomsnittlig varighet ville skape et tall som ikke dokumenterer noen av de to konkrete produksjons- og visningsversjonene.",
        "en": "An average runtime would create a number that documents neither of the two specific production and exhibition versions.",
        "fr": "Une durée moyenne créerait un chiffre qui ne documente aucune des deux versions concrètes de production et de projection.",
        "pt": "Uma duração média criaria um número que não documenta nenhuma das duas versões concretas de produção e exibição."
      },
      "blackmail-voice/choice-1": {
        "nb": "Et synlig ansikt fastslår ikke alene stemmens opphav; antakelsen ville gjøre det dokumenterte samarbeidet om fremføringen usynlig.",
        "en": "A visible face alone does not establish the voice’s origin; the assumption would conceal documented performance collaboration.",
        "fr": "Un visage visible ne détermine pas à lui seul l’origine de la voix ; cette hypothèse masquerait la collaboration documentée du jeu.",
        "pt": "Um rosto visível não determina por si a origem da voz; essa hipótese ocultaria a colaboração documentada na interpretação."
      },
      "blackmail-voice/choice-2": {
        "nb": "Dialogens klang gir grunnlag for å undersøke lyduttrykket, men fastslår ikke et bestemt mikrofonmerke uten selvstendig produksjonsbelegg.",
        "en": "Dialogue timbre supports analysis of sound expression but cannot establish a microphone brand without independent production evidence.",
        "fr": "Le timbre du dialogue permet une analyse sonore sans identifier une marque de microphone faute de preuve indépendante de production.",
        "pt": "O timbre do diálogo permite analisar expressão sonora mas não identifica uma marca de microfone sem evidência independente de produção."
      },
      "blackmail-attention/choice-0": {
        "nb": "Hvis alle lyder får samme fremtreden, blir det vanskeligere å undersøke hvordan selektiv vektlegging styrer publikums oppmerksomhet mot ett motiv.",
        "en": "If every sound has equal prominence, it becomes harder to examine how selective emphasis directs audience attention toward one motif.",
        "fr": "Si tous les sons ont la même importance, il devient difficile d’étudier comment l’accentuation sélective dirige l’attention vers un motif.",
        "pt": "Se todos os sons têm a mesma relevância, torna-se difícil estudar como ênfase seletiva dirige a atenção para um motivo."
      },
      "blackmail-attention/choice-1": {
        "nb": "En subjektiv lydeffekt kan uttrykke en fiktiv opplevelse, men beviser ikke en virkelig persons mentale tilstand.",
        "en": "A subjective sound effect can express a fictional experience but does not establish a real person’s mental state.",
        "fr": "Un effet sonore subjectif exprime une expérience fictive sans prouver l’état mental d’une personne réelle.",
        "pt": "Um efeito sonoro subjetivo expressa uma experiência fictícia mas não prova o estado mental de uma pessoa real."
      }
    }
  },
  "scenario_applause_1929": {
    "reflection": {
      "nb": "Hvordan kan kamerabevegelse, samtidige lydlag og utgavespesifikk lydteknikk belyse de kunstneriske mulighetene i tidlig lydfilm?",
      "en": "How can camera movement, simultaneous sound layers and edition-specific sound technology illuminate the artistic possibilities of early sound cinema?",
      "fr": "Comment mouvement de caméra, couches sonores simultanées et technique sonore propre à une édition éclairent-ils les possibilités artistiques du cinéma sonore naissant ?",
      "pt": "Como podem movimento de câmara, camadas sonoras simultâneas e tecnologia sonora específica de uma edição esclarecer possibilidades artísticas do cinema sonoro inicial?"
    },
    "reference": {
      "nb": "Undersøk kamerastøy som en konkret produksjonsbegrensning fremfor et absolutt forbud mot bevegelse. Sammenlign miljølyd og tale i en egen lydplan, og skill Movietone-utgaven fra stumfilmens tilgjengelighet og fra moderne digitale arbeidsmetoder.",
      "en": "Examine camera noise as a specific production constraint rather than an absolute ban on movement. Compare ambient sound and speech in an original sound plan, distinguishing the Movietone edition from silent-film availability and modern digital workflows.",
      "fr": "Étudiez le bruit de caméra comme contrainte de production concrète plutôt qu’interdiction absolue de mouvement. Comparez ambiance et parole dans un plan sonore original, en distinguant édition Movietone, disponibilité muette et méthodes numériques modernes.",
      "pt": "Examine ruído de câmara como limitação concreta de produção, não como proibição absoluta de movimento. Compare ambiente e fala num plano sonoro próprio, distinguindo edição Movietone, disponibilidade muda e métodos digitais modernos."
    },
    "consequences": {
      "applause-booths/choice-0": {
        "nb": "Å ignorere kamerastøy ville skjule hvorfor plassering av opptaksutstyr og lydisolering kunne påvirke valg av kamerautsikt og bevegelse.",
        "en": "Ignoring camera noise would obscure why equipment placement and sound isolation could affect choices of camera viewpoint and movement.",
        "fr": "Ignorer le bruit de caméra masquerait pourquoi placement du matériel et isolation acoustique pouvaient influencer point de vue et mouvement.",
        "pt": "Ignorar ruído de câmara ocultaria por que posicionamento do equipamento e isolamento acústico podiam influenciar ponto de vista e movimento."
      },
      "applause-booths/choice-1": {
        "nb": "En påstand om at tidlig lydfilm var helt statisk ville skjule hvordan filmskapere kunne finne kunstneriske løsninger innenfor dokumenterte tekniske begrensninger.",
        "en": "Claiming early sound cinema was entirely static would obscure how filmmakers could find artistic solutions within documented technical constraints.",
        "fr": "Prétendre que le cinéma sonore initial était entièrement statique masquerait les solutions artistiques possibles malgré les contraintes techniques documentées.",
        "pt": "Afirmar que cinema sonoro inicial era inteiramente estático ocultaria soluções artísticas possíveis dentro de limitações técnicas documentadas."
      },
      "applause-layers/choice-1": {
        "nb": "Samtidige lydspor kan dokumentere historisk lydarbeid, men beviser ikke at produksjonen benyttet moderne digital flersporsteknikk.",
        "en": "Simultaneous sound tracks can document historical sound work but do not prove that production used modern digital multitrack technology.",
        "fr": "Des pistes simultanées documentent un travail sonore historique sans prouver l’emploi d’une technologie multipiste numérique moderne.",
        "pt": "Faixas simultâneas documentam trabalho sonoro histórico mas não provam uso de tecnologia digital multipista moderna."
      },
      "applause-layers/choice-2": {
        "nb": "Et fast likt lydnivå ville redusere muligheten til å studere hvordan byens miljølyd og tale kan konkurrere om eller dele publikums oppmerksomhet.",
        "en": "A fixed equal sound level would reduce opportunities to study how urban ambience and speech can compete for or share audience attention.",
        "fr": "Un niveau sonore identique et fixe limiterait l’étude de la concurrence ou du partage de l’attention entre ambiance urbaine et parole.",
        "pt": "Um nível sonoro fixo e igual limitaria o estudo de como ambiente urbano e fala competem ou partilham atenção do público."
      },
      "applause-formats/choice-0": {
        "nb": "Å kalle alle lydsystemer Vitaphone ville skjule forskjellen mellom lyd på film og separate lydplater i filmhistoriens tekniske utvikling.",
        "en": "Calling all sound systems Vitaphone would obscure the distinction between sound-on-film and separate sound discs in cinema’s technical development.",
        "fr": "Nommer tous les systèmes Vitaphone masquerait la distinction entre son sur pellicule et disques séparés dans l’évolution technique du cinéma.",
        "pt": "Chamar todos os sistemas Vitaphone ocultaria a distinção entre som na película e discos separados na evolução técnica do cinema."
      },
      "applause-formats/choice-2": {
        "nb": "Lydkvaliteten kan analyseres som uttrykk, men gir ikke alene tilstrekkelig belegg for å identifisere de historiske mikrofonene.",
        "en": "Sound quality can be analyzed as expression but alone provides insufficient evidence to identify the historical microphones.",
        "fr": "La qualité sonore peut être analysée comme expression mais ne suffit pas à identifier les microphones historiques.",
        "pt": "A qualidade sonora pode ser analisada como expressão mas não basta para identificar microfones históricos."
      }
    }
  },
  "scenario_the_neighbors_wife_and_mine_1931": {
    "reflection": {
      "nb": "Hvordan kan kontinuerlig lyd binde kameravinklene sammen og gjøre hverdagslyder komiske?",
      "en": "How can continuous sound connect viewpoints and make everyday noises comic?",
      "fr": "Comment le son continu relie-t-il les points de vue et rend-il comiques les bruits quotidiens ?",
      "pt": "Como pode o som contínuo ligar pontos de vista e tornar cómicos os ruídos quotidianos?"
    },
    "reference": {
      "nb": "Tegn en lydtidslinje med tre kameravinkler, sammenlign lydbrudd og dokumenter teknikernes roller separat.",
      "en": "Draw a sound timeline with three viewpoints, compare sound interruptions and document engineering roles separately.",
      "fr": "Tracez une chronologie sonore à trois points de vue, comparez les interruptions et documentez séparément les rôles techniques.",
      "pt": "Trace uma cronologia sonora com três pontos de vista, compare interrupções e documente separadamente as funções técnicas."
    },
    "consequences": {
      "neighbor-continuity/choice-1": {
        "nb": "Lydbrudd ved hvert klipp ville fragmentere en sammenhengende hendelse og svekke romfølelsen.",
        "en": "Sound breaks at every cut would fragment a continuous event and weaken spatial continuity.",
        "fr": "Couper le son à chaque raccord fragmenterait l’événement et affaiblirait la continuité spatiale.",
        "pt": "Interromper o som a cada corte fragmentaria o acontecimento e enfraqueceria a continuidade espacial."
      },
      "neighbor-continuity/choice-2": {
        "nb": "En oppdiktet tidslinje demonstrerer et prinsipp, men fastslår ikke historisk opptaksrekkefølge.",
        "en": "An invented timeline demonstrates a principle but does not establish the historical order of takes.",
        "fr": "Une chronologie inventée illustre un principe sans établir l’ordre historique des prises.",
        "pt": "Uma cronologia inventada demonstra um princípio sem estabelecer a ordem histórica das tomadas."
      },
      "neighbor-engineering/choice-0": {
        "nb": "Regissørens navn alene ville skjule teknikernes utviklingsarbeid og studioets investering.",
        "en": "Crediting the director alone would obscure engineering work and studio investment.",
        "fr": "Créditer le seul réalisateur masquerait le travail technique et l’investissement du studio.",
        "pt": "Creditar apenas o realizador ocultaria o trabalho técnico e o investimento do estúdio."
      },
      "neighbor-engineering/choice-1": {
        "nb": "Et antatt importert system ville erstatte dokumentert lokal teknologi med en ubegrunnet forklaring.",
        "en": "A guessed imported system would replace documented local technology with an unsupported explanation.",
        "fr": "Un système importé supposé remplacerait une technologie locale documentée par une explication sans fondement.",
        "pt": "Um sistema importado presumido substituiria tecnologia local documentada por uma explicação sem fundamento."
      },
      "neighbor-noise/choice-0": {
        "nb": "Å fjerne rom- og gatelyder kan tydeliggjøre tale, men også fjerne komiske avbrytelser.",
        "en": "Removing room and street sounds may clarify speech but remove comic interruptions.",
        "fr": "Supprimer les bruits intérieurs et de rue peut clarifier la parole mais éliminer les interruptions comiques.",
        "pt": "Eliminar sons interiores e da rua pode clarificar a fala mas retirar interrupções cómicas."
      },
      "neighbor-noise/choice-2": {
        "nb": "Én lydfilms suksess dokumenterer ikke at andre produksjonsformer opphørte samtidig.",
        "en": "One sound film’s success does not establish that other production practices ceased simultaneously.",
        "fr": "Le succès d’un film parlant ne prouve pas que les autres pratiques ont cessé simultanément.",
        "pt": "O sucesso de um filme sonoro não prova que outras práticas cessaram simultaneamente."
      }
    }
  },
  "scenario_the_broadway_melody_1929": {
    "reflection": {
      "nb": "Hvordan påvirker balansen mellom stemmer, orkester og dans scenens forståelighet?",
      "en": "How does the balance of voices, orchestra and dance affect scene intelligibility?",
      "fr": "Comment l’équilibre entre voix, orchestre et danse affecte-t-il l’intelligibilité de la scène ?",
      "pt": "Como afeta o equilíbrio entre vozes, orquestra e dança a inteligibilidade da cena?"
    },
    "reference": {
      "nb": "Lag to lydplaner for et eget musikalnummer med henholdsvis tale og akkompagnement i forgrunnen. Undersøk dokumentert playback og skill visningsversjonene.",
      "en": "Prepare two cue sheets for an original musical number prioritizing speech and accompaniment respectively. Examine documented playback and distinguish release versions.",
      "fr": "Préparez deux plans sonores pour un numéro original privilégiant respectivement la parole et l’accompagnement. Étudiez le playback documenté et distinguez les versions.",
      "pt": "Prepare dois planos sonoros para um número original privilegiando respetivamente fala e acompanhamento. Examine o playback documentado e distinga as versões."
    },
    "consequences": {
      "broadway-balance/choice-0": {
        "nb": "Dominerende akkompagnement kan drive dansen, men også maskere viktige ord.",
        "en": "Dominant accompaniment may drive the dance while masking important words.",
        "fr": "Un accompagnement dominant peut porter la danse tout en masquant des mots importants.",
        "pt": "Um acompanhamento dominante pode impulsionar a dança mas mascarar palavras importantes."
      },
      "broadway-balance/choice-2": {
        "nb": "En moderne miks demonstrerer muligheter, men dokumenterer ikke datidens opptaksbegrensninger.",
        "en": "Modern mixing demonstrates possibilities but does not establish period recording constraints.",
        "fr": "Un mixage moderne illustre des possibilités sans établir les contraintes historiques d’enregistrement.",
        "pt": "Uma mistura moderna demonstra possibilidades sem estabelecer limitações históricas de gravação."
      },
      "broadway-playback/choice-1": {
        "nb": "Å generalisere én dokumentert løsning ville skjule variasjoner mellom musikalnumrene.",
        "en": "Generalizing one documented solution would obscure variation among musical numbers.",
        "fr": "Généraliser une solution documentée masquerait les variations entre les numéros musicaux.",
        "pt": "Generalizar uma solução documentada ocultaria variações entre os números musicais."
      },
      "broadway-playback/choice-2": {
        "nb": "Stemmekvaliteten kan analyseres, men identifiserer ikke alene mikrofonmodellen.",
        "en": "Vocal quality can be analyzed but cannot independently identify a microphone model.",
        "fr": "La qualité vocale peut être analysée sans identifier à elle seule un modèle de microphone.",
        "pt": "A qualidade vocal pode ser analisada mas não identifica por si só um modelo de microfone."
      },
      "broadway-versions/choice-0": {
        "nb": "En bevart svart-hvitt-kopi utelukker ikke tidligere fargeopptak.",
        "en": "A surviving monochrome copy cannot rule out earlier color footage.",
        "fr": "Une copie monochrome conservée n’exclut pas des images antérieures en couleur.",
        "pt": "Uma cópia monocromática preservada não exclui imagens anteriores a cores."
      },
      "broadway-versions/choice-1": {
        "nb": "En pris dokumenterer anerkjennelse, ikke alle opptaksmetoder eller bevarte elementer.",
        "en": "An award documents recognition, not every recording method or surviving element.",
        "fr": "Un prix atteste une reconnaissance, pas chaque méthode d’enregistrement ni les éléments conservés.",
        "pt": "Um prémio documenta reconhecimento, não cada método de gravação nem os elementos preservados."
      }
    }
  },
  "scenario_sous_les_toits_de_paris_1930": {
    "reflection": {
      "nb": "Hvordan gjør avstand, stengte dører og selektiv stillhet et usynlig rom forståelig?",
      "en": "How do distance, closed doors and selective silence make unseen space intelligible?",
      "fr": "Comment distance, portes fermées et silence sélectif rendent-ils un espace invisible intelligible ?",
      "pt": "Como tornam distância, portas fechadas e silêncio seletivo um espaço invisível inteligível?"
    },
    "reference": {
      "nb": "Tegn en gårdsplass med to lytteposisjoner og en dør. Sammenlign lydplaner med ulik avstand og stillhet; dokumenter fagroller og restaureringsmateriale separat.",
      "en": "Draw a courtyard with two listening positions and a door. Compare cues with changing distance and silence; document craft roles and restoration materials separately.",
      "fr": "Dessinez une cour avec deux positions d’écoute et une porte. Comparez distance et silence ; documentez séparément métiers et matériaux de restauration.",
      "pt": "Desenhe um pátio com duas posições de escuta e uma porta. Compare distância e silêncio; documente separadamente funções e materiais de restauro."
    },
    "consequences": {
      "roofs-distance/choice-1": {
        "nb": "Lik opplevd avstand for alle lyder ville svekke illusjonen av romlig dybde.",
        "en": "Identical perceived distance for every sound would weaken the illusion of spatial depth.",
        "fr": "Une distance perçue identique pour chaque son affaiblirait l’illusion de profondeur.",
        "pt": "Uma distância percebida idêntica para todos os sons enfraqueceria a ilusão de profundidade."
      },
      "roofs-distance/choice-2": {
        "nb": "En lyd uten synlig kilde kan utvide filmrommet; å avvise den som feil fjerner et fortellergrep.",
        "en": "Sound without a visible source can expand screen space; dismissing it as an error removes a narrative device.",
        "fr": "Un son sans source visible peut élargir l’espace filmique ; le rejeter comme erreur supprime un procédé narratif.",
        "pt": "Um som sem fonte visível pode ampliar o espaço fílmico; rejeitá-lo como erro elimina um recurso narrativo."
      },
      "roofs-selective/choice-0": {
        "nb": "Kontinuerlig tale ville redusere plassen for pauser og bevegelser til å forme rytmen.",
        "en": "Continuous dialogue would leave less room for pauses and movements to shape rhythm.",
        "fr": "Un dialogue continu laisserait moins de place aux pauses et mouvements pour façonner le rythme.",
        "pt": "Diálogo contínuo deixaria menos espaço para pausas e movimentos moldarem o ritmo."
      },
      "roofs-selective/choice-2": {
        "nb": "Å klassifisere all stillhet som skade ville skjule forskjellen mellom bevisst uttrykk og kopifeil.",
        "en": "Classifying all silence as damage would obscure the difference between expression and print defects.",
        "fr": "Classer tout silence comme dommage masquerait la différence entre expression et défaut de copie.",
        "pt": "Classificar todo silêncio como dano ocultaria a diferença entre expressão e defeito da cópia."
      },
      "roofs-restoration/choice-0": {
        "nb": "Regissørens navn alene ville skjule samarbeidet som former både rom og lyd.",
        "en": "Crediting the director alone would obscure the collaboration shaping space and sound.",
        "fr": "Créditer le seul réalisateur masquerait la collaboration qui façonne espace et son.",
        "pt": "Creditar apenas o realizador ocultaria a colaboração que molda espaço e som."
      },
      "roofs-restoration/choice-1": {
        "nb": "Et selskapsnavn gir kontekst, men fastslår ikke hvilken bestemt opptaksenhet som ble brukt.",
        "en": "A company name provides context but does not establish the specific recording device used.",
        "fr": "Un nom de société fournit un contexte sans établir quel appareil précis a été utilisé.",
        "pt": "O nome de uma empresa fornece contexto mas não estabelece qual aparelho específico foi usado."
      }
    }
  },
  "scenario_enthusiasm_1930": {
    "reflection": {
      "nb": "Hvordan former lydlig kontrapunkt dokumentarens argument, og hvordan skilles argumentet fra uavhengig historisk dokumentasjon?",
      "en": "How does sound counterpoint shape documentary argument, and how can that argument be distinguished from independent evidence?",
      "fr": "Comment le contrepoint sonore façonne-t-il l’argument documentaire et comment le distinguer de preuves indépendantes ?",
      "pt": "Como molda o contraponto sonoro o argumento documental e como distingui-lo de provas independentes?"
    },
    "reference": {
      "nb": "Sammenlign samsvarende og kontrasterende lydplaner for samme hverdagsbilder. Registrer geografisk og politisk kontekst samt undersøkt arkivversjon.",
      "en": "Compare matching and contrasting cues for the same everyday images. Record geographic and political context and the archival version studied.",
      "fr": "Comparez des plans sonores concordants et contrastés pour les mêmes images quotidiennes. Précisez le contexte géopolitique et la version d’archive étudiée.",
      "pt": "Compare planos sonoros correspondentes e contrastantes para as mesmas imagens quotidianas. Registe o contexto geográfico e político e a versão de arquivo estudada."
    },
    "consequences": {
      "enthusiasm-counterpoint/choice-0": {
        "nb": "Et krav om synlig lydkilde ville begrense montasjens mulighet til å knytte sammen ulike hendelser.",
        "en": "Requiring a visible sound source would limit montage’s ability to connect different events.",
        "fr": "Exiger une source visible limiterait la capacité du montage à relier différents événements.",
        "pt": "Exigir uma fonte visível limitaria a capacidade da montagem de ligar acontecimentos diferentes."
      },
      "enthusiasm-counterpoint/choice-2": {
        "nb": "Kontrast mellom lyd og bilde kan være tilsiktet; en automatisk feilforklaring ville skjule funksjonen.",
        "en": "Sound-image contrast may be deliberate; automatically treating it as an error would obscure its function.",
        "fr": "Le contraste image-son peut être volontaire ; le considérer automatiquement comme une erreur masquerait sa fonction.",
        "pt": "O contraste imagem-som pode ser deliberado; tratá-lo automaticamente como erro ocultaria a sua função."
      },
      "enthusiasm-context/choice-0": {
        "nb": "Å lese montasjen som nøytral statistikk ville forveksle et redigert argument med uavhengig dokumentasjon.",
        "en": "Reading montage as neutral statistics would confuse an edited argument with independent evidence.",
        "fr": "Lire le montage comme une statistique neutre confondrait argument construit et preuves indépendantes.",
        "pt": "Ler a montagem como estatística neutra confundiria um argumento editado com provas independentes."
      },
      "enthusiasm-context/choice-1": {
        "nb": "Å utelate ukrainsk geografi ville skjule den konkrete regionale sammenhengen.",
        "en": "Omitting Ukrainian geography would obscure the specific regional context.",
        "fr": "Omettre la géographie ukrainienne masquerait le contexte régional précis.",
        "pt": "Omitir a geografia ucraniana ocultaria o contexto regional específico."
      },
      "enthusiasm-sync/choice-1": {
        "nb": "Å likestille versjonene ville skjule senere synkroniseringsarbeid som kan påvirke analysen.",
        "en": "Equating versions would obscure later synchronization work that may affect analysis.",
        "fr": "Assimiler les versions masquerait les synchronisations ultérieures pouvant affecter l’analyse.",
        "pt": "Equiparar versões ocultaria sincronizações posteriores que podem afetar a análise."
      },
      "enthusiasm-sync/choice-2": {
        "nb": "En restaurert lydkopi belyser uttrykket, men fastslår ikke en bestemt historisk opptaksmaskin.",
        "en": "Restored sound illuminates expression but does not establish a specific historical recorder.",
        "fr": "Le son restauré éclaire l’expression sans établir quel appareil historique a été utilisé.",
        "pt": "O som restaurado esclarece a expressão mas não estabelece qual aparelho histórico foi usado."
      }
    }
  },
  "scenario_the_blue_angel_1930": {
    "reflection": {
      "nb": "Hvordan belyser språkversjoner, kabaretframføring og fagavdelingenes samarbeid samme produksjon fra ulike sider?",
      "en": "How do language versions, cabaret performance and departmental collaboration illuminate different aspects of the same production?",
      "fr": "Comment versions linguistiques, cabaret et collaboration des métiers éclairent-ils différents aspects d’une même production ?",
      "pt": "Como iluminam versões linguísticas, cabaré e colaboração entre departamentos diferentes aspetos da mesma produção?"
    },
    "reference": {
      "nb": "Opprett separate metadataark for språkversjonene og planlegg en egen kabaretscene med musikk, tale og romlyd. Dokumenter fagbidrag separat fra senere stjernestatus.",
      "en": "Create separate metadata sheets for language versions and plan an original cabaret scene with music, dialogue and ambience. Document craft contributions separately from later stardom.",
      "fr": "Créez des fiches distinctes pour les versions linguistiques et concevez une scène de cabaret avec musique, parole et ambiance. Documentez les métiers séparément de la célébrité ultérieure.",
      "pt": "Crie fichas distintas para versões linguísticas e planeie uma cena de cabaré com música, fala e ambiente. Documente funções separadamente da fama posterior."
    },
    "consequences": {
      "blueangel-language/choice-1": {
        "nb": "En felles tekstet master ville skjule metadataforskjeller og mulige ulikheter i framføring.",
        "en": "A single subtitled master would obscure metadata differences and possible performance variations.",
        "fr": "Un master sous-titré unique masquerait les différences de métadonnées et les variations possibles de jeu.",
        "pt": "Uma matriz legendada única ocultaria diferenças de metadados e possíveis variações de atuação."
      },
      "blueangel-language/choice-2": {
        "nb": "Katalogoppføringer skiller versjoner, men fastslår ikke alle opptakenes rekkefølge.",
        "en": "Catalog entries distinguish versions but do not establish the order of every take.",
        "fr": "Les notices distinguent les versions sans établir l’ordre de toutes les prises.",
        "pt": "Registos de catálogo distinguem versões sem estabelecer a ordem de todas as tomadas."
      },
      "blueangel-cabaret/choice-0": {
        "nb": "Musikk løsrevet fra rom og framføring ville svekke lydens rolle i scenens sosiale dynamikk.",
        "en": "Music detached from space and performance would weaken sound’s role in the scene’s social dynamics.",
        "fr": "Une musique détachée de l’espace et du jeu affaiblirait son rôle dans la dynamique sociale.",
        "pt": "Música desligada do espaço e da atuação enfraqueceria o papel do som na dinâmica social."
      },
      "blueangel-cabaret/choice-2": {
        "nb": "En ny lydplan demonstrerer iscenesettelse, men identifiserer ikke historisk opptaksutstyr.",
        "en": "A new cue sheet demonstrates staging but cannot identify historical recording equipment.",
        "fr": "Un nouveau plan sonore illustre la mise en scène sans identifier le matériel historique.",
        "pt": "Um novo plano sonoro demonstra a encenação mas não identifica o equipamento histórico."
      },
      "blueangel-credits/choice-0": {
        "nb": "Stjernens framføring er sentral, men slik kreditering ville skjule produsentens og fagteamets arbeid.",
        "en": "The star’s performance is central, but such attribution would obscure the producer’s and craft teams’ work.",
        "fr": "Le jeu de la vedette est central, mais une telle attribution masquerait le travail du producteur et des techniciens.",
        "pt": "A atuação da estrela é central, mas tal atribuição ocultaria o trabalho do produtor e dos técnicos."
      },
      "blueangel-credits/choice-1": {
        "nb": "Senere berømmelse belyser resepsjonen, men erstatter ikke samtidige produksjonskilder.",
        "en": "Later fame illuminates reception but cannot replace contemporary production sources.",
        "fr": "La célébrité ultérieure éclaire la réception sans remplacer les sources contemporaines de production.",
        "pt": "A fama posterior esclarece a receção mas não substitui fontes contemporâneas da produção."
      }
    }
  },
  "scenario_m_1931": {
    "reflection": {
      "nb": "Hvordan kan en tilbakevendende lyd, lydbru og stillhet styre publikums oppmerksomhet uten å vise lydkilden?",
      "en": "How can a recurring sound, sound bridge and silence guide attention without showing the source?",
      "fr": "Comment un son récurrent, un pont sonore et le silence guident-ils l’attention sans montrer la source ?",
      "pt": "Como podem um som recorrente, uma ponte sonora e o silêncio orientar a atenção sem mostrar a fonte?"
    },
    "reference": {
      "nb": "Tegn en ufarlig scene med en klokke utenfor bildet. Sammenlign synlig og usynlig kilde, lydbru og avbrudd; skill øvelsen fra dokumenterte produksjonskrediteringer.",
      "en": "Storyboard a benign scene with an offscreen clock. Compare visible and unseen sources, sound bridges and breaks; separate the exercise from documented production credits.",
      "fr": "Dessinez une scène anodine avec une horloge hors champ. Comparez source visible ou non, pont sonore et interruption ; distinguez l’exercice des crédits documentés.",
      "pt": "Desenhe uma cena inofensiva com um relógio fora de campo. Compare fonte visível ou não, ponte sonora e interrupção; distinga o exercício dos créditos documentados."
    },
    "consequences": {
      "m-offscreen/choice-0": {
        "nb": "Å vise kilden først fjerner muligheten til å la lyden vekke en forventning før bildet gir svar.",
        "en": "Showing the source first removes the opportunity for sound to create anticipation before the image answers.",
        "fr": "Montrer d’abord la source empêche le son de créer une attente avant la réponse visuelle.",
        "pt": "Mostrar primeiro a fonte elimina a possibilidade de o som criar expectativa antes da resposta visual."
      },
      "m-offscreen/choice-2": {
        "nb": "En lydassosiasjon i en fiktiv fortelling er ikke bevis på en virkelig persons skyld.",
        "en": "A sound association in fiction is not evidence of a real person's guilt.",
        "fr": "Une association sonore fictive ne prouve pas la culpabilité d’une personne réelle.",
        "pt": "Uma associação sonora ficcional não prova a culpa de uma pessoa real."
      },
      "m-bridge/choice-1": {
        "nb": "Et obligatorisk lydbrudd ved hvert klipp hindrer lyden i å knytte sammen forskjellige bilder og rom.",
        "en": "Mandatory sound breaks at every cut prevent sound from connecting different images and spaces.",
        "fr": "Une coupure sonore obligatoire à chaque raccord empêche de relier images et espaces.",
        "pt": "Interrupções obrigatórias a cada corte impedem o som de ligar imagens e espaços."
      },
      "m-bridge/choice-2": {
        "nb": "Å avvise stillheten ville fjerne et middel til å skape kontrast og rette oppmerksomheten mot små lyder.",
        "en": "Rejecting silence would remove a means of creating contrast and directing attention to small sounds.",
        "fr": "Écarter le silence supprimerait un moyen de créer du contraste et d’attirer l’attention sur de petits sons.",
        "pt": "Rejeitar o silêncio eliminaria um meio de criar contraste e destacar pequenos sons."
      },
      "m-production/choice-0": {
        "nb": "Lydkvaliteten kan beskrives, men identifiserer ikke alene den historiske mikrofonen.",
        "en": "Sound quality can be described but cannot independently identify the historical microphone.",
        "fr": "La qualité sonore peut être décrite sans identifier à elle seule le microphone historique.",
        "pt": "A qualidade sonora pode ser descrita mas não identifica por si só o microfone histórico."
      },
      "m-production/choice-1": {
        "nb": "Bare å kreditere Lang ville skjule manusarbeidet og lydteamets bidrag.",
        "en": "Crediting Lang alone would obscure screenwriting and sound-team contributions.",
        "fr": "Créditer seulement Lang masquerait les apports du scénario et de l’équipe sonore.",
        "pt": "Creditar apenas Lang ocultaria os contributos do argumento e da equipa sonora."
      }
    }
  },
  "scenario_city_lights_1931": {
    "reflection": {
      "nb": "Hvordan kan kroppsspråk, musikalske signaler og gjentatt bearbeiding formidle en relasjon uten forklarende dialog?",
      "en": "How can gesture, musical cues and revision communicate a relationship without explanatory dialogue?",
      "fr": "Comment geste, repères musicaux et révisions expriment-ils une relation sans dialogue explicatif ?",
      "pt": "Como podem gestos, deixas musicais e revisão comunicar uma relação sem diálogo explicativo?"
    },
    "reference": {
      "nb": "Lag to bildemanus for et vennlig møte, med ulik plassering av gjenstander og reaksjoner. Noter lydsignaler og begrunn endringene uten å gjøre funksjonsnedsettelse til en stereotypi.",
      "en": "Create two storyboards for a friendly encounter, varying objects and reactions. Note sound cues and explain revisions without stereotyping disability.",
      "fr": "Créez deux storyboards d’une rencontre amicale, en variant objets et réactions. Notez les repères sonores et justifiez les révisions sans stéréotyper le handicap.",
      "pt": "Crie dois storyboards de um encontro amigável, variando objetos e reações. Anote deixas sonoras e justifique revisões sem estereotipar a deficiência."
    },
    "consequences": {
      "citylights-gesture/choice-1": {
        "nb": "Forklarende tale kan gjøre følelsen tydelig, men også gjøre et lesbart blikk eller en gest overflødig.",
        "en": "Explanatory speech can clarify emotion but render an already legible glance or gesture redundant.",
        "fr": "Une parole explicative peut clarifier l’émotion mais rendre superflu un regard ou un geste lisible.",
        "pt": "A fala explicativa pode clarificar a emoção mas tornar redundante um olhar ou gesto legível."
      },
      "citylights-gesture/choice-2": {
        "nb": "Å knytte følelsespoeng automatisk til funksjonsnedsettelse reduserer figuren til en stereotypi fremfor en person med egne valg.",
        "en": "Automatically scoring disability for emotion reduces the character to a stereotype rather than a person with agency.",
        "fr": "Associer automatiquement handicap et émotion réduit le personnage à un stéréotype plutôt qu’à une personne autonome.",
        "pt": "Associar automaticamente deficiência e emoção reduz a personagem a um estereótipo em vez de uma pessoa com autonomia."
      },
      "citylights-format/choice-0": {
        "nb": "Å kalle filmen helt lydløs ville utelate det synkroniserte musikk- og effektsporet.",
        "en": "Calling the film entirely silent would omit its synchronized music and effects track.",
        "fr": "Dire le film entièrement muet occulterait sa piste synchronisée de musique et d’effets.",
        "pt": "Chamar ao filme totalmente mudo omitiria a faixa sincronizada de música e efeitos."
      },
      "citylights-format/choice-2": {
        "nb": "Å kreve dialog på grunn av årstallet ville skjule Chaplins bevisste videreføring av pantomimen.",
        "en": "Requiring dialogue because of the year would obscure Chaplin's deliberate use of pantomime.",
        "fr": "Exiger du dialogue en raison de l’année masquerait le recours délibéré de Chaplin à la pantomime.",
        "pt": "Exigir diálogo por causa do ano ocultaria o uso deliberado da pantomima por Chaplin."
      },
      "citylights-rehearsal/choice-0": {
        "nb": "Ett bevart opptak viser et resultat, men ikke alle forkastede bevegelser eller øvingsvalg.",
        "en": "One surviving take shows an outcome, not every discarded movement or rehearsal decision.",
        "fr": "Une prise conservée montre un résultat, non tous les gestes abandonnés ou choix de répétition.",
        "pt": "Uma tomada preservada mostra um resultado, não todos os movimentos abandonados ou decisões de ensaio."
      },
      "citylights-rehearsal/choice-1": {
        "nb": "Senere anerkjennelse sier noe om resepsjonen, ikke hvorfor bestemte bevegelser ble revidert.",
        "en": "Later acclaim tells us about reception, not why particular movements were revised.",
        "fr": "La reconnaissance ultérieure renseigne sur la réception, non sur les raisons de modifier certains gestes.",
        "pt": "O reconhecimento posterior informa sobre a receção, não sobre as razões para rever certos movimentos."
      }
    }
  },
  "scenario_the_public_enemy_1931": {
    "reflection": {
      "nb": "Hvordan former pauser og stemmebruk en rolle, og hvordan skiller vi skuespillerens bidrag fra studioets og samtidens rammer?",
      "en": "How do pauses and vocal delivery shape a role, and how do we distinguish performance from studio and period constraints?",
      "fr": "Comment pauses et débit façonnent-ils un rôle, et comment distinguer le jeu des contraintes du studio et de l’époque ?",
      "pt": "Como moldam pausas e emissão vocal um papel, e como distinguimos a atuação das condições do estúdio e da época?"
    },
    "reference": {
      "nb": "Skriv en ufarlig dialog om en misforståelse og prøv to ulike lesninger. Registrer manus-, regi- og lydroller, og plasser sensurreglene på en separat tidslinje.",
      "en": "Write a benign dialogue about a misunderstanding and try two readings. Record writing, direction and sound roles, and place censorship rules on a separate timeline.",
      "fr": "Écrivez un dialogue anodin sur un malentendu et essayez deux lectures. Notez scénario, réalisation et son, puis situez la censure sur une chronologie distincte.",
      "pt": "Escreva um diálogo inofensivo sobre um mal-entendido e experimente duas leituras. Registe argumento, realização e som, e situe a censura numa cronologia separada."
    },
    "consequences": {
      "publicenemy-studio/alternative-a": {
        "nb": "En stjernesentrert kreditering gjør manus, regi og fagavdelingenes bidrag usynlige.",
        "en": "Star-centered attribution obscures writing, direction and specialist departments.",
        "fr": "Une attribution centrée sur la vedette masque scénario, réalisation et métiers spécialisés.",
        "pt": "Uma atribuição centrada na estrela oculta argumento, realização e departamentos especializados."
      },
      "publicenemy-studio/alternative-b": {
        "nb": "En omstridt castingfortelling må undersøkes mot produksjonskilder, ikke gjentas som sikker historie.",
        "en": "A disputed casting story must be checked against production records, not repeated as established history.",
        "fr": "Un récit contesté de casting doit être confronté aux sources de production, non répété comme un fait établi.",
        "pt": "Uma história de elenco contestada deve ser confrontada com fontes de produção, não repetida como facto estabelecido."
      },
      "publicenemy-voice/alternative-a": {
        "nb": "Å likestille alle lesninger skjuler hvordan trykk, tempo og pauser endrer relasjonen mellom figurene.",
        "en": "Treating all readings as equivalent obscures how emphasis, tempo and pauses change character relationships.",
        "fr": "Assimiler toutes les lectures masque l’effet de l’accent, du débit et des pauses sur les relations.",
        "pt": "Equiparar todas as leituras oculta como ênfase, ritmo e pausas alteram as relações entre personagens."
      },
      "publicenemy-voice/alternative-b": {
        "nb": "En gjenkjennelig stemme dokumenterer framføring, men fastslår ikke mikrofonmodellen.",
        "en": "A recognizable voice documents performance but does not establish the microphone model.",
        "fr": "Une voix reconnaissable documente le jeu sans établir le modèle du microphone.",
        "pt": "Uma voz reconhecível documenta a atuação mas não estabelece o modelo do microfone."
      },
      "publicenemy-code/alternative-a": {
        "nb": "Å plassere 1934-ordningen i 1931 gir produksjonen krav som ennå ikke gjaldt i den formen.",
        "en": "Applying the 1934 regime to 1931 imposes requirements not yet in force in that form.",
        "fr": "Appliquer le régime de 1934 à 1931 impose des exigences qui n’existaient pas encore sous cette forme.",
        "pt": "Aplicar o regime de 1934 a 1931 impõe exigências ainda não vigentes daquela forma."
      },
      "publicenemy-code/alternative-b": {
        "nb": "Å se bort fra tidligere regulering skjuler at sensur og forhandlinger fantes før sentral håndheving.",
        "en": "Ignoring earlier regulation obscures censorship and negotiations before centralized enforcement.",
        "fr": "Ignorer la réglementation antérieure masque censure et négociations avant l’application centralisée.",
        "pt": "Ignorar a regulação anterior oculta censura e negociações antes da aplicação centralizada."
      }
    }
  },
  "scenario_dracula_1931": {
    "reflection": {
      "nb": "Hvordan kan samme scenografi få forskjellig uttrykk gjennom framføring, bildekomposisjon og ulike språkversjoner?",
      "en": "How can the same set acquire different expressive qualities through performance, framing and language versions?",
      "fr": "Comment un même décor change-t-il d’expression selon le jeu, le cadrage et les versions linguistiques ?",
      "pt": "Como pode o mesmo cenário ganhar expressões diferentes através da atuação, enquadramento e versões linguísticas?"
    },
    "reference": {
      "nb": "Tegn et tomt rom med to ulike komposisjoner og skyggefordelinger. Lag separate kreditt- og versjonsark for de to filmene, uten å gjette opptaksrekkefølgen.",
      "en": "Draw an empty room with two different compositions and shadow patterns. Create separate credit and version sheets for both films without guessing the shooting order.",
      "fr": "Dessinez une pièce vide avec deux compositions et répartitions d’ombres. Créez des fiches distinctes de crédits et de versions sans deviner l’ordre des prises.",
      "pt": "Desenhe uma sala vazia com duas composições e distribuições de sombras. Crie fichas separadas de créditos e versões sem adivinhar a ordem das filmagens."
    },
    "consequences": {
      "dracula-versions/alternative-a": {
        "nb": "En dubbingetikett ville skjule den spanskspråklige filmens egne opptak, framføringer og krediteringer.",
        "en": "A dubbing label would obscure the Spanish-language film's own footage, performances and credits.",
        "fr": "L’étiquette de doublage masquerait les prises, jeux et crédits propres au film hispanophone.",
        "pt": "Uma etiqueta de dobragem ocultaria imagens, atuações e créditos próprios do filme em espanhol."
      },
      "dracula-versions/alternative-b": {
        "nb": "Å gi begge fotografkrediteringene til Freund ville gjøre den spanskspråklige versjonens fotografarbeid usynlig.",
        "en": "Assigning both cinematography credits to Freund would erase the Spanish-language version's cinematography contribution.",
        "fr": "Attribuer les deux crédits photo à Freund effacerait le travail photographique de la version espagnole.",
        "pt": "Atribuir ambos os créditos de fotografia a Freund apagaria o contributo fotográfico da versão espanhola."
      },
      "dracula-sets/alternative-a": {
        "nb": "Felles dekor sikrer ikke identisk rytme, skuespill eller kamerakomposisjon.",
        "en": "Shared sets do not guarantee identical rhythm, acting or composition.",
        "fr": "Des décors communs ne garantissent ni rythme, ni jeu, ni composition identiques.",
        "pt": "Cenários partilhados não garantem ritmo, atuação ou composição idênticos."
      },
      "dracula-sets/alternative-b": {
        "nb": "En tenkt arbeidsplan kan illustrere koordinering, men dokumenterer ikke den nøyaktige historiske rekkefølgen.",
        "en": "An invented work plan can illustrate coordination but cannot document the exact historical order.",
        "fr": "Un planning fictif illustre la coordination sans documenter l’ordre historique exact.",
        "pt": "Um plano fictício ilustra a coordenação mas não documenta a ordem histórica exata."
      },
      "dracula-atmosphere/alternative-a": {
        "nb": "En tegnet skygge viser et visuelt forhold, ikke hvilken lyskilde som faktisk ble brukt.",
        "en": "A drawn shadow demonstrates a visual relationship, not which light source was actually used.",
        "fr": "Une ombre dessinée illustre un rapport visuel, non la source lumineuse réellement utilisée.",
        "pt": "Uma sombra desenhada demonstra uma relação visual, não a fonte de luz realmente usada."
      },
      "dracula-atmosphere/alternative-b": {
        "nb": "Å likestille hele sjangeren skjuler variasjoner i scenografi, komposisjon og rytme mellom filmene.",
        "en": "Equating the entire genre obscures variations in design, composition and rhythm among films.",
        "fr": "Assimiler tout le genre masque les variations de décor, composition et rythme entre les films.",
        "pt": "Equiparar todo o género oculta variações de cenografia, composição e ritmo entre filmes."
      }
    }
  },
  "scenario_42nd_street_1933": {
    "reflection": {
      "nb": "Hvordan kan kameraet omforme en koreografisk figur, og hvordan påvirker lydreferanser koordineringen av bevegelsen?",
      "en": "How can the camera transform a choreographic pattern, and how do sound references affect movement coordination?",
      "fr": "Comment la caméra transforme-t-elle une figure chorégraphique et comment les repères sonores coordonnent-ils le mouvement ?",
      "pt": "Como pode a câmara transformar um padrão coreográfico e como afetam referências sonoras a coordenação do movimento?"
    },
    "reference": {
      "nb": "Tegn seks papirfigurer sett forfra og ovenfra. Merk taktslag og bevegelsespunkter, og skill denne øvelsen fra dokumenterte roller og opptaksplaner.",
      "en": "Draw six paper figures from the front and overhead. Mark beats and movement points, distinguishing this exercise from documented roles and schedules.",
      "fr": "Dessinez six silhouettes de face et en plongée verticale. Marquez pulsations et mouvements, en distinguant l’exercice des rôles et plannings documentés.",
      "pt": "Desenhe seis figuras de frente e de cima. Marque batidas e movimentos, distinguindo o exercício de funções e horários documentados."
    },
    "consequences": {
      "42ndstreet-choreography/alternative-a": {
        "nb": "Et fast frontalt bilde kan bevare sceneperspektivet, men skjule mønstre som blir lesbare ovenfra.",
        "en": "A fixed frontal view can preserve the stage perspective but hide patterns legible from overhead.",
        "fr": "Un plan frontal fixe conserve la perspective scénique mais peut masquer des motifs lisibles d’en haut.",
        "pt": "Um plano frontal fixo preserva a perspetiva do palco mas pode ocultar padrões legíveis de cima."
      },
      "42ndstreet-choreography/alternative-b": {
        "nb": "En tegning demonstrerer synsvinkel, men fastslår ikke historisk oppheng eller kamerarigg.",
        "en": "A drawing demonstrates viewpoint but does not establish historical camera rigging.",
        "fr": "Un dessin illustre un point de vue sans établir le dispositif historique de caméra.",
        "pt": "Um desenho demonstra o ponto de vista mas não estabelece a montagem histórica da câmara."
      },
      "42ndstreet-playback/alternative-a": {
        "nb": "Å anta én felles live-metode skjuler den dokumenterte muligheten for forhåndsinnspilte spor.",
        "en": "Assuming a single live method obscures the documented possibility of prerecorded tracks.",
        "fr": "Supposer une seule méthode en direct masque la possibilité documentée de pistes préenregistrées.",
        "pt": "Presumir um único método ao vivo oculta a possibilidade documentada de faixas pré-gravadas."
      },
      "42ndstreet-playback/alternative-b": {
        "nb": "Dansemønsteret kan vise rytmisk koordinering, men gir ikke bevis for mikrofontype.",
        "en": "A dance pattern may demonstrate rhythmic coordination but provides no evidence of microphone type.",
        "fr": "Une figure dansée peut montrer la coordination rythmique sans prouver le type de microphone.",
        "pt": "Um padrão de dança pode mostrar coordenação rítmica mas não prova o tipo de microfone."
      },
      "42ndstreet-labor/alternative-a": {
        "nb": "Å kreditere koreografen alene skjuler regi, lyd og andre fag som realiserer nummeret.",
        "en": "Crediting the choreographer alone obscures direction, sound and other crafts realizing the number.",
        "fr": "Créditer le seul chorégraphe masque réalisation, son et autres métiers du numéro.",
        "pt": "Creditar apenas o coreógrafo oculta realização, som e outras funções que concretizam o número."
      },
      "42ndstreet-labor/alternative-b": {
        "nb": "En nominasjon dokumenterer anerkjennelse, ikke detaljene i arbeidsdelingen eller opptaksmetoden.",
        "en": "A nomination documents recognition, not details of division of labor or recording method.",
        "fr": "Une nomination atteste une reconnaissance, non les détails de la répartition du travail ou de l’enregistrement.",
        "pt": "Uma nomeação documenta reconhecimento, não detalhes da divisão do trabalho ou da gravação."
      }
    }
  },
  "scenario_scarface_1932": {
    "reflection": {
      "nb": "Hvordan kan ulike versjoner og sensurforhandlinger endre en films form, og hva betyr uavhengig produksjon for krediteringen?",
      "en": "How can alternate versions and censorship negotiations change a film’s form, and what does independent production mean for attribution?",
      "fr": "Comment versions et négociations avec la censure modifient-elles la forme d’un film, et que change la production indépendante dans les crédits ?",
      "pt": "Como podem versões e negociações de censura alterar a forma de um filme, e o que significa produção independente para os créditos?"
    },
    "reference": {
      "nb": "Lag en versjonslogg med dokumenterte endringer og usikkerheter. Plasser produksjon, distribusjon og regulering i separate kolonner; ikke rekonstruer manglende materiale som fakta.",
      "en": "Create a version log of documented changes and uncertainties. Place production, distribution and regulation in separate columns; do not reconstruct missing material as fact.",
      "fr": "Créez un registre des versions, modifications documentées et incertitudes. Séparez production, distribution et réglementation ; ne présentez pas de reconstitution comme un fait.",
      "pt": "Crie um registo de versões, alterações documentadas e incertezas. Separe produção, distribuição e regulação; não apresente reconstruções como factos."
    },
    "consequences": {
      "scarface-versions/alternative-a": {
        "nb": "Lengst spilletid fastslår ikke alene hvilken utgave som stammer fra en bestemt produksjons- eller distribusjonsfase.",
        "en": "The longest running time alone cannot establish which edition belongs to a particular production or distribution phase.",
        "fr": "La durée maximale ne suffit pas à identifier l’édition issue d’une phase précise de production ou de distribution.",
        "pt": "A maior duração não basta para identificar a edição de determinada fase de produção ou distribuição."
      },
      "scarface-versions/alternative-b": {
        "nb": "Et gjennomsnitt av spilletider konstruerer en verdi uten å dokumentere en faktisk utgave.",
        "en": "Averaging running times creates a value without documenting an actual edition.",
        "fr": "Faire la moyenne des durées crée une valeur sans documenter une édition réelle.",
        "pt": "Calcular a média das durações cria um valor sem documentar uma edição real."
      },
      "scarface-regulation/alternative-a": {
        "nb": "Å tilbakeføre det senere obligatoriske seglet til opptakene forveksler ulike regulatoriske perioder.",
        "en": "Applying the later mandatory seal retroactively confuses distinct regulatory periods.",
        "fr": "Appliquer rétroactivement le visa obligatoire ultérieur confond des périodes réglementaires distinctes.",
        "pt": "Aplicar retroativamente o selo obrigatório posterior confunde períodos regulatórios distintos."
      },
      "scarface-regulation/alternative-b": {
        "nb": "Å ignorere sensurforhandlingene skjuler hvorfor flere utgaver og endringer ble dokumentert.",
        "en": "Ignoring censorship negotiations obscures why multiple editions and alterations were documented.",
        "fr": "Ignorer les négociations avec la censure masque les raisons des éditions et modifications documentées.",
        "pt": "Ignorar negociações de censura oculta as razões de versões e alterações documentadas."
      },
      "scarface-package/alternative-a": {
        "nb": "En felles studioetikett ville skjule forskjellen mellom uavhengig produsent og distributør.",
        "en": "A single studio label would obscure the distinction between independent producer and distributor.",
        "fr": "Une étiquette de studio unique masquerait la distinction entre producteur indépendant et distributeur.",
        "pt": "Uma etiqueta única de estúdio ocultaria a distinção entre produtor independente e distribuidor."
      },
      "scarface-package/alternative-b": {
        "nb": "Et ferdig bilde kan gi grunnlag for formanalyse, men bekrefter ikke en udokumentert effektmetode.",
        "en": "A finished image supports formal analysis but does not confirm an undocumented effects method.",
        "fr": "Une image finale permet une analyse formelle sans confirmer une méthode d’effets non documentée.",
        "pt": "Uma imagem final permite análise formal mas não confirma um método de efeitos não documentado."
      }
    }
  },
  "scenario_it_happened_one_night_1934": {
    "reflection": {
      "nb": "Hvordan påvirker komisk timing og avtaler mellom studioer den praktiske utviklingen av en romantisk komedie?",
      "en": "How do comic timing and interstudio agreements affect the practical development of a romantic comedy?",
      "fr": "Comment le rythme comique et les accords entre studios influencent-ils le développement pratique d’une comédie romantique ?",
      "pt": "Como afetam o ritmo cómico e os acordos entre estúdios o desenvolvimento prático de uma comédia romântica?"
    },
    "reference": {
      "nb": "Skriv en kort original dialog med to ulike pauselengder og sammenlign reaksjonene. Lag en separat tidslinje for rolleavtaler, opptak, omopptak og priser.",
      "en": "Write a short original dialogue with two different pause lengths and compare reactions. Create a separate timeline for casting agreements, filming, retakes and awards.",
      "fr": "Écrivez un bref dialogue original avec deux durées de pause et comparez les réactions. Créez une chronologie distincte des contrats, tournage, reprises et prix.",
      "pt": "Escreva um diálogo original breve com duas durações de pausa e compare reações. Crie uma cronologia separada de contratos, filmagens, novas tomadas e prémios."
    },
    "consequences": {
      "ithappenedonenight-stars/alternative-a": {
        "nb": "En antatt felles kontrakt skjuler låneavtalene som påvirket tilgjengelighet og planlegging.",
        "en": "Assuming one shared contract obscures loan agreements affecting availability and scheduling.",
        "fr": "Supposer un contrat commun masque les accords de prêt affectant disponibilités et planning.",
        "pt": "Presumir um contrato comum oculta acordos de empréstimo que afetam disponibilidade e planeamento."
      },
      "ithappenedonenight-stars/alternative-b": {
        "nb": "Senere priser var ikke sikre ressurser produksjonen kunne disponere under innspillingen.",
        "en": "Later awards were not guaranteed resources available to the production during filming.",
        "fr": "Les prix ultérieurs n’étaient pas des ressources garanties pendant le tournage.",
        "pt": "Prémios posteriores não eram recursos garantidos durante as filmagens."
      },
      "ithappenedonenight-dialogue/alternative-a": {
        "nb": "Identisk taletempo kan fjerne kontrasten mellom nøling, raske svar og komiske pauser.",
        "en": "Identical delivery speed can erase contrasts between hesitation, quick replies and comic pauses.",
        "fr": "Un débit identique peut effacer les contrastes entre hésitations, réponses rapides et pauses comiques.",
        "pt": "Um ritmo idêntico pode apagar contrastes entre hesitação, respostas rápidas e pausas cómicas."
      },
      "ithappenedonenight-dialogue/alternative-b": {
        "nb": "Dialogrytmen viser framføring og klipping, men identifiserer ikke opptaksutstyret.",
        "en": "Dialogue rhythm reveals performance and editing but does not identify recording equipment.",
        "fr": "Le rythme du dialogue révèle jeu et montage sans identifier le matériel d’enregistrement.",
        "pt": "O ritmo do diálogo revela atuação e montagem mas não identifica equipamento de gravação."
      },
      "ithappenedonenight-reception/alternative-a": {
        "nb": "Prisene kan forklare resepsjonen, men dokumenterer ikke begrunnelsen for hvert valg under opptak.",
        "en": "Awards can illuminate reception but do not document the reasoning behind every filming decision.",
        "fr": "Les prix éclairent la réception sans documenter les raisons de chaque décision de tournage.",
        "pt": "Prémios esclarecem a receção mas não documentam a razão de cada decisão de filmagem."
      },
      "ithappenedonenight-reception/alternative-b": {
        "nb": "Å plassere juli 1934-seglet i opptaksperioden 1933 skaper en uriktig kronologi.",
        "en": "Placing the July 1934 seal in the 1933 shooting period creates a false chronology.",
        "fr": "Situer le visa de juillet 1934 durant le tournage de 1933 crée une chronologie erronée.",
        "pt": "Colocar o selo de julho de 1934 no período de filmagem de 1933 cria uma cronologia incorreta."
      }
    }
  },
  "scenario_top_hat_1935": {
    "reflection": {
      "nb": "Hvordan kan bildeutsnitt, kostymebevegelse og faglig samarbeid gjøre dansens rytme og romlige forhold lesbare?",
      "en": "How can framing, costume movement and craft collaboration make dance rhythm and spatial relationships legible?",
      "fr": "Comment cadrage, mouvement du costume et collaboration rendent-ils lisibles rythme et relations spatiales de la danse ?",
      "pt": "Como podem enquadramento, movimento do figurino e colaboração tornar legíveis ritmo e relações espaciais da dança?"
    },
    "reference": {
      "nb": "Tegn en enkel original dans i helfigur og i fragmenterte bilder. Sammenlign lesbarheten og planlegg et papirforsøk med kostymets bevegelse; registrer versjoner og fagroller separat.",
      "en": "Draw a simple original dance in full-body framing and fragmented shots. Compare legibility and plan a paper test of costume movement; record versions and craft roles separately.",
      "fr": "Dessinez une danse originale simple en pied puis en plans fragmentés. Comparez la lisibilité et prévoyez un essai sur papier du mouvement du costume ; séparez versions et métiers.",
      "pt": "Desenhe uma dança original simples de corpo inteiro e em planos fragmentados. Compare legibilidade e planeie um ensaio em papel do movimento do figurino; registe versões e funções separadamente."
    },
    "consequences": {
      "tophat-framing/alternative-a": {
        "nb": "Å anta identisk dekning skjuler variasjoner i hvordan bildeutsnitt framhever bevegelse og samspill.",
        "en": "Assuming identical coverage obscures variations in how framing emphasizes movement and interaction.",
        "fr": "Supposer une couverture identique masque les variations du cadrage mettant en valeur mouvement et interaction.",
        "pt": "Presumir cobertura idêntica oculta variações de enquadramento que destacam movimento e interação."
      },
      "tophat-framing/alternative-b": {
        "nb": "Utseende alene sier ikke noe sikkert om rytmisk presisjon, samspill eller koreografisk lesbarhet.",
        "en": "Appearance alone does not establish rhythmic precision, coordination or choreographic legibility.",
        "fr": "L’apparence seule ne permet pas d’établir précision rythmique, coordination ou lisibilité chorégraphique.",
        "pt": "A aparência por si só não estabelece precisão rítmica, coordenação ou legibilidade coreográfica."
      },
      "tophat-rehearsal/alternative-a": {
        "nb": "Kostymets volum og bevegelse kan påvirke silhuett og samspill; å ignorere dette kan svekke lesbarheten.",
        "en": "Costume volume and movement can affect silhouette and interaction; ignoring them can reduce legibility.",
        "fr": "Volume et mouvement du costume influencent silhouette et interaction ; les ignorer peut réduire la lisibilité.",
        "pt": "Volume e movimento do figurino podem afetar silhueta e interação; ignorá-los pode reduzir a legibilidade."
      },
      "tophat-rehearsal/alternative-b": {
        "nb": "En egen øvingsplan illustrerer samarbeid, men kan ikke dokumentere alle historiske prøvetider.",
        "en": "An original rehearsal plan illustrates collaboration but cannot document every historical rehearsal time.",
        "fr": "Un planning de répétition original illustre la collaboration sans documenter chaque horaire historique.",
        "pt": "Um plano original de ensaio ilustra colaboração mas não documenta todos os horários históricos."
      },
      "tophat-credits/alternative-a": {
        "nb": "Å kreditere stjerneparet alene skjuler sangskriving, scenografi og dansespesialistenes arbeid.",
        "en": "Crediting the star pair alone obscures songwriting, design and dance specialists’ contributions.",
        "fr": "Créditer seulement le couple vedette masque les apports des chansons, décors et spécialistes de danse.",
        "pt": "Creditar apenas o par de estrelas oculta contributos de composição musical, cenografia e especialistas de dança."
      },
      "tophat-credits/alternative-b": {
        "nb": "Å behandle nyutgivelser som identiske skjuler dokumenterte endringer i versjonshistorien.",
        "en": "Treating reissues as identical obscures documented changes in version history.",
        "fr": "Traiter les ressorties comme identiques masque les modifications documentées dans l’histoire des versions.",
        "pt": "Tratar relançamentos como idênticos oculta alterações documentadas na história das versões."
      }
    }
  },
  "scenario_gone_with_the_wind_1939": {
    "reflection": {
      "nb": "Hvordan kan farge, scenografi og produksjonsledelse analyseres uten å ukritisk videreføre filmens historiesyn?",
      "en": "How can color, design and production management be analyzed without uncritically reproducing the film's historical viewpoint?",
      "fr": "Comment analyser couleur, décors et direction de production sans reprendre sans critique la vision historique du film ?",
      "pt": "Como analisar cor, cenografia e gestão de produção sem reproduzir acriticamente a visão histórica do filme?"
    },
    "reference": {
      "nb": "Lag en original fargeplan for to kontrasterende miljøer og et kart over fagavdelingenes ansvar. Vurder filmens framstilling av slaveri mot uavhengige historiske kilder.",
      "en": "Create an original color plan for two contrasting settings and map departmental responsibilities. Evaluate the film's representation of slavery against independent historical sources.",
      "fr": "Créez un plan de couleurs original pour deux décors contrastés et cartographiez les responsabilités. Évaluez la représentation de l’esclavage à partir de sources historiques indépendantes.",
      "pt": "Crie um plano cromático original para dois ambientes contrastantes e mapeie responsabilidades. Avalie a representação da escravatura através de fontes históricas independentes."
    },
    "consequences": {
      "gonewiththewind-package/alternative-a": {
        "nb": "En enkelt regikreditering skjuler skiftende regissører, produksjonsenheter og produsentens koordinerende arbeid.",
        "en": "A single directing credit obscures changing directors, production units and the producer's coordinating work.",
        "fr": "Un seul crédit de réalisation masque les changements de réalisateurs, les unités et la coordination du producteur.",
        "pt": "Um único crédito de realização oculta mudanças de realizadores, unidades e a coordenação do produtor."
      },
      "gonewiththewind-package/alternative-b": {
        "nb": "Priser dokumenterer anerkjennelse, men kan ikke bekrefte en teknikk som mangler produksjonsbelegg.",
        "en": "Awards document recognition but cannot establish a technique lacking production evidence.",
        "fr": "Les prix attestent une reconnaissance sans établir une technique dépourvue de preuves de production.",
        "pt": "Prémios documentam reconhecimento mas não confirmam uma técnica sem provas de produção."
      },
      "gonewiththewind-color/alternative-a": {
        "nb": "En ny fargeskisse viser et visuelt valg, ikke hvilken historisk kamerakonfigurasjon som ble brukt.",
        "en": "A new color sketch demonstrates a visual choice, not the historical camera configuration.",
        "fr": "Une nouvelle esquisse chromatique illustre un choix visuel, non la configuration historique de la caméra.",
        "pt": "Um novo esboço cromático demonstra uma escolha visual, não a configuração histórica da câmara."
      },
      "gonewiththewind-color/alternative-b": {
        "nb": "Å overføre ett dokumentert oppsett til hele filmen skjuler mulige forskjeller mellom enheter og scener.",
        "en": "Extending one documented setup to the entire film obscures possible differences across units and scenes.",
        "fr": "Étendre un dispositif documenté à tout le film masque les différences possibles entre unités et scènes.",
        "pt": "Estender uma configuração documentada a todo o filme oculta possíveis diferenças entre unidades e cenas."
      },
      "gonewiththewind-representation/alternative-a": {
        "nb": "Teknisk dyktighet opphever ikke rasistiske stereotypier eller deres virkning på fortellingen.",
        "en": "Technical accomplishment does not cancel racist stereotypes or their narrative effects.",
        "fr": "La maîtrise technique n’annule ni les stéréotypes racistes ni leurs effets narratifs.",
        "pt": "A competência técnica não anula estereótipos racistas nem os seus efeitos narrativos."
      },
      "gonewiththewind-representation/alternative-b": {
        "nb": "Plantasje-nostalgi er en konstruert framstilling som kan tilsløre slaveriets vold og tvang; den er ikke nøytral dokumentasjon.",
        "en": "Plantation nostalgia is a constructed representation that can obscure slavery's violence and coercion; it is not neutral evidence.",
        "fr": "La nostalgie des plantations est une représentation construite qui peut masquer la violence et la contrainte de l’esclavage ; elle n’est pas une preuve neutre.",
        "pt": "A nostalgia das plantações é uma representação construída que pode ocultar a violência e coerção da escravatura; não é prova neutra."
      }
    }
  },
  "scenario_king_kong_1933": {
    "reflection": {
      "nb": "Hvordan kan skala, komposisjon og musikalsk timing gi forskjellige bildeelementer en sammenhengende filmverden?",
      "en": "How can scale, composition and musical timing unite different image elements into a coherent screen world?",
      "fr": "Comment échelle, composition et rythme musical réunissent-ils différents éléments dans un univers filmique cohérent ?",
      "pt": "Como podem escala, composição e ritmo musical unir diferentes elementos num mundo fílmico coerente?"
    },
    "reference": {
      "nb": "Tegn en original miniatyrfigur i to komposisjoner med samsvarende perspektiv og lysretning. Lag et eget skjema for bilde, musikk og effekter, og noter hvilken filmutgave analysen gjelder.",
      "en": "Draw an original miniature figure in two compositions with consistent perspective and light direction. Make separate image, music and effects cues and identify the edition analyzed.",
      "fr": "Dessinez une figurine originale dans deux compositions aux perspectives et directions lumineuses cohérentes. Séparez les repères d’image, musique et effets et identifiez l’édition étudiée.",
      "pt": "Desenhe uma figura em miniatura original em duas composições com perspetiva e direção de luz coerentes. Separe deixas de imagem, música e efeitos e identifique a edição analisada."
    },
    "consequences": {
      "kingkong-scale/alternative-a": {
        "nb": "En løsning uten effekter ville ikke løse den samme oppgaven med å samordne miniatyrfigurer og skuespillerbilder.",
        "en": "A solution without effects would not address the same task of coordinating miniature figures and live-action images.",
        "fr": "Une solution sans effets ne répondrait pas au même problème de coordination entre figurines et prises de vues réelles.",
        "pt": "Uma solução sem efeitos não resolveria a mesma tarefa de coordenar miniaturas e imagens de ação real."
      },
      "kingkong-scale/alternative-b": {
        "nb": "Uten samsvar i perspektiv og relative størrelser kan komposittbildet miste sin romlige sammenheng.",
        "en": "Without consistent perspective and relative sizes, a composite can lose spatial coherence.",
        "fr": "Sans cohérence de perspective et de tailles relatives, le composite peut perdre sa cohésion spatiale.",
        "pt": "Sem coerência de perspetiva e tamanhos relativos, a composição pode perder coesão espacial."
      },
      "kingkong-score/alternative-b": {
        "nb": "Musikkens timing viser samspillet med bildet, men identifiserer ikke den konkrete effektmetoden.",
        "en": "Musical timing reveals interaction with the image but does not identify the specific effects method.",
        "fr": "Le rythme musical révèle son interaction avec l’image sans identifier la méthode d’effets précise.",
        "pt": "O ritmo musical revela interação com a imagem mas não identifica o método específico de efeitos."
      },
      "kingkong-score/alternative-a": {
        "nb": "Å anta levende kinomusikk ville skjule det innspilte lydsporets rolle i filmens presentasjon.",
        "en": "Assuming live cinema music would obscure the recorded soundtrack's role in presentation.",
        "fr": "Supposer un accompagnement en salle masquerait le rôle de la bande sonore enregistrée.",
        "pt": "Presumir música ao vivo na sala ocultaria o papel da faixa sonora gravada."
      },
      "kingkong-versions/alternative-a": {
        "nb": "Å likestille kopier skjuler forskjeller som sensur, nyutgivelser og restaurering kan ha skapt.",
        "en": "Equating prints obscures differences introduced by censorship, reissues and restoration.",
        "fr": "Assimiler les copies masque les différences liées à la censure, aux ressorties et à la restauration.",
        "pt": "Equiparar cópias oculta diferenças introduzidas por censura, relançamentos e restauro."
      },
      "kingkong-versions/alternative-b": {
        "nb": "Moderne reklamemateriale kan peke mot en kilde, men dokumenterer ikke alene opprinnelig filmopptak.",
        "en": "Modern publicity can point toward a source but cannot independently establish original footage.",
        "fr": "La publicité moderne peut orienter vers une source sans établir à elle seule les images originales.",
        "pt": "Publicidade moderna pode indicar uma fonte mas não comprova por si só imagens originais."
      }
    }
  },
  "scenario_modern_times_1936": {
    "reflection": {
      "nb": "Hvordan skaper gjentakelse, maskinrytme og selektiv tale en komisk konflikt mellom kropp og arbeidsmiljø?",
      "en": "How do repetition, machine rhythm and selective speech create comic tension between body and workplace?",
      "fr": "Comment répétition, rythme des machines et parole sélective créent-ils une tension comique entre corps et milieu de travail ?",
      "pt": "Como criam repetição, ritmo das máquinas e fala seletiva uma tensão cómica entre corpo e ambiente de trabalho?"
    },
    "reference": {
      "nb": "Tegn en ufarlig oppgave med gjentatte håndbevegelser ved et bord. Sammenlign to rytmer, med og uten en innspilt stemme, og skill Chaplins roller fra de øvrige fagkrediteringene.",
      "en": "Storyboard a safe tabletop task with repeated hand gestures. Compare two rhythms with and without a recorded voice, and distinguish Chaplin's roles from other craft credits.",
      "fr": "Dessinez une tâche anodine sur table avec des gestes répétés. Comparez deux rythmes avec et sans voix enregistrée, puis distinguez les rôles de Chaplin des autres crédits.",
      "pt": "Desenhe uma tarefa segura à mesa com gestos repetidos. Compare dois ritmos com e sem voz gravada e distinga as funções de Chaplin dos restantes créditos."
    },
    "consequences": {
      "moderntimes-pantomime/alternative-b": {
        "nb": "Uten forholdet til maskinens rytme blir det vanskeligere å lese hvordan kroppen reagerer på arbeidsprosessen.",
        "en": "Without the relationship to machine rhythm, the body's response to the work process becomes harder to read.",
        "fr": "Sans rapport au rythme des machines, la réaction du corps au travail devient moins lisible.",
        "pt": "Sem relação com o ritmo das máquinas, torna-se mais difícil ler a reação do corpo ao trabalho."
      },
      "moderntimes-pantomime/alternative-a": {
        "nb": "Kontinuerlig forklaring kan gjøre den fysiske vitsen redundant og svekke pausens virkning.",
        "en": "Continuous explanation can make the physical joke redundant and weaken the effect of pauses.",
        "fr": "Une explication continue peut rendre le gag physique redondant et affaiblir l’effet des pauses.",
        "pt": "Explicação contínua pode tornar a piada física redundante e enfraquecer o efeito das pausas."
      },
      "moderntimes-voices/alternative-a": {
        "nb": "Uavbrutt dialog ville redusere kontrasten mellom formidlede stemmer og den visuelle pantomimen.",
        "en": "Uninterrupted dialogue would reduce the contrast between mediated voices and visual pantomime.",
        "fr": "Un dialogue ininterrompu réduirait le contraste entre voix médiatisées et pantomime visuelle.",
        "pt": "Diálogo ininterrupto reduziria o contraste entre vozes mediadas e pantomima visual."
      },
      "moderntimes-voices/alternative-b": {
        "nb": "Å fjerne lydsporet ville også fjerne musikkens og effektenes bidrag til den fysiske rytmen.",
        "en": "Removing the soundtrack would also remove the contribution of music and effects to physical rhythm.",
        "fr": "Supprimer la bande sonore retirerait aussi l’apport de la musique et des effets au rythme physique.",
        "pt": "Eliminar a faixa sonora retiraria também a contribuição da música e dos efeitos para o ritmo físico."
      },
      "moderntimes-production/alternative-a": {
        "nb": "Å kreditere Chaplin for alt ville skjule dokumenterte fotograf- og produksjonsbidrag.",
        "en": "Crediting Chaplin for everything would obscure documented cinematography and production contributions.",
        "fr": "Tout attribuer à Chaplin masquerait les apports documentés de la photographie et de la production.",
        "pt": "Atribuir tudo a Chaplin ocultaria contributos documentados de fotografia e produção."
      },
      "moderntimes-production/alternative-b": {
        "nb": "En antakelse om studiofinansiering skjuler forskjellen mellom kreativ kontroll, finansiering og distribusjon.",
        "en": "Assuming studio financing obscures the distinction between creative control, funding and distribution.",
        "fr": "Supposer un financement par le studio masque la distinction entre contrôle créatif, financement et distribution.",
        "pt": "Presumir financiamento do estúdio oculta a distinção entre controlo criativo, financiamento e distribuição."
      }
    }
  },
  "scenario_snow_white_and_the_seven_dwarfs_1937": {
    "reflection": {
      "nb": "Hvordan skaper silhuett, bevegelsestiming og billedlag tydelige animerte personligheter og rom?",
      "en": "How do silhouette, movement timing and image layers create distinct animated personalities and spaces?",
      "fr": "Comment silhouette, rythme du mouvement et couches d’images créent-ils des personnalités et espaces animés distincts ?",
      "pt": "Como criam silhueta, ritmo do movimento e camadas de imagem personalidades e espaços animados distintos?"
    },
    "reference": {
      "nb": "Tegn tre egne figurer som utfører samme enkle handling med ulike silhuetter og rytmer. Planlegg forgrunn og bakgrunn samt overlevering mellom animasjon, farge, kamera og lyd.",
      "en": "Draw three original figures performing the same simple action with different silhouettes and rhythms. Plan foreground and background layers and handoffs among animation, color, camera and sound.",
      "fr": "Dessinez trois personnages originaux effectuant la même action avec des silhouettes et rythmes différents. Planifiez avant-plan, arrière-plan et transmissions entre animation, couleur, caméra et son.",
      "pt": "Desenhe três personagens originais realizando a mesma ação com silhuetas e ritmos diferentes. Planeie primeiro plano, fundo e passagens entre animação, cor, câmara e som."
    },
    "consequences": {
      "snowwhiteandthesevendwarfs-personality/alternative-a": {
        "nb": "Identiske bevegelsesmønstre gjør det vanskeligere å skille figurenes vaner og temperament gjennom handlingen.",
        "en": "Identical movement patterns make character habits and temperaments harder to distinguish through action.",
        "fr": "Des mouvements identiques rendent habitudes et tempéraments moins distincts dans l’action.",
        "pt": "Padrões de movimento idênticos dificultam distinguir hábitos e temperamentos através da ação."
      },
      "snowwhiteandthesevendwarfs-personality/alternative-b": {
        "nb": "Farge alene kan skille figurene visuelt, men sier mindre om personligheten gjennom bevegelse og timing.",
        "en": "Color alone can distinguish figures visually but says less about personality through movement and timing.",
        "fr": "La couleur seule distingue visuellement les personnages mais renseigne moins sur leur personnalité par le mouvement et le rythme.",
        "pt": "A cor por si só distingue visualmente figuras mas revela menos personalidade através do movimento e ritmo."
      },
      "snowwhiteandthesevendwarfs-depth/alternative-a": {
        "nb": "Et flatt, uforanderlig plan fjerner muligheten til å skape relativ bevegelse mellom billedlagene.",
        "en": "A flat, unchanging plane removes opportunities for relative movement between image layers.",
        "fr": "Un plan plat et immuable supprime la possibilité de mouvement relatif entre couches d’images.",
        "pt": "Um plano plano e imutável elimina a possibilidade de movimento relativo entre camadas de imagem."
      },
      "snowwhiteandthesevendwarfs-depth/alternative-b": {
        "nb": "Én felles kameraforklaring ville skjule at ulike scener kan ha ulike komposisjons- og dybdebehov.",
        "en": "One universal camera explanation would obscure different compositional and depth requirements across scenes.",
        "fr": "Une explication unique de la caméra masquerait les besoins variables de composition et de profondeur.",
        "pt": "Uma explicação única de câmara ocultaria diferentes necessidades de composição e profundidade."
      },
      "snowwhiteandthesevendwarfs-pipeline/alternative-b": {
        "nb": "Studionavnet alene viser ikke hvor tegninger, farger og lyd må samordnes i produksjonen.",
        "en": "The studio name alone does not reveal where drawings, color and sound must be coordinated.",
        "fr": "Le nom du studio seul ne révèle pas où dessins, couleurs et son doivent être coordonnés.",
        "pt": "O nome do estúdio não revela por si só onde desenhos, cores e som devem ser coordenados."
      },
      "snowwhiteandthesevendwarfs-pipeline/alternative-a": {
        "nb": "Én animatør kan utvikle en bevegelse, men en slik kreditering skjuler den omfattende arbeidsdelingen.",
        "en": "One animator may develop a movement, but such attribution obscures the extensive division of labor.",
        "fr": "Un animateur peut développer un mouvement, mais cette attribution masque la vaste division du travail.",
        "pt": "Um animador pode desenvolver um movimento, mas essa atribuição oculta a extensa divisão do trabalho."
      }
    }
  },
  "scenario_the_rules_of_the_game_1939": {
    "reflection": {
      "nb": "Hvordan kan samtidig handling i flere dybdeplan og kontrasterende klipperytmer synliggjøre sosiale relasjoner?",
      "en": "How can simultaneous action at different depths and contrasting editing rhythms reveal social relationships?",
      "fr": "Comment actions simultanées en profondeur et rythmes de montage contrastés révèlent-ils les relations sociales ?",
      "pt": "Como podem ações simultâneas em profundidade e ritmos de montagem contrastantes revelar relações sociais?"
    },
    "reference": {
      "nb": "Tegn en original selskapssekvens med to samtaler i ulike romplan. Sammenlign et langt bilde med en klippet versjon, og registrer hvilken rekonstruert utgave som analyseres.",
      "en": "Storyboard an original gathering with two conversations at different depths. Compare a sustained shot with an edited version and record which reconstructed edition is analyzed.",
      "fr": "Dessinez une réception originale avec deux conversations à différentes profondeurs. Comparez un plan long et une version montée, puis identifiez l’édition reconstruite étudiée.",
      "pt": "Desenhe um convívio original com duas conversas em diferentes profundidades. Compare um plano longo com uma versão montada e registe a edição reconstruída analisada."
    },
    "consequences": {
      "therulesofthegame-staging/alternative-a": {
        "nb": "Isolerte nærbilder kan tydeliggjøre reaksjoner, men mister samtidigheten mellom ulike sosiale grupper.",
        "en": "Isolated close-ups can clarify reactions but lose simultaneity between social groups.",
        "fr": "Des gros plans isolés clarifient les réactions mais perdent la simultanéité entre groupes sociaux.",
        "pt": "Grandes planos isolados podem clarificar reações mas perdem a simultaneidade entre grupos sociais."
      },
      "therulesofthegame-staging/alternative-b": {
        "nb": "Uten romlige forbindelser blir det vanskeligere å forstå hvem som kan observere eller overhøre andre.",
        "en": "Without spatial relationships, it becomes harder to understand who can observe or overhear others.",
        "fr": "Sans relations spatiales, il devient plus difficile de comprendre qui peut observer ou entendre les autres.",
        "pt": "Sem relações espaciais, torna-se mais difícil compreender quem pode observar ou ouvir os outros."
      },
      "therulesofthegame-rhythm/alternative-b": {
        "nb": "Et absolutt skille mellom lange tagninger og montasje skjuler hvordan filmen veksler mellom ulike uttrykk.",
        "en": "An absolute division between long takes and montage obscures how the film alternates expressive modes.",
        "fr": "Une séparation absolue entre plans longs et montage masque l’alternance des modes expressifs.",
        "pt": "Uma separação absoluta entre planos longos e montagem oculta a alternância de modos expressivos."
      },
      "therulesofthegame-rhythm/alternative-a": {
        "nb": "Identisk bildelengde reduserer muligheten til å tilpasse rytmen til samtale, bevegelse og skifte i oppmerksomhet.",
        "en": "Identical shot duration reduces the ability to adapt rhythm to conversation, movement and shifts of attention.",
        "fr": "Une durée identique limite l’adaptation du rythme aux conversations, mouvements et déplacements de l’attention.",
        "pt": "Uma duração idêntica limita a adaptação do ritmo a conversas, movimento e mudanças de atenção."
      },
      "therulesofthegame-reconstruction/alternative-a": {
        "nb": "Å kalle rekonstruksjonen en urørt premierekopi skjuler det senere arbeidet med å gjenfinne og ordne materialet.",
        "en": "Calling the reconstruction an untouched premiere print obscures later work recovering and assembling materials.",
        "fr": "Présenter la reconstruction comme une copie de première intacte masque le travail ultérieur de récupération et d’assemblage.",
        "pt": "Chamar à reconstrução uma cópia de estreia intacta oculta o trabalho posterior de recuperação e montagem."
      },
      "therulesofthegame-reconstruction/alternative-b": {
        "nb": "Å utelate sensur og gjenfinning gjør det vanskeligere å forklare hvorfor filmens ulike utgaver ikke er identiske.",
        "en": "Omitting censorship and recovery makes differences between editions harder to explain.",
        "fr": "Omettre censure et récupération rend plus difficiles à expliquer les différences entre éditions.",
        "pt": "Omitir censura e recuperação torna mais difícil explicar diferenças entre edições."
      }
    }
  },
  "scenario_stagecoach_1939": {
    "reflection": {
      "nb": "Hvordan kan landskap, kontinuitetsklipping og gruppens sammensetning forme forståelsen av en reise?",
      "en": "How can landscape, continuity editing and ensemble composition shape the understanding of a journey?",
      "fr": "Comment paysage, montage de continuité et composition du groupe façonnent-ils la compréhension d’un voyage ?",
      "pt": "Como podem paisagem, montagem de continuidade e composição do grupo moldar a compreensão de uma viagem?"
    },
    "reference": {
      "nb": "Tegn en ufarlig vandring gjennom et fiktivt landskap med gjenkjennelige landemerker og skjermretning. Analyser sjangerkonvensjoner og representasjon separat fra historiske fakta og fagkrediteringer.",
      "en": "Storyboard a safe walk through a fictional landscape with recognizable landmarks and screen direction. Analyze genre conventions and representation separately from historical facts and craft credits.",
      "fr": "Dessinez une promenade anodine dans un paysage fictif avec repères et direction à l’écran. Analysez conventions de genre et représentation séparément des faits historiques et crédits.",
      "pt": "Desenhe um passeio seguro numa paisagem fictícia com pontos de referência e direção no ecrã. Analise convenções de género e representação separadamente de factos históricos e créditos."
    },
    "consequences": {
      "stagecoach-landscape/alternative-a": {
        "nb": "Urelaterte landskapsbilder kan gi atmosfære, men svekker forståelsen av hvordan ruten henger sammen.",
        "en": "Unrelated landscape shots may create atmosphere but weaken understanding of how the route connects.",
        "fr": "Des paysages sans relation peuvent créer une atmosphère mais affaiblissent la compréhension du parcours.",
        "pt": "Paisagens sem ligação podem criar atmosfera mas enfraquecem a compreensão do percurso."
      },
      "stagecoach-landscape/alternative-b": {
        "nb": "Nærbilder kan vise reaksjoner, men alene gir de lite informasjon om terreng og reisens romlige målestokk.",
        "en": "Close-ups may show reactions but alone provide little information about terrain or spatial scale.",
        "fr": "Les gros plans montrent les réactions mais seuls renseignent peu sur le terrain et l’échelle spatiale.",
        "pt": "Grandes planos mostram reações mas, isolados, informam pouco sobre terreno e escala espacial."
      },
      "stagecoach-continuity/alternative-b": {
        "nb": "Uten landemerker eller andre romlige holdepunkter blir sammenhengen mellom bildene vanskeligere å lese.",
        "en": "Without landmarks or other spatial cues, connections between shots become harder to read.",
        "fr": "Sans repères ni autres indices spatiaux, les relations entre plans deviennent moins lisibles.",
        "pt": "Sem pontos de referência ou outras pistas espaciais, as relações entre planos tornam-se menos legíveis."
      },
      "stagecoach-continuity/alternative-a": {
        "nb": "Tilfeldige retningsskifter kan få en sammenhengende vandring til å virke som gjentatte vendinger.",
        "en": "Random direction changes can make a continuous walk appear to involve repeated reversals.",
        "fr": "Des changements de direction aléatoires peuvent faire paraître une promenade continue comme une série de demi-tours.",
        "pt": "Mudanças aleatórias de direção podem fazer um passeio contínuo parecer uma série de inversões."
      },
      "stagecoach-ensemble/alternative-a": {
        "nb": "Westernens fortellerkonvensjoner er formede representasjoner, ikke selvstendige bevis for historiske samfunnsforhold.",
        "en": "Western narrative conventions are constructed representations, not independent evidence of historical social conditions.",
        "fr": "Les conventions du western sont des représentations construites, non des preuves indépendantes des conditions sociales historiques.",
        "pt": "As convenções do western são representações construídas, não provas independentes das condições sociais históricas."
      },
      "stagecoach-ensemble/alternative-b": {
        "nb": "En regissørforklaring alene skjuler bidrag fra manus, skuespill, foto og klipping til gruppens dynamikk.",
        "en": "A director-only account obscures writing, acting, cinematography and editing contributions to group dynamics.",
        "fr": "Une explication centrée sur le réalisateur masque les apports du scénario, du jeu, de la photographie et du montage.",
        "pt": "Uma explicação centrada no realizador oculta contributos de argumento, atuação, fotografia e montagem."
      }
    }
  },
  "scenario_the_wizard_of_oz_1939": {
    "reflection": {
      "nb": "Hvordan kan en fargeovergang, sangens timing og samordnet design etablere to forskjellige fortellingsverdener?",
      "en": "How can a color transition, song timing and coordinated design establish two distinct narrative worlds?",
      "fr": "Comment transition chromatique, rythme de la chanson et design coordonné établissent-ils deux univers narratifs distincts ?",
      "pt": "Como podem transição cromática, ritmo da canção e design coordenado estabelecer dois mundos narrativos distintos?"
    },
    "reference": {
      "nb": "Lag to originale fargepaletter og tegn et motiv som forandres når en figur krysser en terskel. Samordne egen musikalsk timing med bevegelse, kostyme og scenografi.",
      "en": "Create two original palettes and draw a motif that changes as a character crosses a threshold. Coordinate original musical timing with movement, costume and sets.",
      "fr": "Créez deux palettes originales et dessinez un motif qui change lorsqu’un personnage franchit un seuil. Coordonnez rythme musical original, mouvement, costume et décor.",
      "pt": "Crie duas paletas originais e desenhe um motivo que muda quando uma personagem atravessa um limiar. Coordene ritmo musical original, movimento, figurino e cenário."
    },
    "consequences": {
      "thewizardofoz-color/alternative-b": {
        "nb": "Digital fargebehandling kan demonstrere kontrast, men gjenskaper ikke automatisk den historiske fotografiske prosessen.",
        "en": "Digital grading can demonstrate contrast but does not automatically reproduce the historical photographic process.",
        "fr": "L’étalonnage numérique illustre le contraste sans reproduire automatiquement le procédé photographique historique.",
        "pt": "A gradação digital demonstra contraste mas não reproduz automaticamente o processo fotográfico histórico."
      },
      "thewizardofoz-color/alternative-a": {
        "nb": "En uendret palett ville svekke fargens funksjon som markør for overgangen mellom fortellingsverdener.",
        "en": "An unchanged palette would weaken color's function as a marker of transition between narrative worlds.",
        "fr": "Une palette inchangée affaiblirait la fonction de la couleur comme marqueur du passage entre univers narratifs.",
        "pt": "Uma paleta inalterada enfraqueceria a função da cor como marcador de transição entre mundos narrativos."
      },
      "thewizardofoz-song/alternative-a": {
        "nb": "Musikk lagt til uten hensyn til ferdig bevegelse kan gi dårlig samsvar mellom frasering og kroppslig handling.",
        "en": "Music added without regard to finished movement can misalign phrasing and bodily action.",
        "fr": "Une musique ajoutée sans tenir compte du mouvement peut désaligner phrasé et action corporelle.",
        "pt": "Música acrescentada sem considerar o movimento pode desalinhá-lo do fraseado."
      },
      "thewizardofoz-song/alternative-b": {
        "nb": "Å ignorere sangens forhold til bildet mister muligheten til å bygge klipp og bevegelser rundt musikalske fraser.",
        "en": "Ignoring the song-image relationship loses opportunities to organize cuts and movement around musical phrases.",
        "fr": "Ignorer le rapport chanson-image fait perdre la possibilité d’organiser raccords et mouvements autour des phrases musicales.",
        "pt": "Ignorar a relação canção-imagem perde oportunidades de organizar cortes e movimentos em torno das frases musicais."
      },
      "thewizardofoz-departments/alternative-a": {
        "nb": "Uavhengige designplaner kan skape uforenlige farger, silhuetter og visuelle referanser på tvers av avdelingene.",
        "en": "Independent design plans can create incompatible colors, silhouettes and visual references across departments.",
        "fr": "Des plans indépendants peuvent produire des couleurs, silhouettes et références visuelles incompatibles entre services.",
        "pt": "Planos independentes podem criar cores, silhuetas e referências visuais incompatíveis entre departamentos."
      },
      "thewizardofoz-departments/alternative-b": {
        "nb": "Å tilskrive én utøver hele bildeverdenen skjuler samarbeidet mellom design, sminke, foto og effekter.",
        "en": "Assigning the entire visual world to one performer obscures collaboration among design, makeup, cinematography and effects.",
        "fr": "Attribuer tout l’univers visuel à un interprète masque la collaboration entre décors, maquillage, photographie et effets.",
        "pt": "Atribuir todo o mundo visual a um intérprete oculta a colaboração entre cenografia, maquilhagem, fotografia e efeitos."
      }
    }
  },
  "scenario_citizen_kane_1941": {
    "reflection": {
      "nb": "Hvordan kan dybdeskarphet, motstridende erindringer og lydhierarki styre publikums tolkning av samme hendelse?",
      "en": "How can deep focus, conflicting recollections and sound hierarchy guide interpretation of the same event?",
      "fr": "Comment profondeur de champ, souvenirs contradictoires et hiérarchie sonore orientent-ils l’interprétation d’un même événement ?",
      "pt": "Como podem profundidade de campo, recordações contraditórias e hierarquia sonora orientar a interpretação do mesmo acontecimento?"
    },
    "reference": {
      "nb": "Tegn et originalt rom med handling i to dybdeplan og skriv to ulike erindringer om et vennlig møte. Lag en tidslinje og et lydskjema som viser avstand og fortellerprioritet.",
      "en": "Draw an original room with action at two depths and write two different recollections of a friendly encounter. Make a timeline and sound plan showing distance and narrative priority.",
      "fr": "Dessinez une pièce originale avec action sur deux plans et écrivez deux souvenirs différents d’une rencontre amicale. Créez une chronologie et un plan sonore indiquant distance et priorité narrative.",
      "pt": "Desenhe uma sala original com ação em duas profundidades e escreva duas recordações de um encontro amigável. Crie uma cronologia e um plano sonoro com distância e prioridade narrativa."
    },
    "consequences": {
      "citizenkane-depth/alternative-a": {
        "nb": "Systematisk uskarp bakgrunn kan skjule handling som er viktig for å forstå forholdet mellom figurene i rommet.",
        "en": "Systematically blurring backgrounds may conceal action important to relationships among figures in space.",
        "fr": "Flouter systématiquement le fond peut masquer une action essentielle aux relations entre personnages dans l’espace.",
        "pt": "Desfocar sistematicamente o fundo pode ocultar ação importante para as relações entre personagens no espaço."
      },
      "citizenkane-depth/alternative-b": {
        "nb": "En lav kameravinkel endrer perspektivet, men fastslår ikke hvor mange dybdeplan som er skarpe.",
        "en": "A low camera angle changes perspective but does not establish how many depth planes are in focus.",
        "fr": "Un angle bas modifie la perspective sans établir combien de plans de profondeur sont nets.",
        "pt": "Um ângulo baixo muda a perspetiva mas não estabelece quantos planos de profundidade estão focados."
      },
      "citizenkane-testimony/alternative-a": {
        "nb": "Å behandle hvert minne som fullstendig sannhet skjuler fortellerens begrensede kunnskap og mulige motsetninger.",
        "en": "Treating each memory as complete truth obscures the narrator's limited knowledge and possible contradictions.",
        "fr": "Traiter chaque souvenir comme vérité complète masque les connaissances limitées du narrateur et les contradictions possibles.",
        "pt": "Tratar cada recordação como verdade completa oculta o conhecimento limitado do narrador e possíveis contradições."
      },
      "citizenkane-testimony/alternative-b": {
        "nb": "En ubrutt kronologi kan gjøre tidsrekkefølgen tydeligere, men fjerner strukturen der nye vitnesbyrd endrer tidligere tolkninger.",
        "en": "An uninterrupted chronology can clarify sequence but removes the structure in which new testimony revises earlier interpretations.",
        "fr": "Une chronologie continue clarifie l’ordre mais supprime la structure où de nouveaux témoignages modifient les interprétations antérieures.",
        "pt": "Uma cronologia contínua clarifica a ordem mas elimina a estrutura em que novos testemunhos alteram interpretações anteriores."
      },
      "citizenkane-sound/alternative-b": {
        "nb": "Å fjerne pauser og kontraster ville svekke vekslingen mellom talens rytme og publikums tid til å tolke den.",
        "en": "Removing pauses and contrasts would weaken the alternation between speech rhythm and the audience's time to interpret it.",
        "fr": "Supprimer pauses et contrastes affaiblirait l’alternance entre rythme de parole et temps d’interprétation du public.",
        "pt": "Eliminar pausas e contrastes enfraqueceria a alternância entre ritmo da fala e tempo de interpretação do público."
      },
      "citizenkane-sound/alternative-a": {
        "nb": "Lik styrke på alle stemmer kan maskere viktig informasjon og viske ut forskjeller i opplevd avstand.",
        "en": "Equal loudness for every voice can mask important information and erase differences in perceived distance.",
        "fr": "Un niveau égal pour toutes les voix peut masquer des informations et effacer les différences de distance perçue.",
        "pt": "Volume igual para todas as vozes pode mascarar informação importante e apagar diferenças de distância percebida."
      }
    }
  },
  "scenario_casablanca_1942": {
    "reflection": {
      "nb": "Hvordan endrer manusrevisjoner, iscenesettelse og musikk betydningen av et møte?",
      "en": "How do script revisions, staging and music change the meaning of an encounter?",
      "fr": "Comment révisions du scénario, mise en scène et musique modifient-elles le sens d’une rencontre ?",
      "pt": "Como alteram revisões do argumento, encenação e música o sentido de um encontro?"
    },
    "reference": {
      "nb": "Skriv to versjoner av et eget kafémøte. Dater revisjonene, tegn innganger og skill musikk figurene hører fra musikk bare publikum hører.",
      "en": "Write two versions of an original café encounter. Date revisions, draw entrances and distinguish music heard by characters from music heard only by viewers.",
      "fr": "Écrivez deux versions d’une rencontre originale au café. Datez les révisions, dessinez les entrées et distinguez musique entendue par les personnages et par le seul public.",
      "pt": "Escreva duas versões de um encontro original num café. Date as revisões, desenhe entradas e distinga música ouvida pelas personagens daquela ouvida apenas pelo público."
    },
    "consequences": {
      "casablanca-revision/alternative-a": {
        "nb": "Et antatt ferdig manus skjuler hvordan senere revisjoner påvirker andre scener og skuespillernes arbeid.",
        "en": "Assuming a fixed script obscures how later revisions affect other scenes and performers’ work.",
        "fr": "Supposer un scénario définitif masque l’effet des révisions sur les autres scènes et les interprètes.",
        "pt": "Presumir um argumento definitivo oculta o efeito de revisões sobre outras cenas e intérpretes."
      },
      "casablanca-revision/alternative-b": {
        "nb": "Å tilskrive alle endringer én stjerne skjuler dokumenterte manusforfatterbidrag.",
        "en": "Attributing all changes to one star obscures documented writing contributions.",
        "fr": "Attribuer toutes les modifications à une vedette masque les apports documentés des scénaristes.",
        "pt": "Atribuir todas as alterações a uma estrela oculta contributos documentados dos argumentistas."
      },
      "casablanca-studio/alternative-b": {
        "nb": "Uten innganger og romlige forbindelser blir det vanskelig å planlegge hvem som ser eller hører hverandre.",
        "en": "Without entrances and spatial relationships, planning who sees or hears whom becomes difficult.",
        "fr": "Sans entrées ni relations spatiales, prévoir qui voit ou entend qui devient difficile.",
        "pt": "Sem entradas nem relações espaciais, torna-se difícil planear quem vê ou ouve quem."
      },
      "casablanca-studio/alternative-a": {
        "nb": "Å anta ekte byopptak forveksler studioets konstruerte miljø med geografisk dokumentasjon.",
        "en": "Assuming real city footage confuses a constructed studio environment with geographic evidence.",
        "fr": "Supposer des prises dans la ville réelle confond décor construit et documentation géographique.",
        "pt": "Presumir filmagens na cidade real confunde cenário construído e documentação geográfica."
      },
      "casablanca-music/alternative-a": {
        "nb": "Å behandle all musikk som dekor skjuler forskjellen mellom sang i rommet og kommenterende filmmusikk.",
        "en": "Treating music as decoration obscures the distinction between a song in the room and a commenting score.",
        "fr": "Traiter la musique comme décoration masque la distinction entre chanson dans le lieu et musique de commentaire.",
        "pt": "Tratar música como decoração oculta a distinção entre canção no espaço e música de comentário."
      },
      "casablanca-music/alternative-b": {
        "nb": "Lydsporet uttrykker en fiktiv krigserfaring, men dokumenterer ikke selvstendig konkrete historiske hendelser.",
        "en": "The soundtrack expresses fictional wartime experience but does not independently document specific historical events.",
        "fr": "La bande sonore exprime une expérience fictive de guerre sans documenter indépendamment des événements historiques précis.",
        "pt": "A faixa sonora expressa uma experiência ficcional de guerra mas não documenta independentemente acontecimentos históricos concretos."
      }
    }
  },
  "scenario_rome_open_city_1945": {
    "reflection": {
      "nb": "Hvordan former knappe ressurser, gateopptak og skuespillerarbeid filmens realisme?",
      "en": "How do scarce resources, street locations and performance shape the film's realism?",
      "fr": "Comment ressources limitées, tournage en rue et jeu façonnent-ils le réalisme du film ?",
      "pt": "Como moldam recursos escassos, filmagens de rua e atuação o realismo do filme?"
    },
    "reference": {
      "nb": "Planlegg en egen gatesamtale med tilgjengelig lys, tilgang og samtykke. Skill dokumenterte produksjonsvilkår fra valg i en restaurering.",
      "en": "Plan an original street conversation with available light, access and consent. Distinguish documented production conditions from restoration choices.",
      "fr": "Planifiez une conversation originale en rue avec lumière disponible, accès et consentement. Distinguez conditions de production documentées et choix de restauration.",
      "pt": "Planeie uma conversa original na rua com luz disponível, acesso e consentimento. Distinga condições de produção documentadas e escolhas de restauro."
    },
    "consequences": {
      "romeopencity-locations/alternative-a": {
        "nb": "Et virkelig sted gir gjenkjennelig miljø, men gjør ikke iscenesatt handling til spontan dokumentar.",
        "en": "A real location provides recognizable surroundings but does not turn staged action into spontaneous documentary.",
        "fr": "Un lieu réel fournit un cadre reconnaissable sans transformer une action mise en scène en documentaire spontané.",
        "pt": "Um local real oferece ambiente reconhecível mas não transforma ação encenada em documentário espontâneo."
      },
      "romeopencity-locations/alternative-b": {
        "nb": "Et omfattende studiobygg kan bruke opp ressurser en stedstilpasset løsning ville spart.",
        "en": "An elaborate studio build can consume resources that a location-based solution might save.",
        "fr": "Un décor de studio élaboré peut absorber des ressources qu’une solution en extérieur économiserait.",
        "pt": "Um cenário elaborado de estúdio pode consumir recursos que uma solução em local real pouparia."
      },
      "romeopencity-performance/alternative-b": {
        "nb": "Dramatisk dialog kan uttrykke erfaring, men er ikke verifisert vitnesbyrd uten uavhengige kilder.",
        "en": "Dramatic dialogue can express experience but is not verified testimony without independent evidence.",
        "fr": "Un dialogue dramatique exprime une expérience sans être un témoignage vérifié sans sources indépendantes.",
        "pt": "Diálogo dramático pode expressar experiência mas não é testemunho verificado sem fontes independentes."
      },
      "romeopencity-performance/alternative-a": {
        "nb": "Å anta at alle var amatører skjuler de profesjonelle skuespillernes dokumenterte bidrag.",
        "en": "Assuming everyone was an amateur obscures documented professional performers’ contributions.",
        "fr": "Supposer que tous étaient amateurs masque les apports documentés des professionnels.",
        "pt": "Presumir que todos eram amadores oculta contributos documentados dos profissionais."
      },
      "romeopencity-stock/alternative-a": {
        "nb": "Å tildele filmtype til hvert bilde uten kilder gjør usikker produksjonshistorie til oppdiktede fakta.",
        "en": "Assigning stock to each shot without evidence turns uncertain production history into invented facts.",
        "fr": "Attribuer une pellicule à chaque plan sans sources transforme l’incertitude historique en faits inventés.",
        "pt": "Atribuir película a cada plano sem fontes transforma incerteza histórica em factos inventados."
      },
      "romeopencity-stock/alternative-b": {
        "nb": "En digital restaurering viser senere behandling, men identifiserer ikke alene opprinnelig filmtype.",
        "en": "A digital restoration shows later treatment but does not independently identify the original film stock.",
        "fr": "Une restauration numérique montre un traitement ultérieur sans identifier à elle seule la pellicule originale.",
        "pt": "Um restauro digital mostra tratamento posterior mas não identifica por si só a película original."
      }
    }
  },
  "scenario_double_indemnity_1944": {
    "reflection": {
      "nb": "Hvordan former en subjektiv forteller og motiverte skygger vår forståelse av fortid og nåtid?",
      "en": "How do a subjective narrator and motivated shadows shape our understanding of past and present?",
      "fr": "Comment narrateur subjectif et ombres motivées façonnent-ils notre compréhension du passé et du présent ?",
      "pt": "Como moldam narrador subjetivo e sombras motivadas a compreensão do passado e do presente?"
    },
    "reference": {
      "nb": "Skriv en innspilt erindring om en oppdiktet misforståelse. Tegn to lysplaner for samme rom og skill fortellerens kunnskap fra objektive fakta og historiske produksjonsregler.",
      "en": "Write a recorded recollection of a fictional misunderstanding. Draw two lighting plans for one room and distinguish the narrator’s knowledge from objective facts and historical production regulations.",
      "fr": "Écrivez un souvenir enregistré d’un malentendu fictif. Dessinez deux plans lumière pour une pièce et distinguez le savoir du narrateur des faits objectifs et des règles historiques de production.",
      "pt": "Escreva uma recordação gravada de um mal-entendido fictício. Desenhe dois planos de luz para uma sala e distinga conhecimento do narrador, factos objetivos e regras históricas de produção."
    },
    "consequences": {
      "doubleindemnity-confession/alternative-b": {
        "nb": "En allvitende forteller ville fjerne usikkerheten som følger av én begrenset synsvinkel.",
        "en": "An omniscient narrator would remove uncertainty arising from a limited perspective.",
        "fr": "Un narrateur omniscient supprimerait l’incertitude liée à un point de vue limité.",
        "pt": "Um narrador omnisciente eliminaria a incerteza decorrente de uma perspetiva limitada."
      },
      "doubleindemnity-confession/alternative-a": {
        "nb": "En frakoblet fortellerstemme svekker forbindelsen mellom rammesituasjonen og de erindrede hendelsene.",
        "en": "Disconnected narration weakens the link between the framing situation and remembered events.",
        "fr": "Une narration déconnectée affaiblit le lien entre cadre narratif et événements remémorés.",
        "pt": "Uma narração desligada enfraquece a ligação entre enquadramento e acontecimentos recordados."
      },
      "doubleindemnity-shadow/alternative-a": {
        "nb": "Mørke overalt kan skjule viktige ansikter og romlige holdepunkter fremfor å styre oppmerksomheten.",
        "en": "Darkness everywhere can conceal important faces and spatial cues rather than direct attention.",
        "fr": "Une obscurité uniforme peut masquer visages importants et repères spatiaux au lieu de guider l’attention.",
        "pt": "Escuridão uniforme pode ocultar rostos importantes e referências espaciais em vez de orientar a atenção."
      },
      "doubleindemnity-shadow/alternative-b": {
        "nb": "Moderne fargebehandling kan etterligne kontrast, men fastslår ikke historisk plassering av lyskilder.",
        "en": "Modern grading can imitate contrast but does not establish historical light placement.",
        "fr": "L’étalonnage moderne peut imiter le contraste sans établir la position historique des sources lumineuses.",
        "pt": "A gradação moderna pode imitar contraste mas não estabelece a posição histórica das fontes de luz."
      },
      "doubleindemnity-regulation/alternative-a": {
        "nb": "En fast noir-kategori ville forveksle samtidens produksjonsbegreper med senere filmkritikk.",
        "en": "A fixed noir category would confuse contemporary production terminology with later criticism.",
        "fr": "Une catégorie fixe du noir confondrait vocabulaire de production de l’époque et critique ultérieure.",
        "pt": "Uma categoria fixa de noir confundiria terminologia de produção da época com crítica posterior."
      },
      "doubleindemnity-regulation/alternative-b": {
        "nb": "En oppdiktet sensurmerknad kan ikke forklare en konkret manusendring uten dokumentasjon.",
        "en": "An invented censorship objection cannot explain a specific script revision without evidence.",
        "fr": "Une objection de censure inventée ne peut expliquer une révision précise sans preuve.",
        "pt": "Uma objeção de censura inventada não explica uma revisão concreta sem prova."
      }
    }
  },
  "scenario_brief_encounter_1945": {
    "reflection": {
      "nb": "Hvordan gir minnerammen, ventingen og tilbakevendende musikk hverdagslige handlinger ny betydning?",
      "en": "How do the memory frame, waiting and recurring music give ordinary actions new meaning?",
      "fr": "Comment cadre mémoriel, attente et musique récurrente donnent-ils un nouveau sens aux gestes ordinaires ?",
      "pt": "Como dão enquadramento de memória, espera e música recorrente novo sentido a ações quotidianas?"
    },
    "reference": {
      "nb": "Tegn en egen avskjed på en fiktiv stasjon og en senere erindring. Merk blikkretning, bakgrunnsbevegelse, et originalt lydmotiv og stillhet.",
      "en": "Storyboard an original farewell at a fictional station and a later recollection. Mark eyelines, background movement, an original sound motif and silence.",
      "fr": "Dessinez un adieu original dans une gare fictive puis son souvenir. Marquez regards, mouvement de fond, motif sonore original et silence.",
      "pt": "Desenhe uma despedida original numa estação fictícia e uma recordação posterior. Marque olhares, movimento de fundo, motivo sonoro original e silêncio."
    },
    "consequences": {
      "briefencounter-memory/alternative-a": {
        "nb": "En objektiv kronologi skjuler hvordan erindringens følelser endrer betydningen av tidligere handlinger.",
        "en": "An objective chronology obscures how feelings in recollection change the meaning of past actions.",
        "fr": "Une chronologie objective masque comment les émotions du souvenir modifient le sens des actions passées.",
        "pt": "Uma cronologia objetiva oculta como emoções da recordação alteram o sentido de ações anteriores."
      },
      "briefencounter-memory/alternative-b": {
        "nb": "En følelsesmessig frakoblet ramme gir færre holdepunkter for hvorfor minnet fortelles nå.",
        "en": "An emotionally disconnected frame offers fewer clues to why the memory is told now.",
        "fr": "Un cadre sans lien émotionnel donne moins d’indices sur la raison d’évoquer ce souvenir maintenant.",
        "pt": "Um enquadramento sem ligação emocional dá menos pistas sobre a razão de contar a memória agora."
      },
      "briefencounter-station/alternative-a": {
        "nb": "Uten romlig sammenheng kan blikk og bevegelser bli uforenlige mellom bildene.",
        "en": "Without spatial continuity, eyelines and movement can become inconsistent across shots.",
        "fr": "Sans continuité spatiale, regards et mouvements peuvent devenir incohérents entre plans.",
        "pt": "Sem continuidade espacial, olhares e movimentos podem tornar-se incoerentes entre planos."
      },
      "briefencounter-station/alternative-b": {
        "nb": "Å anta uendrede stedsopptak skjuler dokumentert bakprojeksjon og konstruerte bildeelementer.",
        "en": "Assuming unaltered location shots obscures documented back projection and constructed image elements.",
        "fr": "Supposer des prises de lieu intactes masque rétroprojection et éléments construits documentés.",
        "pt": "Presumir filmagens de localização inalteradas oculta retroprojeção e elementos construídos documentados."
      },
      "briefencounter-music/alternative-b": {
        "nb": "Å behandle all musikk som framført i scenen forveksler fortellingsrommets lyd med dramatisk filmmusikk.",
        "en": "Treating all music as performed in the scene confuses story-world sound with dramatic score.",
        "fr": "Traiter toute musique comme jouée dans la scène confond son diégétique et musique dramatique.",
        "pt": "Tratar toda música como executada na cena confunde som diegético e música dramática."
      },
      "briefencounter-music/alternative-a": {
        "nb": "Et uavbrutt identisk motiv mister kontrasten mellom musikalsk forventning, tilbakekomst og stillhet.",
        "en": "An uninterrupted identical motif loses the contrast between musical anticipation, return and silence.",
        "fr": "Un motif identique ininterrompu perd le contraste entre attente musicale, retour et silence.",
        "pt": "Um motivo idêntico ininterrupto perde o contraste entre expectativa musical, regresso e silêncio."
      }
    }
  },
  "scenario_the_third_man_1949": {
    "reflection": {
      "nb": "Hvordan kan arkitektur, skrå komposisjoner og kontrasterende musikk uttrykke usikkerhet?",
      "en": "How can architecture, tilted compositions and contrasting music express uncertainty?",
      "fr": "Comment architecture, cadrages inclinés et musique contrastée expriment-ils l’incertitude ?",
      "pt": "Como podem arquitetura, composições inclinadas e música contrastante expressar incerteza?"
    },
    "reference": {
      "nb": "Tegn samme fiktive gate med stabilt og skrått utsnitt. Lag referansebilder for to tenkte filmenheter og sammenlign egne lydmotiver med ulik stemning.",
      "en": "Draw the same fictional street in level and tilted frames. Create reference images for two fictional units and compare original sound motifs of different moods.",
      "fr": "Dessinez la même rue fictive avec cadrages droit et incliné. Créez des références pour deux équipes fictives et comparez des motifs sonores originaux d’ambiances différentes.",
      "pt": "Desenhe a mesma rua fictícia com enquadramentos nivelado e inclinado. Crie referências para duas equipas fictícias e compare motivos sonoros originais de ambientes diferentes."
    },
    "consequences": {
      "thethirdman-space/alternative-a": {
        "nb": "Konstant skråstilling gjør et særpreget uttrykk til en vane og svekker kontrasten til stabile bilder.",
        "en": "Constant tilting turns a distinctive choice into a habit and weakens contrast with level frames.",
        "fr": "Une inclinaison constante banalise un choix distinctif et affaiblit le contraste avec les cadres droits.",
        "pt": "Inclinação constante banaliza uma escolha distintiva e enfraquece o contraste com enquadramentos nivelados."
      },
      "thethirdman-space/alternative-b": {
        "nb": "Et fiksjonsbilde velger og former utsnitt av byen; det er ikke et komplett historisk byarkiv.",
        "en": "A fictional shot selects and shapes a view of the city; it is not a complete historical urban archive.",
        "fr": "Un plan de fiction sélectionne et façonne une vue de la ville ; ce n’est pas une archive urbaine complète.",
        "pt": "Um plano ficcional seleciona e molda uma vista da cidade; não é um arquivo urbano histórico completo."
      },
      "thethirdman-units/alternative-b": {
        "nb": "Å anta at alt er filmet på stedet skjuler studioarbeid og sammenføyning av materiale.",
        "en": "Assuming everything was shot on location obscures studio work and the joining of materials.",
        "fr": "Supposer tout tourné sur place masque travail en studio et assemblage des matériaux.",
        "pt": "Presumir tudo filmado no local oculta trabalho de estúdio e junção de materiais."
      },
      "thethirdman-units/alternative-a": {
        "nb": "Uavhengige endringer i lys og skjermretning kan gi synlige brudd når enhetenes bilder klippes sammen.",
        "en": "Independent changes in lighting and screen direction can create discontinuities when units’ footage is edited together.",
        "fr": "Des changements indépendants de lumière et de direction peuvent créer des ruptures au montage des plans des équipes.",
        "pt": "Alterações independentes de luz e direção podem criar descontinuidades ao montar imagens das equipas."
      },
      "thethirdman-score/alternative-a": {
        "nb": "Generisk spenningsmusikk fjerner den særegne kontrasten mellom musikkens karakter og bildets stemning.",
        "en": "Generic suspense music removes the distinctive contrast between musical character and image mood.",
        "fr": "Une musique de suspense générique supprime le contraste singulier entre caractère musical et ambiance visuelle.",
        "pt": "Música genérica de suspense elimina o contraste singular entre caráter musical e ambiente visual."
      },
      "thethirdman-score/alternative-b": {
        "nb": "Instrumentalmusikk kan kommentere scenen uten at figurene hører den.",
        "en": "Instrumental music can comment on a scene without being heard by the characters.",
        "fr": "Une musique instrumentale peut commenter une scène sans être entendue par les personnages.",
        "pt": "Música instrumental pode comentar uma cena sem ser ouvida pelas personagens."
      }
    }
  },
  "scenario_the_maltese_falcon_1941": {
    "reflection": {
      "nb": "Hvordan kan en adaptasjon bevare dialogens karakter mens iscenesettelse og skygger former relasjonene?",
      "en": "How can adaptation preserve dialogue character while staging and shadows shape relationships?",
      "fr": "Comment une adaptation préserve-t-elle le caractère du dialogue tandis que mise en scène et ombres façonnent les relations ?",
      "pt": "Como pode uma adaptação preservar o caráter do diálogo enquanto encenação e sombras moldam relações?"
    },
    "reference": {
      "nb": "Gjør en egen prosatekst om til en samtale mellom tre figurer. Merk endringer, øv innganger og reaksjoner og tegn lys som gjør gjenstander og blikk lesbare.",
      "en": "Adapt your own prose into a three-character conversation. Mark changes, rehearse entrances and reactions, and draw lighting that makes objects and eyelines legible.",
      "fr": "Adaptez un texte personnel en conversation à trois. Marquez les changements, répétez entrées et réactions et dessinez une lumière rendant objets et regards lisibles.",
      "pt": "Adapte um texto próprio para conversa entre três personagens. Marque alterações, ensaie entradas e reações e desenhe luz que torne objetos e olhares legíveis."
    },
    "consequences": {
      "themaltesefalcon-adaptation/alternative-a": {
        "nb": "Å slå sammen versjonene skjuler forskjeller i dialog, scener og adaptasjonsvalg.",
        "en": "Combining versions obscures differences in dialogue, scenes and adaptation choices.",
        "fr": "Fusionner les versions masque les différences de dialogue, scènes et choix d’adaptation.",
        "pt": "Fundir versões oculta diferenças de diálogo, cenas e escolhas de adaptação."
      },
      "themaltesefalcon-adaptation/alternative-b": {
        "nb": "Uten romanen og studiokonteksten blir det vanskeligere å skille bevarte elementer fra filmens egne løsninger.",
        "en": "Without the novel and studio context, distinguishing retained elements from the film's own solutions becomes harder.",
        "fr": "Sans roman ni contexte du studio, distinguer les éléments conservés des solutions propres au film devient plus difficile.",
        "pt": "Sem romance e contexto do estúdio, torna-se mais difícil distinguir elementos preservados das soluções próprias do filme."
      },
      "themaltesefalcon-rehearsal/alternative-b": {
        "nb": "Å erstatte dialog med spektakel fjerner muligheten til å utvikle spenning gjennom ord, pauser og reaksjoner.",
        "en": "Replacing dialogue with spectacle removes opportunities to develop tension through words, pauses and reactions.",
        "fr": "Remplacer le dialogue par le spectacle supprime la possibilité de construire la tension par mots, pauses et réactions.",
        "pt": "Substituir diálogo por espetáculo elimina oportunidades de desenvolver tensão através de palavras, pausas e reações."
      },
      "themaltesefalcon-rehearsal/alternative-a": {
        "nb": "Isolerte replikker gir mindre grunnlag for timing og samspill mellom figurene.",
        "en": "Isolated lines offer less basis for timing and interaction among characters.",
        "fr": "Des répliques isolées offrent moins de base au rythme et au jeu collectif.",
        "pt": "Falas isoladas oferecem menos base para ritmo e interação entre personagens."
      },
      "themaltesefalcon-lighting/alternative-a": {
        "nb": "Ubegrunnet mørke kan gjøre plasseringen av gjenstander og figurer vanskeligere å oppfatte.",
        "en": "Unmotivated darkness can make object and character positions harder to perceive.",
        "fr": "Une obscurité non motivée peut rendre les positions des objets et personnages moins perceptibles.",
        "pt": "Escuridão sem motivação pode dificultar perceber posições de objetos e personagens."
      },
      "themaltesefalcon-lighting/alternative-b": {
        "nb": "En fast noir-standard gjør feilaktig en senere kritisk kategori til en universell studioprotokoll.",
        "en": "A fixed noir standard wrongly turns a later critical category into a universal studio protocol.",
        "fr": "Une norme fixe du noir transforme à tort une catégorie critique ultérieure en protocole universel de studio.",
        "pt": "Uma norma fixa de noir transforma erradamente uma categoria crítica posterior em protocolo universal de estúdio."
      }
    }
  },
  "scenario_bicycle_thieves_1948": {
    "reflection": {
      "nb": "Hvordan kan offentlige rom, samtykkebasert skuespillerarbeid og behersket klipping synliggjøre forholdet mellom voksen og barn?",
      "en": "How can public spaces, consent-based performance and restrained editing reveal the relationship between adult and child?",
      "fr": "Comment espaces publics, jeu fondé sur le consentement et montage retenu révèlent-ils la relation entre adulte et enfant ?",
      "pt": "Como podem espaços públicos, atuação baseada em consentimento e montagem contida revelar a relação entre adulto e criança?"
    },
    "reference": {
      "nb": "Tegn en original hverdagstur gjennom et offentlig rom. Veksle mellom voksen- og barneperspektiv, avtal roller med deltakerne og bruk gjentatte visuelle motiver.",
      "en": "Storyboard an original everyday walk through public space. Alternate adult and child viewpoints, agree roles with participants and use recurring visual motifs.",
      "fr": "Dessinez une promenade quotidienne originale dans un espace public. Alternez points de vue adulte et enfant, convenez des rôles et utilisez des motifs visuels récurrents.",
      "pt": "Desenhe um passeio quotidiano original pelo espaço público. Alterne perspetivas de adulto e criança, combine papéis e use motivos visuais recorrentes."
    },
    "consequences": {
      "bicyclethieves-street/alternative-b": {
        "nb": "Iscenesatt gatehandling kan belyse sosiale forhold, men dokumenterer ikke alene en virkelig hendelse.",
        "en": "Staged street action may illuminate social conditions but does not independently document an actual event.",
        "fr": "Une action mise en scène dans la rue éclaire des conditions sociales sans documenter à elle seule un événement réel.",
        "pt": "Uma ação encenada na rua pode esclarecer condições sociais mas não documenta por si só um acontecimento real."
      },
      "bicyclethieves-street/alternative-a": {
        "nb": "Glamorøse omgivelser endrer den synlige relasjonen mellom hverdagsgjenstander, mennesker og økonomiske vilkår.",
        "en": "Glamorous surroundings change the visible relationship between everyday objects, people and economic conditions.",
        "fr": "Un décor glamour modifie le rapport visible entre objets quotidiens, personnes et conditions économiques.",
        "pt": "Ambientes glamorosos alteram a relação visível entre objetos quotidianos, pessoas e condições económicas."
      },
      "bicyclethieves-casting/alternative-a": {
        "nb": "Uten regi kan deltakere mangle felles forståelse av handling, plassering og samspill.",
        "en": "Without direction, participants may lack a shared understanding of action, positions and interaction.",
        "fr": "Sans direction, les participants peuvent manquer d’une compréhension commune de l’action, des positions et du jeu.",
        "pt": "Sem direção, participantes podem não partilhar compreensão da ação, posicionamento e interação."
      },
      "bicyclethieves-casting/alternative-b": {
        "nb": "Å filme uten rolleavklaring undergraver informert samtykke og gjør samarbeidet uforutsigbart.",
        "en": "Filming without clarifying roles undermines informed consent and makes collaboration unpredictable.",
        "fr": "Filmer sans clarifier les rôles compromet le consentement éclairé et rend la collaboration imprévisible.",
        "pt": "Filmar sem esclarecer papéis compromete consentimento informado e torna a colaboração imprevisível."
      },
      "bicyclethieves-editing/alternative-a": {
        "nb": "Dramatiske effekter ved hver handling kan overskygge hverdagsdetaljene som bygger situasjonens betydning.",
        "en": "Dramatic effects at every action can overshadow everyday details that build the situation's meaning.",
        "fr": "Des effets dramatiques à chaque action peuvent éclipser les détails quotidiens qui construisent le sens de la situation.",
        "pt": "Efeitos dramáticos em cada ação podem ofuscar detalhes quotidianos que constroem o sentido da situação."
      },
      "bicyclethieves-editing/alternative-b": {
        "nb": "Uten barnets perspektiv mister vi muligheten til å vise hvordan de to figurene opplever samme hendelse forskjellig.",
        "en": "Omitting the child's perspective loses the opportunity to show how the two characters experience the same event differently.",
        "fr": "Omettre le point de vue de l’enfant empêche de montrer comment les deux personnages vivent différemment le même événement.",
        "pt": "Omitir a perspetiva da criança perde a oportunidade de mostrar como as duas personagens vivem diferentemente o mesmo acontecimento."
      }
    }
  },
  "scenario_rashomon_1950": {
    "reflection": {
      "nb": "Hvordan kan skiftende perspektiver, lys og tilbakevendende lydmotiver gjøre motstridende fortellinger lesbare uten å avgjøre sannheten?",
      "en": "How can changing perspectives, light and recurring sound motifs make conflicting narratives legible without settling the truth?",
      "fr": "Comment perspectives changeantes, lumière et motifs sonores récurrents rendent-ils lisibles des récits contradictoires sans trancher la vérité ?",
      "pt": "Como podem perspetivas variáveis, luz e motivos sonoros recorrentes tornar legíveis relatos contraditórios sem decidir a verdade?"
    },
    "reference": {
      "nb": "Skriv tre fiktive beretninger om en forlagt bok. Varier utsnitt og framføring, tegn skiftende skogslys og bruk et originalt lydmotiv uten å gi det bevisverdi.",
      "en": "Write three fictional accounts of a misplaced book. Vary framing and performance, draw shifting woodland light and use an original sound motif without assigning it evidentiary value.",
      "fr": "Écrivez trois récits fictifs d’un livre égaré. Variez cadrage et jeu, dessinez une lumière forestière changeante et utilisez un motif sonore original sans valeur de preuve.",
      "pt": "Escreva três relatos fictícios de um livro extraviado. Varie enquadramento e atuação, desenhe luz variável num bosque e use um motivo sonoro original sem valor probatório."
    },
    "consequences": {
      "rashomon-testimony/alternative-a": {
        "nb": "Identisk mening fjerner muligheten til å undersøke hvordan utvalg, framføring og synsvinkel forandrer en beretning.",
        "en": "Identical meaning removes the opportunity to examine how selection, performance and viewpoint change an account.",
        "fr": "Un sens identique supprime la possibilité d’étudier comment sélection, jeu et point de vue transforment un récit.",
        "pt": "Sentido idêntico elimina a oportunidade de estudar como seleção, atuação e ponto de vista alteram um relato."
      },
      "rashomon-testimony/alternative-b": {
        "nb": "Å velge første beretning som sann uten uavhengige holdepunkter forveksler fortellerrekkefølge med bevis.",
        "en": "Declaring the first account true without independent evidence confuses narrative order with proof.",
        "fr": "Déclarer vrai le premier récit sans éléments indépendants confond ordre narratif et preuve.",
        "pt": "Declarar verdadeiro o primeiro relato sem indícios independentes confunde ordem narrativa com prova."
      },
      "rashomon-forest/alternative-a": {
        "nb": "Jevnt lys kan gjøre detaljer synlige, men fjerner muligheten til å bruke skiftende lysflekker uttrykksfullt.",
        "en": "Uniform light can reveal details but removes opportunities to use shifting patches of light expressively.",
        "fr": "Une lumière uniforme révèle les détails mais supprime l’usage expressif des taches lumineuses changeantes.",
        "pt": "Luz uniforme pode revelar detalhes mas elimina oportunidades de usar manchas de luz variáveis expressivamente."
      },
      "rashomon-forest/alternative-b": {
        "nb": "Dokumentert speilbruk bekrefter ikke at alle skogsbilder hadde samme oppsett.",
        "en": "Documented mirror use does not establish that every forest shot used the same arrangement.",
        "fr": "L’usage documenté de miroirs ne prouve pas que tous les plans forestiers utilisent le même dispositif.",
        "pt": "O uso documentado de espelhos não prova que todos os planos de bosque usaram a mesma configuração."
      },
      "rashomon-score/alternative-b": {
        "nb": "Uten forbindelse mellom lyd og gjentakelse blir det vanskeligere å knytte de ulike beretningene sammen musikalsk.",
        "en": "Without a relationship between sound and repetition, it becomes harder to connect the different accounts musically.",
        "fr": "Sans rapport entre son et répétition, relier musicalement les différents récits devient plus difficile.",
        "pt": "Sem relação entre som e repetição, torna-se mais difícil ligar musicalmente os diferentes relatos."
      },
      "rashomon-score/alternative-a": {
        "nb": "Musikk kan påvirke hvordan publikum vurderer en beretning, men kan ikke fastslå om den er sann.",
        "en": "Music may influence how viewers assess an account but cannot establish whether it is true.",
        "fr": "La musique peut influencer l’appréciation d’un récit sans établir sa véracité.",
        "pt": "A música pode influenciar a avaliação de um relato mas não estabelece se é verdadeiro."
      }
    }
  },
  "scenario_tokyo_story_1953": {
    "reflection": {
      "nb": "Hvordan kan lav kamerahøyde, hverdagslige gester og pauser uttrykke avstanden mellom generasjoner?",
      "en": "How can a low viewpoint, everyday gestures and pauses express distance between generations?",
      "fr": "Comment un point de vue bas, des gestes quotidiens et des pauses expriment-ils la distance entre générations ?",
      "pt": "Como podem um ponto de vista baixo, gestos quotidianos e pausas expressar distância entre gerações?"
    },
    "reference": {
      "nb": "Tegn en familiesamtale med to stabile utsnitt og en overgang til et tomt rom. Varier pausene og noter hvordan plasseringen av figurene endrer relasjonen.",
      "en": "Storyboard a family conversation with two stable frames and a transition to an empty room. Vary pauses and note how character placement changes the relationship.",
      "fr": "Dessinez une conversation familiale avec deux cadres stables et une transition vers une pièce vide. Variez les pauses et notez l’effet des positions sur la relation.",
      "pt": "Desenhe uma conversa familiar com dois enquadramentos estáveis e uma transição para uma sala vazia. Varie pausas e observe como as posições alteram a relação."
    },
    "consequences": {
      "tokyostory-camera/alternative-a": {
        "nb": "Ubegrunnet kamerabevegelse kan flytte oppmerksomheten fra små endringer i blikk og kroppsholdning.",
        "en": "Unmotivated camera movement can divert attention from small changes in gaze and posture.",
        "fr": "Un mouvement de caméra non motivé détourne l’attention des changements subtils de regard et de posture.",
        "pt": "Movimento de câmara sem motivação pode desviar atenção de pequenas mudanças de olhar e postura."
      },
      "tokyostory-camera/alternative-b": {
        "nb": "Kamerahøyden alene forklarer ikke hvordan romkomposisjon, klipping og framføring virker sammen.",
        "en": "Camera height alone does not explain how spatial composition, editing and performance work together.",
        "fr": "La hauteur de caméra seule n’explique pas l’articulation entre composition, montage et jeu.",
        "pt": "A altura da câmara por si só não explica como composição espacial, montagem e atuação funcionam em conjunto."
      },
      "tokyostory-performance/alternative-b": {
        "nb": "Konstant konflikt kan overskygge de små hverdagslige handlingene som gradvis uttrykker avstand.",
        "en": "Constant conflict can overshadow everyday actions that gradually express distance.",
        "fr": "Un conflit constant peut éclipser les gestes quotidiens qui expriment progressivement la distance.",
        "pt": "Conflito constante pode ofuscar ações quotidianas que expressam gradualmente distância."
      },
      "tokyostory-performance/alternative-a": {
        "nb": "Direkte følelsesforklaring kan gjøre en meningsbærende pause eller rutinegest overflødig.",
        "en": "Direct emotional explanation can render a meaningful pause or routine gesture redundant.",
        "fr": "Une explication émotionnelle directe peut rendre superflu un silence ou un geste significatif.",
        "pt": "Explicação emocional direta pode tornar redundante uma pausa ou gesto significativo."
      },
      "tokyostory-rhythm/alternative-a": {
        "nb": "Rask montasje i alle stille øyeblikk reduserer tiden publikum har til å observere relasjonene.",
        "en": "Rapid montage in every quiet moment reduces the time viewers have to observe relationships.",
        "fr": "Un montage rapide à chaque moment calme réduit le temps d’observation des relations.",
        "pt": "Montagem rápida em todos os momentos tranquilos reduz o tempo para observar relações."
      },
      "tokyostory-rhythm/alternative-b": {
        "nb": "Å avvise overgangsbilder som fyll skjuler deres mulighet til å markere tid, fravær og endrede relasjoner.",
        "en": "Dismissing transitions as filler obscures their ability to mark time, absence and changing relationships.",
        "fr": "Considérer les transitions comme remplissage masque leur capacité à marquer temps, absence et évolution des relations.",
        "pt": "Considerar transições mero preenchimento oculta a sua capacidade de marcar tempo, ausência e mudanças de relações."
      }
    }
  },
  "scenario_seven_samurai_1954": {
    "reflection": {
      "nb": "Hvordan kan tydelige roller, komplementære kameravinkler og versjonsbevissthet styrke analysen av en gruppefortelling?",
      "en": "How can distinct roles, complementary viewpoints and edition awareness strengthen analysis of an ensemble narrative?",
      "fr": "Comment rôles distincts, points de vue complémentaires et attention aux éditions renforcent-ils l’analyse d’un récit collectif ?",
      "pt": "Como podem papéis distintos, pontos de vista complementares e atenção às edições reforçar a análise de uma narrativa coletiva?"
    },
    "reference": {
      "nb": "Planlegg en ufarlig gruppeøvelse der hver figur har en egen oppgave. Tegn komplementære utsnitt av bevegelsen og registrer spilletid og opphav for filmutgaven du analyserer.",
      "en": "Plan a safe group exercise in which each character has a distinct task. Draw complementary views of the movement and record the runtime and provenance of the edition analyzed.",
      "fr": "Planifiez un exercice collectif sans danger où chaque personnage a une tâche distincte. Dessinez des vues complémentaires du mouvement et notez durée et provenance de l’édition étudiée.",
      "pt": "Planeie um exercício de grupo seguro em que cada personagem tem uma tarefa distinta. Desenhe vistas complementares do movimento e registe duração e proveniência da edição analisada."
    },
    "consequences": {
      "sevensamurai-ensemble/alternative-b": {
        "nb": "Introduksjoner uten innbyrdes forhold gjør det vanskelig å forstå hvordan gruppen dannes og utvikles.",
        "en": "Introductions without relationships make it difficult to understand how the group forms and develops.",
        "fr": "Des présentations sans relations rendent difficile la compréhension de la formation et de l’évolution du groupe.",
        "pt": "Apresentações sem relações dificultam compreender como o grupo se forma e desenvolve."
      },
      "sevensamurai-ensemble/alternative-a": {
        "nb": "Identiske motiver og gester gjør det vanskeligere å skille rollene og følge individuelle utviklinger.",
        "en": "Identical motivations and gestures make roles and individual developments harder to distinguish.",
        "fr": "Des motivations et gestes identiques rendent rôles et évolutions individuelles moins distincts.",
        "pt": "Motivações e gestos idênticos dificultam distinguir papéis e evoluções individuais."
      },
      "sevensamurai-coverage/alternative-a": {
        "nb": "Uten kontinuitetsplan kan komplementære utsnitt bli motstridende i stedet for å klargjøre bevegelsen.",
        "en": "Without a continuity plan, complementary views may conflict instead of clarifying movement.",
        "fr": "Sans plan de continuité, les vues complémentaires peuvent se contredire au lieu de clarifier le mouvement.",
        "pt": "Sem plano de continuidade, vistas complementares podem contradizer-se em vez de clarificar o movimento."
      },
      "sevensamurai-coverage/alternative-b": {
        "nb": "Farlige stunt er unødvendige for å undersøke romlig kontinuitet; en trygg papirøvelse viser prinsippet uten risiko.",
        "en": "Dangerous stunts are unnecessary for examining spatial continuity; a safe paper exercise demonstrates the principle without risk.",
        "fr": "Des cascades dangereuses sont inutiles pour étudier la continuité spatiale ; un exercice sur papier illustre le principe sans risque.",
        "pt": "Acrobacias perigosas são desnecessárias para estudar continuidade espacial; um exercício seguro em papel demonstra o princípio sem risco."
      },
      "sevensamurai-editions/alternative-a": {
        "nb": "Å likestille internasjonale utgaver kan skjule dokumenterte forkortelser som påvirker karakterutvikling og rytme.",
        "en": "Equating international editions can obscure documented cuts affecting character development and rhythm.",
        "fr": "Assimiler les éditions internationales peut masquer des coupes documentées affectant personnages et rythme.",
        "pt": "Equiparar edições internacionais pode ocultar cortes documentados que afetam personagens e ritmo."
      },
      "sevensamurai-editions/alternative-b": {
        "nb": "Et kort utdrag kan analyseres lokalt, men fastslår ikke den fullstendige historiske klippestrukturen.",
        "en": "A short excerpt can be analyzed locally but cannot establish the complete historical editing structure.",
        "fr": "Un bref extrait peut être analysé localement sans établir la structure historique complète du montage.",
        "pt": "Um excerto curto pode ser analisado localmente mas não estabelece a estrutura histórica completa da montagem."
      }
    }
  },
  "scenario_la_strada_1954": {
    "reflection": {
      "nb": "Hvordan kan gester, skiftende reisemiljøer og tilbakevendende musikk forme en poetisk fortelling?",
      "en": "How can gestures, changing journey settings and recurring music shape a poetic narrative?",
      "fr": "Comment gestes, lieux changeants du voyage et musique récurrente façonnent-ils un récit poétique ?",
      "pt": "Como podem gestos, ambientes variáveis de viagem e música recorrente moldar uma narrativa poética?"
    },
    "reference": {
      "nb": "Tegn tre stopp på en fiktiv reise. La en original gest og et eget lydmotiv vende tilbake i forskjellige sammenhenger, og noter hvordan betydningen endres.",
      "en": "Draw three stops on a fictional journey. Let an original gesture and sound motif recur in different contexts and note how their meaning changes.",
      "fr": "Dessinez trois étapes d’un voyage fictif. Faites revenir un geste et un motif sonore originaux dans différents contextes et notez les changements de sens.",
      "pt": "Desenhe três paragens de uma viagem fictícia. Faça regressar um gesto e um motivo sonoro originais em contextos diferentes e anote mudanças de significado."
    },
    "consequences": {
      "lastrada-gesture/alternative-a": {
        "nb": "Lang følelsesforklaring kan overskygge kroppsspråk og reaksjonstid som bærer scenens betydning.",
        "en": "Lengthy emotional exposition can overshadow body language and reaction timing that carry the scene's meaning.",
        "fr": "Une longue explication émotionnelle peut éclipser langage corporel et temps de réaction qui portent le sens de la scène.",
        "pt": "Exposição emocional longa pode ofuscar linguagem corporal e tempo de reação que sustentam o sentido da cena."
      },
      "lastrada-gesture/alternative-b": {
        "nb": "Å kopiere Masinas gester uten å undersøke konteksten gir mindre forståelse av hvordan en egen framføring kan utvikles.",
        "en": "Copying Masina's gestures without examining context offers less understanding of how an original performance can develop.",
        "fr": "Copier les gestes de Masina sans étudier leur contexte aide moins à comprendre comment élaborer un jeu original.",
        "pt": "Copiar gestos de Masina sem estudar o contexto ajuda menos a compreender como desenvolver uma atuação original."
      },
      "lastrada-road/alternative-a": {
        "nb": "Urelaterte postkortmotiver gir omgivelser, men svekker forbindelsen mellom reisens stopp og figurenes utvikling.",
        "en": "Unrelated postcard images provide scenery but weaken links between journey stops and character development.",
        "fr": "Des images de carte postale sans lien offrent des décors mais affaiblissent le rapport entre étapes et évolution des personnages.",
        "pt": "Imagens de postal sem ligação oferecem cenários mas enfraquecem relações entre etapas e evolução das personagens."
      },
      "lastrada-road/alternative-b": {
        "nb": "Den fiktive reisen organiserer stedene etter fortellingens behov og er ikke en nøytral reiseskildring.",
        "en": "The fictional journey organizes locations according to narrative needs and is not a neutral travel record.",
        "fr": "Le voyage fictif organise les lieux selon les besoins du récit et n’est pas un reportage de voyage neutre.",
        "pt": "A viagem fictícia organiza lugares segundo necessidades narrativas e não é um relato de viagem neutro."
      },
      "lastrada-music/alternative-b": {
        "nb": "Musikk kan farge en handling følelsesmessig, men erstatter ikke analysen av figurens valg og situasjon.",
        "en": "Music can color an action emotionally but cannot replace analysis of the character's choices and situation.",
        "fr": "La musique colore émotionnellement une action sans remplacer l’analyse des choix et de la situation du personnage.",
        "pt": "Música pode colorir emocionalmente uma ação mas não substitui análise das escolhas e situação da personagem."
      },
      "lastrada-music/alternative-a": {
        "nb": "Et uendret motiv over alle scener mister muligheten til å få ny betydning gjennom kontrast og tilbakekomst.",
        "en": "An unchanged cue across every scene loses opportunities to gain new meaning through contrast and recurrence.",
        "fr": "Un motif inchangé dans toutes les scènes perd la possibilité d’acquérir un nouveau sens par contraste et retour.",
        "pt": "Um motivo inalterado em todas as cenas perde oportunidades de ganhar novo sentido por contraste e regresso."
      }
    }
  },
  "scenario_pather_panchali_1955": {
    "reflection": {
      "nb": "Hvordan kan oppmerksom observasjon, etappevis finansiering og miljølyd gi rom for en fortelling om hverdagsliv?",
      "en": "How can attentive observation, staged financing and environmental sound support an everyday-life narrative?",
      "fr": "Comment observation attentive, financement par étapes et sons ambiants soutiennent-ils un récit de vie quotidienne ?",
      "pt": "Como podem observação atenta, financiamento por etapas e som ambiental sustentar uma narrativa do quotidiano?"
    },
    "reference": {
      "nb": "Tegn et eget hverdagsøyeblikk fra et barns synsvinkel, med gjenstander og omgivelser som har betydning for handlingen. Lag en fiktiv finansieringsplan i etapper og en lydplan med musikk og miljølyd.",
      "en": "Storyboard an original everyday moment from a child's viewpoint, with objects and surroundings relevant to the action. Create a fictional staged funding plan and a cue sheet balancing music and ambience.",
      "fr": "Dessinez un moment quotidien original du point de vue d’un enfant, avec objets et environnement utiles à l’action. Créez un financement fictif par étapes et un plan équilibrant musique et ambiance.",
      "pt": "Desenhe um momento quotidiano original da perspetiva de uma criança, com objetos e ambiente relevantes à ação. Crie um financiamento fictício por etapas e um plano equilibrando música e ambiente."
    },
    "consequences": {
      "patherpanchali-observation/alternative-a": {
        "nb": "Å redusere mennesker til pittoreske detaljer skjuler deres handlekraft og materielle livsvilkår.",
        "en": "Reducing people to picturesque details obscures their agency and material living conditions.",
        "fr": "Réduire les personnes à des détails pittoresques masque leur autonomie et leurs conditions matérielles.",
        "pt": "Reduzir pessoas a detalhes pitorescos oculta a sua autonomia e condições materiais."
      },
      "patherpanchali-observation/alternative-b": {
        "nb": "Iscenesatt fiksjon kan formidle en sosial erfaring, men kan ikke alene dokumentere et samfunn etnografisk.",
        "en": "Staged fiction can communicate social experience but cannot independently document a community ethnographically.",
        "fr": "Une fiction mise en scène transmet une expérience sociale sans constituer à elle seule une preuve ethnographique.",
        "pt": "Ficção encenada pode comunicar experiência social mas não documenta por si só uma comunidade etnograficamente."
      },
      "patherpanchali-finance/alternative-b": {
        "nb": "En regissørkreditering alene skjuler støtten og fagbidragene som gjorde ferdigstillelsen mulig.",
        "en": "Crediting the director alone obscures institutional support and craft contributions that enabled completion.",
        "fr": "Créditer seulement le réalisateur masque les soutiens et apports techniques ayant permis l’achèvement.",
        "pt": "Creditar apenas o realizador oculta apoios e contributos técnicos que permitiram a conclusão."
      },
      "patherpanchali-finance/alternative-a": {
        "nb": "Å anta full finansiering fra starten skjuler hvorfor produksjonen måtte håndtere avbrudd og kontinuitet over tid.",
        "en": "Assuming full funding from the start obscures why production had to manage interruptions and continuity over time.",
        "fr": "Supposer un financement intégral initial masque pourquoi la production a dû gérer interruptions et continuité dans le temps.",
        "pt": "Presumir financiamento integral inicial oculta por que a produção teve de gerir interrupções e continuidade ao longo do tempo."
      },
      "patherpanchali-sound/alternative-a": {
        "nb": "Uavbrutt musikk kan maskere små miljølyder som forankrer situasjonen i et bestemt sted.",
        "en": "Continuous music can mask subtle environmental sounds that ground the situation in a specific place.",
        "fr": "Une musique continue peut masquer les sons subtils qui ancrent la situation dans un lieu précis.",
        "pt": "Música contínua pode mascarar sons ambientais subtis que situam a ação num lugar concreto."
      },
      "patherpanchali-sound/alternative-b": {
        "nb": "Å tilskrive hele lydsporet komponisten skjuler forskjellen mellom musikalsk arbeid og lydopptak.",
        "en": "Assigning the entire soundtrack to the composer obscures the distinction between music and sound recording.",
        "fr": "Attribuer toute la bande sonore au compositeur masque la distinction entre musique et prise de son.",
        "pt": "Atribuir toda a faixa sonora ao compositor oculta a distinção entre música e gravação de som."
      }
    }
  },
  "scenario_ordet_1955": {
    "reflection": {
      "nb": "Hvordan kan langsom omramming, interiørets geometri og stillhet flytte oppmerksomheten mellom mennesker i en lang tagning?",
      "en": "How can slow reframing, interior geometry and silence shift attention among people within a long take?",
      "fr": "Comment recadrage lent, géométrie intérieure et silence déplacent-ils l’attention entre personnages dans un plan long ?",
      "pt": "Como podem reenquadramento lento, geometria interior e silêncio deslocar atenção entre pessoas num plano longo?"
    },
    "reference": {
      "nb": "Tegn et eget rom med dør, bord og tre figurer. Planlegg en lang tagning med to motiverte endringer i utsnittet, pauser i dialogen og sparsom miljølyd.",
      "en": "Draw an original room with a door, table and three characters. Plan a long take with two motivated reframings, dialogue pauses and sparse environmental sound.",
      "fr": "Dessinez une pièce originale avec porte, table et trois personnages. Prévoyez un plan long avec deux recadrages motivés, pauses de dialogue et sons ambiants rares.",
      "pt": "Desenhe uma sala original com porta, mesa e três personagens. Planeie um plano longo com dois reenquadramentos motivados, pausas no diálogo e som ambiental discreto."
    },
    "consequences": {
      "ordet-duration/alternative-b": {
        "nb": "Fullstendig statiske figurer kan svekke de små romlige endringene som flytter publikums oppmerksomhet.",
        "en": "Completely static performers may weaken small spatial changes that redirect viewers’ attention.",
        "fr": "Des interprètes entièrement immobiles peuvent atténuer les petits changements spatiaux qui déplacent l’attention.",
        "pt": "Intérpretes totalmente imóveis podem enfraquecer pequenas mudanças espaciais que redirecionam a atenção."
      },
      "ordet-duration/alternative-a": {
        "nb": "Klipp etter hver replikk kan avbryte den sammenhengende spenningen i rommet og gjøre pauser mindre virkningsfulle.",
        "en": "Cutting after every line can interrupt continuous spatial tension and diminish the effect of pauses.",
        "fr": "Couper après chaque réplique peut interrompre la tension continue dans l’espace et réduire l’effet des pauses.",
        "pt": "Cortar após cada fala pode interromper tensão espacial contínua e diminuir o efeito das pausas."
      },
      "ordet-interior/alternative-a": {
        "nb": "Overflødig dekor kan konkurrere med dører, møbler og avstander som har en dramatisk funksjon.",
        "en": "Excess decoration can compete with doors, furniture and distances that serve dramatic functions.",
        "fr": "Une décoration excessive peut concurrencer portes, meubles et distances à fonction dramatique.",
        "pt": "Decoração excessiva pode competir com portas, móveis e distâncias com função dramática."
      },
      "ordet-interior/alternative-b": {
        "nb": "En dramatisk adaptasjon er en fortolkning, ikke et bokstavelig historisk hendelsesreferat.",
        "en": "A dramatic adaptation is an interpretation, not a literal historical record of events.",
        "fr": "Une adaptation dramatique est une interprétation, non un compte rendu historique littéral.",
        "pt": "Uma adaptação dramática é uma interpretação, não um relato histórico literal de acontecimentos."
      },
      "ordet-quiet/alternative-a": {
        "nb": "Høy musikk over alle følelsesmessige vendinger kan maskere replikkens nyanser og stillhetens egen virkning.",
        "en": "Loud music over every emotional turn can mask vocal nuance and the effect of silence itself.",
        "fr": "Une musique forte à chaque tournant émotionnel peut masquer les nuances vocales et l’effet du silence.",
        "pt": "Música alta em cada mudança emocional pode mascarar nuances vocais e o próprio efeito do silêncio."
      },
      "ordet-quiet/alternative-b": {
        "nb": "Uten planlagte pauser og replikkvekslinger mister ensemblet et viktig grunnlag for felles rytme.",
        "en": "Without planned pauses and exchanges, the ensemble loses an important basis for shared rhythm.",
        "fr": "Sans pauses et échanges prévus, l’ensemble perd un fondement important du rythme commun.",
        "pt": "Sem pausas e trocas planeadas, o conjunto perde uma base importante de ritmo partilhado."
      }
    }
  },
  "scenario_the_night_of_the_hunter_1955": {
    "reflection": {
      "nb": "Hvordan kan silhuett, målestokk og barnets synsvinkel gjøre et landskap til et subjektivt fabelrom?",
      "en": "How can silhouette, scale and a child's viewpoint transform a landscape into a subjective fable space?",
      "fr": "Comment silhouette, échelle et point de vue enfantin transforment-ils un paysage en espace de fable subjectif ?",
      "pt": "Como podem silhueta, escala e perspetiva infantil transformar uma paisagem num espaço subjetivo de fábula?"
    },
    "reference": {
      "nb": "Tegn en trygg fiktiv naturvandring med store og små silhuetter, og sammenlign jevnt lys med kontrollert kontrast. Skill original produksjon fra senere restaurering.",
      "en": "Storyboard a safe fictional nature walk with large and small silhouettes, comparing even light with controlled contrast. Distinguish original production from later restoration.",
      "fr": "Dessinez une promenade fictive sans danger dans la nature avec grandes et petites silhouettes, en comparant lumière uniforme et contraste contrôlé. Distinguez production originale et restauration ultérieure.",
      "pt": "Desenhe um passeio fictício seguro na natureza com silhuetas grandes e pequenas, comparando luz uniforme e contraste controlado. Distinga produção original e restauro posterior."
    },
    "consequences": {
      "thenightofthehunter-silhouette/alternative-a": {
        "nb": "Jevnt lys kan bevare detaljer, men reduserer muligheten til å skille figurer og miljø gjennom skarpe silhuetter.",
        "en": "Even light may preserve detail but reduces opportunities to separate figures and setting through stark silhouettes.",
        "fr": "Une lumière uniforme préserve les détails mais réduit les possibilités de séparer figures et décor par des silhouettes nettes.",
        "pt": "Luz uniforme pode preservar detalhes mas reduz oportunidades de separar figuras e ambiente através de silhuetas marcadas."
      },
      "thenightofthehunter-silhouette/alternative-b": {
        "nb": "Stiliserte skygger er konstruerte uttrykk og skal ikke behandles som uformidlet dokumentarisk virkelighet.",
        "en": "Stylized shadows are constructed expressions and should not be treated as unmediated documentary reality.",
        "fr": "Les ombres stylisées sont des expressions construites et non une réalité documentaire immédiate.",
        "pt": "Sombras estilizadas são expressões construídas e não realidade documental imediata."
      },
      "thenightofthehunter-viewpoint/alternative-b": {
        "nb": "En bokstavelig historisk lesning skjuler hvordan landskap og størrelse kan formes av figurens opplevelse.",
        "en": "A literal historical reading obscures how landscape and scale can be shaped by a character's experience.",
        "fr": "Une lecture historique littérale masque comment paysage et échelle peuvent être façonnés par l’expérience du personnage.",
        "pt": "Uma leitura histórica literal oculta como paisagem e escala podem ser moldadas pela experiência da personagem."
      },
      "thenightofthehunter-viewpoint/alternative-a": {
        "nb": "Spektakel uten forbindelse til synsvinkelen kan svekke fortellingens følelsesmessige forankring i barnet.",
        "en": "Spectacle unrelated to viewpoint can weaken the narrative's emotional grounding in the child.",
        "fr": "Un spectacle sans lien avec le point de vue peut affaiblir l’ancrage émotionnel du récit dans l’enfant.",
        "pt": "Espetáculo sem ligação à perspetiva pode enfraquecer a ligação emocional da narrativa à criança."
      },
      "thenightofthehunter-credits/alternative-a": {
        "nb": "En regissørkreditering alene skjuler fotografens, manusforfatterens og scenografens bidrag til bildeuttrykket.",
        "en": "Crediting the director alone obscures the cinematographer's, writer's and designer's contributions to the imagery.",
        "fr": "Créditer le seul réalisateur masque les apports du chef opérateur, du scénariste et du décorateur aux images.",
        "pt": "Creditar apenas o realizador oculta contributos do diretor de fotografia, argumentista e cenógrafo para as imagens."
      },
      "thenightofthehunter-credits/alternative-b": {
        "nb": "Restaureringens beslutninger gjelder bevaring og presentasjon av eksisterende materiale, ikke den opprinnelige innspillingen.",
        "en": "Restoration decisions concern preservation and presentation of existing material, not the original shoot.",
        "fr": "Les décisions de restauration concernent conservation et présentation des matériaux existants, non le tournage original.",
        "pt": "Decisões de restauro dizem respeito à preservação e apresentação do material existente, não à filmagem original."
      }
    }
  },
  "scenario_the_seventh_seal_1957": {
    "reflection": {
      "nb": "Hvordan kan billedkunst, teateradaptasjon og begrensede ressurser samles i et filmisk tablå med egen rytme?",
      "en": "How can visual art, theatrical adaptation and limited resources come together in a cinematic tableau with its own rhythm?",
      "fr": "Comment arts visuels, adaptation théâtrale et ressources limitées se rejoignent-ils dans un tableau cinématographique au rythme propre ?",
      "pt": "Como podem artes visuais, adaptação teatral e recursos limitados reunir-se num tableau cinematográfico com ritmo próprio?"
    },
    "reference": {
      "nb": "Velg en egen symbolsk gruppesammensetning og tegn den både som stillbilde og som tre filmiske øyeblikk. Prioriter prøver og felles visuelle referanser i en fiktiv opptaksplan.",
      "en": "Choose an original symbolic group arrangement and draw it as both a still image and three cinematic moments. Prioritize rehearsals and shared visual references in a fictional shooting plan.",
      "fr": "Choisissez une composition de groupe symbolique originale et dessinez-la en image fixe puis en trois moments filmiques. Priorisez répétitions et références communes dans un planning fictif.",
      "pt": "Escolha uma composição simbólica de grupo original e desenhe-a como imagem fixa e três momentos fílmicos. Priorize ensaios e referências comuns num plano fictício de filmagem."
    },
    "consequences": {
      "theseventhseal-tableau/alternative-b": {
        "nb": "Allegori bruker middelaldermotiver til å uttrykke ideer og er ikke i seg selv historisk dokumentasjon.",
        "en": "Allegory uses medieval motifs to express ideas and is not historical documentation in itself.",
        "fr": "L’allégorie utilise des motifs médiévaux pour exprimer des idées et n’est pas en soi une documentation historique.",
        "pt": "A alegoria usa motivos medievais para expressar ideias e não é por si só documentação histórica."
      },
      "theseventhseal-tableau/alternative-a": {
        "nb": "Et kopiert maleri kan bevare komposisjonen, men tar ikke automatisk hensyn til filmens varighet og bevegelse.",
        "en": "A copied painting may preserve composition but does not automatically account for cinematic duration and movement.",
        "fr": "Un tableau copié peut conserver la composition sans prendre automatiquement en compte durée et mouvement filmiques.",
        "pt": "Uma pintura copiada pode preservar composição mas não considera automaticamente duração e movimento cinematográficos."
      },
      "theseventhseal-adapt/alternative-a": {
        "nb": "Uendret scenisk framføring kan overse hvordan utsnitt, avstand og klipp påvirker publikums opplevelse på film.",
        "en": "Unchanged stage performance may overlook how framing, distance and editing affect the film audience.",
        "fr": "Un jeu scénique inchangé peut négliger l’effet du cadrage, de la distance et du montage sur le public du film.",
        "pt": "Atuação teatral inalterada pode ignorar como enquadramento, distância e montagem afetam o público cinematográfico."
      },
      "theseventhseal-adapt/alternative-b": {
        "nb": "En fiktiv fortelling i middelaldermiljø gir ikke grunnlag for å behandle alle hendelsene som historiske fakta.",
        "en": "A fictional story in a medieval setting does not justify treating all events as historical facts.",
        "fr": "Un récit fictif en milieu médiéval ne permet pas de traiter tous ses événements comme des faits historiques.",
        "pt": "Uma história fictícia em ambiente medieval não justifica tratar todos os acontecimentos como factos históricos."
      },
      "theseventhseal-budget/alternative-a": {
        "nb": "En plan uten ressursgrenser skjuler behovet for å prioritere scener, prøver og koordinering.",
        "en": "A plan without resource limits obscures the need to prioritize scenes, rehearsals and coordination.",
        "fr": "Un plan sans limites de ressources masque la nécessité de prioriser scènes, répétitions et coordination.",
        "pt": "Um plano sem limites de recursos oculta a necessidade de priorizar cenas, ensaios e coordenação."
      },
      "theseventhseal-budget/alternative-b": {
        "nb": "Oppdiktede kostnadstall gir falsk presisjon; et tydelig merket øvingsbudsjett kan derimot vise prioriteringene.",
        "en": "Invented cost figures create false precision; a clearly labeled exercise budget can demonstrate priorities instead.",
        "fr": "Des coûts inventés donnent une fausse précision ; un budget d’exercice clairement identifié peut illustrer les priorités.",
        "pt": "Custos inventados criam falsa precisão; um orçamento de exercício claramente identificado pode demonstrar prioridades."
      }
    }
  },
  "scenario_ashes_and_diamonds_1958": {
    "reflection": {
      "nb": "Hvordan kan komprimert fortellingstid, tilbakevendende gjenstander og historisk kontekst skape et flertydig politisk drama?",
      "en": "How can compressed narrative time, recurring objects and historical context create a politically nuanced drama?",
      "fr": "Comment temps narratif condensé, objets récurrents et contexte historique créent-ils un drame politique nuancé ?",
      "pt": "Como podem tempo narrativo condensado, objetos recorrentes e contexto histórico criar um drama político matizado?"
    },
    "reference": {
      "nb": "Tegn en fiktiv dagsfortelling der samme hverdagsgjenstand får ulik betydning i to møter. Registrer fortellingstid, designvalg og historisk kildegrunnlag hver for seg.",
      "en": "Storyboard a fictional one-day narrative in which the same ordinary object gains different meanings in two encounters. Record narrative time, design choices and historical evidence separately.",
      "fr": "Dessinez un récit fictif d’une journée où le même objet ordinaire prend des sens différents dans deux rencontres. Notez séparément temps narratif, design et sources historiques.",
      "pt": "Desenhe uma narrativa fictícia de um dia em que o mesmo objeto quotidiano ganha sentidos diferentes em dois encontros. Registe separadamente tempo narrativo, design e fontes históricas."
    },
    "consequences": {
      "ashesanddiamonds-time/alternative-a": {
        "nb": "Uten tidsforbindelser blir det vanskelig å forstå hvordan de enkelte møtene bygger opp presset i den komprimerte fortellingen.",
        "en": "Without temporal links, it becomes difficult to understand how individual encounters build pressure within the compressed narrative.",
        "fr": "Sans liens temporels, il devient difficile de comprendre comment les rencontres construisent la pression du récit condensé.",
        "pt": "Sem ligações temporais, torna-se difícil compreender como os encontros constroem pressão na narrativa condensada."
      },
      "ashesanddiamonds-time/alternative-b": {
        "nb": "En fiktiv dagsfortelling velger ut perspektiver og hendelser; den kan ikke erstatte en bred historisk redegjørelse.",
        "en": "A fictional one-day narrative selects perspectives and events; it cannot replace a broad historical account.",
        "fr": "Un récit fictif d’une journée sélectionne perspectives et événements ; il ne remplace pas un récit historique étendu.",
        "pt": "Uma narrativa fictícia de um dia seleciona perspetivas e acontecimentos; não substitui um relato histórico amplo."
      },
      "ashesanddiamonds-image/alternative-a": {
        "nb": "En universell symbolforklaring overser hvordan samme gjenstand kan endre betydning mellom ulike scener.",
        "en": "A universal symbolic explanation overlooks how the same object may change meaning across scenes.",
        "fr": "Une explication symbolique universelle néglige comment un même objet peut changer de sens entre les scènes.",
        "pt": "Uma explicação simbólica universal ignora como o mesmo objeto pode mudar de sentido entre cenas."
      },
      "ashesanddiamonds-image/alternative-b": {
        "nb": "Uten samordning av scenografi og foto kan viktige gjenstander miste synlighet eller kompositorisk sammenheng.",
        "en": "Without coordination between design and photography, important objects may lose visibility or compositional coherence.",
        "fr": "Sans coordination entre décors et photographie, des objets importants peuvent perdre visibilité ou cohérence de composition.",
        "pt": "Sem coordenação entre cenografia e fotografia, objetos importantes podem perder visibilidade ou coerência compositiva."
      },
      "ashesanddiamonds-context/alternative-b": {
        "nb": "Å anta én felles politisk holdning skjuler forskjeller mellom filmskapere, institusjoner og historiske omstendigheter.",
        "en": "Assuming one shared political stance obscures differences among filmmakers, institutions and historical circumstances.",
        "fr": "Supposer une position politique commune masque les différences entre cinéastes, institutions et circonstances historiques.",
        "pt": "Presumir uma posição política comum oculta diferenças entre cineastas, instituições e circunstâncias históricas."
      },
      "ashesanddiamonds-context/alternative-a": {
        "nb": "Festivalanerkjennelse dokumenterer resepsjon, men kan ikke alene forklare konkrete valg i foto, klipping eller scenografi.",
        "en": "Festival recognition documents reception but cannot independently explain specific cinematography, editing or design choices.",
        "fr": "La reconnaissance en festival documente la réception sans expliquer à elle seule des choix précis de photographie, montage ou décors.",
        "pt": "Reconhecimento em festivais documenta receção mas não explica por si só escolhas concretas de fotografia, montagem ou cenografia."
      }
    }
  },
  "scenario_touch_of_evil_1958": {
    "reflection": {
      "nb": "Hvordan virker koordinert kamerabevegelse og romlig musikk sammen?",
      "en": "How do coordinated camera movement and spatial music interact?",
      "fr": "Comment mouvement de caméra coordonné et musique spatiale interagissent-ils ?",
      "pt": "Como interagem movimento coordenado da câmara e música espacial?"
    },
    "reference": {
      "nb": "Tegn en ufarlig kaféscene med bevegelse i tre etapper og egne lydsignaler fra ulike rom. Sammenlign filmutgavenes lydvalg separat.",
      "en": "Storyboard a benign café scene with three movement beats and original cues from different rooms. Compare the editions' sound choices separately.",
      "fr": "Dessinez une scène anodine de café en trois mouvements et des sons originaux venant de différentes pièces. Comparez séparément les choix sonores des éditions.",
      "pt": "Desenhe uma cena inofensiva de café com três movimentos e sons originais de várias salas. Compare separadamente as escolhas sonoras das edições."
    },
    "consequences": {
      "touchofevil-movement/alternative-a": {
        "nb": "Uavhengig kamerabevegelse kan miste skuespillernes viktige reaksjoner og romlige forbindelser.",
        "en": "Independent camera movement can miss important reactions and spatial relationships.",
        "fr": "Un mouvement indépendant de caméra peut manquer des réactions et relations spatiales importantes.",
        "pt": "Movimento independente da câmara pode perder reações e relações espaciais importantes."
      },
      "touchofevil-movement/alternative-b": {
        "nb": "Én berømt tagning viser ikke hele filmens variasjon i komposisjon og klipping.",
        "en": "One celebrated take does not establish the film's entire range of composition and editing.",
        "fr": "Un plan célèbre ne définit pas toute la variété du cadrage et du montage du film.",
        "pt": "Um plano célebre não define toda a variedade de composição e montagem do filme."
      },
      "touchofevil-music/alternative-b": {
        "nb": "Å blande kildemusikk og filmmusikk skjuler forskjellen mellom det figurene hører og det publikum hører.",
        "en": "Conflating source music and score obscures the distinction between what characters and viewers hear.",
        "fr": "Confondre musique diégétique et partition masque la différence entre ce qu’entendent personnages et spectateurs.",
        "pt": "Confundir música diegética e partitura oculta a diferença entre o que ouvem personagens e espectadores."
      },
      "touchofevil-music/alternative-a": {
        "nb": "Samme lydstyrke overalt svekker opplevelsen av avstand og skiftende rom.",
        "en": "Identical loudness everywhere weakens the perception of distance and changing spaces.",
        "fr": "Un volume identique partout affaiblit la perception des distances et des changements d’espace.",
        "pt": "Volume idêntico em todo o lado enfraquece a perceção de distância e mudanças de espaço."
      },
      "touchofevil-versions/alternative-a": {
        "nb": "Å likestille utgivelsene skjuler dokumenterte endringer i åpningssekvensens lyd.",
        "en": "Equating releases obscures documented changes to the opening sequence's sound.",
        "fr": "Assimiler les éditions masque les modifications documentées du son de l’ouverture.",
        "pt": "Equiparar edições oculta alterações documentadas ao som da abertura."
      },
      "touchofevil-versions/alternative-b": {
        "nb": "En restaurert versjon kan bygge på tidligere intensjoner uten å være identisk med den opprinnelige kinoutgaven.",
        "en": "A restoration may draw on earlier intentions without being identical to the original theatrical release.",
        "fr": "Une restauration peut suivre des intentions antérieures sans être identique à la sortie originale.",
        "pt": "Um restauro pode seguir intenções anteriores sem ser idêntico à estreia original."
      }
    }
  },
  "scenario_vertigo_1958": {
    "reflection": {
      "nb": "Hvordan kan perspektiv, fargemotiver og ulik kunnskap hos figur og publikum endre opplevelsen av en scene?",
      "en": "How can perspective, color motifs and unequal character and audience knowledge change a scene's effect?",
      "fr": "Comment perspective, motifs chromatiques et savoir inégal des personnages et du public modifient-ils l’effet d’une scène ?",
      "pt": "Como podem perspetiva, motivos cromáticos e conhecimento desigual entre personagens e público alterar o efeito de uma cena?"
    },
    "reference": {
      "nb": "Tegn to perspektivstudier på papir med en figur i samme bildestørrelse. Gjenta en farge i ulike sammenhenger og tegn to tidslinjer for hvem som vet hva.",
      "en": "Draw two paper perspective studies with a figure at the same image size. Repeat a color in different contexts and map two timelines of who knows what.",
      "fr": "Dessinez deux études de perspective sur papier avec un personnage de même taille à l’image. Répétez une couleur dans différents contextes et tracez deux chronologies du savoir.",
      "pt": "Desenhe dois estudos de perspetiva em papel com uma figura do mesmo tamanho na imagem. Repita uma cor em contextos diferentes e trace duas cronologias de quem sabe o quê."
    },
    "consequences": {
      "vertigo-perspective/alternative-b": {
        "nb": "En høydeutfordring tilfører unødig risiko; perspektivvirkningen kan studeres trygt på papir.",
        "en": "An elevated test adds unnecessary risk; perspective can be studied safely on paper.",
        "fr": "Un essai en hauteur ajoute un risque inutile ; la perspective peut être étudiée sur papier.",
        "pt": "Um teste em altura acrescenta risco desnecessário; a perspetiva pode ser estudada em papel."
      },
      "vertigo-perspective/alternative-a": {
        "nb": "Ulike bevegelser endrer forholdet mellom figur og bakgrunn forskjellig og kan derfor gi ulik følelsesvirkning.",
        "en": "Different movements change figure-background relationships differently and can therefore have different emotional effects.",
        "fr": "Des mouvements différents modifient différemment le rapport figure-fond et peuvent produire des effets émotionnels distincts.",
        "pt": "Movimentos diferentes alteram de modo distinto a relação figura-fundo e podem produzir efeitos emocionais diferentes."
      },
      "vertigo-motifs/alternative-a": {
        "nb": "En mekanisk fargebruk fjerner muligheten til å bygge kontrast mellom scener.",
        "en": "Mechanical color use removes opportunities to build contrast between scenes.",
        "fr": "Un usage mécanique de la couleur supprime la possibilité de créer des contrastes entre scènes.",
        "pt": "Uso mecânico da cor elimina oportunidades de criar contraste entre cenas."
      },
      "vertigo-motifs/alternative-b": {
        "nb": "En fast symbolbetydning overser hvordan gjentakelser kan endre mening med fortellingens kontekst.",
        "en": "A fixed symbolic meaning overlooks how repetitions can change meaning with narrative context.",
        "fr": "Un sens symbolique fixe néglige les changements de sens liés au contexte narratif.",
        "pt": "Um significado simbólico fixo ignora mudanças de sentido ligadas ao contexto narrativo."
      },
      "vertigo-revelation/alternative-a": {
        "nb": "Å holde tilbake alt utelukker spenningen som kan oppstå når publikum vet mer enn figuren.",
        "en": "Withholding everything excludes suspense arising when viewers know more than a character.",
        "fr": "Tout dissimuler exclut le suspense qui naît lorsque le public en sait plus qu’un personnage.",
        "pt": "Ocultar tudo exclui suspense criado quando o público sabe mais do que uma personagem."
      },
      "vertigo-revelation/alternative-b": {
        "nb": "Samtidig avsløring fjerner forskjeller i kunnskap som kan endre publikums forventninger til en samtale.",
        "en": "Simultaneous revelation removes knowledge differences that can change viewers' expectations of a conversation.",
        "fr": "Une révélation simultanée supprime les écarts de savoir qui modifient les attentes du public face à une conversation.",
        "pt": "Revelação simultânea elimina diferenças de conhecimento que podem alterar expectativas do público perante uma conversa."
      }
    }
  },
  "scenario_paisan_1946": {
    "reflection": {
      "nb": "Hvordan kan selvstendige episoder, skiftende steder og ulike språk danne en helhet uten å bli ensartede?",
      "en": "How can independent episodes, changing locations and different languages form a whole without becoming uniform?",
      "fr": "Comment épisodes autonomes, lieux changeants et langues diverses forment-ils un ensemble sans devenir uniformes ?",
      "pt": "Como podem episódios autónomos, locais variáveis e línguas distintas formar um todo sem se tornarem uniformes?"
    },
    "reference": {
      "nb": "Planlegg tre fiktive møter med et felles tema. Registrer fortellingssted, opptakssted og språkarbeid hver for seg, med en logg for manusendringer.",
      "en": "Plan three fictional encounters sharing a theme. Record story location, filming location and language work separately, with a script revision log.",
      "fr": "Planifiez trois rencontres fictives partageant un thème. Notez séparément lieu narratif, lieu de tournage et travail linguistique, avec un registre des révisions.",
      "pt": "Planeie três encontros fictícios com um tema comum. Registe separadamente local narrativo, local de filmagem e trabalho linguístico, com um registo de revisões."
    },
    "consequences": {
      "paisan-episodes/alternative-a": {
        "nb": "Én felles karakterbue ville svekke de ulike møtenes selvstendige perspektiver.",
        "en": "A single character arc would weaken the independent perspectives of the different encounters.",
        "fr": "Un seul arc de personnage affaiblirait les perspectives propres aux différentes rencontres.",
        "pt": "Um único arco de personagem enfraqueceria as perspetivas próprias dos diferentes encontros."
      },
      "paisan-episodes/alternative-b": {
        "nb": "Å kalle episodene uredigert aktualitetsfilm skjuler manus, iscenesettelse og klipping.",
        "en": "Calling the episodes unedited newsreels obscures writing, staging and editing.",
        "fr": "Présenter les épisodes comme actualités non montées masque scénario, mise en scène et montage.",
        "pt": "Chamar aos episódios atualidades não montadas oculta argumento, encenação e montagem."
      },
      "paisan-location/alternative-a": {
        "nb": "Å likestille fiktivt sted og opptakssted kan gi uriktige geografiske produksjonsopplysninger.",
        "en": "Equating fictional setting and filming location can create inaccurate geographical production records.",
        "fr": "Assimiler lieu fictif et lieu de tournage peut produire des données géographiques erronées.",
        "pt": "Equiparar local fictício e local de filmagem pode produzir registos geográficos incorretos."
      },
      "paisan-location/alternative-b": {
        "nb": "Stedsskifte kan endre tilgjengelige miljøer og handling; uten revisjonslogg blir forbindelsen uklar.",
        "en": "A location change can alter available settings and action; without a revision log the connection becomes unclear.",
        "fr": "Un changement de lieu peut modifier décors disponibles et action ; sans registre de révisions, le lien devient flou.",
        "pt": "Uma mudança de local pode alterar ambientes disponíveis e ação; sem registo de revisões, a ligação torna-se incerta."
      },
      "paisan-dubbing/alternative-b": {
        "nb": "Å utelate språkforskjeller skjuler hvordan dialekt og erstattede stemmer bidrar til framføringen.",
        "en": "Erasing language distinctions obscures how dialect and replacement voices contribute to performance.",
        "fr": "Effacer les distinctions linguistiques masque les apports du dialecte et des voix de remplacement au jeu.",
        "pt": "Apagar distinções linguísticas oculta contributos de dialeto e vozes substitutas para a atuação."
      },
      "paisan-dubbing/alternative-a": {
        "nb": "Å anta synkronlyd for alle scener utelater dokumenterte eksempler på ettersynkronisering.",
        "en": "Assuming synchronous sound for every scene omits documented examples of dubbing.",
        "fr": "Supposer le son synchrone dans chaque scène omet les exemples documentés de postsynchronisation.",
        "pt": "Presumir som síncrono em todas as cenas omite exemplos documentados de dobragem."
      }
    }
  },
  "scenario_the_red_shoes_1948": {
    "reflection": {
      "nb": "Hvordan kan farge, koreografi og musikalsk timing samordnes før opptak?",
      "en": "How can color, choreography and musical timing be coordinated before filming?",
      "fr": "Comment coordonner couleur, chorégraphie et rythme musical avant le tournage ?",
      "pt": "Como coordenar cor, coreografia e ritmo musical antes das filmagens?"
    },
    "reference": {
      "nb": "Lag et originalt fargebildemanus for en kort dans, merk egne taktslag og planlegg overganger mellom utsnitt i samarbeid mellom tenkte fagroller.",
      "en": "Create an original color storyboard for a short dance, mark original beats and plan framing transitions with fictional craft roles.",
      "fr": "Créez un storyboard chromatique original pour une courte danse, marquez des pulsations originales et planifiez les transitions de cadrage entre métiers fictifs.",
      "pt": "Crie um storyboard cromático original para uma dança curta, marque batidas originais e planeie transições de enquadramento entre funções fictícias."
    },
    "consequences": {
      "theredshoes-color/alternative-a": {
        "nb": "Fargevalg etter opptak alene kan ikke fullt ut styre forholdet mellom kostymer, lys og scenografi under innspillingen.",
        "en": "Color choices made only after filming cannot fully guide costume, lighting and set relationships during shooting.",
        "fr": "Des choix chromatiques uniquement après tournage ne peuvent guider entièrement costumes, lumière et décors pendant les prises.",
        "pt": "Escolhas cromáticas apenas após filmagem não orientam plenamente relações entre figurinos, luz e cenários durante as tomadas."
      },
      "theredshoes-color/alternative-b": {
        "nb": "Digital fargebehandling kan illustrere et uttrykk, men er ikke den historiske Technicolor-prosessen.",
        "en": "Digital grading can illustrate an expressive effect but is not the historical Technicolor process.",
        "fr": "L’étalonnage numérique illustre un effet expressif mais n’est pas le procédé Technicolor historique.",
        "pt": "Gradação digital pode ilustrar expressão mas não é o processo Technicolor histórico."
      },
      "theredshoes-dance/alternative-b": {
        "nb": "Regissørens navn alene skjuler koreografenes, fotografens og klipperens egne bidrag.",
        "en": "Crediting the director alone obscures the distinct contributions of choreographers, cinematographer and editor.",
        "fr": "Créditer seulement le réalisateur masque les apports des chorégraphes, du chef opérateur et du monteur.",
        "pt": "Creditar apenas o realizador oculta contributos de coreógrafos, diretor de fotografia e montador."
      },
      "theredshoes-dance/alternative-a": {
        "nb": "Kameravalg uten forbindelse til dansen kan skjule bevegelsens retning og rytmiske høydepunkter.",
        "en": "Camera choices unrelated to dance can obscure movement direction and rhythmic accents.",
        "fr": "Des choix de caméra sans lien avec la danse peuvent masquer direction du mouvement et accents rythmiques.",
        "pt": "Escolhas de câmara sem ligação à dança podem ocultar direção do movimento e acentos rítmicos."
      },
      "theredshoes-score/alternative-a": {
        "nb": "Én antatt playback-metode for hele filmen går lenger enn det dokumenterte grunnlaget.",
        "en": "Assuming a single playback method for the entire film exceeds the documented evidence.",
        "fr": "Supposer une méthode de playback unique pour tout le film dépasse les preuves documentées.",
        "pt": "Presumir um método único de playback para todo o filme excede a documentação."
      },
      "theredshoes-score/alternative-b": {
        "nb": "Sen koordinering av musikken kan kreve omarbeiding når frasering og koreografi ikke samsvarer.",
        "en": "Late music coordination may require revisions when phrasing and choreography do not align.",
        "fr": "Une coordination musicale tardive peut nécessiter des révisions si phrasé et chorégraphie divergent.",
        "pt": "Coordenação musical tardia pode exigir revisões quando fraseado e coreografia não coincidem."
      }
    }
  },
  "scenario_sunset_boulevard_1950": {
    "reflection": {
      "nb": "Hvordan kan arkivbilder, konstruerte rom og publikumsreaksjoner påvirke en film om filmhistorie?",
      "en": "How can archival images, constructed spaces and audience responses shape a film about cinema history?",
      "fr": "Comment images d’archives, espaces construits et réactions du public façonnent-ils un film sur l’histoire du cinéma ?",
      "pt": "Como podem imagens de arquivo, espaços construídos e reações do público moldar um filme sobre história do cinema?"
    },
    "reference": {
      "nb": "Lag en original scene om en tidligere skuespiller med en oppdiktet arkivreferanse, et romkart for interiør og eksteriør og en logg over to prøvevisningsversjoner.",
      "en": "Create an original scene about a former performer with a fictional archival reference, an interior-exterior space map and a log of two preview versions.",
      "fr": "Créez une scène originale sur un ancien interprète avec une référence d’archive fictive, un plan intérieur-extérieur et un registre de deux versions de projection test.",
      "pt": "Crie uma cena original sobre um antigo intérprete com referência de arquivo fictícia, mapa interior-exterior e registo de duas versões de pré-estreia."
    },
    "consequences": {
      "sunsetboulevard-memory/alternative-b": {
        "nb": "Ukjent opphav til gjenbrukt materiale gjør det vanskelig å skille historiske bilder fra ny fiksjon.",
        "en": "Unknown provenance of reused footage makes historical images harder to distinguish from new fiction.",
        "fr": "Une provenance inconnue des images réutilisées rend difficile la distinction entre archives historiques et fiction nouvelle.",
        "pt": "Proveniência desconhecida de imagens reutilizadas dificulta distinguir arquivo histórico de nova ficção."
      },
      "sunsetboulevard-memory/alternative-a": {
        "nb": "Å gjøre figuren identisk med en virkelig skuespiller forveksler biografiske erfaringer med manusets konstruksjon.",
        "en": "Equating a character with a real performer confuses biographical experience with scripted construction.",
        "fr": "Assimiler personnage et interprète réel confond expérience biographique et construction scénaristique.",
        "pt": "Equiparar personagem e intérprete real confunde experiência biográfica e construção do argumento."
      },
      "sunsetboulevard-space/alternative-a": {
        "nb": "Én antatt adresse skjuler hvordan forskjellige steder og studiobygg kan representere samme fiktive rom.",
        "en": "Assuming one address obscures how different locations and sets can represent one fictional space.",
        "fr": "Supposer une seule adresse masque comment lieux et décors différents représentent un même espace fictif.",
        "pt": "Presumir um endereço único oculta como locais e cenários distintos representam um espaço fictício."
      },
      "sunsetboulevard-space/alternative-b": {
        "nb": "Uten matchende romreferanser kan innganger, blikkretninger og bevegelser bli inkonsekvente.",
        "en": "Without matching spatial references, entrances, eyelines and movements may become inconsistent.",
        "fr": "Sans références spatiales concordantes, entrées, regards et mouvements peuvent devenir incohérents.",
        "pt": "Sem referências espaciais correspondentes, entradas, olhares e movimentos podem tornar-se incoerentes."
      },
      "sunsetboulevard-preview/alternative-a": {
        "nb": "En fjernet sekvens kan være filmet og prøvevist selv om den ikke finnes i kinoutgaven.",
        "en": "A removed sequence may have been filmed and previewed even if absent from the theatrical release.",
        "fr": "Une séquence supprimée peut avoir été tournée et projetée en test même si elle manque à la sortie.",
        "pt": "Uma sequência removida pode ter sido filmada e exibida em teste mesmo que falte na estreia."
      },
      "sunsetboulevard-preview/alternative-b": {
        "nb": "Spilletid alene kan ikke fastslå at alle registrerte versjoner har identisk innhold.",
        "en": "Runtime alone cannot establish that every catalogued version has identical content.",
        "fr": "La durée seule ne permet pas d’établir que toutes les versions cataloguées ont un contenu identique.",
        "pt": "A duração por si só não estabelece que todas as versões catalogadas têm conteúdo idêntico."
      }
    }
  },
  "scenario_los_olvidados_1950": {
    "reflection": {
      "nb": "Hvordan kan sosial research, samordnet scenografi og dokumenterte alternative avslutninger inngå i kritisk filmanalyse?",
      "en": "How can social research, coordinated design and documented alternate endings inform critical film analysis?",
      "fr": "Comment recherche sociale, décors coordonnés et fins alternatives documentées nourrissent-ils l’analyse critique ?",
      "pt": "Como podem investigação social, cenografia coordenada e finais alternativos documentados informar análise crítica?"
    },
    "reference": {
      "nb": "Planlegg en egen fiktiv hverdagsscene med respektfull research og tydelig skille mellom kilder og manus. Tegn gate og studiodel, og registrer to mulige avslutninger separat.",
      "en": "Plan an original fictional everyday scene with respectful research and a clear boundary between evidence and script. Draw street and studio elements and record two possible endings separately.",
      "fr": "Planifiez une scène quotidienne fictive avec recherche respectueuse et distinction claire entre sources et scénario. Dessinez rue et studio, puis notez séparément deux fins possibles.",
      "pt": "Planeie uma cena quotidiana fictícia com investigação respeitosa e distinção clara entre fontes e argumento. Desenhe rua e estúdio e registe separadamente dois finais possíveis."
    },
    "consequences": {
      "losolvidados-research/alternative-a": {
        "nb": "En fiktiv hendelse kan formidle et sosialt problem, men må ikke erstatte dokumentasjon av faktiske forhold.",
        "en": "A fictional event can communicate a social problem but must not replace evidence about actual conditions.",
        "fr": "Un événement fictif peut exprimer un problème social sans remplacer les preuves des conditions réelles.",
        "pt": "Um acontecimento fictício pode comunicar um problema social mas não substituir provas das condições reais."
      },
      "losolvidados-research/alternative-b": {
        "nb": "Stereotypier skjuler individuelle erfaringer og gjør sårbare mennesker til dekor fremfor handlende personer.",
        "en": "Stereotypes obscure individual experiences and reduce vulnerable people to scenery rather than agents.",
        "fr": "Les stéréotypes masquent les expériences individuelles et réduisent les personnes vulnérables à des éléments de décor plutôt qu’à des acteurs.",
        "pt": "Estereótipos ocultam experiências individuais e reduzem pessoas vulneráveis a cenário em vez de agentes."
      },
      "losolvidados-locations/alternative-a": {
        "nb": "Å anta gateopptak overalt skjuler dokumentert studioarbeid og samordning av visuelle miljøer.",
        "en": "Assuming all shots were on location obscures documented studio work and coordination of visual environments.",
        "fr": "Supposer tous les plans tournés en rue masque le travail en studio et la coordination des décors documentés.",
        "pt": "Presumir todas as tomadas na rua oculta trabalho de estúdio e coordenação visual documentados."
      },
      "losolvidados-locations/alternative-b": {
        "nb": "Utelatte foto- og scenografikrediteringer skjuler samarbeidet som gjør de to opptaksmetodene sammenhengende.",
        "en": "Omitting cinematography and design credits obscures collaboration making the two filming methods coherent.",
        "fr": "Omettre les crédits de photographie et de décor masque la collaboration assurant la cohérence des deux méthodes.",
        "pt": "Omitir créditos de fotografia e cenografia oculta colaboração que torna coerentes os dois métodos."
      },
      "losolvidados-ending/alternative-b": {
        "nb": "Ulike spilletider kan skyldes flere forhold og identifiserer ikke alene en bestemt avslutning.",
        "en": "Runtime differences may have several causes and cannot independently identify a particular ending.",
        "fr": "Les écarts de durée peuvent avoir plusieurs causes et ne suffisent pas à identifier une fin précise.",
        "pt": "Diferenças de duração podem ter várias causas e não identificam por si só um final específico."
      },
      "losolvidados-ending/alternative-a": {
        "nb": "At en alternativ avslutning finnes betyr ikke at den erstattet den opprinnelig distribuerte avslutningen.",
        "en": "The existence of an alternate ending does not mean it replaced the originally distributed ending.",
        "fr": "L’existence d’une fin alternative ne signifie pas qu’elle a remplacé la fin distribuée initialement.",
        "pt": "A existência de um final alternativo não significa que substituiu o final originalmente distribuído."
      }
    }
  },
  "scenario_ugetsu_1953": {
    "reflection": {
      "nb": "Hvordan kan litterære motiver, flytende iscenesettelse og sivilt perspektiv skape en fortelling om krigens følger?",
      "en": "How can literary motifs, fluid staging and civilian perspective create a narrative about the consequences of war?",
      "fr": "Comment motifs littéraires, mise en scène fluide et perspective civile créent-ils un récit sur les conséquences de la guerre ?",
      "pt": "Como podem motivos literários, encenação fluida e perspetiva civil criar uma narrativa sobre consequências da guerra?"
    },
    "reference": {
      "nb": "Kombiner motiver fra to egne korte tekster om en families hverdag. Tegn overganger i samme bilde og noter separat utgavens spilletid og restaureringsopplysninger.",
      "en": "Combine motifs from two original short texts about a family's daily life. Draw transitions within one frame and record the edition's runtime and restoration information separately.",
      "fr": "Combinez des motifs de deux courts textes personnels sur le quotidien d’une famille. Dessinez des transitions dans un même cadre et notez séparément durée et restauration.",
      "pt": "Combine motivos de dois textos breves próprios sobre o quotidiano de uma família. Desenhe transições dentro do mesmo enquadramento e registe separadamente duração e restauro."
    },
    "consequences": {
      "ugetsu-adapt/alternative-a": {
        "nb": "Ordrett adaptasjon av bare én tekst mister muligheten til å la ulike litterære motiver belyse samme tema.",
        "en": "A word-for-word adaptation of only one text loses the opportunity for different literary motifs to illuminate one theme.",
        "fr": "Adapter mot à mot un seul texte perd la possibilité d’éclairer un thème par différents motifs littéraires.",
        "pt": "Adaptar palavra por palavra apenas um texto perde a oportunidade de iluminar um tema com motivos literários diferentes."
      },
      "ugetsu-adapt/alternative-b": {
        "nb": "Å utelate det sivile perspektivet skjuler hvordan krig påvirker hverdagsliv og familier.",
        "en": "Erasing civilian perspectives obscures how war affects everyday life and families.",
        "fr": "Effacer la perspective civile masque les effets de la guerre sur le quotidien et les familles.",
        "pt": "Apagar a perspetiva civil oculta os efeitos da guerra no quotidiano e nas famílias."
      },
      "ugetsu-movement/alternative-a": {
        "nb": "Urelaterte innklipp kan bryte forbindelsene mellom figurer og miljø som en sammenhengende iscenesettelse etablerer.",
        "en": "Unrelated inserts may break relationships between characters and environment established by continuous staging.",
        "fr": "Des inserts sans lien peuvent briser les rapports entre personnages et environnement établis par une mise en scène continue.",
        "pt": "Inserções sem ligação podem romper relações entre personagens e ambiente estabelecidas por encenação contínua."
      },
      "ugetsu-movement/alternative-b": {
        "nb": "Dokumentert bruk av kran identifiserer ikke nødvendigvis den konkrete modellen i en bestemt tagning.",
        "en": "Documented crane use does not necessarily identify the exact model in a particular take.",
        "fr": "L’usage documenté d’une grue n’identifie pas nécessairement le modèle précis d’une prise.",
        "pt": "Uso documentado de grua não identifica necessariamente o modelo exato numa tomada."
      },
      "ugetsu-edition/alternative-b": {
        "nb": "Restaurering behandler bevart materiale og må krediteres separat fra originalt fotografarbeid.",
        "en": "Restoration treats surviving materials and must be credited separately from original cinematography.",
        "fr": "La restauration traite les matériaux conservés et doit être créditée séparément de la photographie originale.",
        "pt": "Restauro trata materiais preservados e deve ser creditado separadamente da fotografia original."
      },
      "ugetsu-edition/alternative-a": {
        "nb": "Ulik registrert varighet er ikke tilstrekkelig dokumentasjon på en alternativ klippversjon.",
        "en": "Different recorded durations are insufficient evidence of an alternate cut.",
        "fr": "Des durées enregistrées différentes ne suffisent pas à prouver un montage alternatif.",
        "pt": "Durações registadas diferentes não bastam para provar uma montagem alternativa."
      }
    }
  },
  "scenario_a_man_escaped_1956": {
    "reflection": {
      "nb": "Hvordan kan begrenset synsvinkel, hverdagsgjenstander og usynlige lyder forme en tilskuers forståelse av et rom?",
      "en": "How can restricted viewpoint, everyday objects and unseen sounds shape a viewer's understanding of a room?",
      "fr": "Comment point de vue restreint, objets quotidiens et sons invisibles façonnent-ils la compréhension d’une pièce ?",
      "pt": "Como podem perspetiva restrita, objetos quotidianos e sons invisíveis moldar a compreensão de uma sala?"
    },
    "reference": {
      "nb": "Tegn en ufarlig scene der en person ordner bøker ved et bord. Bruk egne lydsignaler fra et annet rom, dokumenter gjenstandenes kontinuitet og behold en konsekvent utsnittsregel.",
      "en": "Storyboard a benign scene of someone arranging books at a table. Use original sounds from another room, document object continuity and maintain a consistent framing rule.",
      "fr": "Dessinez une scène anodine où une personne range des livres sur une table. Utilisez des sons originaux d’une autre pièce, documentez la continuité des objets et gardez une règle de cadrage cohérente.",
      "pt": "Desenhe uma cena inofensiva de alguém a organizar livros numa mesa. Use sons originais de outra sala, documente continuidade dos objetos e mantenha uma regra de enquadramento coerente."
    },
    "consequences": {
      "amanescaped-sound/alternative-a": {
        "nb": "Å vise hver lydkilde straks fjerner muligheten til å undersøke hvordan publikum forestiller seg rom utenfor bildet.",
        "en": "Showing every sound source immediately removes the opportunity to examine how viewers imagine offscreen space.",
        "fr": "Montrer immédiatement chaque source sonore supprime la possibilité d’étudier comment le public imagine le hors-champ.",
        "pt": "Mostrar imediatamente cada fonte sonora elimina a possibilidade de estudar como o público imagina o espaço fora de campo."
      },
      "amanescaped-sound/alternative-b": {
        "nb": "Kontinuerlig musikk kan maskere små lydforskjeller som gir romlig informasjon.",
        "en": "Continuous music may mask subtle sound differences that convey spatial information.",
        "fr": "Une musique continue peut masquer des différences sonores subtiles qui renseignent sur l’espace.",
        "pt": "Música contínua pode mascarar diferenças sonoras subtis que transmitem informação espacial."
      },
      "amanescaped-objects/alternative-b": {
        "nb": "Forklarende dialog kan gjøre taktile detaljer og små gester overflødige i fortellingen.",
        "en": "Expository dialogue can render tactile details and small gestures redundant in the narrative.",
        "fr": "Un dialogue explicatif peut rendre superflus détails tactiles et petits gestes dans le récit.",
        "pt": "Diálogo explicativo pode tornar redundantes detalhes táteis e pequenos gestos na narrativa."
      },
      "amanescaped-objects/alternative-a": {
        "nb": "Oppdiktede mål og spesifikasjoner gir falsk presisjon fremfor kildebelegg.",
        "en": "Invented dimensions and specifications create false precision rather than documentary evidence.",
        "fr": "Des dimensions et spécifications inventées donnent une fausse précision plutôt qu’une preuve documentaire.",
        "pt": "Dimensões e especificações inventadas criam falsa precisão em vez de prova documental."
      },
      "amanescaped-framing/alternative-a": {
        "nb": "Tilfeldige skifter i synsvinkel kan svekke den konsekvente romopplevelsen i en begrenset fortelling.",
        "en": "Random viewpoint changes can weaken the consistent spatial experience of a restricted narrative.",
        "fr": "Des changements aléatoires de point de vue peuvent affaiblir la cohérence spatiale d’un récit restreint.",
        "pt": "Mudanças aleatórias de perspetiva podem enfraquecer a experiência espacial coerente de uma narrativa restrita."
      },
      "amanescaped-framing/alternative-b": {
        "nb": "Dokumentert brennvidde gir ikke alene belegg for å identifisere kamerahuset.",
        "en": "A documented focal length is not sufficient evidence to identify the camera body.",
        "fr": "Une focale documentée ne suffit pas à identifier le boîtier de caméra.",
        "pt": "Uma distância focal documentada não basta para identificar o corpo da câmara."
      }
    }
  },
  "scenario_the_400_blows_1959": {
    "reflection": {
      "nb": "Hvordan kan personlig erindring, observerende gatefoto og en åpen avslutning skape et selvstendig ungdomsperspektiv?",
      "en": "How can personal memory, observational street photography and an open ending create an independent youthful viewpoint?",
      "fr": "Comment souvenir personnel, photographie de rue et fin ouverte créent-ils un point de vue autonome de la jeunesse ?",
      "pt": "Como podem memória pessoal, fotografia de rua e final aberto criar uma perspetiva juvenil autónoma?"
    },
    "reference": {
      "nb": "Skriv et fiktivt hverdagsminne fra ungdomstiden, tegn en trygg gåtur og sammenlign en avslutning i bevegelse med et holdt bilde. Marker hvor fiksjonen avviker fra minnet.",
      "en": "Write a fictional everyday memory of adolescence, storyboard a safe walk and compare a moving ending with a held image. Mark where fiction departs from memory.",
      "fr": "Écrivez un souvenir quotidien fictif de l’adolescence, dessinez une promenade sans danger et comparez une fin en mouvement à une image tenue. Marquez les écarts entre fiction et souvenir.",
      "pt": "Escreva uma memória quotidiana fictícia da adolescência, desenhe um passeio seguro e compare um final em movimento com uma imagem mantida. Marque diferenças entre ficção e memória."
    },
    "consequences": {
      "the400blows-youth/alternative-b": {
        "nb": "En ren morallære begrenser muligheten til å vise ungdommens egne erfaringer, tvil og valg.",
        "en": "A purely moral lesson limits the opportunity to show a young person's experiences, doubts and choices.",
        "fr": "Une simple leçon morale limite la possibilité de montrer expériences, doutes et choix du jeune personnage.",
        "pt": "Uma mera lição moral limita a possibilidade de mostrar experiências, dúvidas e escolhas do jovem."
      },
      "the400blows-youth/alternative-a": {
        "nb": "Selvbiografisk inspirasjon betyr ikke at hver scene er et bokstavelig minne fra filmskaperens liv.",
        "en": "Autobiographical inspiration does not mean every scene is a literal memory from the filmmaker's life.",
        "fr": "L’inspiration autobiographique ne signifie pas que chaque scène est un souvenir littéral du cinéaste.",
        "pt": "Inspiração autobiográfica não significa que cada cena seja uma memória literal do cineasta."
      },
      "the400blows-street/alternative-a": {
        "nb": "En stor studioforutsetning skjuler hvordan små team kan tilpasse observasjon og dekning til virkelige gater.",
        "en": "Assuming large studio infrastructure obscures how small crews can adapt observation and coverage to real streets.",
        "fr": "Supposer une grande infrastructure de studio masque comment une petite équipe adapte observation et couverture aux rues réelles.",
        "pt": "Presumir grande infraestrutura de estúdio oculta como equipas pequenas adaptam observação e cobertura a ruas reais."
      },
      "the400blows-street/alternative-b": {
        "nb": "Uten geografisk forståelse kan klipp miste forbindelsen mellom stedene og figurens bevegelse.",
        "en": "Without geographical understanding, edits may lose the connection between locations and character movement.",
        "fr": "Sans compréhension géographique, le montage peut perdre le lien entre lieux et déplacement du personnage.",
        "pt": "Sem compreensão geográfica, a montagem pode perder a ligação entre locais e deslocação da personagem."
      },
      "the400blows-ending/alternative-a": {
        "nb": "Forklarende titler kan lukke spørsmål som et holdt sluttbilde lar publikum tenke videre over.",
        "en": "Explanatory titles may close questions that a held final image leaves viewers to consider.",
        "fr": "Des titres explicatifs peuvent clore les questions qu’une image finale tenue laisse au public.",
        "pt": "Títulos explicativos podem encerrar questões que uma imagem final mantida deixa o público considerar."
      },
      "the400blows-ending/alternative-b": {
        "nb": "Å klippe bort før vendepunktet mister kontrasten mellom bevegelsens energi og sluttbildets varighet.",
        "en": "Cutting away before the turning point loses the contrast between movement energy and the duration of the final image.",
        "fr": "Couper avant le tournant fait perdre le contraste entre énergie du mouvement et durée de l’image finale.",
        "pt": "Cortar antes da viragem perde o contraste entre energia do movimento e duração da imagem final."
      }
    }
  },
  "scenario_breathless_1960": {
    "reflection": {
      "nb": "Hvordan kan mobil fotografering, bevisste hoppklipp og manus under utvikling påvirke en films rytme?",
      "en": "How can mobile cinematography, deliberate jump cuts and a developing script shape a film's rhythm?",
      "fr": "Comment caméra mobile, faux raccords délibérés et scénario en développement façonnent-ils le rythme d’un film ?",
      "pt": "Como podem fotografia móvel, cortes descontínuos deliberados e argumento em desenvolvimento moldar o ritmo de um filme?"
    },
    "reference": {
      "nb": "Tegn en original gatesamtale med et lite team. Sammenlign jevn klipping med en versjon som bevisst hopper over tid, og dater endringer i dialogen.",
      "en": "Storyboard an original street conversation for a small crew. Compare smooth editing with a version that deliberately skips time, and date dialogue revisions.",
      "fr": "Dessinez une conversation originale dans la rue pour une petite équipe. Comparez montage fluide et version aux ellipses délibérées, puis datez les révisions du dialogue.",
      "pt": "Desenhe uma conversa original na rua para uma equipa pequena. Compare montagem fluida com uma versão que omite tempo deliberadamente e date revisões do diálogo."
    },
    "consequences": {
      "breathless-street/alternative-a": {
        "nb": "Å gjenskape alle steder i studio ville endre de praktiske vilkårene for en lett, observerende gateproduksjon.",
        "en": "Rebuilding every location in a studio would change the practical conditions of lightweight observational street filming.",
        "fr": "Reconstruire tous les lieux en studio modifierait les conditions pratiques d’un tournage de rue léger et observateur.",
        "pt": "Reconstruir todos os locais em estúdio alteraria condições práticas de uma filmagem de rua leve e observacional."
      },
      "breathless-street/alternative-b": {
        "nb": "Identisk klassisk dekning av alle scener kan begrense muligheten til å reagere på stedets lys, bevegelse og rytme.",
        "en": "Identical classical coverage of every scene can limit responsiveness to location light, movement and rhythm.",
        "fr": "Une couverture classique identique pour chaque scène limite la réponse à la lumière, au mouvement et au rythme des lieux.",
        "pt": "Cobertura clássica idêntica em cada cena pode limitar resposta à luz, movimento e ritmo do local."
      },
      "breathless-cuts/alternative-a": {
        "nb": "Å skjule alle utelatelser med innklipp fjerner den synlige tidskomprimeringen som et bevisst hoppklipp kan gi.",
        "en": "Hiding every omission with inserts removes the visible compression of time that a deliberate jump cut can provide.",
        "fr": "Masquer chaque omission par un insert supprime la compression visible du temps qu’un faux raccord délibéré peut créer.",
        "pt": "Ocultar todas as omissões com inserções elimina a compressão visível do tempo que um corte descontínuo deliberado pode criar."
      },
      "breathless-cuts/alternative-b": {
        "nb": "Uten sammenligning er det vanskelig å vite om bruddet skaper ønsket rytme eller bare forvirrer.",
        "en": "Without comparison, it is difficult to know whether discontinuity creates the intended rhythm or simply confuses.",
        "fr": "Sans comparaison, il est difficile de savoir si la rupture crée le rythme voulu ou seulement de la confusion.",
        "pt": "Sem comparação, é difícil saber se a descontinuidade cria o ritmo pretendido ou apenas confusão."
      },
      "breathless-dialogue/alternative-b": {
        "nb": "Manglende revisjonsnotater gjør det vanskeligere å bevare sammenhengen mellom scener når dialogen endres.",
        "en": "Missing revision notes make it harder to preserve continuity between scenes as dialogue changes.",
        "fr": "L’absence de notes de révision complique la continuité entre scènes lorsque le dialogue change.",
        "pt": "Ausência de notas de revisão dificulta preservar continuidade entre cenas quando o diálogo muda."
      },
      "breathless-dialogue/alternative-a": {
        "nb": "Å anta fastlåste replikker før opptak skjuler det dokumenterte arbeidet med dialog under produksjonen.",
        "en": "Assuming fixed lines before filming obscures documented dialogue development during production.",
        "fr": "Supposer des répliques fixées avant tournage masque le travail documenté du dialogue pendant la production.",
        "pt": "Presumir falas fixas antes de filmar oculta o desenvolvimento documentado do diálogo durante a produção."
      }
    }
  },
  "scenario_hiroshima_mon_amour_1959": {
    "reflection": {
      "nb": "Hvordan kan fragmentert erindring, samarbeid mellom filmenheter og lydbruer skape forbindelser mellom personlig og historisk tid?",
      "en": "How can fragmented memory, collaboration between units and sound bridges connect personal and historical time?",
      "fr": "Comment mémoire fragmentée, collaboration entre équipes et ponts sonores relient-ils temps personnel et historique ?",
      "pt": "Como podem memória fragmentada, colaboração entre equipas e pontes sonoras ligar tempo pessoal e histórico?"
    },
    "reference": {
      "nb": "Lag en original, ufarlig erindringssekvens med to steder og dialog som fortsetter over bildebrudd. Merk fiktive minner, historiske kilder og fagkrediteringer separat.",
      "en": "Create an original benign memory sequence with two locations and dialogue continuing across image breaks. Label fictional memories, historical sources and craft credits separately.",
      "fr": "Créez une séquence de mémoire originale et anodine avec deux lieux et un dialogue traversant les ruptures d’images. Identifiez séparément souvenirs fictifs, sources historiques et crédits.",
      "pt": "Crie uma sequência de memória original e inofensiva com dois lugares e diálogo que continua sobre ruturas de imagem. Identifique separadamente memórias fictícias, fontes históricas e créditos."
    },
    "consequences": {
      "hiroshimamonamour-memory/alternative-a": {
        "nb": "Fiktiv dialog kan uttrykke en subjektiv erfaring, men er ikke selv et arkivvitnesbyrd.",
        "en": "Fictional dialogue may express subjective experience but is not itself archival testimony.",
        "fr": "Un dialogue fictif exprime une expérience subjective sans constituer un témoignage d’archive.",
        "pt": "Diálogo fictício pode expressar experiência subjetiva mas não constitui testemunho de arquivo."
      },
      "hiroshimamonamour-memory/alternative-b": {
        "nb": "Uten historisk kontekst kan sammenstillingen miste skillet mellom personlig erindring og dokumenterte hendelser.",
        "en": "Without historical context, juxtaposition may lose the distinction between personal recollection and documented events.",
        "fr": "Sans contexte historique, la juxtaposition peut perdre la distinction entre souvenir personnel et événements documentés.",
        "pt": "Sem contexto histórico, a justaposição pode perder a distinção entre recordação pessoal e acontecimentos documentados."
      },
      "hiroshimamonamour-teams/alternative-b": {
        "nb": "Manglende koordinering kan gjøre lys, komposisjon og klippeforbindelser uforenlige mellom filmenhetene.",
        "en": "Lack of coordination may make lighting, composition and editing connections inconsistent between units.",
        "fr": "Le manque de coordination peut rendre lumière, composition et raccords incohérents entre équipes.",
        "pt": "Falta de coordenação pode tornar luz, composição e ligações de montagem incoerentes entre equipas."
      },
      "hiroshimamonamour-teams/alternative-a": {
        "nb": "Én fotografkreditering skjuler det dokumenterte samarbeidet mellom de franske og japanske fagteamene.",
        "en": "A single cinematography credit obscures documented collaboration between French and Japanese craft teams.",
        "fr": "Un seul crédit de photographie masque la collaboration documentée des équipes françaises et japonaises.",
        "pt": "Um único crédito de fotografia oculta colaboração documentada entre equipas francesas e japonesas."
      },
      "hiroshimamonamour-rhythm/alternative-a": {
        "nb": "Å kreve at stemmen alltid forklarer bildet fjerner muligheten for kontrast og forskjøvet erindring.",
        "en": "Requiring voices always to explain images removes opportunities for contrast and displaced recollection.",
        "fr": "Exiger que la voix explique toujours l’image supprime les possibilités de contraste et de souvenir décalé.",
        "pt": "Exigir que a voz explique sempre a imagem elimina oportunidades de contraste e recordação deslocada."
      },
      "hiroshimamonamour-rhythm/alternative-b": {
        "nb": "En restaurert lydpresentasjon dokumenterer ikke i seg selv at musikken er komponert på nytt.",
        "en": "A restored sound presentation does not independently establish that music was newly composed.",
        "fr": "Une présentation sonore restaurée ne prouve pas à elle seule que la musique a été recomposée.",
        "pt": "Uma apresentação sonora restaurada não prova por si só que a música foi composta de novo."
      }
    }
  },
  "scenario_l_avventura_1960": {
    "reflection": {
      "nb": "Hvordan kan landskap og varighet flytte oppmerksomheten fra en gåte til relasjonene mellom figurene?",
      "en": "How can landscape and duration redirect attention from a mystery to character relationships?",
      "fr": "Comment paysage et durée déplacent-ils l’attention de l’énigme vers les relations entre personnages ?",
      "pt": "Como podem paisagem e duração deslocar a atenção do mistério para as relações entre personagens?"
    },
    "reference": {
      "nb": "Tegn to utsnitt av et fiktivt kystlandskap med ulike avstander mellom figurene. Sammenlign en rask og en langsom klippeversjon, og sett av reserve i en tenkt produksjonsplan.",
      "en": "Draw two views of a fictional coastal landscape with different distances between figures. Compare fast and slow edits and include contingency in a fictional production plan.",
      "fr": "Dessinez deux vues d’un littoral fictif avec des distances différentes entre personnages. Comparez montage rapide et lent et prévoyez une réserve dans un planning fictif.",
      "pt": "Desenhe duas vistas de uma costa fictícia com distâncias distintas entre figuras. Compare montagens rápida e lenta e preveja uma reserva num plano fictício."
    },
    "consequences": {
      "lavventura-space/alternative-b": {
        "nb": "Rent dekorativt landskap mister muligheten til å uttrykke avstand og isolasjon gjennom plasseringen av figurene.",
        "en": "Purely decorative landscape loses opportunities to express distance and isolation through figure placement.",
        "fr": "Un paysage purement décoratif perd la possibilité d’exprimer distance et isolement par la disposition des personnages.",
        "pt": "Uma paisagem meramente decorativa perde oportunidades de expressar distância e isolamento pela posição das figuras."
      },
      "lavventura-space/alternative-a": {
        "nb": "Forklarende nærbilder kan tydeliggjøre reaksjoner, men skjuler hvordan tomrom og terreng former relasjonene.",
        "en": "Explanatory close-ups can clarify reactions but obscure how empty space and terrain shape relationships.",
        "fr": "Des gros plans explicatifs clarifient les réactions mais masquent l’effet du vide et du terrain sur les relations.",
        "pt": "Grandes planos explicativos podem clarificar reações mas ocultam como vazio e terreno moldam relações."
      },
      "lavventura-finance/alternative-a": {
        "nb": "Uten økonomisk reserve kan et finansieringsavbrudd tvinge fram valg som skader kontinuiteten i planlagte scener.",
        "en": "Without contingency, a funding interruption may force choices that damage continuity across planned scenes.",
        "fr": "Sans réserve, une interruption de financement peut imposer des choix nuisant à la continuité des scènes prévues.",
        "pt": "Sem reserva, uma interrupção de financiamento pode impor escolhas que prejudiquem a continuidade das cenas planeadas."
      },
      "lavventura-finance/alternative-b": {
        "nb": "Oppdiktede kostnadstall gir falsk historisk presisjon; et tydelig merket øvingsbudsjett kan vise prioriteringene.",
        "en": "Invented costs create false historical precision; a clearly labeled exercise budget can demonstrate priorities.",
        "fr": "Des coûts inventés créent une fausse précision historique ; un budget d’exercice identifié peut illustrer les priorités.",
        "pt": "Custos inventados criam falsa precisão histórica; um orçamento de exercício identificado pode demonstrar prioridades."
      },
      "lavventura-duration/alternative-a": {
        "nb": "Stadige forklaringer holder oppmerksomheten fast på mysteriet og kan overskygge endringene mellom figurene.",
        "en": "Repeated explanations keep attention fixed on the mystery and may overshadow changing relationships.",
        "fr": "Des explications répétées fixent l’attention sur l’énigme et peuvent éclipser l’évolution des relations.",
        "pt": "Explicações repetidas fixam atenção no mistério e podem ofuscar mudanças nas relações."
      },
      "lavventura-duration/alternative-b": {
        "nb": "Å fjerne alle pauser og uavklarte gester gir mindre tid til å observere usikkerhet og avstand.",
        "en": "Removing all pauses and unresolved gestures gives viewers less time to observe uncertainty and distance.",
        "fr": "Supprimer pauses et gestes irrésolus laisse moins de temps pour observer incertitude et distance.",
        "pt": "Eliminar pausas e gestos irresolutos deixa menos tempo para observar incerteza e distância."
      }
    }
  },
  "scenario_jules_and_jim_1962": {
    "reflection": {
      "nb": "Hvordan kan fortellerstemme, tidsellipser og bevegelig fotografering forme en litterær adaptasjon?",
      "en": "How can narration, temporal ellipses and mobile cinematography shape a literary adaptation?",
      "fr": "Comment narration, ellipses temporelles et caméra mobile façonnent-elles une adaptation littéraire ?",
      "pt": "Como podem narração, elipses temporais e fotografia móvel moldar uma adaptação literária?"
    },
    "reference": {
      "nb": "Adaptér en egen kort tekst ved å velge tre vendepunkter. Tegn en trygg gruppebevegelse og prøv et originalt lydmotiv som binder to ulike tidsperioder sammen.",
      "en": "Adapt your own short text by selecting three turning points. Storyboard safe group movement and test an original sound motif linking two periods.",
      "fr": "Adaptez un texte personnel en sélectionnant trois tournants. Dessinez un mouvement collectif sans danger et testez un motif sonore original reliant deux périodes.",
      "pt": "Adapte um texto próprio selecionando três pontos de viragem. Desenhe movimento seguro de grupo e teste um motivo sonoro original ligando dois períodos."
    },
    "consequences": {
      "julesandjim-adapt/alternative-a": {
        "nb": "Lik spilletid for alle dager svekker muligheten til å framheve vendepunkter og komprimere intervaller.",
        "en": "Equal screen time for every day weakens opportunities to emphasize turning points and compress intervals.",
        "fr": "Un temps égal pour chaque jour limite la mise en valeur des tournants et la compression des intervalles.",
        "pt": "Tempo igual para cada dia reduz oportunidades de destacar viragens e comprimir intervalos."
      },
      "julesandjim-adapt/alternative-b": {
        "nb": "Utelatt litterær kreditering skjuler hva filmen bygger på og gjør adaptasjonsvalgene vanskeligere å undersøke.",
        "en": "Omitting literary credit obscures the film's source and makes adaptation choices harder to examine.",
        "fr": "Omettre le crédit littéraire masque la source du film et complique l’étude des choix d’adaptation.",
        "pt": "Omitir crédito literário oculta a fonte do filme e dificulta estudar escolhas de adaptação."
      },
      "julesandjim-movement/alternative-a": {
        "nb": "Isolerte portretter kan vise individuelle uttrykk, men mister gruppens felles rytme og kroppslige samspill.",
        "en": "Isolated portraits can show individual expression but lose shared rhythm and physical interaction.",
        "fr": "Des portraits isolés montrent les expressions individuelles mais perdent rythme commun et interaction corporelle.",
        "pt": "Retratos isolados podem mostrar expressão individual mas perdem ritmo comum e interação física."
      },
      "julesandjim-movement/alternative-b": {
        "nb": "Å tilskrive stilen bare klippingen skjuler hvordan kamerabevegelse og skuespill allerede former materialet før klipp.",
        "en": "Attributing style solely to editing obscures how camera movement and performance shape material before the edit.",
        "fr": "Attribuer le style au seul montage masque comment caméra et jeu façonnent le matériau avant montage.",
        "pt": "Atribuir estilo apenas à montagem oculta como movimento de câmara e atuação moldam material antes da montagem."
      },
      "julesandjim-score/alternative-b": {
        "nb": "En samlet kreditering skjuler forskjellen mellom komponistens musikalske struktur og klipperens organisering av bildene.",
        "en": "A combined credit obscures the distinction between the composer's musical structure and the editor's organization of images.",
        "fr": "Un crédit fusionné masque la distinction entre structure musicale du compositeur et organisation des images par le monteur.",
        "pt": "Um crédito combinado oculta a distinção entre estrutura musical do compositor e organização das imagens pelo montador."
      },
      "julesandjim-score/alternative-a": {
        "nb": "Musikk brukt bare til å skjule klipp mister muligheten til å kontrastere eller forbinde fortellingens ulike tidsperioder.",
        "en": "Music used only to hide cuts loses opportunities to contrast or connect different narrative periods.",
        "fr": "Une musique utilisée seulement pour masquer les raccords perd la possibilité de contraster ou relier les périodes du récit.",
        "pt": "Música usada apenas para ocultar cortes perde oportunidades de contrastar ou ligar períodos narrativos."
      }
    }
  },
  "scenario_persona_1966": {
    "reflection": {
      "nb": "Hvordan kan nærbilder, stillhet og bevisste brudd utfordre publikums opplevelse av identitet og filmens form?",
      "en": "How can close-ups, silence and deliberate ruptures challenge viewers' experience of identity and cinematic form?",
      "fr": "Comment gros plans, silence et ruptures délibérées interrogent-ils l’identité et la forme cinématographique ?",
      "pt": "Como podem grandes planos, silêncio e ruturas deliberadas questionar identidade e forma cinematográfica?"
    },
    "reference": {
      "nb": "Tegn to originale ansiktskomposisjoner med ulikt lys. Prøv en samtale med tale og lytting, og sammenlign et sammenhengende bildeløp med et tydelig markert formbrudd.",
      "en": "Draw two original facial compositions with contrasting light. Try a conversation with speech and listening, and compare continuous images with a clearly marked formal rupture.",
      "fr": "Dessinez deux compositions originales de visages aux lumières contrastées. Essayez une conversation avec parole et écoute, puis comparez continuité et rupture formelle clairement marquée.",
      "pt": "Desenhe duas composições originais de rostos com luz contrastante. Experimente conversa com fala e escuta e compare continuidade e rutura formal claramente marcada."
    },
    "consequences": {
      "persona-faces/alternative-a": {
        "nb": "Bare oversiktsbilder gir mindre rom for å studere små endringer i ansikt og blikk.",
        "en": "Only distant shots leave less room to examine subtle changes in faces and gaze.",
        "fr": "Des plans larges seuls laissent moins de place à l’étude des variations du visage et du regard.",
        "pt": "Apenas planos afastados deixam menos espaço para estudar pequenas mudanças no rosto e olhar."
      },
      "persona-faces/alternative-b": {
        "nb": "Bildets kontrast kan beskrives, men fastslår ikke alene historiske lysforhold eller eksponeringsmålinger.",
        "en": "Image contrast can be described but cannot independently establish historical lighting ratios or exposure measurements.",
        "fr": "Le contraste de l’image peut être décrit sans établir à lui seul les rapports d’éclairage ou mesures d’exposition historiques.",
        "pt": "O contraste da imagem pode ser descrito mas não estabelece por si só rácios de iluminação ou medições históricas de exposição."
      },
      "persona-performance/alternative-b": {
        "nb": "Ekstra forklaringer kan lukke flertydigheten som oppstår mellom tale, stillhet og lytting.",
        "en": "Extra explanations can close the ambiguity arising between speech, silence and listening.",
        "fr": "Des explications supplémentaires peuvent fermer l’ambiguïté née entre parole, silence et écoute.",
        "pt": "Explicações adicionais podem fechar a ambiguidade entre fala, silêncio e escuta."
      },
      "persona-performance/alternative-a": {
        "nb": "Identiske uttrykk fjerner kontrasten mellom de to framføringene og begrenser mulige tolkninger.",
        "en": "Identical expressions remove contrast between performances and limit possible interpretations.",
        "fr": "Des expressions identiques suppriment le contraste entre les jeux et limitent les interprétations possibles.",
        "pt": "Expressões idênticas eliminam contraste entre atuações e limitam interpretações possíveis."
      },
      "persona-rupture/alternative-a": {
        "nb": "Å jevne ut bruddene fjerner anledningen til å rette oppmerksomheten mot selve filmmediet.",
        "en": "Smoothing away ruptures removes opportunities to direct attention toward the film medium itself.",
        "fr": "Lisser les ruptures supprime la possibilité d’attirer l’attention sur le médium cinématographique lui-même.",
        "pt": "Suavizar ruturas elimina oportunidades de dirigir atenção para o próprio meio cinematográfico."
      },
      "persona-rupture/alternative-b": {
        "nb": "Et iscenesatt formbrudd kan være et fortellergrep; å kalle det en tilfeldig visningsfeil skjuler hensikten.",
        "en": "A staged formal rupture may be a narrative device; calling it accidental projection failure obscures its purpose.",
        "fr": "Une rupture formelle mise en scène peut être un procédé narratif ; la qualifier de panne accidentelle masque son intention.",
        "pt": "Uma rutura formal encenada pode ser recurso narrativo; chamá-la falha acidental de projeção oculta a intenção."
      }
    }
  },
  "scenario_8_1_2_1963": {
    "reflection": {
      "nb": "Hvordan kan tilbakevendende motiver, kostymer og musikk knytte sammen virkelighet, fantasi og subjektiv tid?",
      "en": "How can recurring motifs, costumes and music connect reality, fantasy and subjective time?",
      "fr": "Comment motifs récurrents, costumes et musique relient-ils réalité, fantasme et temps subjectif ?",
      "pt": "Como podem motivos recorrentes, figurinos e música ligar realidade, fantasia e tempo subjetivo?"
    },
    "reference": {
      "nb": "Lag et originalt bildemanus der en hverdagsgjenstand vender tilbake i et drømmebilde. Samordne silhuetter og arkitektur, og prøv et eget lydmotiv mot to forskjellige klipperytmer.",
      "en": "Create an original storyboard where an everyday object returns in a dream image. Coordinate silhouettes and architecture, and test an original sound motif against two editing rhythms.",
      "fr": "Créez un storyboard original où un objet quotidien revient dans une image de rêve. Coordonnez silhouettes et architecture et testez un motif sonore original sur deux rythmes de montage.",
      "pt": "Crie um storyboard original em que um objeto quotidiano regressa numa imagem de sonho. Coordene silhuetas e arquitetura e teste um motivo sonoro original com dois ritmos de montagem."
    },
    "consequences": {
      "812-dream/alternative-a": {
        "nb": "Faktatekster over alle drømmebilder kan begrense den frie forbindelsen mellom motiver og subjektive erfaringer.",
        "en": "Factual captions over every dream image can restrict associative links between motifs and subjective experiences.",
        "fr": "Des légendes factuelles sur chaque rêve peuvent limiter les associations entre motifs et expériences subjectives.",
        "pt": "Legendas factuais sobre cada sonho podem limitar associações entre motivos e experiências subjetivas."
      },
      "812-dream/alternative-b": {
        "nb": "Uten skift i subjektiv tid mister fortellingen muligheten til å la minner og fantasier avbryte nåtiden.",
        "en": "Without shifts in subjective time, the narrative loses opportunities for memories and fantasies to interrupt the present.",
        "fr": "Sans variations du temps subjectif, le récit perd la possibilité de laisser souvenirs et fantasmes interrompre le présent.",
        "pt": "Sem mudanças no tempo subjetivo, a narrativa perde oportunidades de memórias e fantasias interromperem o presente."
      },
      "812-design/alternative-a": {
        "nb": "Sene kostymevalg kan skape konflikter mellom silhuett, bakgrunn og planlagt lys som allerede er fotografert.",
        "en": "Late costume choices may create conflicts with silhouettes, backgrounds and planned lighting already photographed.",
        "fr": "Des choix tardifs de costumes peuvent créer des conflits avec silhouettes, fonds et lumière déjà filmés.",
        "pt": "Escolhas tardias de figurinos podem criar conflitos com silhuetas, fundos e iluminação já fotografados."
      },
      "812-design/alternative-b": {
        "nb": "Én kreditering skjuler hvordan foto, kostyme og scenografi sammen skaper filmens kontraster.",
        "en": "A single credit obscures how cinematography, costume and design jointly create the film's contrasts.",
        "fr": "Un seul crédit masque comment photographie, costumes et décors créent ensemble les contrastes du film.",
        "pt": "Um único crédito oculta como fotografia, figurinos e cenografia criam conjuntamente os contrastes do filme."
      },
      "812-music/alternative-b": {
        "nb": "Klipperen former bildevarigheten, mens komponisten utvikler musikalsk materiale; å blande rollene skjuler samspillet.",
        "en": "The editor shapes image duration while the composer develops musical material; conflating roles obscures their interaction.",
        "fr": "Le monteur façonne la durée des images tandis que le compositeur développe la musique ; confondre les rôles masque leur interaction.",
        "pt": "O montador molda duração da imagem enquanto o compositor desenvolve material musical; confundir funções oculta interação."
      },
      "812-music/alternative-a": {
        "nb": "Et uendret signal ved alle overganger kan svekke forskjellen mellom ulike fantasier, minner og nåtidsscener.",
        "en": "An unchanged cue at every transition can weaken distinctions among fantasies, memories and present scenes.",
        "fr": "Un signal inchangé à chaque transition peut atténuer les différences entre fantasmes, souvenirs et scènes présentes.",
        "pt": "Uma deixa inalterada em todas as transições pode enfraquecer diferenças entre fantasias, memórias e cenas presentes."
      }
    }
  },
  "scenario_contempt_1963": {
    "reflection": {
      "nb": "Hvordan påvirker kreative forhandlinger, arkitektonisk iscenesettelse og språkversjoner en films uttrykk?",
      "en": "How do creative negotiation, architectural staging and language versions affect a film's expression?",
      "fr": "Comment négociation créative, mise en scène architecturale et versions linguistiques influencent-elles l’expression d’un film ?",
      "pt": "Como afetam negociação criativa, encenação arquitetónica e versões linguísticas a expressão de um filme?"
    },
    "reference": {
      "nb": "Planlegg en fiktiv samtale i en leilighet med to adskilte rom. Vurder et tenkt produsentønske med samtykke og kunstnerisk begrunnelse, og registrer språkversjoner separat.",
      "en": "Plan a fictional conversation in an apartment with two distinct rooms. Evaluate a fictional producer request with consent and artistic reasoning, and record language versions separately.",
      "fr": "Planifiez une conversation fictive dans un appartement à deux pièces distinctes. Évaluez une demande fictive de producteur avec consentement et justification artistique, puis notez les versions linguistiques séparément.",
      "pt": "Planeie uma conversa fictícia num apartamento com duas salas distintas. Avalie um pedido fictício do produtor com consentimento e justificação artística e registe versões linguísticas separadamente."
    },
    "consequences": {
      "contempt-negotiation/alternative-a": {
        "nb": "Å akseptere alle ønsker uten diskusjon kan sette narrativ sammenheng, kunstneriske valg og deltakernes grenser til side.",
        "en": "Accepting every request without discussion may compromise narrative coherence, artistic choices and participants' boundaries.",
        "fr": "Accepter chaque demande sans discussion peut compromettre cohérence narrative, choix artistiques et limites des participants.",
        "pt": "Aceitar todos os pedidos sem discussão pode comprometer coerência narrativa, escolhas artísticas e limites dos participantes."
      },
      "contempt-negotiation/alternative-b": {
        "nb": "Oppdiktede kontraktsklausuler gjør en dokumentert produksjonskonflikt til en udokumentert juridisk påstand.",
        "en": "Invented contract clauses turn a documented production conflict into an unsupported legal claim.",
        "fr": "Des clauses contractuelles inventées transforment un conflit de production documenté en affirmation juridique sans preuve.",
        "pt": "Cláusulas contratuais inventadas transformam um conflito de produção documentado numa afirmação jurídica sem prova."
      },
      "contempt-apartment/alternative-b": {
        "nb": "Uten blikkretning og romlige forbindelser kan bevegelsene miste den relasjonelle betydningen arkitekturen gir dem.",
        "en": "Without eyelines and spatial links, movements may lose the relational meaning provided by architecture.",
        "fr": "Sans regards ni liens spatiaux, les déplacements peuvent perdre leur sens relationnel donné par l’architecture.",
        "pt": "Sem olhares e ligações espaciais, movimentos podem perder o sentido relacional dado pela arquitetura."
      },
      "contempt-apartment/alternative-a": {
        "nb": "Isolerte nærbilder kan vise reaksjoner, men skjuler avstand, terskler og plassering i det delte rommet.",
        "en": "Isolated close-ups can show reactions but obscure distance, thresholds and placement within the shared space.",
        "fr": "Des gros plans isolés montrent les réactions mais masquent distances, seuils et positions dans l’espace partagé.",
        "pt": "Grandes planos isolados podem mostrar reações mas ocultam distâncias, limiares e posições no espaço partilhado."
      },
      "contempt-language/alternative-a": {
        "nb": "Dubbing kan endre stemmer, timing og språklig samspill; alle utgaver er derfor ikke nødvendigvis lydmessig identiske.",
        "en": "Dubbing can change voices, timing and linguistic interaction; editions are not necessarily sonically identical.",
        "fr": "Le doublage peut modifier voix, rythme et interactions linguistiques ; les éditions ne sont donc pas nécessairement identiques au son.",
        "pt": "Dobragem pode mudar vozes, ritmo e interação linguística; as edições não são necessariamente idênticas no som."
      },
      "contempt-language/alternative-b": {
        "nb": "Tekstespråket viser en oversettelse for publikum, men fastslår ikke alene hvilket språk som ble brukt ved opptak.",
        "en": "Subtitle language indicates a translation for viewers but does not independently establish the language used during filming.",
        "fr": "La langue des sous-titres indique une traduction pour le public sans établir à elle seule la langue du tournage.",
        "pt": "A língua das legendas indica tradução para o público mas não estabelece por si só a língua usada nas filmagens."
      }
    }
  },
  "scenario_the_leopard_1963": {
    "reflection": {
      "nb": "Hvordan kan adaptasjon, kostymekontinuitet og versjonshistorie belyse en historisk fortellings perspektiv?",
      "en": "How can adaptation, costume continuity and edition history illuminate a historical narrative's perspective?",
      "fr": "Comment adaptation, continuité des costumes et histoire des versions éclairent-elles le point de vue d’un récit historique ?",
      "pt": "Como podem adaptação, continuidade de figurinos e história das versões esclarecer a perspetiva de uma narrativa histórica?"
    },
    "reference": {
      "nb": "Velg en egen prosascene med et historisk inspirert selskap. Merk adaptasjonsendringer, tegn en enkel kontinuitetsplan for lys og kostymer og før separate notater om filmutgaver.",
      "en": "Choose an original prose scene at a historically inspired gathering. Mark adaptation changes, draw a simple lighting and costume continuity plan and keep separate edition notes.",
      "fr": "Choisissez une scène de prose personnelle dans une réception d’inspiration historique. Marquez les adaptations, dessinez un plan de continuité lumière et costumes et notez séparément les éditions.",
      "pt": "Escolha uma cena em prosa própria num convívio de inspiração histórica. Marque adaptações, desenhe um plano de continuidade de luz e figurinos e registe edições separadamente."
    },
    "consequences": {
      "theleopard-adapt/alternative-b": {
        "nb": "Utelatt romankreditering skjuler det litterære grunnlaget og gjør det vanskeligere å identifisere filmens endringer.",
        "en": "Omitting the novel credit obscures the literary basis and makes the film's changes harder to identify.",
        "fr": "Omettre le crédit du roman masque la base littéraire et complique l’identification des modifications du film.",
        "pt": "Omitir crédito do romance oculta a base literária e dificulta identificar mudanças do filme."
      },
      "theleopard-adapt/alternative-a": {
        "nb": "Å presentere nye filmscener som litterære fakta forveksler adaptasjonens egne løsninger med kildeteksten.",
        "en": "Presenting invented film scenes as literary facts confuses adaptation choices with the source text.",
        "fr": "Présenter les scènes inventées comme des faits littéraires confond choix d’adaptation et texte source.",
        "pt": "Apresentar cenas inventadas como factos literários confunde escolhas de adaptação e texto fonte."
      },
      "theleopard-ball/alternative-a": {
        "nb": "Ubegrunnede kostymeskift mellom sammenhengende tagninger kan skape synlige brudd i samme selskapsscene.",
        "en": "Unmotivated costume changes between matching takes can create visible discontinuities within one gathering scene.",
        "fr": "Des changements de costumes non motivés entre prises raccordées peuvent créer des ruptures visibles dans la même réception.",
        "pt": "Mudanças de figurino sem motivação entre tomadas correspondentes podem criar descontinuidades visíveis na mesma cena."
      },
      "theleopard-ball/alternative-b": {
        "nb": "En urealistisk kort plan gir ikke rom for koordinering av ensemble, lys og kontinuitet på tvers av tagninger.",
        "en": "An unrealistically short schedule leaves no room to coordinate ensemble, lighting and continuity across takes.",
        "fr": "Un planning irréaliste ne laisse pas de marge pour coordonner ensemble, lumière et continuité entre prises.",
        "pt": "Um horário irrealisticamente curto não deixa espaço para coordenar elenco, luz e continuidade entre tomadas."
      },
      "theleopard-versions/alternative-a": {
        "nb": "Å tilskrive den amerikanske versjonen restaureringen blander historiske distribusjonsvalg med senere bevaringsarbeid.",
        "en": "Attributing the American version to restoration confuses historical distribution choices with later preservation work.",
        "fr": "Attribuer la version américaine à la restauration confond choix historiques de distribution et conservation ultérieure.",
        "pt": "Atribuir a versão americana ao restauro confunde escolhas históricas de distribuição com preservação posterior."
      },
      "theleopard-versions/alternative-b": {
        "nb": "Spilletid alene viser ikke hvilke scener som mangler; det krever sammenligning av faktisk innhold og utgaveopplysninger.",
        "en": "Runtime alone cannot identify missing scenes; actual content and edition information must be compared.",
        "fr": "La durée seule n’identifie pas les scènes manquantes ; il faut comparer contenu réel et données d’édition.",
        "pt": "Duração por si só não identifica cenas em falta; é necessário comparar conteúdo real e dados das edições."
      }
    }
  },
  "scenario_last_year_at_marienbad_1961": {
    "reflection": {
      "nb": "Hvordan kan en integrert bilde- og lydplan, gjentatt arkitektur og usikker tidsrekkefølge påvirke publikums forståelse av minner?",
      "en": "How can an integrated image-sound plan, recurring architecture and uncertain chronology affect viewers' understanding of memory?",
      "fr": "Comment plan image-son intégré, architecture récurrente et chronologie incertaine influencent-ils la compréhension du souvenir ?",
      "pt": "Como podem plano integrado de imagem e som, arquitetura recorrente e cronologia incerta influenciar a compreensão da memória?"
    },
    "reference": {
      "nb": "Tegn tre varianter av en vandring gjennom en fiktiv korridor med replikk- og lydsignaler. Varier utsnitt og rekkefølge uten å erklære én versjon som historisk fasit.",
      "en": "Draw three variants of a walk through a fictional corridor with dialogue and sound cues. Vary framing and order without declaring one version historically definitive.",
      "fr": "Dessinez trois variantes d’une promenade dans un couloir fictif avec répliques et repères sonores. Variez cadrage et ordre sans déclarer une version historiquement définitive.",
      "pt": "Desenhe três variantes de um passeio num corredor fictício com falas e deixas sonoras. Varie enquadramento e ordem sem declarar uma versão historicamente definitiva."
    },
    "consequences": {
      "lastyearatmarienbad-decoupage/alternative-a": {
        "nb": "Å utsette lydvalg til distribusjon fjerner muligheten til å planlegge samspillet mellom stemme og bilde allerede i manus.",
        "en": "Postponing sound decisions until distribution removes opportunities to plan voice-image interaction during writing.",
        "fr": "Reporter les choix sonores à la distribution supprime la possibilité de prévoir les rapports voix-image dès l’écriture.",
        "pt": "Adiar escolhas sonoras até à distribuição elimina oportunidades de planear interação voz-imagem durante escrita."
      },
      "lastyearatmarienbad-decoupage/alternative-b": {
        "nb": "En rent dialogbasert beskrivelse skjuler det dokumenterte arbeidet med utsnitt, lyder og bilde-for-bilde-struktur.",
        "en": "A dialogue-only description obscures documented work on framing, sound and shot-by-shot structure.",
        "fr": "Une description limitée aux dialogues masque le travail documenté sur cadrages, sons et découpage.",
        "pt": "Uma descrição limitada ao diálogo oculta o trabalho documentado de enquadramento, som e découpage."
      },
      "lastyearatmarienbad-architecture/alternative-a": {
        "nb": "Forklarende kart i hvert bilde kan oppløse den romlige tvetydigheten som gjentatte korridorer etablerer.",
        "en": "Explanatory maps in every shot can dissolve spatial ambiguity established by recurring corridors.",
        "fr": "Des cartes explicatives dans chaque plan peuvent dissoudre l’ambiguïté spatiale créée par les couloirs récurrents.",
        "pt": "Mapas explicativos em cada plano podem dissolver ambiguidade espacial criada por corredores recorrentes."
      },
      "lastyearatmarienbad-architecture/alternative-b": {
        "nb": "Uten gjentatte rommotiver mister publikum holdepunkter for å sammenligne små endringer mellom sekvensene.",
        "en": "Without recurring spatial motifs, viewers lose reference points for comparing subtle changes between sequences.",
        "fr": "Sans motifs spatiaux récurrents, le public perd des repères pour comparer les changements subtils entre séquences.",
        "pt": "Sem motivos espaciais recorrentes, o público perde referências para comparar mudanças subtis entre sequências."
      },
      "lastyearatmarienbad-memory/alternative-b": {
        "nb": "En entydig kronologi kan gjøre hendelsene enklere å ordne, men fjerner det åpne forholdet mellom forestilling og erindring.",
        "en": "A definitive chronology can simplify event order but removes the open relationship between imagination and recollection.",
        "fr": "Une chronologie définitive simplifie l’ordre des événements mais supprime le rapport ouvert entre imagination et souvenir.",
        "pt": "Uma cronologia definitiva pode simplificar ordem dos acontecimentos mas elimina a relação aberta entre imaginação e recordação."
      },
      "lastyearatmarienbad-memory/alternative-a": {
        "nb": "En fiktiv erindring blir ikke dokumentarisk bevis bare fordi den gjentas eller framstilles overbevisende.",
        "en": "A fictional recollection does not become documentary evidence merely because it is repeated or presented convincingly.",
        "fr": "Un souvenir fictif ne devient pas une preuve documentaire parce qu’il est répété ou présenté avec conviction.",
        "pt": "Uma recordação fictícia não se torna prova documental apenas por ser repetida ou apresentada convincentemente."
      }
    }
  },
  "scenario_the_umbrellas_of_cherbourg_1964": {
    "reflection": {
      "nb": "Hvordan kan sunget dialog, fargepalett og visuell kontinuitet knytte karakterenes relasjoner til skiftende rom?",
      "en": "How can sung dialogue, color palette and visual continuity connect character relationships to changing spaces?",
      "fr": "Comment dialogue chanté, palette chromatique et continuité visuelle relient-ils les relations des personnages aux espaces changeants ?",
      "pt": "Como podem diálogo cantado, paleta cromática e continuidade visual ligar relações das personagens a espaços variáveis?"
    },
    "reference": {
      "nb": "Skriv en kort original sunget samtale med tydelig tidsplan. Tegn to rompaletter og samordne kostymer, bakgrunn og figurbevegelse; noter restaureringshistorie separat fra produksjon.",
      "en": "Write a short original sung conversation with clear timing. Draw two room palettes and coordinate costume, background and character movement; record restoration history separately from production.",
      "fr": "Écrivez une courte conversation chantée originale avec durée précise. Dessinez deux palettes de pièces et coordonnez costumes, fonds et mouvements ; notez la restauration séparément de la production.",
      "pt": "Escreva uma conversa cantada original breve com duração definida. Desenhe duas paletas de salas e coordene figurinos, fundo e movimento; registe restauro separadamente da produção."
    },
    "consequences": {
      "theumbrellasofcherbourg-singing/alternative-a": {
        "nb": "Å behandle sangen som løs bakgrunnsmusikk skjuler at den bærer selve dialogens informasjon og rytme.",
        "en": "Treating song as detachable background music obscures that it carries the dialogue's information and rhythm.",
        "fr": "Traiter le chant comme musique de fond détachable masque qu’il porte information et rythme du dialogue.",
        "pt": "Tratar canto como música de fundo destacável oculta que transporta informação e ritmo do diálogo."
      },
      "theumbrellasofcherbourg-singing/alternative-b": {
        "nb": "Uten kjent dialogvarighet blir det vanskelig å samordne gester, forflytning og musikalske fraser under prøvene.",
        "en": "Without known dialogue duration, coordinating gestures, movement and musical phrases during rehearsal becomes difficult.",
        "fr": "Sans durée connue du dialogue, coordonner gestes, déplacements et phrases musicales aux répétitions devient difficile.",
        "pt": "Sem duração conhecida do diálogo, coordenar gestos, deslocação e frases musicais durante ensaios torna-se difícil."
      },
      "theumbrellasofcherbourg-colour/alternative-b": {
        "nb": "Å se bort fra fargens fortellerfunksjon skjuler forbindelser mellom figurer, omgivelser og skiftende følelsesmessige situasjoner.",
        "en": "Ignoring color's narrative function obscures links among characters, settings and changing emotional situations.",
        "fr": "Ignorer la fonction narrative de la couleur masque les liens entre personnages, décors et situations émotionnelles changeantes.",
        "pt": "Ignorar função narrativa da cor oculta ligações entre personagens, cenários e situações emocionais variáveis."
      },
      "theumbrellasofcherbourg-colour/alternative-a": {
        "nb": "Uavhengige fargevalg i hver avdeling kan gi utilsiktede konflikter mellom kostymer og rommenes visuelle mønstre.",
        "en": "Independent color choices in each department may create unintended conflicts between costumes and spatial patterns.",
        "fr": "Des choix chromatiques indépendants peuvent créer des conflits involontaires entre costumes et motifs spatiaux.",
        "pt": "Escolhas cromáticas independentes podem criar conflitos involuntários entre figurinos e padrões espaciais."
      },
      "theumbrellasofcherbourg-restoration/alternative-a": {
        "nb": "En restaurert fargebalanse kan analyseres visuelt, men fastslår ikke alene hvordan scenen opprinnelig ble belyst.",
        "en": "Restored color balance can be analyzed visually but cannot independently establish original scene lighting.",
        "fr": "L’équilibre chromatique restauré peut être analysé visuellement sans établir à lui seul l’éclairage original.",
        "pt": "Equilíbrio cromático restaurado pode ser analisado visualmente mas não estabelece por si só iluminação original."
      },
      "theumbrellasofcherbourg-restoration/alternative-b": {
        "nb": "Digital restaurering er en senere behandling av bevart materiale og må skilles fra den opprinnelige innspillingen.",
        "en": "Digital restoration is later treatment of surviving materials and must be distinguished from the original shoot.",
        "fr": "La restauration numérique est un traitement ultérieur des matériaux conservés, distinct du tournage original.",
        "pt": "Restauro digital é tratamento posterior de materiais preservados e deve distinguir-se da filmagem original."
      }
    }
  },
  "scenario_dr_strangelove_1964": {
    "reflection": {
      "nb": "Hvordan kan satirisk dialog, rommets hierarki og ulike rolleframføringer synliggjøre institusjonelle motsetninger?",
      "en": "How can satirical dialogue, spatial hierarchy and contrasting performances expose institutional contradictions?",
      "fr": "Comment dialogue satirique, hiérarchie spatiale et jeux contrastés révèlent-ils les contradictions institutionnelles ?",
      "pt": "Como podem diálogo satírico, hierarquia espacial e atuações contrastantes revelar contradições institucionais?"
    },
    "reference": {
      "nb": "Lag en fiktiv komitésamtale om en ufarlig kontorbeslutning. Tegn bordplasseringer og prøv ulike stemmer og gester; skill research fra oppdiktet dialog.",
      "en": "Create a fictional committee conversation about a harmless office decision. Draw seating arrangements and try different voices and gestures; distinguish research from invented dialogue.",
      "fr": "Créez une conversation fictive de comité sur une décision administrative anodine. Dessinez les places et essayez différentes voix et gestes ; distinguez recherche et dialogue inventé.",
      "pt": "Crie uma conversa fictícia de comité sobre uma decisão administrativa inofensiva. Desenhe lugares e experimente vozes e gestos diferentes; distinga investigação e diálogo inventado."
    },
    "consequences": {
      "drstrangelove-satire/alternative-b": {
        "nb": "Uten historisk kontekst blir det vanskeligere å forstå hvilke institusjonelle forestillinger satiren utfordrer.",
        "en": "Without historical context, it becomes harder to understand which institutional assumptions the satire challenges.",
        "fr": "Sans contexte historique, il devient difficile de comprendre quelles idées institutionnelles la satire conteste.",
        "pt": "Sem contexto histórico, torna-se difícil compreender que pressupostos institucionais a sátira questiona."
      },
      "drstrangelove-satire/alternative-a": {
        "nb": "Oppdiktede komiske replikker er fortolkning, ikke dokumenterte utsagn fra historiske personer.",
        "en": "Invented comic lines are interpretation, not documented statements by historical people.",
        "fr": "Les répliques comiques inventées relèvent de l’interprétation, non de propos historiques documentés.",
        "pt": "Falas cómicas inventadas são interpretação, não declarações históricas documentadas."
      },
      "drstrangelove-room/alternative-a": {
        "nb": "Scenografiens uttrykksfulle geometri dokumenterer ikke utformingen av en virkelig institusjon.",
        "en": "The set's expressive geometry does not document the layout of a real institution.",
        "fr": "La géométrie expressive du décor ne documente pas l’agencement d’une institution réelle.",
        "pt": "A geometria expressiva do cenário não documenta a configuração de uma instituição real."
      },
      "drstrangelove-room/alternative-b": {
        "nb": "Uten bevisst plassering av figurene kan komposisjonen miste kontrasten mellom autoritet og underordning.",
        "en": "Without deliberate performer placement, composition may lose contrasts between authority and subordination.",
        "fr": "Sans placement réfléchi des interprètes, la composition peut perdre les contrastes entre autorité et subordination.",
        "pt": "Sem posicionamento deliberado dos intérpretes, a composição pode perder contrastes entre autoridade e subordinação."
      },
      "drstrangelove-roles/alternative-a": {
        "nb": "Identisk framføring svekker forskjellene i rytme og holdning som gjør rollene gjenkjennelige.",
        "en": "Identical performances weaken differences in rhythm and bearing that distinguish roles.",
        "fr": "Un jeu identique atténue les différences de rythme et d’attitude qui distinguent les rôles.",
        "pt": "Atuações idênticas enfraquecem diferenças de ritmo e postura que distinguem papéis."
      },
      "drstrangelove-roles/alternative-b": {
        "nb": "Å forveksle skuespillerarbeid med manusforfatterskap skjuler de dokumenterte skrivebidragene.",
        "en": "Conflating acting with screenwriting obscures documented writing contributions.",
        "fr": "Confondre jeu et écriture scénaristique masque les contributions documentées à l’écriture.",
        "pt": "Confundir atuação e autoria do argumento oculta contributos documentados de escrita."
      }
    }
  },
  "scenario_daisies_1966": {
    "reflection": {
      "nb": "Hvordan kan fargebrudd, improvisasjon og kollasj skape rytme og utfordre konvensjonell fortellerform?",
      "en": "How can color ruptures, improvisation and collage create rhythm and challenge conventional narrative form?",
      "fr": "Comment ruptures chromatiques, improvisation et collage créent-ils du rythme et contestent-ils la narration conventionnelle ?",
      "pt": "Como podem ruturas cromáticas, improvisação e colagem criar ritmo e desafiar a narrativa convencional?"
    },
    "reference": {
      "nb": "Lag en original papirkollasj med tre fargevarianter av samme gest. Prøv to improviserte versjoner og før separate notater om manus, klipp og utgivelseshistorie.",
      "en": "Make an original paper collage with three color variants of one gesture. Try two improvised versions and keep separate notes on script, editing and release history.",
      "fr": "Créez un collage original sur papier avec trois variantes chromatiques d’un geste. Essayez deux improvisations et notez séparément scénario, montage et histoire de sortie.",
      "pt": "Crie uma colagem original em papel com três variantes cromáticas de um gesto. Experimente duas improvisações e registe separadamente argumento, montagem e história de estreia."
    },
    "consequences": {
      "daisies-collage/alternative-a": {
        "nb": "Ensrettet naturfarge kan fjerne tilsiktede brudd som fungerer som rytmiske eller visuelle tegn.",
        "en": "Uniform natural color can erase deliberate ruptures that function as rhythmic or visual signs.",
        "fr": "Une couleur naturelle uniforme peut effacer les ruptures voulues servant de signes rythmiques ou visuels.",
        "pt": "Cor natural uniforme pode apagar ruturas deliberadas que funcionam como sinais rítmicos ou visuais."
      },
      "daisies-collage/alternative-b": {
        "nb": "Et synlig fargeskift gir ikke alene grunnlag for å fastslå den historiske laboratorieprosessen.",
        "en": "A visible color shift alone cannot establish the historical laboratory process.",
        "fr": "Un changement chromatique visible ne suffit pas à établir le procédé historique de laboratoire.",
        "pt": "Uma mudança cromática visível não basta para estabelecer o processo histórico de laboratório."
      },
      "daisies-improv/alternative-a": {
        "nb": "Et antatt fast manus skjuler rommet for dokumentert improvisasjon og endring under opptak.",
        "en": "Assuming a fixed script obscures documented opportunities for improvisation and change during filming.",
        "fr": "Supposer un scénario fixe masque les possibilités documentées d’improvisation et de changement au tournage.",
        "pt": "Presumir um argumento fixo oculta possibilidades documentadas de improvisação e mudança durante filmagens."
      },
      "daisies-improv/alternative-b": {
        "nb": "Å forkaste alle senere variasjoner hindrer sammenligning av gester og rytmer i klipperommet.",
        "en": "Discarding later variations prevents comparison of gestures and rhythms in editing.",
        "fr": "Écarter les variations ultérieures empêche de comparer gestes et rythmes au montage.",
        "pt": "Descartar variações posteriores impede comparar gestos e ritmos na montagem."
      },
      "daisies-censor/alternative-b": {
        "nb": "En presis sensurpåstand uten dokumentasjon skaper en falsk forklaring på filmens utgivelseshistorie.",
        "en": "A precise censorship claim without evidence creates a false explanation of the film's release history.",
        "fr": "Une affirmation précise de censure sans preuve crée une fausse explication de l’histoire de sortie.",
        "pt": "Uma afirmação precisa de censura sem prova cria uma explicação falsa da história de estreia."
      },
      "daisies-censor/alternative-a": {
        "nb": "En innvending mot filmen betyr ikke nødvendigvis at et bestemt bilde ble endret eller fjernet.",
        "en": "An objection to the film does not necessarily mean a particular shot was altered or removed.",
        "fr": "Une objection au film ne signifie pas nécessairement qu’un plan précis a été modifié ou supprimé.",
        "pt": "Uma objeção ao filme não significa necessariamente que um plano foi alterado ou removido."
      }
    }
  },
  "scenario_the_battle_of_algiers_1966": {
    "reflection": {
      "nb": "Hvordan former dokumentarlignende bilder, samarbeidskreditering og lyd publikums tolkning av historisk fiksjon?",
      "en": "How do documentary-like images, collaborative credits and sound shape interpretation of historical fiction?",
      "fr": "Comment images d’apparence documentaire, crédits collectifs et son façonnent-ils l’interprétation d’une fiction historique ?",
      "pt": "Como moldam imagens de aparência documental, créditos coletivos e som a interpretação de ficção histórica?"
    },
    "reference": {
      "nb": "Lag et kort, ufarlig fiktivt byportrett med tydelig merkede iscenesatte bilder. Sammenlign to originale lydplaner og skill produksjonsbidrag fra historiske kilder.",
      "en": "Create a brief benign fictional city portrait with clearly labeled staged images. Compare two original sound plans and distinguish production contributions from historical sources.",
      "fr": "Créez un bref portrait urbain fictif anodin avec images mises en scène clairement identifiées. Comparez deux plans sonores originaux et distinguez contributions et sources historiques.",
      "pt": "Crie um breve retrato urbano fictício inofensivo com imagens encenadas identificadas. Compare dois planos sonoros originais e distinga contributos de produção e fontes históricas."
    },
    "consequences": {
      "thebattleofalgiers-evidence/alternative-a": {
        "nb": "En nyhetsfilmlignende komposisjon kan gi autentisitetsfølelse, men dokumenterer ikke at materialet er samtidige arkivopptak.",
        "en": "Newsreel-like composition can suggest authenticity but does not establish that footage is contemporary archival material.",
        "fr": "Une composition évoquant les actualités peut suggérer l’authenticité sans prouver que les images sont des archives contemporaines.",
        "pt": "Composição semelhante a atualidades pode sugerir autenticidade mas não comprova que imagens são arquivo contemporâneo."
      },
      "thebattleofalgiers-evidence/alternative-b": {
        "nb": "Kornstruktur er en visuell egenskap, ikke bevis for bildenes opphav eller historiske sannhet.",
        "en": "Grain is a visual property, not evidence of footage provenance or historical truth.",
        "fr": "Le grain est une propriété visuelle, non une preuve de provenance ou de vérité historique.",
        "pt": "O grão é uma propriedade visual, não prova de proveniência ou verdade histórica."
      },
      "thebattleofalgiers-collaboration/alternative-b": {
        "nb": "Deltakernes erfaring gir viktige perspektiver, men erstatter ikke uavhengig kontroll av historiske påstander.",
        "en": "Participants' experience offers important perspectives but does not replace independent corroboration of historical claims.",
        "fr": "L’expérience des participants apporte des perspectives importantes sans remplacer la vérification indépendante des affirmations historiques.",
        "pt": "Experiência dos participantes oferece perspetivas importantes mas não substitui confirmação independente de afirmações históricas."
      },
      "thebattleofalgiers-collaboration/alternative-a": {
        "nb": "Én regissørkreditering skjuler dokumenterte algeriske og italienske bidrag til filmens utforming.",
        "en": "Crediting only the director obscures documented Algerian and Italian contributions to the film's form.",
        "fr": "Créditer seulement le réalisateur masque les contributions algériennes et italiennes documentées à la forme du film.",
        "pt": "Creditar apenas o realizador oculta contributos argelinos e italianos documentados para a forma do filme."
      },
      "thebattleofalgiers-sound/alternative-a": {
        "nb": "Musikalske signaler kan styre følelsesmessig tolkning, men er ikke nøytrale bevis for hendelser.",
        "en": "Musical cues can guide emotional interpretation but are not neutral evidence of events.",
        "fr": "Les signaux musicaux orientent l’interprétation émotionnelle sans constituer des preuves neutres des événements.",
        "pt": "Deixas musicais podem orientar interpretação emocional mas não são provas neutras dos acontecimentos."
      },
      "thebattleofalgiers-sound/alternative-b": {
        "nb": "Å blande filmmusikk og miljølyd skjuler hvordan lydsporet både skaper rom og kommenterer bilder.",
        "en": "Conflating score and ambience obscures how sound both creates space and comments on images.",
        "fr": "Confondre musique et ambiance masque comment le son construit l’espace et commente les images.",
        "pt": "Confundir música e ambiente oculta como o som cria espaço e comenta imagens."
      }
    }
  },
  "scenario_black_girl_1966": {
    "reflection": {
      "nb": "Hvordan kan indre stemme, klær og produksjonsvilkår uttrykke en figurs perspektiv og samtidig synliggjøre samarbeid?",
      "en": "How can interior voice, clothing and production conditions express a character's perspective while revealing collaboration?",
      "fr": "Comment voix intérieure, vêtements et conditions de production expriment-ils le point de vue d’un personnage tout en révélant la collaboration ?",
      "pt": "Como podem voz interior, vestuário e condições de produção expressar a perspetiva de uma personagem e revelar colaboração?"
    },
    "reference": {
      "nb": "Skriv en original indre monolog om et hverdagsvalg. Planlegg stemmearbeid og klær med tydelige krediteringer og et fiktivt ressursbudsjett.",
      "en": "Write an original interior monologue about an everyday choice. Plan voice work and clothing with clear credits and a fictional resource budget.",
      "fr": "Écrivez un monologue intérieur original sur un choix quotidien. Planifiez voix et vêtements avec crédits clairs et budget fictif.",
      "pt": "Escreva um monólogo interior original sobre uma escolha quotidiana. Planeie voz e vestuário com créditos claros e orçamento fictício."
    },
    "consequences": {
      "blackgirl-voice/alternative-a": {
        "nb": "Å likestille den dubbede stemmen med skuespillerens egen opptaksstemme gjør stemmeskuespillerens bidrag usynlig.",
        "en": "Equating a dubbed voice with the screen performer's recorded voice erases the voice performer's contribution.",
        "fr": "Assimiler une voix doublée à celle enregistrée de l’interprète à l’écran efface le travail de la voix.",
        "pt": "Equiparar voz dobrada à voz gravada da intérprete no ecrã apaga o contributo da intérprete vocal."
      },
      "blackgirl-voice/alternative-b": {
        "nb": "Forklarende titler kan formidle informasjon, men fjerner den personlige rytmen og intimiteten i den indre stemmen.",
        "en": "Explanatory titles convey information but remove the personal rhythm and intimacy of interior voice.",
        "fr": "Des titres explicatifs transmettent des informations mais retirent rythme personnel et intimité de la voix intérieure.",
        "pt": "Títulos explicativos transmitem informação mas retiram ritmo pessoal e intimidade da voz interior."
      },
      "blackgirl-wardrobe/alternative-a": {
        "nb": "En antatt studiogarderobe skjuler dokumenterte personlige bidrag til klærnes utforming og bruk.",
        "en": "Assuming a studio wardrobe obscures documented personal contributions to clothing design and use.",
        "fr": "Supposer une garde-robe de studio masque les contributions personnelles documentées aux vêtements et à leur usage.",
        "pt": "Presumir guarda-roupa de estúdio oculta contributos pessoais documentados para vestuário e utilização."
      },
      "blackgirl-wardrobe/alternative-b": {
        "nb": "Å utelate utøverens materielle bidrag reduserer krediteringen til det som er synlig i skuespillet alene.",
        "en": "Omitting the performer's material contribution limits recognition to what is visible in acting alone.",
        "fr": "Omettre l’apport matériel de l’interprète limite la reconnaissance au seul jeu visible.",
        "pt": "Omitir o contributo material da intérprete limita o reconhecimento à atuação visível."
      },
      "blackgirl-funding/alternative-b": {
        "nb": "Spilletid gir ikke nok informasjon til å beregne et historisk produksjonsbudsjett.",
        "en": "Runtime does not provide enough information to calculate a historical production budget.",
        "fr": "La durée ne fournit pas assez d’informations pour calculer un budget historique de production.",
        "pt": "Duração não fornece informação suficiente para calcular um orçamento histórico de produção."
      },
      "blackgirl-funding/alternative-a": {
        "nb": "Å anta lik ressurstilgang skjuler hvordan finansiering og infrastruktur kan begrense produksjonsvalg.",
        "en": "Assuming equal resource access obscures how financing and infrastructure can constrain production choices.",
        "fr": "Supposer un accès égal aux ressources masque comment financement et infrastructures limitent les choix de production.",
        "pt": "Presumir acesso igual a recursos oculta como financiamento e infraestrutura podem limitar escolhas de produção."
      }
    }
  },
  "scenario_bonnie_and_clyde_1967": {
    "reflection": {
      "nb": "Hvordan kan manusutvikling, tidsriktig miljø og toneskifter påvirke publikums oppfatning av en fiktiv fortelling?",
      "en": "How can script development, period settings and tonal shifts influence viewers' interpretation of a fictional narrative?",
      "fr": "Comment développement du scénario, décors d’époque et changements de ton influencent-ils l’interprétation d’un récit fictif ?",
      "pt": "Como podem desenvolvimento do argumento, ambientes de época e mudanças de tom influenciar a interpretação de uma narrativa fictícia?"
    },
    "reference": {
      "nb": "Skriv to versjoner av en ufarlig samtale i et historisk inspirert kafémiljø. Merk manusbidrag, tidsdetaljer og overgangen mellom humor og alvor.",
      "en": "Write two versions of a benign conversation in a period-inspired café. Mark writing contributions, period details and transitions between humor and seriousness.",
      "fr": "Écrivez deux versions d’une conversation anodine dans un café d’inspiration historique. Notez contributions au scénario, détails d’époque et passages entre humour et gravité.",
      "pt": "Escreva duas versões de uma conversa inofensiva num café de inspiração histórica. Marque contributos de escrita, detalhes de época e transições entre humor e seriedade."
    },
    "consequences": {
      "bonnieandclyde-development/alternative-a": {
        "nb": "Å tilskrive alle revisjoner hovedrolleinnehaveren skjuler forskjellen mellom produsentens innflytelse og manusarbeidet.",
        "en": "Assigning all revisions to the lead performer obscures the distinction between producer influence and screenwriting.",
        "fr": "Attribuer toutes les révisions à l’interprète principal masque la différence entre influence du producteur et écriture.",
        "pt": "Atribuir todas as revisões ao protagonista oculta a distinção entre influência do produtor e escrita."
      },
      "bonnieandclyde-development/alternative-b": {
        "nb": "Utelatt original kreditering gjør det vanskeligere å følge hva som ble beholdt og endret gjennom utviklingen.",
        "en": "Omitting original writing credits makes it harder to track what was retained and changed during development.",
        "fr": "Omettre les crédits d’écriture originaux complique le suivi des éléments conservés et modifiés durant le développement.",
        "pt": "Omitir créditos originais de escrita dificulta seguir o que foi mantido e alterado no desenvolvimento."
      },
      "bonnieandclyde-locations/alternative-b": {
        "nb": "Ignorerte tidsdetaljer kan skape utilsiktede anakronismer og svekke miljøets troverdighet.",
        "en": "Ignoring period details can create unintended anachronisms and weaken the setting's credibility.",
        "fr": "Ignorer les détails d’époque peut créer des anachronismes involontaires et affaiblir la crédibilité du décor.",
        "pt": "Ignorar detalhes de época pode criar anacronismos involuntários e enfraquecer a credibilidade do ambiente."
      },
      "bonnieandclyde-locations/alternative-a": {
        "nb": "Blank studiobelysning som standard kan skjule den rå teksturen som et stedstilpasset lysvalg kan gi.",
        "en": "Default polished studio lighting can obscure the rough texture that location-adapted lighting may provide.",
        "fr": "Un éclairage de studio lisse par défaut peut masquer la texture brute qu’offre une lumière adaptée au lieu.",
        "pt": "Iluminação de estúdio polida por defeito pode ocultar a textura áspera que a luz adaptada ao local pode oferecer."
      },
      "bonnieandclyde-tone/alternative-a": {
        "nb": "Lik emosjonell temperatur gjennom hele filmen reduserer muligheten til å utfordre publikums forventninger.",
        "en": "A uniform emotional temperature reduces opportunities to challenge audience expectations.",
        "fr": "Un ton émotionnel uniforme réduit la possibilité de bousculer les attentes du public.",
        "pt": "Temperatura emocional uniforme reduz oportunidades de desafiar expectativas do público."
      },
      "bonnieandclyde-tone/alternative-b": {
        "nb": "Et skifte mellom sjangertoner kan være tilsiktet; å klassifisere det som klippefeil hindrer analyse av virkningen.",
        "en": "A shift between genre tones may be deliberate; classifying it as an editing error prevents analysis of its effect.",
        "fr": "Un changement de ton de genre peut être volontaire ; le classer comme erreur de montage empêche d’en analyser l’effet.",
        "pt": "Uma mudança de tom de género pode ser deliberada; classificá-la como erro de montagem impede analisar o efeito."
      }
    }
  },
  "scenario_playtime_1967": {
    "reflection": {
      "nb": "Hvordan kan et stort bilde, samtidig handling og selektiv lyd gi publikum frihet til å oppdage komiske detaljer?",
      "en": "How can a wide image, simultaneous action and selective sound let viewers discover comic details?",
      "fr": "Comment image large, actions simultanées et son sélectif laissent-ils le public découvrir des détails comiques ?",
      "pt": "Como podem imagem ampla, ações simultâneas e som seletivo permitir ao público descobrir detalhes cómicos?"
    },
    "reference": {
      "nb": "Tegn et fiktivt venterom med tre samtidige hverdagslige handlinger. Velg enkelte originale lydsignaler, og sammenlign ressursbehovet ved et studiobygg og et eksisterende rom.",
      "en": "Draw a fictional waiting room with three simultaneous everyday actions. Select original sound cues and compare the resources required for a set build and an existing room.",
      "fr": "Dessinez une salle d’attente fictive avec trois actions quotidiennes simultanées. Sélectionnez des sons originaux et comparez les ressources d’un décor construit et d’un lieu existant.",
      "pt": "Desenhe uma sala de espera fictícia com três ações quotidianas simultâneas. Selecione sons originais e compare recursos de um cenário construído e de um espaço existente."
    },
    "consequences": {
      "playtime-frame/alternative-b": {
        "nb": "Statisk dekor i bakgrunnen fjerner muligheten til å la flere komiske hendelser utvikle seg i samme bilde.",
        "en": "Static background decoration removes opportunities for several comic events to develop within one shot.",
        "fr": "Un décor de fond statique supprime la possibilité de développer plusieurs événements comiques dans un même plan.",
        "pt": "Decoração de fundo estática elimina oportunidades de desenvolver vários acontecimentos cómicos no mesmo plano."
      },
      "playtime-frame/alternative-a": {
        "nb": "Et umiddelbart klipp til hver vits styrer blikket mer direkte og reduserer publikums mulighet til selv å oppdage den.",
        "en": "Cutting immediately to each gag directs attention more explicitly and reduces viewers' opportunity to discover it themselves.",
        "fr": "Couper immédiatement vers chaque gag dirige davantage le regard et réduit la possibilité de le découvrir soi-même.",
        "pt": "Cortar imediatamente para cada piada dirige mais explicitamente a atenção e reduz a possibilidade de descoberta autónoma."
      },
      "playtime-city/alternative-a": {
        "nb": "Uten vær- og vedlikeholdsreserve kan et stort bygget miljø gi uplanlagte avbrudd og ekstraarbeid.",
        "en": "Without weather and maintenance contingency, a large constructed environment may cause unplanned interruptions and extra work.",
        "fr": "Sans réserve pour météo et entretien, un vaste décor construit peut entraîner interruptions imprévues et travail supplémentaire.",
        "pt": "Sem reserva para clima e manutenção, um grande cenário construído pode causar interrupções imprevistas e trabalho extra."
      },
      "playtime-city/alternative-b": {
        "nb": "Gjenbruk av et bygg kan spare nybygging, men fjerner ikke nødvendigvis kostnader til tilpasning, lagring og vedlikehold.",
        "en": "Reusing a building can save construction but does not necessarily eliminate adaptation, storage and maintenance costs.",
        "fr": "Réutiliser un bâtiment économise la construction sans nécessairement éliminer les coûts d’adaptation, stockage et entretien.",
        "pt": "Reutilizar um edifício pode poupar construção mas não elimina necessariamente custos de adaptação, armazenamento e manutenção."
      },
      "playtime-sound/alternative-a": {
        "nb": "Lik lydstyrke kan maskere detaljene som et selektivt lydsignal ellers ville gjort komisk synlige.",
        "en": "Equal sound prominence can mask details that a selective cue would otherwise make comically noticeable.",
        "fr": "Un niveau sonore égal peut masquer les détails qu’un signal sélectif rendrait comiquement perceptibles.",
        "pt": "Destaque sonoro igual pode mascarar detalhes que uma deixa seletiva tornaria comicamente percetíveis."
      },
      "playtime-sound/alternative-b": {
        "nb": "Forklarende dialog for alle bakgrunnshandlinger fjerner muligheten til å oppdage dem gjennom bilde og små lyder.",
        "en": "Explanatory dialogue for every background action removes opportunities to discover it through images and small sounds.",
        "fr": "Un dialogue expliquant chaque action de fond supprime la possibilité de la découvrir par l’image et de petits sons.",
        "pt": "Diálogo explicativo para toda ação de fundo elimina oportunidades de a descobrir por imagem e pequenos sons."
      }
    }
  },
  "scenario_memories_of_underdevelopment_1968": {
    "reflection": {
      "nb": "Hvordan kan arkivmontasje, institusjonell produksjon og subjektiv fortellerstemme kombineres uten å forveksle perspektiv med fakta?",
      "en": "How can archival montage, institutional production and subjective narration combine without confusing perspective with fact?",
      "fr": "Comment montage d’archives, production institutionnelle et narration subjective se combinent-ils sans confondre point de vue et faits ?",
      "pt": "Como podem montagem de arquivo, produção institucional e narração subjetiva combinar-se sem confundir perspetiva e factos?"
    },
    "reference": {
      "nb": "Lag en annotert montasje av egne eller klarerte hverdagsbilder. Skill bildenes opphav, fiktive kommentarer og senere bevaringsarbeid i en egen kildelogg.",
      "en": "Create an annotated montage of original or cleared everyday images. Distinguish image provenance, fictional comments and later preservation in a source log.",
      "fr": "Créez un montage annoté d’images quotidiennes originales ou autorisées. Distinguez provenance, commentaires fictifs et conservation ultérieure dans un registre des sources.",
      "pt": "Crie uma montagem anotada de imagens quotidianas próprias ou autorizadas. Distinga proveniência, comentários fictícios e preservação posterior num registo de fontes."
    },
    "consequences": {
      "memoriesofunderdevelopment-archive/alternative-a": {
        "nb": "Hovedfigurens fortolkning av et arkivbilde er en del av fiksjonens perspektiv, ikke bildets dokumenterte betydning.",
        "en": "The protagonist's interpretation of archive footage belongs to the fiction's perspective, not the footage's documented meaning.",
        "fr": "L’interprétation d’une archive par le protagoniste relève du point de vue fictif, non du sens documenté de l’image.",
        "pt": "A interpretação de imagens de arquivo pelo protagonista pertence à perspetiva ficcional, não ao significado documentado das imagens."
      },
      "memoriesofunderdevelopment-archive/alternative-b": {
        "nb": "Ukjent bildeopphav gjør det vanskelig å vurdere dato, kontekst og hvordan klippingen har endret betydningen.",
        "en": "Unknown image provenance makes it harder to assess date, context and how editing has altered meaning.",
        "fr": "Une provenance inconnue complique l’évaluation de la date, du contexte et des modifications de sens par le montage.",
        "pt": "Proveniência desconhecida dificulta avaliar data, contexto e como a montagem alterou o significado."
      },
      "memoriesofunderdevelopment-institution/alternative-a": {
        "nb": "Kollektiv produksjon utelukker ikke særskilte kunstneriske bidrag og dokumenterte fagroller.",
        "en": "Collective production does not exclude distinct artistic contributions and documented craft roles.",
        "fr": "Une production collective n’exclut pas des contributions artistiques distinctes et des métiers documentés.",
        "pt": "Produção coletiva não exclui contributos artísticos distintos e funções técnicas documentadas."
      },
      "memoriesofunderdevelopment-institution/alternative-b": {
        "nb": "Å blande fortellingens historiske periode og produksjonsåret skaper feil kronologi for filmens kontekst.",
        "en": "Conflating the represented historical period and production year creates a false chronology for the film's context.",
        "fr": "Confondre période historique représentée et année de production crée une chronologie erronée du contexte du film.",
        "pt": "Confundir período histórico representado e ano de produção cria uma cronologia incorreta do contexto do filme."
      },
      "memoriesofunderdevelopment-preservation/alternative-b": {
        "nb": "Katalogforskjeller i spilletid kan ha flere årsaker og dokumenterer ikke i seg selv et nytt klipp.",
        "en": "Catalogue runtime differences can have several causes and do not independently document a new cut.",
        "fr": "Les écarts de durée des catalogues peuvent avoir plusieurs causes et ne prouvent pas à eux seuls un nouveau montage.",
        "pt": "Diferenças de duração em catálogos podem ter várias causas e não documentam por si só uma nova montagem."
      },
      "memoriesofunderdevelopment-preservation/alternative-a": {
        "nb": "En antakelse om originalnegativ for alle bilder skjuler dokumentert bruk av duplikatmateriale i arkivsekvenser.",
        "en": "Assuming original negatives for all images obscures documented duplicate materials in archival sequences.",
        "fr": "Supposer un négatif original pour toutes les images masque l’usage documenté de duplicatas dans les séquences d’archives.",
        "pt": "Presumir negativos originais para todas as imagens oculta uso documentado de duplicados nas sequências de arquivo."
      }
    }
  },
  "scenario_night_of_the_living_dead_1968": {
    "reflection": {
      "nb": "Hvordan kan et lite produksjonsteam bevare fagansvar og kontinuitet, og hvordan kan fiktive medieinnslag endre fortellerperspektivet?",
      "en": "How can a small crew maintain responsibilities and continuity, and how can fictional media inserts shift narrative perspective?",
      "fr": "Comment une petite équipe préserve-t-elle responsabilités et continuité, et comment des médias fictifs modifient-ils le point de vue narratif ?",
      "pt": "Como pode uma equipa pequena preservar responsabilidades e continuidade, e como podem inserções mediáticas fictícias alterar a perspetiva narrativa?"
    },
    "reference": {
      "nb": "Planlegg en ufarlig kortfilm om et strømbrudd i et bibliotek med et lite team. Før ansvarsliste og kontinuitetsbilder, og skriv en tydelig fiktiv melding som gir ny informasjon.",
      "en": "Plan a benign short film about a library power outage with a small crew. Keep a responsibility list and continuity images, and write a clearly fictional bulletin conveying new information.",
      "fr": "Planifiez un court métrage anodin sur une panne électrique dans une bibliothèque avec une petite équipe. Tenez une liste des responsabilités et images de continuité, et écrivez un bulletin clairement fictif apportant une information nouvelle.",
      "pt": "Planeie uma curta inofensiva sobre uma falha elétrica numa biblioteca com uma equipa pequena. Mantenha lista de responsabilidades e imagens de continuidade e escreva um boletim claramente fictício com informação nova."
    },
    "consequences": {
      "nightofthelivingdead-collective/alternative-a": {
        "nb": "Krav om store separate avdelinger kan gjøre en liten produksjon unødvendig ressurskrevende og skjule muligheten for forsvarlig rollekombinasjon.",
        "en": "Requiring large separate departments can make a small production unnecessarily resource-intensive and obscure responsible role sharing.",
        "fr": "Exiger de grands services distincts peut rendre une petite production inutilement coûteuse et masquer le partage responsable des rôles.",
        "pt": "Exigir grandes departamentos separados pode tornar uma pequena produção desnecessariamente dispendiosa e ocultar partilha responsável de funções."
      },
      "nightofthelivingdead-collective/alternative-b": {
        "nb": "Uten navngitt ansvar kan viktige oppgaver bli oversett selv når flere personer deler fagroller.",
        "en": "Without named responsibility, important tasks can be missed even when several people share craft roles.",
        "fr": "Sans responsable identifié, des tâches importantes peuvent être oubliées même lorsque plusieurs personnes partagent les rôles.",
        "pt": "Sem responsabilidade identificada, tarefas importantes podem ser esquecidas mesmo quando várias pessoas partilham funções."
      },
      "nightofthelivingdead-schedule/alternative-b": {
        "nb": "Kalenderperioden inkluderer opphold og kan ikke likestilles med antallet faktiske opptaksdager.",
        "en": "The calendar span includes breaks and cannot be equated with actual shooting days.",
        "fr": "La période calendaire comprend des interruptions et ne se confond pas avec le nombre réel de jours de tournage.",
        "pt": "O período de calendário inclui interrupções e não equivale aos dias reais de filmagem."
      },
      "nightofthelivingdead-schedule/alternative-a": {
        "nb": "Kasserte referansebilder gjør det vanskeligere å gjenskape kostyme, lys og gjenstandsplassering ved neste opptaksøkt.",
        "en": "Discarded reference images make it harder to match costumes, lighting and object placement at the next session.",
        "fr": "Des images de référence jetées compliquent le raccord des costumes, de la lumière et des objets à la séance suivante.",
        "pt": "Descartar imagens de referência dificulta corresponder figurinos, luz e posição de objetos na sessão seguinte."
      },
      "nightofthelivingdead-media/alternative-a": {
        "nb": "En fiktiv sending kan etterligne en nyhetsform uten å være et autentisk arkivopptak.",
        "en": "A fictional broadcast can imitate news form without being authentic archival footage.",
        "fr": "Une émission fictive peut imiter la forme des actualités sans être une archive authentique.",
        "pt": "Uma emissão fictícia pode imitar o formato noticioso sem ser arquivo autêntico."
      },
      "nightofthelivingdead-media/alternative-b": {
        "nb": "En melding som bare gjentar synlig handling mister muligheten til å utvide fortellingens perspektiv.",
        "en": "A bulletin merely repeating visible action loses the opportunity to broaden the narrative perspective.",
        "fr": "Un bulletin qui répète seulement l’action visible perd la possibilité d’élargir le point de vue narratif.",
        "pt": "Um boletim que apenas repete a ação visível perde a oportunidade de ampliar a perspetiva narrativa."
      }
    }
  },
  "scenario_2001_a_space_odyssey_1968": {
    "reflection": {
      "nb": "Hvordan kan fortelling, perspektiv og visuelle effekter utvikles sammen?",
      "en": "How can story, perspective and visual effects develop together?",
      "fr": "Comment récit, perspective et effets visuels peuvent-ils se développer ensemble ?",
      "pt": "Como podem narrativa, perspetiva e efeitos visuais desenvolver-se em conjunto?"
    },
    "reference": {
      "nb": "Tegn en original fiktiv romstasjon i to målestokker. Sammenlign perspektiv, lys og bevegelse, og revider historien etter hva testen viser.",
      "en": "Draw an original fictional space station at two scales. Compare perspective, lighting and movement, then revise the story in light of the test.",
      "fr": "Dessinez une station spatiale fictive originale à deux échelles. Comparez perspective, lumière et mouvement, puis révisez le récit selon le test.",
      "pt": "Desenhe uma estação espacial fictícia original em duas escalas. Compare perspetiva, luz e movimento e reveja a narrativa segundo o teste."
    },
    "consequences": {
      "2001aspaceodyssey-development/alternative-b": {
        "nb": "Én forfatterkreditering skjuler samarbeidet mellom litterær utvikling og filmisk utprøving.",
        "en": "A single author credit obscures collaboration between literary development and cinematic experimentation.",
        "fr": "Un seul crédit d’auteur masque la collaboration entre développement littéraire et expérimentation filmique.",
        "pt": "Um único crédito de autoria oculta a colaboração entre desenvolvimento literário e experimentação cinematográfica."
      },
      "2001aspaceodyssey-development/alternative-a": {
        "nb": "Fastlåste bilder før fortellingen utvikles kan gjøre senere narrative endringer unødvendig kostbare.",
        "en": "Locking visuals before story development can make later narrative revisions unnecessarily costly.",
        "fr": "Figer les images avant le développement du récit peut rendre les révisions ultérieures inutilement coûteuses.",
        "pt": "Fixar imagens antes de desenvolver a narrativa pode tornar revisões posteriores desnecessariamente dispendiosas."
      },
      "2001aspaceodyssey-effects/alternative-a": {
        "nb": "Utestede miniatyrbilder kan ha uforenlige perspektiver og målestokker.",
        "en": "Untested miniature images may have incompatible perspectives and scales.",
        "fr": "Des images de maquettes non testées peuvent présenter des perspectives et échelles incompatibles.",
        "pt": "Imagens de miniaturas não testadas podem ter perspetivas e escalas incompatíveis."
      },
      "2001aspaceodyssey-effects/alternative-b": {
        "nb": "Uten felles visuelle referanser kan effekter og skuespillerbilder oppleves som adskilte verdener.",
        "en": "Without shared visual references, effects and live action may appear to belong to separate worlds.",
        "fr": "Sans références visuelles communes, effets et prises de vues réelles peuvent sembler appartenir à des univers distincts.",
        "pt": "Sem referências visuais comuns, efeitos e ação real podem parecer pertencer a mundos distintos."
      },
      "2001aspaceodyssey-format/alternative-a": {
        "nb": "Et detaljrikt visningsformat kan gjøre uferdige overflater mer synlige, ikke skjule dem.",
        "en": "A detailed presentation format can make unfinished surfaces more visible rather than conceal them.",
        "fr": "Un format de projection détaillé peut rendre les surfaces inachevées plus visibles au lieu de les cacher.",
        "pt": "Um formato de exibição detalhado pode tornar superfícies inacabadas mais visíveis em vez de as ocultar."
      },
      "2001aspaceodyssey-format/alternative-b": {
        "nb": "Uten kameratester vet man mindre om hvordan scenografi, eksponering og visningsformat virker sammen.",
        "en": "Without camera tests, less is known about how design, exposure and presentation format interact.",
        "fr": "Sans essais caméra, on connaît moins bien l’interaction entre décor, exposition et format de projection.",
        "pt": "Sem testes de câmara, conhece-se menos a interação entre cenografia, exposição e formato de exibição."
      }
    }
  },
  "scenario_the_godfather_1972": {
    "reflection": {
      "nb": "Hvordan kan casting, dempet fargepalett og tilbakevendende musikk uttrykke skiftende familierelasjoner?",
      "en": "How can casting, a muted palette and recurring music express changing family relationships?",
      "fr": "Comment casting, palette sourde et musique récurrente expriment-ils des relations familiales changeantes ?",
      "pt": "Como podem elenco, paleta discreta e música recorrente expressar relações familiares em mudança?"
    },
    "reference": {
      "nb": "Planlegg en original familiemiddag med rolleprøver, to portrettstudier med ulik eksponering og et eget musikalsk motiv som endres med synsvinkelen.",
      "en": "Plan an original family dinner with auditions, two portrait studies with different exposure and an original musical motif changing with viewpoint.",
      "fr": "Planifiez un dîner familial original avec essais de rôles, deux portraits aux expositions différentes et un motif musical original variant selon le point de vue.",
      "pt": "Planeie um jantar familiar original com audições, dois retratos com exposições distintas e um motivo musical original que varia com a perspetiva."
    },
    "consequences": {
      "thegodfather-casting/alternative-a": {
        "nb": "Stjernestatus alene sier lite om samspill, karaktertolkning og egnethet for den konkrete rollen.",
        "en": "Star status alone says little about ensemble interaction, characterization and suitability for the role.",
        "fr": "La célébrité seule renseigne peu sur le jeu collectif, l’interprétation et l’adéquation au rôle.",
        "pt": "Estatuto de estrela por si só diz pouco sobre interação, interpretação e adequação ao papel."
      },
      "thegodfather-casting/alternative-b": {
        "nb": "Oppdiktede kontraktsvilkår gir falsk presisjon om de dokumenterte castingkonfliktene.",
        "en": "Invented contract terms create false precision about documented casting disputes.",
        "fr": "Des clauses inventées donnent une fausse précision aux conflits de casting documentés.",
        "pt": "Cláusulas inventadas criam falsa precisão sobre conflitos de elenco documentados."
      },
      "thegodfather-palette/alternative-a": {
        "nb": "Lik lyshet i alle skygger kan fjerne visuelle kontraster som former ansiktets uttrykk og rommets atmosfære.",
        "en": "Equal brightness in all shadows can erase contrasts shaping facial expression and atmosphere.",
        "fr": "Une luminosité égale dans toutes les ombres peut effacer les contrastes façonnant visages et atmosphère.",
        "pt": "Brilho igual em todas as sombras pode apagar contrastes que moldam expressão facial e atmosfera."
      },
      "thegodfather-palette/alternative-b": {
        "nb": "En restaurert bildefil fastslår ikke alene de opprinnelige lysmålingene på settet.",
        "en": "A restored image alone cannot establish original on-set lighting measurements.",
        "fr": "Une image restaurée ne suffit pas à établir les mesures d’éclairage originales du plateau.",
        "pt": "Uma imagem restaurada não basta para estabelecer medições de iluminação originais no cenário."
      },
      "thegodfather-music/alternative-b": {
        "nb": "Å kreditere fotografen for musikken skjuler komponistens selvstendige bidrag.",
        "en": "Crediting the cinematographer for music obscures the composer's distinct contribution.",
        "fr": "Créditer le chef opérateur pour la musique masque l’apport distinct du compositeur.",
        "pt": "Creditar o diretor de fotografia pela música oculta o contributo distinto do compositor."
      },
      "thegodfather-music/alternative-a": {
        "nb": "Et identisk motiv overalt mister muligheten til å skifte følelsesmessig betydning med scenens perspektiv.",
        "en": "An identical cue everywhere loses opportunities to change emotional meaning with scene perspective.",
        "fr": "Un motif identique partout perd la possibilité de changer de sens émotionnel selon le point de vue.",
        "pt": "Um motivo idêntico em todo o lado perde oportunidades de mudar de sentido emocional conforme a perspetiva."
      }
    }
  },
  "scenario_touki_bouki_1973": {
    "reflection": {
      "nb": "Hvordan kan assosiativ montasje og gjentatte lyder uttrykke lengsel, samtidig som produksjonsvilkår og kildeuenighet dokumenteres?",
      "en": "How can associative montage and recurring sounds express longing while production conditions and source disagreements are documented?",
      "fr": "Comment montage associatif et sons récurrents expriment-ils le désir tout en documentant conditions de production et divergences des sources ?",
      "pt": "Como podem montagem associativa e sons recorrentes expressar desejo enquanto se documentam condições de produção e divergências das fontes?"
    },
    "reference": {
      "nb": "Lag en original bildeserie om en tenkt reise med et lydmotiv som vender tilbake. Kartlegg etterarbeidets avhengigheter og før ulike fotografkrediteringer med kilde.",
      "en": "Create an original image sequence about an imagined journey with a recurring sound motif. Map postproduction dependencies and log conflicting cinematography credits with their sources.",
      "fr": "Créez une série d’images originales sur un voyage imaginé avec un motif sonore récurrent. Cartographiez les dépendances de postproduction et notez les crédits photo divergents avec leurs sources.",
      "pt": "Crie uma sequência original de imagens sobre uma viagem imaginada com motivo sonoro recorrente. Mapeie dependências de pós-produção e registe créditos de fotografia divergentes com as fontes."
    },
    "consequences": {
      "toukibouki-montage/alternative-a": {
        "nb": "Et krav om synlig lydkilde fjerner muligheten til å forbinde ulike bilder gjennom et tilbakevendende lydmotiv.",
        "en": "Requiring a visible sound source removes opportunities to connect different images through recurring sound.",
        "fr": "Exiger une source sonore visible supprime la possibilité de relier des images par un son récurrent.",
        "pt": "Exigir uma fonte sonora visível elimina oportunidades de ligar imagens através de som recorrente."
      },
      "toukibouki-montage/alternative-b": {
        "nb": "Bokstavelige bildetekster kan lukke assosiasjoner som ellers får utvikle seg hos publikum.",
        "en": "Literal captions may close associations that otherwise develop in viewers' minds.",
        "fr": "Des légendes littérales peuvent fermer les associations que le public construirait lui-même.",
        "pt": "Legendas literais podem fechar associações que o público desenvolveria por si."
      },
      "toukibouki-infrastructure/alternative-b": {
        "nb": "Tekniske avhengigheter avgjør ikke kunstnerisk opphav; en slik slutning undergraver senegalesisk filmskaping.",
        "en": "Technical dependencies do not determine artistic authorship; that inference undermines Senegalese filmmaking.",
        "fr": "Les dépendances techniques ne déterminent pas l’auteur artistique ; cette déduction minimise la création sénégalaise.",
        "pt": "Dependências técnicas não determinam autoria artística; essa inferência desvaloriza a criação senegalesa."
      },
      "toukibouki-infrastructure/alternative-a": {
        "nb": "Lokale opptak garanterer ikke tilgang til laboratorier eller etterarbeid på samme sted.",
        "en": "Local filming does not guarantee access to laboratories or postproduction in the same place.",
        "fr": "Un tournage local ne garantit pas l’accès aux laboratoires ou à la postproduction au même endroit.",
        "pt": "Filmagem local não garante acesso a laboratórios ou pós-produção no mesmo lugar."
      },
      "toukibouki-credits/alternative-a": {
        "nb": "Å fjerne motstridende krediteringer skjuler kildeuenigheten fremfor å løse den.",
        "en": "Erasing conflicting credits conceals the source disagreement rather than resolving it.",
        "fr": "Effacer les crédits contradictoires dissimule le désaccord des sources au lieu de le résoudre.",
        "pt": "Apagar créditos contraditórios oculta a divergência das fontes em vez de a resolver."
      },
      "toukibouki-credits/alternative-b": {
        "nb": "Navnelister alene fastslår ikke hvem som fotograferte en bestemt scene.",
        "en": "Names alone cannot establish who photographed a particular scene.",
        "fr": "Les noms seuls ne permettent pas d’établir qui a photographié une scène précise.",
        "pt": "Nomes por si só não estabelecem quem fotografou uma cena específica."
      }
    }
  },
  "scenario_aguirre_the_wrath_of_god_1972": {
    "reflection": {
      "nb": "Hvordan kan landskap, sikker produksjonsplanlegging og atmosfærisk lyd forme en fortelling om menneskets forhold til omgivelsene?",
      "en": "How can landscape, safe production planning and atmospheric sound shape a narrative about people and their environment?",
      "fr": "Comment paysage, planification sûre et son atmosphérique façonnent-ils un récit sur les humains et leur environnement ?",
      "pt": "Como podem paisagem, planeamento seguro e som atmosférico moldar uma narrativa sobre pessoas e ambiente?"
    },
    "reference": {
      "nb": "Tegn en trygg fiktiv naturvandring fra oversiktsbilde til nærmere utsnitt. Lag en værreserve og sammenlign et originalt atmosfærisk lydmotiv med naturlyd.",
      "en": "Storyboard a safe fictional nature walk from wide to closer views. Plan weather contingency and compare an original atmospheric cue with natural sound.",
      "fr": "Dessinez une promenade fictive sûre, du plan large au cadrage rapproché. Prévoyez une réserve météo et comparez un motif atmosphérique original aux sons naturels.",
      "pt": "Desenhe um passeio fictício seguro, de plano amplo a enquadramento próximo. Planeie reserva meteorológica e compare um motivo atmosférico original com sons naturais."
    },
    "consequences": {
      "aguirrethewrathofgod-logistics/alternative-a": {
        "nb": "Å ignorere vær og transport kan gjøre en stedstilpasset plan urealistisk og sette sikkerheten under press.",
        "en": "Ignoring weather and transport can make a location plan unrealistic and put safety under pressure.",
        "fr": "Ignorer météo et transport peut rendre un planning irréaliste et compromettre la sécurité.",
        "pt": "Ignorar clima e transporte pode tornar o plano irrealista e comprometer a segurança."
      },
      "aguirrethewrathofgod-logistics/alternative-b": {
        "nb": "Landskapets utseende fastslår ikke historiske utgifter til transport, opphold eller utstyr.",
        "en": "The appearance of a landscape cannot establish historical transport, accommodation or equipment costs.",
        "fr": "L’apparence du paysage ne permet pas d’établir les coûts historiques de transport, logement ou matériel.",
        "pt": "A aparência da paisagem não estabelece custos históricos de transporte, alojamento ou equipamento."
      },
      "aguirrethewrathofgod-landscape/alternative-a": {
        "nb": "Isolerte ansikter viser reaksjoner, men kan miste kontrasten mellom menneskelig størrelse og landskapets omfang.",
        "en": "Isolated faces show reactions but may lose the contrast between human scale and the extent of the landscape.",
        "fr": "Des visages isolés montrent les réactions mais peuvent perdre le contraste entre échelle humaine et immensité du paysage.",
        "pt": "Rostos isolados mostram reações mas podem perder o contraste entre escala humana e dimensão da paisagem."
      },
      "aguirrethewrathofgod-landscape/alternative-b": {
        "nb": "Å anta kunstig bakgrunn for alle bilder skjuler de dokumenterte opptakene på virkelige steder.",
        "en": "Assuming artificial backgrounds for every shot obscures documented location photography.",
        "fr": "Supposer des fonds artificiels pour tous les plans masque les prises de vues en lieux réels documentées.",
        "pt": "Presumir fundos artificiais em todos os planos oculta filmagens documentadas em locais reais."
      },
      "aguirrethewrathofgod-atmosphere/alternative-b": {
        "nb": "En fotografkreditering for musikken skjuler det selvstendige arbeidet med lyd og komposisjon.",
        "en": "A cinematography credit for music obscures the distinct work of sound and composition.",
        "fr": "Un crédit photo pour la musique masque le travail distinct du son et de la composition.",
        "pt": "Um crédito de fotografia para a música oculta o trabalho distinto de som e composição."
      },
      "aguirrethewrathofgod-atmosphere/alternative-a": {
        "nb": "Musikk som bare gjentar synlig bevegelse mister muligheten til å gi landskapet en selvstendig stemning.",
        "en": "Music that merely duplicates visible movement loses the opportunity to give the landscape a distinct atmosphere.",
        "fr": "Une musique qui reproduit seulement le mouvement visible perd la possibilité de donner au paysage une atmosphère propre.",
        "pt": "Música que apenas duplica movimento visível perde a oportunidade de dar à paisagem uma atmosfera própria."
      }
    }
  },
  "scenario_mean_streets_1973": {
    "reflection": {
      "nb": "Hvordan kan personlige observasjoner, sammenhengende byrom og populærmusikk bli til et selvstendig filmspråk?",
      "en": "How can personal observation, coherent urban space and popular music become a distinct cinematic language?",
      "fr": "Comment observations personnelles, espace urbain cohérent et musique populaire deviennent-ils un langage filmique singulier ?",
      "pt": "Como podem observação pessoal, espaço urbano coerente e música popular tornar-se uma linguagem cinematográfica própria?"
    },
    "reference": {
      "nb": "Skriv en fiktiv vennskapssamtale basert på en generell observasjon. Match to tenkte gater med kontinuitetsskisser og prøv en egen eller klarert musikksekvens.",
      "en": "Write a fictional conversation between friends based on a general observation. Match two fictional streets with continuity sketches and try an original or cleared music cue.",
      "fr": "Écrivez une conversation fictive entre amis fondée sur une observation générale. Raccordez deux rues fictives par des croquis de continuité et essayez une musique originale ou autorisée.",
      "pt": "Escreva uma conversa fictícia entre amigos baseada numa observação geral. Ligue duas ruas fictícias com esboços de continuidade e experimente música original ou autorizada."
    },
    "consequences": {
      "meanstreets-screenplay/alternative-a": {
        "nb": "Personlig inspirasjon gjør ikke oppdiktede hendelser til bekreftede biografiske minner.",
        "en": "Personal inspiration does not make fictional events verified biographical memories.",
        "fr": "L’inspiration personnelle ne transforme pas les événements fictifs en souvenirs biographiques vérifiés.",
        "pt": "Inspiração pessoal não transforma acontecimentos fictícios em memórias biográficas verificadas."
      },
      "meanstreets-screenplay/alternative-b": {
        "nb": "Utelatt medforfatterkreditering skjuler samarbeid og gjør manusets utvikling vanskeligere å følge.",
        "en": "Omitting co-writer credit obscures collaboration and makes script development harder to trace.",
        "fr": "Omettre le crédit du coscénariste masque la collaboration et complique le suivi du développement.",
        "pt": "Omitir crédito do coargumentista oculta colaboração e dificulta seguir o desenvolvimento do argumento."
      },
      "meanstreets-locations/alternative-b": {
        "nb": "Ulike innganger og retninger kan gi romlige brudd når bilder fra forskjellige steder skal forestille én gate.",
        "en": "Different entrances and directions can create spatial discontinuities when different locations represent one street.",
        "fr": "Des entrées et directions différentes peuvent créer des ruptures spatiales lorsque plusieurs lieux représentent une rue.",
        "pt": "Entradas e direções distintas podem criar descontinuidades espaciais quando locais diferentes representam uma rua."
      },
      "meanstreets-locations/alternative-a": {
        "nb": "Å likestille fortellingsby og opptaksby skjuler dokumentert bruk av flere geografiske produksjonsmiljøer.",
        "en": "Equating story city and filming city obscures documented use of multiple production locations.",
        "fr": "Assimiler ville du récit et ville de tournage masque l’utilisation documentée de plusieurs lieux de production.",
        "pt": "Equiparar cidade narrativa e cidade de filmagem oculta o uso documentado de vários locais de produção."
      },
      "meanstreets-jukebox/alternative-a": {
        "nb": "Listeplassering sier lite om hvordan musikkens rytme og karakter passer til en bestemt gest eller scene.",
        "en": "Chart position says little about how musical rhythm and character suit a particular gesture or scene.",
        "fr": "Le classement musical renseigne peu sur l’adéquation du rythme et du caractère à un geste ou une scène.",
        "pt": "Posição nas tabelas diz pouco sobre como ritmo e caráter musical se adequam a um gesto ou cena."
      },
      "meanstreets-jukebox/alternative-b": {
        "nb": "En eksisterende innspilling kan kreve tillatelser til både komposisjon og master; manglende klarering kan hindre distribusjon.",
        "en": "An existing recording may require composition and master permissions; missing clearance can prevent distribution.",
        "fr": "Un enregistrement existant peut nécessiter des autorisations pour composition et master ; leur absence peut empêcher la distribution.",
        "pt": "Uma gravação existente pode exigir autorizações de composição e master; a sua ausência pode impedir distribuição."
      }
    }
  },
  "scenario_the_spirit_of_the_beehive_1973": {
    "reflection": {
      "nb": "Hvordan kan barnets perspektiv, historiske utelatelser og sparsom lyd uttrykke en verden som ikke forklares fullt ut?",
      "en": "How can a child's viewpoint, historical omissions and sparse sound express a world that is not fully explained?",
      "fr": "Comment regard enfantin, omissions historiques et son épuré expriment-ils un monde qui n’est pas entièrement expliqué ?",
      "pt": "Como podem perspetiva infantil, omissões históricas e som discreto expressar um mundo não totalmente explicado?"
    },
    "reference": {
      "nb": "Tegn et ufarlig barneperspektiv på et tomt rom. Bruk alderspassende regi, undersøk tidsdetaljer og sammenlign stillhet med forklarende dialog.",
      "en": "Draw a benign child’s viewpoint of an empty room. Use age-appropriate direction, research period details and compare silence with explanatory dialogue.",
      "fr": "Dessinez le regard anodin d’un enfant sur une pièce vide. Utilisez une direction adaptée à l’âge, étudiez les détails d’époque et comparez silence et dialogue explicatif.",
      "pt": "Desenhe uma perspetiva infantil inofensiva de uma sala vazia. Use direção adequada à idade, investigue detalhes de época e compare silêncio e diálogo explicativo."
    },
    "consequences": {
      "thespiritofthebeehive-child/alternative-b": {
        "nb": "Å overse barnets trygghet kan skape unødig belastning og svekke tilliten som godt skuespillerarbeid krever.",
        "en": "Ignoring a child's comfort can cause unnecessary distress and undermine the trust needed for good performance.",
        "fr": "Ignorer le bien-être de l’enfant peut causer une détresse inutile et fragiliser la confiance nécessaire au jeu.",
        "pt": "Ignorar o conforto da criança pode causar sofrimento desnecessário e enfraquecer a confiança necessária à atuação."
      },
      "thespiritofthebeehive-child/alternative-a": {
        "nb": "Å skape forvirring mellom fiksjon og virkelighet er ikke nødvendig for en troverdig framføring; tydelig forklaring gir tryggere samarbeid.",
        "en": "Confusing fiction and reality is unnecessary for credible acting; clear explanation supports safer collaboration.",
        "fr": "Confondre fiction et réalité n’est pas nécessaire à un jeu crédible ; une explication claire favorise une collaboration plus sûre.",
        "pt": "Confundir ficção e realidade não é necessário para atuação credível; explicação clara favorece colaboração segura."
      },
      "thespiritofthebeehive-history/alternative-a": {
        "nb": "Å blande handlingens år med produksjonsåret skjuler forskjellen mellom historisk miljø og filmens egen samtid.",
        "en": "Conflating story year with production year obscures the difference between historical setting and the film's own era.",
        "fr": "Confondre année du récit et année de production masque la différence entre cadre historique et époque du film.",
        "pt": "Confundir ano narrativo e ano de produção oculta diferença entre ambiente histórico e época do filme."
      },
      "thespiritofthebeehive-history/alternative-b": {
        "nb": "En historieleksjon ved hver tvetydighet kan overskygge barnets begrensede kunnskap og publikums egen tolkning.",
        "en": "A history lecture at every ambiguity can overshadow the child's limited knowledge and viewers' own interpretation.",
        "fr": "Une leçon d’histoire à chaque ambiguïté peut éclipser le savoir limité de l’enfant et l’interprétation du public.",
        "pt": "Uma lição de história em cada ambiguidade pode ofuscar o conhecimento limitado da criança e interpretação do público."
      },
      "thespiritofthebeehive-silence/alternative-a": {
        "nb": "Forklaring i alle pauser kan fjerne betydningen av blikk, venting og det som forblir usagt.",
        "en": "Explanation in every pause can erase the meaning of glances, waiting and what remains unsaid.",
        "fr": "Expliquer chaque pause peut effacer le sens des regards, de l’attente et du non-dit.",
        "pt": "Explicar cada pausa pode apagar o significado dos olhares, da espera e do que fica por dizer."
      },
      "thespiritofthebeehive-silence/alternative-b": {
        "nb": "Maksimal bakgrunnslyd kan maskere enkelte små lyder som ellers ville fått dramatisk betydning.",
        "en": "Maximizing background sound can mask subtle cues that would otherwise gain dramatic meaning.",
        "fr": "Maximiser les sons de fond peut masquer des indices subtils qui prendraient autrement un sens dramatique.",
        "pt": "Maximizar sons de fundo pode mascarar sinais subtis que ganhariam significado dramático."
      }
    }
  },
  "scenario_ali_fear_eats_the_soul_1974": {
    "reflection": {
      "nb": "Hvordan kan døråpninger, gruppeplassering og behersket skuespill gjøre sosial avstand synlig uten å redusere mennesker til typer?",
      "en": "How can doorways, group placement and restrained acting make social distance visible without reducing people to types?",
      "fr": "Comment portes, disposition des groupes et jeu retenu rendent-ils visible la distance sociale sans réduire les personnes à des types ?",
      "pt": "Como podem portas, disposição de grupos e atuação contida tornar visível a distância social sem reduzir pessoas a tipos?"
    },
    "reference": {
      "nb": "Tegn en original scene der en ny deltaker kommer til en sosial samling. Sammenlign gruppens plasseringer, prøv to framføringer og lag en kort realistisk prøveplan.",
      "en": "Draw an original scene where a new participant joins a gathering. Compare group placements, try two performances and make a short realistic rehearsal plan.",
      "fr": "Dessinez une scène originale où une nouvelle personne rejoint une réunion. Comparez les positions du groupe, essayez deux jeux et créez un planning réaliste de répétitions.",
      "pt": "Desenhe uma cena original em que uma nova pessoa chega a um convívio. Compare posições do grupo, experimente duas atuações e crie um plano breve e realista de ensaios."
    },
    "consequences": {
      "alifeareatsthesoul-space/alternative-a": {
        "nb": "Isolerte utsnitt skjuler avstanden mellom grupper og hvordan de deler eller avgrenser rommet.",
        "en": "Isolated framing obscures distance between groups and how they share or divide space.",
        "fr": "Des cadrages isolés masquent la distance entre groupes et leur partage ou division de l’espace.",
        "pt": "Enquadramentos isolados ocultam distância entre grupos e como partilham ou dividem espaço."
      },
      "alifeareatsthesoul-space/alternative-b": {
        "nb": "Forklarende tekster alene mister muligheten til å gjøre sosial eksklusjon lesbar gjennom plassering og kroppsspråk.",
        "en": "Explanatory captions alone lose opportunities to make social exclusion legible through placement and body language.",
        "fr": "Des légendes explicatives seules perdent la possibilité de rendre l’exclusion lisible par les positions et le langage corporel.",
        "pt": "Legendas explicativas por si só perdem oportunidades de tornar exclusão social legível por posição e linguagem corporal."
      },
      "alifeareatsthesoul-schedule/alternative-a": {
        "nb": "Et kort opptak gir mindre rom for omarbeiding og gjør samordnede prøver og forberedelser særlig verdifulle.",
        "en": "A short shoot leaves less room for revisions and makes coordinated rehearsals and preparation especially valuable.",
        "fr": "Un tournage court laisse moins de marge aux révisions et rend répétitions et préparation coordonnées particulièrement précieuses.",
        "pt": "Uma filmagem curta deixa menos margem para revisões e torna ensaios e preparação coordenados especialmente valiosos."
      },
      "alifeareatsthesoul-schedule/alternative-b": {
        "nb": "En dokumentert tidsplan beskriver denne produksjonen, ikke en universell norm for alle filmer.",
        "en": "A documented schedule describes this production, not a universal rule for all films.",
        "fr": "Un planning documenté décrit cette production, non une règle universelle pour tous les films.",
        "pt": "Um plano documentado descreve esta produção, não uma regra universal para todos os filmes."
      },
      "alifeareatsthesoul-melodrama/alternative-b": {
        "nb": "Sjangermessig påvirkning viser forbindelser mellom verk, men er ikke bevis for identisk forfatterskap.",
        "en": "Genre influence shows connections between works but is not evidence of identical authorship.",
        "fr": "L’influence de genre montre des liens entre œuvres sans prouver une même paternité artistique.",
        "pt": "Influência de género mostra ligações entre obras mas não prova autoria idêntica."
      },
      "alifeareatsthesoul-melodrama/alternative-a": {
        "nb": "Faste stereotypier skjuler individuelle valg og kan gjenta fordommene som filmen undersøker kritisk.",
        "en": "Fixed stereotypes obscure individual choices and may reproduce the prejudices the film critically examines.",
        "fr": "Des stéréotypes figés masquent les choix individuels et peuvent reproduire les préjugés que le film examine de manière critique.",
        "pt": "Estereótipos fixos ocultam escolhas individuais e podem reproduzir preconceitos que o filme examina criticamente."
      }
    }
  },
  "scenario_jaws_1975": {
    "reflection": {
      "nb": "Hvordan kan sikkerhetsplanlegging, selektiv visuell informasjon og musikk forme en spenningssekvens?",
      "en": "How can safety planning, selective visual information and music shape a suspense sequence?",
      "fr": "Comment planification de la sécurité, information visuelle sélective et musique façonnent-elles une séquence de suspense ?",
      "pt": "Como podem planeamento de segurança, informação visual seletiva e música moldar uma sequência de suspense?"
    },
    "reference": {
      "nb": "Lag et bildemanus om en ufarlig overraskelse i et kontrollert innemiljø. Sammenlign reaksjonsbilder og gradvis avsløring, prøv originale lydsignaler og noter alternative tørre opptakssteder for en tenkt produksjon.",
      "en": "Storyboard a harmless surprise in a controlled indoor space. Compare reaction shots and gradual revelation, try original sound cues and note alternative dry locations for a fictional production.",
      "fr": "Dessinez une surprise anodine dans un espace intérieur contrôlé. Comparez réactions et révélation progressive, essayez des sons originaux et notez des lieux secs alternatifs pour une production fictive.",
      "pt": "Desenhe uma surpresa inofensiva num espaço interior controlado. Compare reações e revelação gradual, experimente sons originais e registe locais secos alternativos para uma produção fictícia."
    },
    "consequences": {
      "jaws-marine/alternative-a": {
        "nb": "En plan som forutsetter perfekt vær kan miste opptaksdager uten tilgjengelige alternativer.",
        "en": "A schedule assuming perfect weather may lose shooting days without available alternatives.",
        "fr": "Un planning supposant une météo parfaite peut perdre des journées de tournage sans solution de remplacement.",
        "pt": "Um plano que presume clima perfeito pode perder dias de filmagem sem alternativas."
      },
      "jaws-marine/alternative-b": {
        "nb": "Å fortsette under utrygge forhold setter mennesker i fare; utsettelse eller et trygt alternativ må ha prioritet.",
        "en": "Continuing under unsafe conditions endangers people; postponement or a safe alternative must take priority.",
        "fr": "Continuer dans des conditions dangereuses met des personnes en danger ; report ou solution sûre doivent être prioritaires.",
        "pt": "Continuar em condições inseguras põe pessoas em perigo; adiamento ou alternativa segura devem ter prioridade."
      },
      "jaws-withholding/alternative-b": {
        "nb": "Å kreve en upålitelig effekt i alle bilder kan begrense klippemulighetene og gjøre tekniske feil synlige.",
        "en": "Requiring an unreliable effect in every shot can limit editing options and expose technical flaws.",
        "fr": "Exiger un effet peu fiable dans chaque plan peut limiter les options de montage et révéler des défauts techniques.",
        "pt": "Exigir um efeito pouco fiável em cada plano pode limitar opções de montagem e expor falhas técnicas."
      },
      "jaws-withholding/alternative-a": {
        "nb": "Full avsløring i hvert bilde fjerner kontrasten mellom forventning og faktisk synlig informasjon.",
        "en": "Full revelation in every shot removes contrast between anticipation and actual visible information.",
        "fr": "Une révélation complète dans chaque plan supprime le contraste entre attente et information réellement visible.",
        "pt": "Revelação completa em cada plano elimina contraste entre expectativa e informação efetivamente visível."
      },
      "jaws-score/alternative-a": {
        "nb": "Å kopiere et kjent tema gir ikke en selvstendig komposisjonsøvelse og kan kreve rettighetsklarering.",
        "en": "Copying a famous theme does not produce an independent composition exercise and may require rights clearance.",
        "fr": "Copier un thème célèbre ne constitue pas un exercice de composition autonome et peut nécessiter des autorisations.",
        "pt": "Copiar um tema famoso não constitui exercício autónomo de composição e pode exigir autorizações."
      },
      "jaws-score/alternative-b": {
        "nb": "Konstant spenningsmusikk kan gjøre kontrasten til stillhet mindre virkningsfull og gi færre rytmiske variasjoner.",
        "en": "Constant suspense music can weaken contrast with silence and reduce rhythmic variation.",
        "fr": "Une musique de suspense constante peut affaiblir le contraste avec le silence et réduire les variations rythmiques.",
        "pt": "Música de suspense constante pode enfraquecer contraste com silêncio e reduzir variações rítmicas."
      }
    }
  },
  "scenario_dog_day_afternoon_1975": {
    "reflection": {
      "nb": "Hvordan kan lyttende skuespill, skiftende dagslys og medieperspektiv endre en scene i ett rom?",
      "en": "How can attentive acting, changing daylight and media perspective transform a scene in one room?",
      "fr": "Comment jeu à l’écoute, lumière changeante et perspective médiatique transforment-ils une scène dans une pièce ?",
      "pt": "Como podem atuação atenta, luz variável e perspetiva mediática transformar uma cena numa sala?"
    },
    "reference": {
      "nb": "Lag en fiktiv diskusjon om et bibliotekmøte. Øv reaksjoner sammen, tegn to lysstadier og sammenlign privat dialog med en tydelig fiktiv offentlig melding.",
      "en": "Create a fictional discussion about a library meeting. Rehearse reactions together, draw two lighting states and compare private dialogue with a clearly fictional public bulletin.",
      "fr": "Créez une discussion fictive sur une réunion de bibliothèque. Répétez les réactions ensemble, dessinez deux états lumineux et comparez dialogue privé et bulletin public clairement fictif.",
      "pt": "Crie uma discussão fictícia sobre uma reunião de biblioteca. Ensaie reações em conjunto, desenhe dois estados de luz e compare diálogo privado com boletim público claramente fictício."
    },
    "consequences": {
      "dogdayafternoon-rehearsal/alternative-b": {
        "nb": "Uten observasjon av prøvene kan fotografen gå glipp av reaksjoner og komposisjoner som oppstår i samspillet.",
        "en": "Without observing rehearsals, the cinematographer may miss reactions and compositions emerging from interaction.",
        "fr": "Sans observer les répétitions, le chef opérateur peut manquer des réactions et compositions issues du jeu collectif.",
        "pt": "Sem observar ensaios, o diretor de fotografia pode perder reações e composições surgidas da interação."
      },
      "dogdayafternoon-rehearsal/alternative-a": {
        "nb": "Isolerte prøver gir mindre grunnlag for å utvikle lytting, avbrytelser og felles rytme.",
        "en": "Isolated rehearsals provide less basis for listening, interruptions and shared rhythm.",
        "fr": "Des répétitions isolées offrent moins de possibilités de développer écoute, interruptions et rythme commun.",
        "pt": "Ensaios isolados oferecem menos oportunidades de desenvolver escuta, interrupções e ritmo comum."
      },
      "dogdayafternoon-daylight/alternative-a": {
        "nb": "Uendret lys kan svekke opplevelsen av at tiden går i et sammenhengende drama.",
        "en": "Unchanging light can weaken the sense of time passing in a continuous drama.",
        "fr": "Une lumière inchangée peut affaiblir la sensation du temps qui passe dans un drame continu.",
        "pt": "Luz inalterada pode enfraquecer a sensação de passagem do tempo num drama contínuo."
      },
      "dogdayafternoon-daylight/alternative-b": {
        "nb": "Et stillbilde kan vise kontrast, men fastslår ikke alene historisk eksponering.",
        "en": "A still can show contrast but cannot independently establish historical exposure.",
        "fr": "Une image fixe montre le contraste sans établir à elle seule l’exposition historique.",
        "pt": "Uma imagem fixa pode mostrar contraste mas não estabelece por si só exposição histórica."
      },
      "dogdayafternoon-media/alternative-a": {
        "nb": "En oppdiktet melding kan undersøke medienes rolle, men må ikke feilmerkes som virkelig reportasje.",
        "en": "An invented bulletin can examine media's role but must not be mislabeled as actual reporting.",
        "fr": "Un bulletin inventé peut étudier le rôle des médias mais ne doit pas être présenté comme reportage réel.",
        "pt": "Um boletim inventado pode estudar o papel dos meios de comunicação mas não deve ser apresentado como reportagem real."
      },
      "dogdayafternoon-media/alternative-b": {
        "nb": "Offentlig oppfatning kan være selektiv og motstridende; den erstatter ikke uavhengig dokumentasjon.",
        "en": "Public perception can be selective and contradictory; it does not replace independent evidence.",
        "fr": "La perception publique peut être sélective et contradictoire ; elle ne remplace pas les preuves indépendantes.",
        "pt": "A perceção pública pode ser seletiva e contraditória; não substitui provas independentes."
      }
    }
  },
  "scenario_taxi_driver_1976": {
    "reflection": {
      "nb": "Hvordan kan bilde og musikk skape kritisk avstand til en upålitelig forteller?",
      "en": "How can image and music create critical distance from an unreliable narrator?",
      "fr": "Comment image et musique créent-elles une distance critique envers un narrateur peu fiable ?",
      "pt": "Como podem imagem e música criar distância crítica face a um narrador pouco fiável?"
    },
    "reference": {
      "nb": "Tegn en ufarlig byscene med en subjektiv kommentar som ikke stemmer helt med bildet. Sammenlign reflektert lys og to originale musikalske stemninger.",
      "en": "Storyboard a benign urban scene with subjective commentary that does not entirely match the image. Compare reflected light and two original musical moods.",
      "fr": "Dessinez une scène urbaine anodine avec un commentaire subjectif qui ne correspond pas entièrement à l’image. Comparez lumière réfléchie et deux ambiances musicales originales.",
      "pt": "Desenhe uma cena urbana inofensiva com comentário subjetivo que não corresponde totalmente à imagem. Compare luz refletida e dois ambientes musicais originais."
    },
    "consequences": {
      "taxidriver-viewpoint/alternative-a": {
        "nb": "En fiktiv fortellers vurderinger kan være fordreide og må ikke forveksles med objektiv kunnskap om mennesker eller byen.",
        "en": "A fictional narrator's judgments may be distorted and must not be confused with objective knowledge about people or the city.",
        "fr": "Les jugements d’un narrateur fictif peuvent être déformés et ne doivent pas être confondus avec un savoir objectif sur les personnes ou la ville.",
        "pt": "Juízos de um narrador fictício podem ser distorcidos e não devem ser confundidos com conhecimento objetivo sobre pessoas ou a cidade."
      },
      "taxidriver-viewpoint/alternative-b": {
        "nb": "Uten motstridende visuelle holdepunkter blir det vanskeligere å oppfatte begrensningene i fortellerens perspektiv.",
        "en": "Without contrasting visual evidence, limitations in the narrator's perspective become harder to recognize.",
        "fr": "Sans indices visuels contradictoires, les limites du point de vue narratif deviennent moins perceptibles.",
        "pt": "Sem indícios visuais contraditórios, torna-se mais difícil reconhecer limites da perspetiva narrativa."
      },
      "taxidriver-city/alternative-a": {
        "nb": "Ekspresjonistisk byfoto former en opplevelse av byen og er ikke nøytral dokumentasjon av dens befolkning.",
        "en": "Expressionistic city photography shapes an experience of the city and is not neutral evidence about its population.",
        "fr": "La photographie urbaine expressionniste façonne une expérience de la ville et ne constitue pas une preuve neutre sur sa population.",
        "pt": "Fotografia urbana expressionista molda uma experiência da cidade e não constitui prova neutra sobre a população."
      },
      "taxidriver-city/alternative-b": {
        "nb": "Fargen i en filmkopi påvirkes av flere ledd og identifiserer ikke alene kamerainnstillingene ved opptak.",
        "en": "Color in a film print is shaped by several stages and cannot independently identify original camera settings.",
        "fr": "La couleur d’une copie dépend de plusieurs étapes et n’identifie pas à elle seule les réglages originaux de la caméra.",
        "pt": "A cor de uma cópia depende de várias etapas e não identifica por si só configurações originais da câmara."
      },
      "taxidriver-music/alternative-b": {
        "nb": "Å gi klipperen hele musikkrediteringen skjuler komponistens selvstendige arbeid og samspillet mellom fagene.",
        "en": "Crediting the editor for all music obscures the composer's distinct work and the interaction between crafts.",
        "fr": "Attribuer toute la musique au monteur masque le travail du compositeur et l’interaction des métiers.",
        "pt": "Creditar toda a música ao montador oculta o trabalho distinto do compositor e a interação entre funções."
      },
      "taxidriver-music/alternative-a": {
        "nb": "Musikk kan uttrykke ømhet, uro eller motsetning uten å bekrefte fortellerens vurderinger.",
        "en": "Music may express tenderness, unease or contradiction without endorsing the narrator's judgments.",
        "fr": "La musique peut exprimer tendresse, inquiétude ou contradiction sans confirmer les jugements du narrateur.",
        "pt": "A música pode expressar ternura, inquietação ou contradição sem confirmar juízos do narrador."
      }
    }
  },
  "scenario_star_wars_1977": {
    "reflection": {
      "nb": "Hvordan kan slitasje i design, samordnet effektarbeid og originale lyder gi en oppdiktet verden en troverdig historie?",
      "en": "How can wear in design, coordinated effects and original sounds give an invented world a credible history?",
      "fr": "Comment usure des décors, effets coordonnés et sons originaux donnent-ils une histoire crédible à un monde inventé ?",
      "pt": "Como podem desgaste no design, efeitos coordenados e sons originais dar uma história credível a um mundo inventado?"
    },
    "reference": {
      "nb": "Design en egen fiktiv hverdagsgjenstand med tegn på bruk. Tegn et effektbilde med felles referanser og lag tre originale lydvarianter for gjenstanden.",
      "en": "Design an original fictional everyday object showing use. Draw an effects shot with shared references and create three original sound variants for the object.",
      "fr": "Concevez un objet quotidien fictif original portant des traces d’usage. Dessinez un plan à effets avec références communes et créez trois variantes sonores originales.",
      "pt": "Crie um objeto quotidiano fictício original com marcas de uso. Desenhe um plano com efeitos e referências comuns e crie três variantes sonoras originais."
    },
    "consequences": {
      "starwars-design/alternative-a": {
        "nb": "Helt nye overflater kan skjule forskjeller i alder, vedlikehold og bruk som gir en verden visuell historie.",
        "en": "Entirely pristine surfaces may conceal differences in age, maintenance and use that give a world visual history.",
        "fr": "Des surfaces toutes neuves peuvent masquer différences d’âge, d’entretien et d’usage qui donnent une histoire visuelle au monde.",
        "pt": "Superfícies inteiramente novas podem ocultar diferenças de idade, manutenção e uso que dão história visual ao mundo."
      },
      "starwars-design/alternative-b": {
        "nb": "Kopiering av kjente rekvisitter gir mindre læring om hvordan form og slitasje kan fortelle en egen historie.",
        "en": "Copying recognizable props offers less learning about how form and wear can tell an original story.",
        "fr": "Copier des accessoires reconnaissables apprend moins sur la façon dont forme et usure racontent une histoire originale.",
        "pt": "Copiar adereços reconhecíveis ensina menos sobre como forma e desgaste contam uma história original."
      },
      "starwars-pipeline/alternative-b": {
        "nb": "Effekter alene sikrer ikke sammenheng dersom komposisjon og fortellingsrytme ikke er samordnet.",
        "en": "Effects alone cannot ensure continuity if composition and narrative rhythm are not coordinated.",
        "fr": "Les effets seuls ne garantissent pas la continuité si composition et rythme narratif ne sont pas coordonnés.",
        "pt": "Efeitos por si só não garantem continuidade se composição e ritmo narrativo não estiverem coordenados."
      },
      "starwars-pipeline/alternative-a": {
        "nb": "Uavhengige effektbilder kan gi uforenlige målestokker og bevegelsesretninger når scenen klippes sammen.",
        "en": "Independent effects shots can create incompatible scales and movement directions when edited into a scene.",
        "fr": "Des plans à effets indépendants peuvent produire des échelles et directions incompatibles au montage.",
        "pt": "Planos com efeitos independentes podem criar escalas e direções incompatíveis ao montar a cena."
      },
      "starwars-soundworld/alternative-a": {
        "nb": "Én uvedkommende lyd for alle objekter svekker muligheten til å skille materialer og funksjoner auditivt.",
        "en": "One unrelated sound for every object weakens auditory distinctions between materials and functions.",
        "fr": "Un même son sans rapport pour tous les objets affaiblit les distinctions auditives entre matières et fonctions.",
        "pt": "Um som sem relação para todos os objetos enfraquece distinções auditivas entre materiais e funções."
      },
      "starwars-soundworld/alternative-b": {
        "nb": "Kopiering av særegne innspillinger kan kreve tillatelse og erstatter ikke utvikling av et eget lydbibliotek.",
        "en": "Copying distinctive recordings may require permission and does not replace developing an original sound library.",
        "fr": "Copier des enregistrements distinctifs peut nécessiter une autorisation et ne remplace pas la création d’une sonothèque originale.",
        "pt": "Copiar gravações distintivas pode exigir autorização e não substitui criar uma biblioteca sonora original."
      }
    }
  },
  "scenario_amarcord_1973": {
    "reflection": {
      "nb": "Hvordan kan sesonger, tilbakevendende figurer og stiliserte miljøer forme et kollektivt minne?",
      "en": "How can seasons, recurring characters and stylized settings shape collective memory?",
      "fr": "Comment saisons, personnages récurrents et décors stylisés façonnent-ils une mémoire collective ?",
      "pt": "Como podem estações, personagens recorrentes e ambientes estilizados moldar memória coletiva?"
    },
    "reference": {
      "nb": "Tegn tre fiktive årstidsbilder fra samme småby. Gjenta en figur og et fargemotiv; skill oppdiktet satire fra undersøkte historiske forhold.",
      "en": "Draw three fictional seasonal images of the same small town. Repeat a character and color motif; distinguish invented satire from researched historical conditions.",
      "fr": "Dessinez trois images saisonnières fictives de la même petite ville. Répétez un personnage et un motif chromatique ; distinguez satire inventée et contexte historique étudié.",
      "pt": "Desenhe três imagens sazonais fictícias da mesma vila. Repita uma personagem e um motivo cromático; distinga sátira inventada e contexto histórico investigado."
    },
    "consequences": {
      "amarcord-memory/alternative-a": {
        "nb": "Personlig inspirasjon og oppdiktede minner må skilles fra dokumenterte biografiske hendelser.",
        "en": "Personal inspiration and invented memories must be distinguished from documented biographical events.",
        "fr": "L’inspiration personnelle et les souvenirs inventés doivent être distingués des événements biographiques documentés.",
        "pt": "Inspiração pessoal e memórias inventadas devem distinguir-se de acontecimentos biográficos documentados."
      },
      "amarcord-memory/alternative-b": {
        "nb": "Urelaterte episoder mister forbindelsene som kan skapes gjennom tilbakevendende steder, figurer og årstider.",
        "en": "Unrelated episodes lose connections created by recurring places, characters and seasons.",
        "fr": "Des épisodes sans lien perdent les connexions créées par lieux, personnages et saisons récurrents.",
        "pt": "Episódios sem ligação perdem conexões criadas por lugares, personagens e estações recorrentes."
      },
      "amarcord-sets/alternative-b": {
        "nb": "Uavhengige design- og fotovalg kan gi konflikter mellom kostymer, lys og stiliserte bakgrunner.",
        "en": "Independent design and photography choices may create conflicts between costumes, light and stylized backgrounds.",
        "fr": "Des choix indépendants de décor et photographie peuvent créer des conflits entre costumes, lumière et fonds stylisés.",
        "pt": "Escolhas independentes de cenografia e fotografia podem criar conflitos entre figurinos, luz e fundos estilizados."
      },
      "amarcord-sets/alternative-a": {
        "nb": "Å anta opptak på virkelige steder overalt skjuler studioets dokumenterte rekonstruksjon av byen.",
        "en": "Assuming location shooting throughout obscures the studio's documented reconstruction of the town.",
        "fr": "Supposer un tournage entièrement en décors naturels masque la reconstruction documentée de la ville en studio.",
        "pt": "Presumir filmagem inteiramente em locais reais oculta a reconstrução documentada da vila em estúdio."
      },
      "amarcord-history/alternative-a": {
        "nb": "Karikatur forstørrer trekk for et satirisk formål og kan ikke brukes som nøytral dokumentasjon.",
        "en": "Caricature exaggerates features for satire and cannot be used as neutral evidence.",
        "fr": "La caricature amplifie des traits à des fins satiriques et ne constitue pas une preuve neutre.",
        "pt": "Caricatura exagera traços para fins satíricos e não pode servir como prova neutra."
      },
      "amarcord-history/alternative-b": {
        "nb": "Uten politisk kontekst blir det vanskeligere å forstå hvilke sosiale forestillinger og autoriteter satiren retter seg mot.",
        "en": "Without political context, it becomes harder to understand which social assumptions and authorities the satire addresses.",
        "fr": "Sans contexte politique, il devient difficile de comprendre les idées sociales et autorités visées par la satire.",
        "pt": "Sem contexto político, torna-se difícil compreender pressupostos sociais e autoridades visados pela sátira."
      }
    }
  },
  "scenario_manila_in_the_claws_of_light_1975": {
    "reflection": {
      "nb": "Hvordan kan byens rom, materielle vilkår og samarbeid med skuespillere gi en sosialrealistisk fortelling dybde?",
      "en": "How can urban space, material conditions and collaboration with performers deepen a social realist narrative?",
      "fr": "Comment espace urbain, conditions matérielles et collaboration avec les interprètes approfondissent-ils un récit réaliste social ?",
      "pt": "Como podem espaço urbano, condições materiais e colaboração com intérpretes aprofundar uma narrativa realista social?"
    },
    "reference": {
      "nb": "Tegn en original hverdagsscene med bolig, arbeidsmiljø og en tydelig handlende figur. Planlegg samtykkebasert regi og før en egen logg over utgave og restaurering.",
      "en": "Storyboard an original everyday scene with housing, work environment and a character with agency. Plan consent-based direction and keep a separate edition and restoration log.",
      "fr": "Dessinez une scène quotidienne originale avec logement, milieu de travail et personnage autonome. Prévoyez une direction fondée sur le consentement et un registre distinct des éditions et restaurations.",
      "pt": "Desenhe uma cena quotidiana original com habitação, ambiente de trabalho e personagem com autonomia. Planeie direção baseada em consentimento e registo separado de edições e restauros."
    },
    "consequences": {
      "manilaintheclawsoflight-city/alternative-b": {
        "nb": "En iscenesatt scene kan formidle sosial erfaring, men dokumenterer ikke alene en virkelig hendelse.",
        "en": "A staged scene can convey social experience but does not independently document an actual event.",
        "fr": "Une scène mise en scène peut transmettre une expérience sociale sans documenter à elle seule un événement réel.",
        "pt": "Uma cena encenada pode transmitir experiência social mas não documenta por si só um acontecimento real."
      },
      "manilaintheclawsoflight-city/alternative-a": {
        "nb": "Pittoresk bakgrunn alene skjuler forholdet mellom byens infrastruktur, arbeid og figurens handlingsrom.",
        "en": "Picturesque scenery alone obscures relationships between urban infrastructure, work and the character's agency.",
        "fr": "Un décor pittoresque seul masque les rapports entre infrastructures urbaines, travail et marge d’action du personnage.",
        "pt": "Cenário pitoresco por si só oculta relações entre infraestrutura urbana, trabalho e autonomia da personagem."
      },
      "manilaintheclawsoflight-casting/alternative-a": {
        "nb": "Deltakere uten profesjonell erfaring kan fortsatt trenge tydelig veiledning og felles forståelse av scenen.",
        "en": "Participants without professional experience may still need clear direction and shared understanding of the scene.",
        "fr": "Les participants non professionnels peuvent néanmoins avoir besoin d’indications claires et d’une compréhension commune de la scène.",
        "pt": "Participantes sem experiência profissional podem precisar de orientação clara e compreensão comum da cena."
      },
      "manilaintheclawsoflight-casting/alternative-b": {
        "nb": "Manglende samtykke undergraver deltakernes autonomi og gjør produksjonen etisk uforsvarlig.",
        "en": "Lack of consent undermines participant agency and makes production ethically unacceptable.",
        "fr": "L’absence de consentement compromet l’autonomie des participants et rend la production éthiquement inacceptable.",
        "pt": "Falta de consentimento compromete autonomia dos participantes e torna a produção eticamente inaceitável."
      },
      "manilaintheclawsoflight-versions/alternative-a": {
        "nb": "Spilletidsforskjeller kan ha flere årsaker; sensur må dokumenteres særskilt før den brukes som forklaring.",
        "en": "Runtime differences can have several causes; censorship must be documented separately before being used as an explanation.",
        "fr": "Les écarts de durée peuvent avoir plusieurs causes ; la censure doit être documentée séparément avant de servir d’explication.",
        "pt": "Diferenças de duração podem ter várias causas; censura deve ser documentada separadamente antes de servir de explicação."
      },
      "manilaintheclawsoflight-versions/alternative-b": {
        "nb": "Restaurering er arbeid med bevarte elementer og må krediteres separat fra den opprinnelige fotograferingen.",
        "en": "Restoration works with surviving elements and must be credited separately from original cinematography.",
        "fr": "La restauration travaille sur les éléments conservés et doit être créditée séparément de la photographie originale.",
        "pt": "Restauro trabalha com elementos preservados e deve ser creditado separadamente da fotografia original."
      }
    }
  },
  "scenario_the_battle_of_chile_part_i_1975": {
    "reflection": {
      "nb": "Hvordan kan kildeproveniens, feltopptak og klipping belyse et historisk dokument uten å skjule usikkerhet?",
      "en": "How can source provenance, field recording and editing illuminate a historical document without concealing uncertainty?",
      "fr": "Comment provenance, prises de vues de terrain et montage éclairent-ils un document historique sans masquer l’incertitude ?",
      "pt": "Como podem proveniência, registo de campo e montagem esclarecer um documento histórico sem ocultar incerteza?"
    },
    "reference": {
      "nb": "Lag en kildelogg for et kort historisk utdrag med opphav, dato, kontekst og ukjente opplysninger. Skill opprinnelig lyd, fortellerkommentar og klipperens sammenstilling.",
      "en": "Create a source log for a brief historical excerpt with origin, date, context and unknown details. Distinguish original sound, narration and editorial juxtaposition.",
      "fr": "Créez un registre de sources pour un bref extrait historique avec origine, date, contexte et inconnues. Distinguez son original, commentaire et juxtaposition au montage.",
      "pt": "Crie um registo de fontes para um breve excerto histórico com origem, data, contexto e incógnitas. Distinga som original, narração e justaposição na montagem."
    },
    "consequences": {
      "thebattleofchileparti-evidence/alternative-a": {
        "nb": "Et opptak viser et avgrenset utsnitt og kan ikke alene forklare alle historiske årsaker.",
        "en": "Footage shows a limited view and cannot independently explain all historical causes.",
        "fr": "Une prise de vues montre un fragment et ne peut expliquer à elle seule toutes les causes historiques.",
        "pt": "Um registo mostra um recorte limitado e não explica por si só todas as causas históricas."
      },
      "thebattleofchileparti-evidence/alternative-b": {
        "nb": "Uten kontekst kan et arkivutdrag få en betydning som ikke støttes av den opprinnelige situasjonen.",
        "en": "Without context, an archival excerpt may acquire a meaning unsupported by its original situation.",
        "fr": "Sans contexte, un extrait d’archive peut acquérir un sens non étayé par la situation originale.",
        "pt": "Sem contexto, um excerto de arquivo pode ganhar significado não sustentado pela situação original."
      },
      "thebattleofchileparti-crew/alternative-a": {
        "nb": "En regissørkreditering alene skjuler arbeidet med feltopptak, lyd og dokumentarens senere klipping.",
        "en": "Crediting the director alone obscures field recording, sound and the documentary's later editing.",
        "fr": "Créditer le seul réalisateur masque prises de vues de terrain, son et montage ultérieur du documentaire.",
        "pt": "Creditar apenas o realizador oculta registo de campo, som e montagem posterior do documentário."
      },
      "thebattleofchileparti-crew/alternative-b": {
        "nb": "Restaurering bevarer og bearbeider opptak i ettertid; den er ikke en del av den opprinnelige feltregistreringen.",
        "en": "Restoration preserves and treats footage later; it is not part of the original field capture.",
        "fr": "La restauration conserve et traite les images ultérieurement ; elle ne fait pas partie de la prise de vues originale.",
        "pt": "Restauro preserva e trata imagens posteriormente; não faz parte do registo de campo original."
      },
      "thebattleofchileparti-sound/alternative-b": {
        "nb": "En fortellerstemme som skjuler usikkerhet kan gjøre redaksjonelle slutninger til tilsynelatende sikre fakta.",
        "en": "Narration that erases uncertainty may turn editorial inferences into apparently certain facts.",
        "fr": "Une narration effaçant l’incertitude peut transformer des déductions éditoriales en faits apparemment certains.",
        "pt": "Narração que apaga incerteza pode transformar inferências editoriais em factos aparentemente certos."
      },
      "thebattleofchileparti-sound/alternative-a": {
        "nb": "Lyd og bilde fra ulike kilder må ikke framstilles som samtidige uten belegg; det kan skape en uriktig historisk forbindelse.",
        "en": "Sound and image from different sources must not be presented as simultaneous without evidence; that may create a false historical connection.",
        "fr": "Son et image de sources différentes ne doivent pas être présentés comme simultanés sans preuve ; cela peut créer un faux lien historique.",
        "pt": "Som e imagem de fontes diferentes não devem ser apresentados como simultâneos sem prova; isso pode criar uma falsa ligação histórica."
      }
    }
  },
  "scenario_a_clockwork_orange_1971": {
    "reflection": {
      "nb": "Hvordan kan arkitektur, visuell progresjon og musikalsk kontrapunkt forme en kritisk tolkning av filmens uttrykk?",
      "en": "How can architecture, visual progression and musical counterpoint shape a critical interpretation of cinematic expression?",
      "fr": "Comment architecture, progression visuelle et contrepoint musical façonnent-ils une interprétation critique de l’expression filmique ?",
      "pt": "Como podem arquitetura, progressão visual e contraponto musical moldar interpretação crítica da expressão cinematográfica?"
    },
    "reference": {
      "nb": "Tegn en original ufarlig scene i et modernistisk venterom. Prøv tre ulike paletter og sammenlign en rolig og en leken egen lydsekvens; diskuter hvordan uttrykket påvirker tolkningen.",
      "en": "Storyboard an original benign scene in a modernist waiting room. Try three palettes and compare calm and playful original cues; discuss how expression affects interpretation.",
      "fr": "Dessinez une scène originale anodine dans une salle d’attente moderniste. Essayez trois palettes et comparez des sons originaux calmes et ludiques ; discutez leur effet sur l’interprétation.",
      "pt": "Desenhe uma cena original inofensiva numa sala de espera modernista. Experimente três paletas e compare sons originais calmos e lúdicos; discuta o efeito na interpretação."
    },
    "consequences": {
      "aclockworkorange-architecture/alternative-a": {
        "nb": "Å anta at alle bygninger var studiokonstruksjoner skjuler filmens dokumenterte bruk av eksisterende arkitektur.",
        "en": "Assuming all buildings were constructed sets obscures the film's documented use of existing architecture.",
        "fr": "Supposer tous les bâtiments construits en studio masque l’usage documenté de l’architecture existante.",
        "pt": "Presumir todos os edifícios construídos em estúdio oculta uso documentado de arquitetura existente."
      },
      "aclockworkorange-architecture/alternative-b": {
        "nb": "Uten felles form- og fargereferanser kan forskjellige steder miste sin visuelle forbindelse i fiksjonen.",
        "en": "Without shared references for form and color, different locations may lose their visual connection in fiction.",
        "fr": "Sans références communes de forme et de couleur, différents lieux peuvent perdre leur lien visuel dans la fiction.",
        "pt": "Sem referências comuns de forma e cor, locais diferentes podem perder ligação visual na ficção."
      },
      "aclockworkorange-progression/alternative-b": {
        "nb": "En moderne kopi fastslår ikke alene eksponeringsmålingene eller bearbeidingen ved historiske opptak.",
        "en": "A modern copy cannot independently establish exposure measurements or processing during historical filming.",
        "fr": "Une copie moderne n’établit pas à elle seule les mesures d’exposition ou le traitement du tournage historique.",
        "pt": "Uma cópia moderna não estabelece por si só medições de exposição ou processamento da filmagem histórica."
      },
      "aclockworkorange-progression/alternative-a": {
        "nb": "Uendret visuelt uttrykk reduserer kontrasten mellom fortellingens ulike faser og deres betydning.",
        "en": "Unchanging visual treatment reduces contrast between narrative phases and their meanings.",
        "fr": "Un traitement visuel inchangé réduit le contraste entre les phases narratives et leurs significations.",
        "pt": "Tratamento visual inalterado reduz contraste entre fases narrativas e seus significados."
      },
      "aclockworkorange-counterpoint/alternative-a": {
        "nb": "Musikk som alltid gjentar bildets stemning fjerner muligheten til å skape kritisk avstand gjennom kontrast.",
        "en": "Music that always duplicates the image's mood removes opportunities for critical distance through contrast.",
        "fr": "Une musique qui reproduit toujours l’ambiance de l’image supprime la possibilité de distance critique par contraste.",
        "pt": "Música que sempre duplica ambiente da imagem elimina oportunidades de distância crítica por contraste."
      },
      "aclockworkorange-counterpoint/alternative-b": {
        "nb": "Kopiering av eksisterende innspillinger kan kreve tillatelse og erstatter ikke en selvstendig undersøkelse av musikalsk kontrapunkt.",
        "en": "Copying existing recordings may require permission and does not replace an independent exploration of musical counterpoint.",
        "fr": "Copier des enregistrements existants peut nécessiter une autorisation et ne remplace pas une exploration autonome du contrepoint musical.",
        "pt": "Copiar gravações existentes pode exigir autorização e não substitui exploração autónoma do contraponto musical."
      }
    }
  },
  "scenario_scenes_from_a_marriage_1974": {
    "reflection": {
      "nb": "Hvordan kan episodeform, intimt skuespill og komprimering endre opplevelsen av en relasjon over tid?",
      "en": "How can episodic form, intimate acting and compression change the experience of a relationship over time?",
      "fr": "Comment forme épisodique, jeu intime et compression modifient-ils l’expérience d’une relation dans le temps ?",
      "pt": "Como podem forma episódica, atuação íntima e compressão alterar a experiência de uma relação ao longo do tempo?"
    },
    "reference": {
      "nb": "Skriv tre korte originale samtaler mellom to voksne. Planlegg episodiske vendepunkter og prøv ulike avstander og pauser; tegn en separat komprimert kinoversjon.",
      "en": "Write three short original conversations between two adults. Plan episodic turning points and test distances and pauses; outline a separate compressed theatrical version.",
      "fr": "Écrivez trois courtes conversations originales entre deux adultes. Prévoyez les tournants épisodiques et testez distances et pauses ; esquissez une version cinéma condensée distincte.",
      "pt": "Escreva três conversas originais breves entre dois adultos. Planeie viragens episódicas e teste distâncias e pausas; esboce uma versão de cinema condensada separada."
    },
    "consequences": {
      "scenesfromamarriage-format/alternative-b": {
        "nb": "En antakelse om stort kinobudsjett skjuler muligheten for en mindre, konsentrert TV-produksjon.",
        "en": "Assuming a large theatrical budget obscures the possibility of a smaller, concentrated television production.",
        "fr": "Supposer un grand budget de cinéma masque la possibilité d’une production télévisuelle plus modeste et concentrée.",
        "pt": "Presumir um grande orçamento cinematográfico oculta a possibilidade de produção televisiva menor e concentrada."
      },
      "scenesfromamarriage-format/alternative-a": {
        "nb": "Urelaterte episoder mister den gradvise utviklingen av forholdet og forbindelsene mellom tidligere og senere samtaler.",
        "en": "Unrelated episodes lose the gradual development of the relationship and connections between earlier and later conversations.",
        "fr": "Des épisodes indépendants perdent l’évolution progressive de la relation et les liens entre conversations antérieures et ultérieures.",
        "pt": "Episódios sem ligação perdem evolução gradual da relação e conexões entre conversas anteriores e posteriores."
      },
      "scenesfromamarriage-intimacy/alternative-a": {
        "nb": "Ekstreme nærbilder som standard kan skjule avstand og kroppslig samspill når scenen trenger et bredere utsnitt.",
        "en": "Default extreme close-ups may obscure distance and physical interaction when the scene needs wider framing.",
        "fr": "Des très gros plans systématiques peuvent masquer distance et interaction corporelle lorsque la scène exige un cadre plus large.",
        "pt": "Grandes planos extremos por defeito podem ocultar distância e interação corporal quando a cena precisa de enquadramento mais amplo."
      },
      "scenesfromamarriage-intimacy/alternative-b": {
        "nb": "Kamerabevegelse erstatter ikke prøver av lytting, pauser og reaksjoner mellom utøverne.",
        "en": "Camera movement cannot replace rehearsing listening, pauses and reactions between performers.",
        "fr": "Le mouvement de caméra ne remplace pas la répétition de l’écoute, des pauses et réactions entre interprètes.",
        "pt": "Movimento de câmara não substitui ensaios de escuta, pausas e reações entre intérpretes."
      },
      "scenesfromamarriage-editions/alternative-a": {
        "nb": "Å likestille TV- og kinoutgaven skjuler hvordan komprimering kan endre utvikling, pauser og rytme.",
        "en": "Equating television and theatrical editions obscures how compression can alter development, pauses and rhythm.",
        "fr": "Assimiler versions télévisuelle et cinéma masque comment la compression peut modifier évolution, pauses et rythme.",
        "pt": "Equiparar edições de televisão e cinema oculta como compressão pode alterar evolução, pausas e ritmo."
      },
      "scenesfromamarriage-editions/alternative-b": {
        "nb": "Materiale utelatt i en kortere utgave er ikke nødvendigvis tapt; det kan være bevart i den lengre serien.",
        "en": "Material omitted in a shorter edition is not necessarily lost; it may survive in the longer series.",
        "fr": "Un matériau omis dans une version courte n’est pas nécessairement perdu ; il peut subsister dans la série longue.",
        "pt": "Material omitido numa edição curta não está necessariamente perdido; pode sobreviver na série longa."
      }
    }
  },
  "scenario_manhattan_1979": {
    "reflection": {
      "nb": "Hvordan kan svart-hvitt-foto og bred komposisjon forme et subjektivt byportrett?",
      "en": "How can monochrome photography and wide composition shape a subjective city portrait?",
      "fr": "Comment photographie monochrome et composition large façonnent-elles un portrait urbain subjectif ?",
      "pt": "Como podem fotografia monocromática e composição ampla moldar um retrato urbano subjetivo?"
    },
    "reference": {
      "nb": "Tegn en egen bysilhuett med tre gråtoner og en samtale i bredformat. Lag en separat bordmodell av en stjernehimmel og noter forskjellen mellom modell og lokasjon.",
      "en": "Draw an original city silhouette in three gray tones and a widescreen conversation. Make a separate tabletop model of a starry sky and distinguish model from location.",
      "fr": "Dessinez une silhouette urbaine originale en trois gris et une conversation en écran large. Créez une maquette de ciel étoilé et distinguez maquette et lieu réel.",
      "pt": "Desenhe uma silhueta urbana original em três cinzentos e uma conversa em formato largo. Crie uma maquete de céu estrelado e distinga maquete e local real."
    },
    "consequences": {
      "manhattan-monochrome/alternative-a": {
        "nb": "Uten toneskille kan forgrunn og bakgrunn flyte sammen, slik at silhuetten mister lesbarhet.",
        "en": "Without tonal separation, foreground and background may merge, making silhouettes less legible.",
        "fr": "Sans séparation tonale, premier plan et fond peuvent se confondre, réduisant la lisibilité des silhouettes.",
        "pt": "Sem separação tonal, primeiro plano e fundo podem fundir-se, reduzindo a legibilidade das silhuetas."
      },
      "manhattan-monochrome/alternative-b": {
        "nb": "Et stilisert byportrett velger ut motiver og kan ikke alene dokumentere hele byens sosiale virkelighet.",
        "en": "A stylized city portrait selects motifs and cannot independently document the city's entire social reality.",
        "fr": "Un portrait urbain stylisé sélectionne des motifs et ne documente pas à lui seul toute la réalité sociale de la ville.",
        "pt": "Um retrato urbano estilizado seleciona motivos e não documenta por si só toda a realidade social da cidade."
      },
      "manhattan-widescreen/alternative-a": {
        "nb": "Isolerte nærbilder mister samspillet mellom personene og det tomme rommet rundt dem.",
        "en": "Isolated close-ups lose the interplay between people and surrounding negative space.",
        "fr": "Des gros plans isolés perdent le jeu entre personnages et espace vide environnant.",
        "pt": "Grandes planos isolados perdem a interação entre pessoas e espaço vazio circundante."
      },
      "manhattan-widescreen/alternative-b": {
        "nb": "Bildeformatet gir kompositoriske muligheter, men skuespillerstil må fortsatt utvikles gjennom regi og prøver.",
        "en": "The aspect ratio offers compositional possibilities, but acting style still requires direction and rehearsal.",
        "fr": "Le format offre des possibilités de composition, mais le jeu exige encore direction et répétitions.",
        "pt": "O formato oferece possibilidades de composição, mas a atuação continua a exigir direção e ensaios."
      },
      "manhattan-planetarium/alternative-a": {
        "nb": "Et himmelmotiv kan konstrueres med modeller og optiske elementer; motivet beviser ikke et opptak i verdensrommet.",
        "en": "Celestial imagery can be constructed using models and optical elements; the subject does not prove photography in space.",
        "fr": "Une image céleste peut être construite avec maquettes et éléments optiques ; le sujet ne prouve pas une prise de vues dans l’espace.",
        "pt": "Uma imagem celeste pode ser construída com maquetes e elementos óticos; o motivo não prova filmagem no espaço."
      },
      "manhattan-planetarium/alternative-b": {
        "nb": "En digital effekt kan gi et lignende uttrykk, men er ikke dokumentasjon av den historiske optiske metoden.",
        "en": "A digital effect may achieve a similar appearance but does not document the historical optical method.",
        "fr": "Un effet numérique peut donner un aspect similaire sans documenter le procédé optique historique.",
        "pt": "Um efeito digital pode obter aparência semelhante mas não documenta o método ótico histórico."
      }
    }
  },
  "scenario_raging_bull_1980": {
    "reflection": {
      "nb": "Hvordan kan kontraster mellom observerende og stilisert fotografering endre opplevelsen av samme figur?",
      "en": "How can contrasting observational and stylized cinematography change the experience of the same character?",
      "fr": "Comment le contraste entre photographie observatrice et stylisée change-t-il la perception d’un même personnage ?",
      "pt": "Como pode o contraste entre fotografia observacional e estilizada mudar a perceção da mesma personagem?"
    },
    "reference": {
      "nb": "Tegn en ufarlig, kontaktfri bevegelsesøvelse og en rolig hjemmescene. Sammenlign bildevarighet og egne lydaksenter, og lag en separat fargeskisse som fiktivt hjemmeminne.",
      "en": "Storyboard a safe non-contact movement exercise and a quiet domestic scene. Compare shot duration and original sound accents, and create a separate color sketch as a fictional home memory.",
      "fr": "Dessinez un exercice de mouvement sans contact et une scène domestique calme. Comparez durées et accents sonores originaux, puis créez une esquisse en couleur comme souvenir familial fictif.",
      "pt": "Desenhe um exercício seguro sem contacto e uma cena doméstica calma. Compare durações e acentos sonoros originais e crie um esboço a cores como memória familiar fictícia."
    },
    "consequences": {
      "ragingbull-registers/alternative-a": {
        "nb": "Samme kamerastil overalt svekker kontrasten mellom hverdagsobservasjon og subjektivt stiliserte opplevelser.",
        "en": "One camera style throughout weakens contrast between everyday observation and subjectively stylized experience.",
        "fr": "Un seul style de caméra affaiblit le contraste entre observation quotidienne et expérience subjective stylisée.",
        "pt": "Um único estilo de câmara enfraquece o contraste entre observação quotidiana e experiência subjetiva estilizada."
      },
      "ragingbull-registers/alternative-b": {
        "nb": "Virkelig fysisk kontakt skaper unødvendig risiko; en kontaktfri studie kan undersøke bevegelsesrytme og komposisjon.",
        "en": "Actual physical contact introduces unnecessary risk; a non-contact study can explore movement rhythm and composition.",
        "fr": "Le contact physique réel crée un risque inutile ; une étude sans contact explore rythme et composition.",
        "pt": "Contacto físico real cria risco desnecessário; um estudo sem contacto pode explorar ritmo e composição."
      },
      "ragingbull-editing/alternative-a": {
        "nb": "Et krav om synlig lydkilde utelukker subjektive lydaksenter og kontraster med stillhet.",
        "en": "Requiring visible sound sources excludes subjective accents and contrasts with silence.",
        "fr": "Exiger des sources sonores visibles exclut les accents subjectifs et les contrastes avec le silence.",
        "pt": "Exigir fontes sonoras visíveis exclui acentos subjetivos e contrastes com silêncio."
      },
      "ragingbull-editing/alternative-b": {
        "nb": "Utelatte fagkrediteringer skjuler hvordan lydteamet og klipperen sammen former bildenes rytme.",
        "en": "Omitting craft credits obscures how the sound team and editor jointly shape image rhythm.",
        "fr": "Omettre les crédits techniques masque comment équipe son et monteur façonnent ensemble le rythme des images.",
        "pt": "Omitir créditos técnicos oculta como equipa de som e montador moldam juntos o ritmo das imagens."
      },
      "ragingbull-home_movies/alternative-a": {
        "nb": "Én formatantakelse skjuler den dokumenterte forskjellen mellom svart-hvitt-foto og innslag i farge.",
        "en": "Assuming one format obscures the documented distinction between monochrome photography and color inserts.",
        "fr": "Supposer un seul format masque la distinction documentée entre photographie monochrome et inserts en couleur.",
        "pt": "Presumir um só formato oculta a distinção documentada entre fotografia monocromática e inserções a cores."
      },
      "ragingbull-home_movies/alternative-b": {
        "nb": "Fiktive hjemmefilmer kan etterligne private minner uten å være familiens faktiske arkiv.",
        "en": "Fictional home movies can evoke private memories without being the family's actual archive.",
        "fr": "Des films familiaux fictifs évoquent des souvenirs privés sans être les véritables archives de la famille.",
        "pt": "Filmes domésticos fictícios podem evocar memórias privadas sem serem o arquivo real da família."
      }
    }
  },
  "scenario_raiders_of_the_lost_ark_1981": {
    "reflection": {
      "nb": "Hvordan kan bildemanus, sammensatte bilder og lydeffekter koordineres mellom faggrupper?",
      "en": "How can storyboards, composite images and sound effects be coordinated across departments?",
      "fr": "Comment coordonner storyboards, images composites et effets sonores entre métiers ?",
      "pt": "Como coordenar storyboards, imagens compostas e efeitos sonoros entre departamentos?"
    },
    "reference": {
      "nb": "Planlegg på papir en ufarlig miniatyrscene med en eske og en modellbygning. Match perspektiv og lys i lagene og lag originale lyder av vanlige husholdningsmaterialer.",
      "en": "Plan a harmless miniature scene on paper with a box and a model building. Match perspective and light across layers and create original sounds from household materials.",
      "fr": "Planifiez sur papier une scène miniature anodine avec boîte et maquette de bâtiment. Raccordez perspective et lumière des couches et créez des sons avec des objets domestiques.",
      "pt": "Planeie em papel uma cena inofensiva em miniatura com caixa e maquete de edifício. Combine perspetiva e luz entre camadas e crie sons com materiais domésticos."
    },
    "consequences": {
      "raidersofthelostark-planning/alternative-a": {
        "nb": "Uavhengige visuelle planer kan gi motstridende referanser for fotografi, scenografi og effekter.",
        "en": "Independent visual plans can create conflicting references for cinematography, design and effects.",
        "fr": "Des plans visuels indépendants peuvent créer des références contradictoires pour photographie, décors et effets.",
        "pt": "Planos visuais independentes podem criar referências contraditórias para fotografia, cenografia e efeitos."
      },
      "raidersofthelostark-planning/alternative-b": {
        "nb": "Et første bildemanus kan vurderes uten fysisk risiko; farlige stunt krever fagfolk og sikkerhetsplanlegging.",
        "en": "An initial storyboard can be evaluated without physical risk; dangerous stunts require professionals and safety planning.",
        "fr": "Un storyboard initial peut être évalué sans risque physique ; les cascades dangereuses exigent professionnels et sécurité.",
        "pt": "Um storyboard inicial pode ser avaliado sem risco físico; acrobacias perigosas exigem profissionais e planeamento de segurança."
      },
      "raidersofthelostark-composite/alternative-a": {
        "nb": "Manglende samsvar i perspektiv og lys kan gjøre sammenføyningen av optiske bildelag synlig.",
        "en": "Mismatched perspective and lighting can expose the joins between optical image layers.",
        "fr": "Un désaccord de perspective et de lumière peut révéler les raccords entre couches optiques.",
        "pt": "Perspetiva e luz incompatíveis podem revelar junções entre camadas óticas."
      },
      "raidersofthelostark-composite/alternative-b": {
        "nb": "En moderne digital kompositt kan illustrere prinsippet, men må skilles fra historisk optisk etterarbeid.",
        "en": "A modern digital composite can illustrate the principle but must be distinguished from historical optical postproduction.",
        "fr": "Un composite numérique moderne illustre le principe mais doit être distingué de la postproduction optique historique.",
        "pt": "Uma composição digital moderna pode ilustrar o princípio mas deve distinguir-se da pós-produção ótica histórica."
      },
      "raidersofthelostark-foley/alternative-a": {
        "nb": "Gjenbruk av gjenkjennelige effektopptak kan kreve tillatelse og gir mindre trening i eget lyddesign.",
        "en": "Reusing recognizable effects recordings may require permission and offers less practice in original sound design.",
        "fr": "Réutiliser des effets reconnaissables peut nécessiter une autorisation et offre moins de pratique de création sonore originale.",
        "pt": "Reutilizar efeitos reconhecíveis pode exigir autorização e oferece menos prática de design sonoro original."
      },
      "raidersofthelostark-foley/alternative-b": {
        "nb": "En felles kreditering skjuler forskjellen mellom komposisjon av musikk og opptak og bearbeiding av lydeffekter.",
        "en": "A combined credit obscures the distinction between music composition and recording and processing sound effects.",
        "fr": "Un crédit commun masque la différence entre composition musicale et enregistrement et traitement des effets sonores.",
        "pt": "Um crédito comum oculta a diferença entre composição musical e gravação e tratamento de efeitos sonoros."
      }
    }
  },
  "scenario_blade_runner_1982": {
    "reflection": {
      "nb": "Hvordan kan lagdelt arkitektur, motlys og ulike filmversjoner endre tolkningen av en fremtidsby?",
      "en": "How can layered architecture, backlighting and different editions change the interpretation of a future city?",
      "fr": "Comment architecture stratifiée, contre-jour et versions différentes changent-ils l’interprétation d’une ville future ?",
      "pt": "Como podem arquitetura em camadas, contraluz e edições diferentes alterar interpretação de uma cidade futura?"
    },
    "reference": {
      "nb": "Tegn en egen fremtidsgate der eldre bygg har nye funksjonelle tillegg. Marker tre lysplan og sammenlign bilde- og lydforskjeller i tydelig identifiserte utgaver.",
      "en": "Draw an original future street where older buildings have new functional additions. Mark three depth planes of light and compare picture and sound differences in identified editions.",
      "fr": "Dessinez une rue future originale où des bâtiments anciens ont de nouveaux ajouts fonctionnels. Marquez trois plans de lumière et comparez image et son d’éditions identifiées.",
      "pt": "Desenhe uma rua futura original onde edifícios antigos têm novos acrescentos funcionais. Marque três planos de luz e compare imagem e som de edições identificadas."
    },
    "consequences": {
      "bladerunner-retrofit/alternative-a": {
        "nb": "Ensartede nybygg fjerner sporene etter tidligere bruk og ombygging som kan gi byen en visuell historie.",
        "en": "Uniform new buildings erase traces of earlier use and adaptation that can give a city visual history.",
        "fr": "Des bâtiments neufs uniformes effacent les traces d’usage et de transformation qui donnent une histoire visuelle à la ville.",
        "pt": "Edifícios novos uniformes apagam vestígios de uso e adaptação que podem dar história visual à cidade."
      },
      "bladerunner-retrofit/alternative-b": {
        "nb": "Å kopiere kjente bymotiver gir mindre trening i å utvikle en egen sammenheng mellom form, funksjon og historie.",
        "en": "Copying familiar city imagery offers less practice in developing original relationships among form, function and history.",
        "fr": "Copier des motifs urbains connus entraîne moins à créer des rapports originaux entre forme, fonction et histoire.",
        "pt": "Copiar motivos urbanos conhecidos oferece menos prática em criar relações originais entre forma, função e história."
      },
      "bladerunner-light/alternative-a": {
        "nb": "Flatt lys i alle dybdeplan kan svekke silhuetter, refleksjoner og den romlige lagdelingen.",
        "en": "Flat lighting at every depth can weaken silhouettes, reflections and spatial layering.",
        "fr": "Une lumière plate à toutes les profondeurs peut affaiblir silhouettes, reflets et stratification spatiale.",
        "pt": "Luz plana em todas as profundidades pode enfraquecer silhuetas, reflexos e camadas espaciais."
      },
      "bladerunner-light/alternative-b": {
        "nb": "Et stillbildes kontrast viser et resultat, men fastslår ikke de historiske lysmålingene.",
        "en": "A still's contrast shows a result but cannot establish historical lighting measurements.",
        "fr": "Le contraste d’une image fixe montre un résultat sans établir les mesures lumineuses historiques.",
        "pt": "O contraste de uma imagem fixa mostra um resultado mas não estabelece medições históricas de luz."
      },
      "bladerunner-cuts/alternative-a": {
        "nb": "Identiske utgivelsesetiketter skjuler mulige dokumenterte forskjeller i klipping og lydspor.",
        "en": "Treating releases as identical obscures possible documented differences in editing and soundtrack.",
        "fr": "Assimiler les sorties masque les différences documentées possibles de montage et de bande sonore.",
        "pt": "Tratar edições como idênticas oculta possíveis diferenças documentadas de montagem e faixa sonora."
      },
      "bladerunner-cuts/alternative-b": {
        "nb": "Et reklamebilde kan brukes i flere utgivelser og er derfor ikke nok til å identifisere en bestemt klippversjon.",
        "en": "A publicity still may be used for multiple releases and is insufficient to identify a particular cut.",
        "fr": "Une photo promotionnelle peut servir à plusieurs sorties et ne suffit pas à identifier un montage précis.",
        "pt": "Uma fotografia promocional pode servir várias edições e não basta para identificar uma montagem específica."
      }
    }
  },
  "scenario_et_the_extra_terrestrial_1982": {
    "reflection": {
      "nb": "Hvordan kan kamerahøyde, figurbevegelse og variert forarbeid skape nærhet til et barns perspektiv?",
      "en": "How can camera height, character movement and varied preparation create closeness to a child's perspective?",
      "fr": "Comment hauteur de caméra, mouvement du personnage et préparation variable rapprochent-ils du regard enfantin ?",
      "pt": "Como podem altura da câmara, movimento da personagem e preparação variável criar proximidade à perspetiva infantil?"
    },
    "reference": {
      "nb": "Tegn en original dukke i en trygg romscene sett fra to høyder. Fordel design-, stemme- og bevegelsesarbeid og marker hvilke bilder som trenger sammensetting på forhånd.",
      "en": "Draw an original puppet in a safe room scene from two heights. Allocate design, voice and movement tasks and mark which images need composite planning.",
      "fr": "Dessinez une marionnette originale dans une pièce sûre depuis deux hauteurs. Répartissez design, voix et mouvement et marquez les images nécessitant une préparation composite.",
      "pt": "Desenhe uma marioneta original numa cena segura de interior a duas alturas. Distribua design, voz e movimento e marque imagens que precisam de preparação de composição."
    },
    "consequences": {
      "ettheextraterrestrial-height/alternative-a": {
        "nb": "Et gjennomgående høyt perspektiv kan skjule hvordan møbler og voksne framstår fra et barns høyde.",
        "en": "A consistently high viewpoint may obscure how furniture and adults appear from a child's height.",
        "fr": "Un point de vue constamment haut peut masquer l’apparence des meubles et adultes à hauteur d’enfant.",
        "pt": "Uma perspetiva sempre alta pode ocultar como móveis e adultos aparecem à altura de uma criança."
      },
      "ettheextraterrestrial-height/alternative-b": {
        "nb": "Lav kamerahøyde alene sikrer ikke innlevelse; reaksjoner, blikk og fortellerinformasjon er også viktige.",
        "en": "Low camera height alone does not ensure identification; reactions, eyelines and narrative information also matter.",
        "fr": "La caméra basse ne garantit pas l’identification ; réactions, regards et informations narratives comptent aussi.",
        "pt": "Câmara baixa por si só não garante identificação; reações, olhares e informação narrativa também importam."
      },
      "ettheextraterrestrial-character/alternative-a": {
        "nb": "Designeren former figuren, men bevegelsesutøvere og stemmearbeid bidrar selvstendig til framføringen.",
        "en": "The designer shapes the character, but movement and voice performers contribute independently to the performance.",
        "fr": "Le créateur façonne le personnage, mais interprètes du mouvement et de la voix apportent des contributions propres.",
        "pt": "O designer molda a personagem, mas intérpretes de movimento e voz contribuem de forma independente."
      },
      "ettheextraterrestrial-character/alternative-b": {
        "nb": "Å anta digital animasjon for alle bilder skjuler dokumenterte praktiske figur- og effektbidrag.",
        "en": "Assuming digital animation for all images obscures documented practical character and effects work.",
        "fr": "Supposer une animation numérique pour toutes les images masque le travail documenté de personnages et effets pratiques.",
        "pt": "Presumir animação digital para todas as imagens oculta trabalho documentado de personagens e efeitos práticos."
      },
      "ettheextraterrestrial-previsualization/alternative-a": {
        "nb": "Like omfattende bildemanus for alle samtaler kan bruke ressurser som heller trengs til kompliserte effektbilder.",
        "en": "Equally elaborate storyboards for every conversation can consume resources better used on complex effects shots.",
        "fr": "Des storyboards aussi détaillés pour chaque conversation peuvent consommer des ressources utiles aux plans à effets complexes.",
        "pt": "Storyboards igualmente elaborados para cada conversa podem consumir recursos mais úteis em planos de efeitos complexos."
      },
      "ettheextraterrestrial-previsualization/alternative-b": {
        "nb": "Manglende forarbeid for kompositter kan gi perspektiv- og posisjonsfeil som er vanskelige å korrigere senere.",
        "en": "Missing composite preparation can produce perspective and position errors that are difficult to correct later.",
        "fr": "Une préparation insuffisante des composites peut créer des erreurs de perspective et de position difficiles à corriger.",
        "pt": "Preparação insuficiente de composições pode criar erros de perspetiva e posição difíceis de corrigir."
      }
    }
  },
  "scenario_aliens_1986": {
    "reflection": {
      "nb": "Hvordan kan effektsamarbeid og endret sjangerrytme gi en oppfølger et selvstendig uttrykk?",
      "en": "How can effects collaboration and changed genre rhythm give a sequel its own expression?",
      "fr": "Comment collaboration des effets et changement de rythme générique donnent-ils une expression propre à une suite ?",
      "pt": "Como podem colaboração de efeitos e mudança de ritmo de género dar expressão própria a uma sequela?"
    },
    "reference": {
      "nb": "Tegn et ufarlig fiktivt romlaboratorium med papirfigurer og miniatyrer. Lag et ansvarskart for effektlagene og sammenlign to originale fortellinger med ulikt ensemble og tempo.",
      "en": "Draw a harmless fictional space laboratory with paper figures and miniatures. Map effects responsibilities and compare two original narratives with different ensembles and pacing.",
      "fr": "Dessinez un laboratoire spatial fictif anodin avec silhouettes en papier et maquettes. Cartographiez les responsabilités des effets et comparez deux récits originaux aux groupes et rythmes différents.",
      "pt": "Desenhe um laboratório espacial fictício inofensivo com figuras de papel e miniaturas. Mapeie responsabilidades dos efeitos e compare duas narrativas originais com grupos e ritmos diferentes."
    },
    "consequences": {
      "aliens-departments/alternative-a": {
        "nb": "Å kreditere én avdeling for alle effektene skjuler dokumenterte forskjeller mellom figurarbeid, miniatyrer og optiske effekter.",
        "en": "Crediting one department for all effects obscures documented distinctions among creature work, miniatures and optical effects.",
        "fr": "Créditer un seul service pour tous les effets masque les distinctions documentées entre créatures, maquettes et effets optiques.",
        "pt": "Creditar um departamento por todos os efeitos oculta distinções documentadas entre criaturas, miniaturas e efeitos óticos."
      },
      "aliens-departments/alternative-b": {
        "nb": "En prisliste anerkjenner fagbidrag, men beskriver ikke nødvendigvis arbeidsflyten for hvert enkelt bilde.",
        "en": "An awards list recognizes craft contributions but does not necessarily describe each shot's workflow.",
        "fr": "Une liste de prix reconnaît les métiers sans nécessairement décrire le processus de chaque plan.",
        "pt": "Uma lista de prémios reconhece contributos técnicos mas não descreve necessariamente o fluxo de cada plano."
      },
      "aliens-practical/alternative-a": {
        "nb": "En felles teknikkforklaring skjuler hvordan praktiske og optiske løsninger kan kombineres etter bildets behov.",
        "en": "A single technique explanation obscures how practical and optical solutions can combine according to shot requirements.",
        "fr": "Une technique unique masque comment solutions pratiques et optiques se combinent selon les besoins du plan.",
        "pt": "Uma explicação de técnica única oculta como soluções práticas e óticas podem combinar-se conforme necessidades do plano."
      },
      "aliens-practical/alternative-b": {
        "nb": "En trygg bordmodell kan undersøke visuell lagdeling uten å utsette deltakere for farlige mekaniske effekter.",
        "en": "A safe tabletop model can explore visual layering without exposing participants to hazardous mechanical effects.",
        "fr": "Une maquette de table sûre permet d’étudier les couches visuelles sans exposer les participants à des effets mécaniques dangereux.",
        "pt": "Uma maquete de mesa segura permite explorar camadas visuais sem expor participantes a efeitos mecânicos perigosos."
      },
      "aliens-sequel/alternative-a": {
        "nb": "Å gjenta alle forgjengerens scener begrenser muligheten til å utvikle nye relasjoner og en annen fortellingsrytme.",
        "en": "Repeating every scene from the predecessor limits opportunities to develop new relationships and a different narrative rhythm.",
        "fr": "Répéter toutes les scènes du précédent film limite la possibilité de développer de nouvelles relations et un autre rythme narratif.",
        "pt": "Repetir todas as cenas do antecessor limita oportunidades de desenvolver novas relações e outro ritmo narrativo."
      },
      "aliens-sequel/alternative-b": {
        "nb": "En sjangerbetegnelse beskriver fortellerkonvensjoner, men dokumenterer ikke konkrete effektmetoder.",
        "en": "A genre label describes narrative conventions but does not document specific effects methods.",
        "fr": "Une étiquette de genre décrit des conventions narratives sans documenter les méthodes d’effets précises.",
        "pt": "Uma etiqueta de género descreve convenções narrativas mas não documenta métodos de efeitos específicos."
      }
    }
  },
  "scenario_mephisto_1981": {
    "reflection": {
      "nb": "Hvordan kan adaptasjon og kostymets skiftende silhuetter uttrykke en fiktiv skuespillers offentlige identitet?",
      "en": "How can adaptation and changing costume silhouettes express a fictional performer's public identity?",
      "fr": "Comment adaptation et silhouettes changeantes des costumes expriment-elles l’identité publique d’un interprète fictif ?",
      "pt": "Como podem adaptação e silhuetas variáveis dos figurinos expressar a identidade pública de um intérprete fictício?"
    },
    "reference": {
      "nb": "Skriv en original kort scene om et fiktivt teaterensemble. Tegn kostymer for to dramatiske faser, skill litterær inspirasjon fra historiske fakta og registrer utgavene separat.",
      "en": "Write an original short scene about a fictional theater ensemble. Draw costumes for two dramatic phases, distinguish literary inspiration from historical facts and record editions separately.",
      "fr": "Écrivez une courte scène originale sur une troupe fictive. Dessinez des costumes pour deux phases dramatiques, distinguez inspiration littéraire et faits historiques et notez les éditions séparément.",
      "pt": "Escreva uma cena original breve sobre uma companhia fictícia. Desenhe figurinos para duas fases dramáticas, distinga inspiração literária e factos históricos e registe edições separadamente."
    },
    "consequences": {
      "mephisto-adaptation/alternative-a": {
        "nb": "En romanfigur er en kunstnerisk konstruksjon og kan ikke erstatte uavhengige kilder om en historisk person.",
        "en": "A novel character is an artistic construction and cannot replace independent sources about a historical person.",
        "fr": "Un personnage romanesque est une construction artistique et ne remplace pas les sources indépendantes sur une personne historique.",
        "pt": "Uma personagem de romance é construção artística e não substitui fontes independentes sobre uma pessoa histórica."
      },
      "mephisto-adaptation/alternative-b": {
        "nb": "Å utelate romanen gjør det vanskelig å identifisere hvilke perspektiver og hendelser adaptasjonen endrer.",
        "en": "Omitting the novel makes it difficult to identify which perspectives and events the adaptation changes.",
        "fr": "Omettre le roman rend difficile l’identification des perspectives et événements modifiés par l’adaptation.",
        "pt": "Omitir o romance dificulta identificar perspetivas e acontecimentos que a adaptação altera."
      },
      "mephisto-costume/alternative-a": {
        "nb": "Identiske kostymer kan fjerne visuelle kontraster mellom figurens ulike offentlige roller og dramatiske faser.",
        "en": "Identical costumes can remove visual contrasts among a character's public roles and dramatic phases.",
        "fr": "Des costumes identiques peuvent supprimer les contrastes visuels entre rôles publics et phases dramatiques du personnage.",
        "pt": "Figurinos idênticos podem eliminar contrastes visuais entre papéis públicos e fases dramáticas da personagem."
      },
      "mephisto-costume/alternative-b": {
        "nb": "Å kreditere hovedrolleinnehaveren alene skjuler kostymedesignerens og fotografens bidrag til den synlige identiteten.",
        "en": "Crediting the lead performer alone obscures costume design and cinematography contributions to visible identity.",
        "fr": "Créditer seulement l’interprète principal masque les apports des costumes et de la photographie à l’identité visible.",
        "pt": "Creditar apenas o protagonista oculta contributos de figurinos e fotografia para a identidade visível."
      },
      "mephisto-editions/alternative-a": {
        "nb": "Én tvungen spilletid skjuler katalogenes dokumenterte forskjeller og gjør utgavehistorien mindre etterprøvbar.",
        "en": "Forcing one runtime obscures documented catalogue differences and makes edition history less verifiable.",
        "fr": "Imposer une durée unique masque les différences documentées des catalogues et rend l’histoire des éditions moins vérifiable.",
        "pt": "Impor uma duração única oculta diferenças documentadas dos catálogos e torna a história das edições menos verificável."
      },
      "mephisto-editions/alternative-b": {
        "nb": "En varighetsforskjell er ikke alene bevis for sensur; en slik forklaring trenger selvstendig dokumentasjon.",
        "en": "A runtime difference alone is not evidence of censorship; that explanation requires independent documentation.",
        "fr": "Un écart de durée seul ne prouve pas la censure ; cette explication exige des preuves indépendantes.",
        "pt": "Uma diferença de duração por si só não prova censura; essa explicação exige documentação independente."
      }
    }
  },
  "scenario_missing_1982": {
    "reflection": {
      "nb": "Hvordan kan historisk fiksjon bruke stedserstatning og musikk uten at dramatiseringen forveksles med historisk dokumentasjon?",
      "en": "How can historical fiction use substitute locations and music without confusing dramatization with historical evidence?",
      "fr": "Comment une fiction historique utilise-t-elle lieux de substitution et musique sans confondre dramatisation et preuves historiques ?",
      "pt": "Como pode ficção histórica usar locais substitutos e música sem confundir dramatização com provas históricas?"
    },
    "reference": {
      "nb": "Lag en kildelogg for en fiktiv historisk familiesamtale. Tegn to tenkte opptakssteder som forestiller samme rom, og sammenlign et originalt musikalsk motiv med stillhet.",
      "en": "Make a source log for a fictional historical family conversation. Draw two imaginary filming locations representing one room and compare an original musical motif with silence.",
      "fr": "Créez un registre de sources pour une conversation familiale historique fictive. Dessinez deux lieux de tournage imaginaires représentant une pièce et comparez un motif musical original au silence.",
      "pt": "Crie um registo de fontes para uma conversa familiar histórica fictícia. Desenhe dois locais de filmagem imaginários representando uma sala e compare um motivo musical original com silêncio."
    },
    "consequences": {
      "missing-research/alternative-a": {
        "nb": "Dramatiserte replikker er ikke verifiserte sitater uten en dokumentert kilde til de faktiske ordene.",
        "en": "Dramatized lines are not verified quotations without a documented source for the actual words.",
        "fr": "Des répliques dramatisées ne sont pas des citations vérifiées sans source documentant les paroles réelles.",
        "pt": "Falas dramatizadas não são citações verificadas sem fonte documentada das palavras reais."
      },
      "missing-research/alternative-b": {
        "nb": "En pris anerkjenner filmen eller et fagbidrag, men bekrefter ikke alle historiske påstander i fortellingen.",
        "en": "An award recognizes a film or craft contribution but does not verify every historical claim in the narrative.",
        "fr": "Un prix reconnaît un film ou un métier mais ne vérifie pas toutes les affirmations historiques du récit.",
        "pt": "Um prémio reconhece um filme ou contributo técnico mas não confirma todas as afirmações históricas da narrativa."
      },
      "missing-substitution/alternative-a": {
        "nb": "Et sted brukt som erstatning er dokumentasjon av produksjonen, ikke bevis på hvor den historiske hendelsen fant sted.",
        "en": "A substitute location documents production, not where the historical event occurred.",
        "fr": "Un lieu de substitution documente la production, non le lieu de l’événement historique.",
        "pt": "Um local substituto documenta a produção, não onde ocorreu o acontecimento histórico."
      },
      "missing-substitution/alternative-b": {
        "nb": "Manglende kontinuitet kan gjøre overgangen mellom eksteriør og studio synlig og svekke fortellingens romlige sammenheng.",
        "en": "Missing continuity can expose transitions between exterior and studio and weaken spatial coherence.",
        "fr": "Un manque de continuité peut rendre visibles les passages entre extérieur et studio et affaiblir la cohérence spatiale.",
        "pt": "Falta de continuidade pode revelar transições entre exterior e estúdio e enfraquecer coerência espacial."
      },
      "missing-music/alternative-a": {
        "nb": "Musikk kan påvirke publikums følelser, men gjør ikke en historisk påstand sann.",
        "en": "Music can influence viewers' emotions but does not make a historical claim true.",
        "fr": "La musique influence les émotions du public mais ne rend pas une affirmation historique vraie.",
        "pt": "Música pode influenciar emoções do público mas não torna verdadeira uma afirmação histórica."
      },
      "missing-music/alternative-b": {
        "nb": "Kopiering av lydsporet erstatter ikke en selvstendig undersøkelse av hvordan musikk og stillhet påvirker fortolkningen.",
        "en": "Copying the soundtrack does not replace an independent study of how music and silence affect interpretation.",
        "fr": "Copier la bande sonore ne remplace pas une étude autonome de l’effet de la musique et du silence sur l’interprétation.",
        "pt": "Copiar a faixa sonora não substitui estudo autónomo de como música e silêncio afetam interpretação."
      }
    }
  },
  "scenario_the_official_story_1985": {
    "reflection": {
      "nb": "Hvordan kan etisk research, nære portretter og varsom klipping formidle en gradvis historisk erkjennelse?",
      "en": "How can ethical research, intimate portraits and careful editing convey gradual historical realization?",
      "fr": "Comment recherche éthique, portraits intimes et montage attentif transmettent-ils une prise de conscience historique progressive ?",
      "pt": "Como podem investigação ética, retratos íntimos e montagem cuidadosa transmitir uma tomada de consciência histórica gradual?"
    },
    "reference": {
      "nb": "Skriv en egen fiktiv samtale der en voksen oppdager at et familieminne er usikkert. Planlegg samtykke og personvern, tegn to utsnitt med pauser og før en egen utgave- og restaureringslogg.",
      "en": "Write an original fictional conversation in which an adult discovers uncertainty in a family memory. Plan consent and privacy, storyboard two framings with pauses, and keep a separate edition and restoration log.",
      "fr": "Écrivez une conversation fictive originale où un adulte découvre l’incertitude d’un souvenir familial. Prévoyez consentement et confidentialité, dessinez deux cadrages avec pauses et tenez un registre distinct des éditions et restaurations.",
      "pt": "Escreva uma conversa fictícia original em que um adulto descobre incerteza numa memória familiar. Planeie consentimento e privacidade, desenhe dois enquadramentos com pausas e mantenha registo separado de edições e restauros."
    },
    "consequences": {
      "theofficialstory-testimony/alternative-a": {
        "nb": "Private minner kan inneholde sensitive opplysninger; tilgang og publisering krever en egen etisk vurdering og samtykke der det er nødvendig.",
        "en": "Private memories may contain sensitive information; access and publication require separate ethical assessment and consent where necessary.",
        "fr": "Les souvenirs privés peuvent contenir des informations sensibles ; accès et publication exigent une évaluation éthique et le consentement si nécessaire.",
        "pt": "Memórias privadas podem conter informação sensível; acesso e publicação exigem avaliação ética e consentimento quando necessário."
      },
      "theofficialstory-testimony/alternative-b": {
        "nb": "En dramatisert scene kan ikke brukes som bevis for en virkelig persons identitet uten uavhengig dokumentasjon.",
        "en": "A dramatized scene cannot establish a real person's identity without independent evidence.",
        "fr": "Une scène dramatisée ne peut établir l’identité d’une personne réelle sans preuve indépendante.",
        "pt": "Uma cena dramatizada não pode estabelecer identidade de pessoa real sem prova independente."
      },
      "theofficialstory-interior/alternative-a": {
        "nb": "Forklarende tale ved hvert vendepunkt kan overskygge gradvise endringer i blikk, reaksjoner og oppmerksomhet.",
        "en": "Explanatory speech at every turning point can overshadow gradual changes in gaze, reactions and attention.",
        "fr": "Des paroles explicatives à chaque tournant peuvent éclipser l’évolution progressive des regards, réactions et attention.",
        "pt": "Fala explicativa em cada viragem pode ofuscar mudanças graduais de olhar, reações e atenção."
      },
      "theofficialstory-interior/alternative-b": {
        "nb": "En regissørkreditering alene skjuler fotografens og klipperens bidrag til perspektiv og rytme.",
        "en": "Crediting the director alone obscures cinematography and editing contributions to perspective and rhythm.",
        "fr": "Créditer seulement le réalisateur masque les apports de la photographie et du montage au point de vue et au rythme.",
        "pt": "Creditar apenas o realizador oculta contributos da fotografia e montagem para perspetiva e ritmo."
      },
      "theofficialstory-preservation/alternative-a": {
        "nb": "En digital visningskopi er et senere presentasjonselement og ikke selve det opprinnelige kameranegativet.",
        "en": "A digital exhibition copy is a later presentation element, not the original camera negative itself.",
        "fr": "Une copie numérique de projection est un élément ultérieur, non le négatif caméra original lui-même.",
        "pt": "Uma cópia digital de exibição é um elemento posterior, não o próprio negativo original da câmara."
      },
      "theofficialstory-preservation/alternative-b": {
        "nb": "Forskjellig spilletid kan ha flere tekniske eller redaksjonelle årsaker; manglende scener må bekreftes gjennom sammenligning.",
        "en": "Different runtimes may have several technical or editorial causes; missing scenes require confirmation through comparison.",
        "fr": "Des durées différentes peuvent avoir plusieurs causes techniques ou éditoriales ; les scènes manquantes doivent être confirmées par comparaison.",
        "pt": "Durações diferentes podem ter várias causas técnicas ou editoriais; cenas em falta exigem confirmação por comparação."
      }
    }
  },
  "scenario_come_and_see_1985": {
    "reflection": {
      "nb": "Hvordan former subjektivt foto og lyd en fortelling basert på vitnesbyrd?",
      "en": "How do subjective cinematography and sound shape a testimony-based narrative?",
      "fr": "Comment photographie subjective et son façonnent-ils un récit fondé sur des témoignages ?",
      "pt": "Como moldam fotografia subjetiva e som uma narrativa baseada em testemunhos?"
    },
    "reference": {
      "nb": "Tegn en ikke-voldelig scene der en figur misforstår en lyd. Sammenlign nøytral og subjektiv lyd ved behagelig volum; før litterære og historiske kilder separat.",
      "en": "Storyboard a nonviolent scene where a character misunderstands a sound. Compare neutral and subjective sound at comfortable volume; log literary and historical sources separately.",
      "fr": "Dessinez une scène non violente où un personnage interprète mal un son. Comparez son neutre et subjectif à volume confortable ; notez séparément sources littéraires et historiques.",
      "pt": "Desenhe uma cena não violenta em que uma personagem interpreta mal um som. Compare som neutro e subjetivo a volume confortável; registe fontes literárias e históricas separadamente."
    },
    "consequences": {
      "comeandsee-literature/alternative-a": {
        "nb": "Dramatisering bearbeider vitnesbyrd; en fiktiv scene kan ikke uten videre brukes som øyenvitnebevis.",
        "en": "Dramatization transforms testimony; a fictional scene cannot automatically serve as eyewitness evidence.",
        "fr": "La dramatisation transforme les témoignages ; une scène fictive ne constitue pas automatiquement une preuve oculaire.",
        "pt": "A dramatização transforma testemunhos; uma cena fictícia não constitui automaticamente prova ocular."
      },
      "comeandsee-literature/alternative-b": {
        "nb": "Uten historisk kontekst blir det vanskeligere å forstå hvilke erfaringer litteraturen bearbeider.",
        "en": "Without historical context, the experiences transformed by the literature become harder to understand.",
        "fr": "Sans contexte historique, les expériences transformées par la littérature deviennent plus difficiles à comprendre.",
        "pt": "Sem contexto histórico, torna-se mais difícil compreender as experiências transformadas pela literatura."
      },
      "comeandsee-viewpoint/alternative-a": {
        "nb": "Nærbildet avgrenser informasjonen til ett utsnitt og kan formidle en begrenset eller subjektiv opplevelse.",
        "en": "A close-up restricts information to one frame and may convey a limited or subjective experience.",
        "fr": "Un gros plan limite l’information à un cadre et peut transmettre une expérience restreinte ou subjective.",
        "pt": "Um grande plano limita informação a um enquadramento e pode transmitir experiência limitada ou subjetiva."
      },
      "comeandsee-viewpoint/alternative-b": {
        "nb": "Reell fare er uakseptabel i øvelsen; trygg iscenesettelse kan undersøke perspektiv uten å skade deltakerne.",
        "en": "Actual danger is unacceptable in the exercise; safe staging can explore viewpoint without harming participants.",
        "fr": "Le danger réel est inacceptable dans cet exercice ; une mise en scène sûre permet d’étudier le point de vue sans nuire aux participants.",
        "pt": "Perigo real é inaceitável no exercício; encenação segura permite estudar perspetiva sem prejudicar participantes."
      },
      "comeandsee-sound/alternative-a": {
        "nb": "Skadelig lydstyrke er unødvendig; kontrast, rytme og filtrering kan undersøkes på komfortabelt nivå.",
        "en": "Harmful volume is unnecessary; contrast, rhythm and filtering can be explored at comfortable levels.",
        "fr": "Un volume nocif est inutile ; contraste, rythme et filtrage peuvent être étudiés à un niveau confortable.",
        "pt": "Volume nocivo é desnecessário; contraste, ritmo e filtragem podem ser estudados a níveis confortáveis."
      },
      "comeandsee-sound/alternative-b": {
        "nb": "Ekspressiv lyd formidler opplevelse, ikke nødvendigvis den faktiske lyden ved en historisk hendelse.",
        "en": "Expressive sound conveys experience, not necessarily the actual sound of a historical event.",
        "fr": "Le son expressif transmet une expérience, pas nécessairement le son réel d’un événement historique.",
        "pt": "Som expressivo transmite experiência, não necessariamente o som real de um acontecimento histórico."
      }
    }
  },
  "scenario_yellow_earth_1984": {
    "reflection": {
      "nb": "Hvordan kan horisont, begrenset fargepalett og regional musikk forme et stedsspesifikt uttrykk?",
      "en": "How can horizon, restrained color and regional music shape a place-specific expression?",
      "fr": "Comment horizon, couleur restreinte et musique régionale façonnent-ils une expression liée au lieu ?",
      "pt": "Como podem horizonte, cor contida e música regional moldar uma expressão ligada ao lugar?"
    },
    "reference": {
      "nb": "Tegn samme fiktive landskap med høy og lav horisont. Begrunn fargene, kartlegg fagroller og lag en musikkplan med kilder og tillatelser.",
      "en": "Draw the same fictional landscape with high and low horizons. Explain colors, map craft roles and prepare a music plan with sources and permissions.",
      "fr": "Dessinez le même paysage fictif avec horizons haut et bas. Justifiez les couleurs, cartographiez les métiers et préparez un plan musical avec sources et autorisations.",
      "pt": "Desenhe a mesma paisagem fictícia com horizontes alto e baixo. Justifique cores, mapeie funções e prepare um plano musical com fontes e autorizações."
    },
    "consequences": {
      "yellowearth-landscape/alternative-a": {
        "nb": "For mange dekorative detaljer kan skjule forholdet mellom menneskenes størrelse, horisonten og det store tomrommet.",
        "en": "Excess decorative detail can obscure the relationship between human scale, horizon and empty space.",
        "fr": "Un excès de détails décoratifs peut masquer le rapport entre échelle humaine, horizon et vide.",
        "pt": "Detalhes decorativos excessivos podem ocultar a relação entre escala humana, horizonte e vazio."
      },
      "yellowearth-landscape/alternative-b": {
        "nb": "Å likestille landskap skjuler lokale kulturhistorier og geografiske forhold som gir bildene mening.",
        "en": "Treating landscapes as interchangeable obscures local cultural histories and geographical conditions that give images meaning.",
        "fr": "Assimiler les paysages masque les histoires culturelles locales et conditions géographiques donnant sens aux images.",
        "pt": "Equiparar paisagens oculta histórias culturais locais e condições geográficas que dão sentido às imagens."
      },
      "yellowearth-studio/alternative-a": {
        "nb": "Én film kan være innflytelsesrik uten å forklare hele bevegelsens kollektive utvikling.",
        "en": "One film can be influential without explaining an entire movement's collective development.",
        "fr": "Un film peut être influent sans expliquer le développement collectif de tout un mouvement.",
        "pt": "Um filme pode ser influente sem explicar o desenvolvimento coletivo de todo um movimento."
      },
      "yellowearth-studio/alternative-b": {
        "nb": "Institusjonell støtte gir rammer og muligheter, men avgjør ikke automatisk hvert kunstnerisk valg.",
        "en": "Institutional support creates conditions and opportunities but does not automatically determine every artistic choice.",
        "fr": "Le soutien institutionnel crée conditions et possibilités sans déterminer automatiquement chaque choix artistique.",
        "pt": "Apoio institucional cria condições e oportunidades mas não determina automaticamente cada escolha artística."
      },
      "yellowearth-music/alternative-a": {
        "nb": "Generisk folkemusikk kan viske ut forskjeller i språk, tradisjon og lokal musikalsk funksjon.",
        "en": "Generic folk music can erase distinctions in language, tradition and local musical function.",
        "fr": "Une musique folklorique générique peut effacer les différences de langue, tradition et fonction musicale locale.",
        "pt": "Música popular genérica pode apagar diferenças de língua, tradição e função musical local."
      },
      "yellowearth-music/alternative-b": {
        "nb": "Research gir kunnskap om et opptak, men ikke automatisk rett til å bruke det i en ny film.",
        "en": "Research provides knowledge about a recording, not automatic permission to use it in a new film.",
        "fr": "La recherche renseigne sur un enregistrement sans donner automatiquement le droit de l’utiliser dans un nouveau film.",
        "pt": "Investigação fornece conhecimento sobre uma gravação, não autorização automática para a usar num novo filme."
      }
    }
  },
  "scenario_police_story_1985": {
    "reflection": {
      "nb": "Hvordan kan romlig kontinuitet og samarbeid mellom filmfag gjøre bevegelse lesbar?",
      "en": "How can spatial continuity and craft collaboration make movement legible?",
      "fr": "Comment continuité spatiale et collaboration des métiers rendent-elles le mouvement lisible ?",
      "pt": "Como podem continuidade espacial e colaboração técnica tornar movimento legível?"
    },
    "reference": {
      "nb": "Tegn en trygg sekvens med to personer som flytter papirfigurer mellom bord. Match retning og reaksjoner, og lag et ansvarskart for regi, foto og klipp.",
      "en": "Storyboard a safe sequence of two people moving paper figures between tables. Match direction and reactions and map direction, cinematography and editing responsibilities.",
      "fr": "Dessinez une séquence sûre de deux personnes déplaçant des figurines en papier entre tables. Raccordez directions et réactions et cartographiez réalisation, photographie et montage.",
      "pt": "Desenhe uma sequência segura de duas pessoas movendo figuras de papel entre mesas. Combine direção e reações e mapeie responsabilidades de realização, fotografia e montagem."
    },
    "consequences": {
      "policestory-space/alternative-a": {
        "nb": "Tilfeldige klipp kan bryte forbindelsen mellom rommene og gjøre bevegelsens retning uklar.",
        "en": "Random cuts can break connections between spaces and obscure movement direction.",
        "fr": "Des raccords aléatoires peuvent rompre les liens entre espaces et brouiller la direction du mouvement.",
        "pt": "Cortes aleatórios podem romper ligações entre espaços e obscurecer a direção do movimento."
      },
      "policestory-space/alternative-b": {
        "nb": "Historiske stunt innebærer risiko og er ikke nødvendige for å studere kontinuitet i et trygt bildemanus.",
        "en": "Historical stunts involve risk and are unnecessary for studying continuity in a safe storyboard.",
        "fr": "Les cascades historiques comportent des risques et sont inutiles pour étudier la continuité dans un storyboard sûr.",
        "pt": "Acrobacias históricas envolvem risco e são desnecessárias para estudar continuidade num storyboard seguro."
      },
      "policestory-roles/alternative-a": {
        "nb": "Å kreditere hovedrolleinnehaveren alene skjuler manusarbeid, spesialistteam og klippere.",
        "en": "Crediting only the lead performer obscures writing, specialist teams and editors.",
        "fr": "Créditer seulement l’interprète principal masque scénaristes, équipes spécialisées et monteurs.",
        "pt": "Creditar apenas o protagonista oculta argumentistas, equipas especializadas e montadores."
      },
      "policestory-roles/alternative-b": {
        "nb": "Restaurering gjelder senere bevaring og presentasjon, ikke koreografiens opprinnelige utforming.",
        "en": "Restoration concerns later preservation and presentation, not the original development of choreography.",
        "fr": "La restauration concerne conservation et présentation ultérieures, non la création originale de la chorégraphie.",
        "pt": "Restauro diz respeito a preservação e apresentação posteriores, não à criação original da coreografia."
      },
      "policestory-continuity/alternative-a": {
        "nb": "Uten samsvar mellom gester og klipperytme kan en sammenhengende handling virke hakkete eller uforståelig.",
        "en": "Without matching gestures and editing rhythm, continuous action may appear fragmented or unintelligible.",
        "fr": "Sans raccord des gestes et du rythme, une action continue peut sembler fragmentée ou incompréhensible.",
        "pt": "Sem correspondência entre gestos e ritmo de montagem, ação contínua pode parecer fragmentada ou incompreensível."
      },
      "policestory-continuity/alternative-b": {
        "nb": "God bevegelsesdramaturgi avhenger av lesbarhet og koordinering, ikke av at deltakerne utsettes for fare.",
        "en": "Effective movement staging depends on legibility and coordination, not exposing participants to danger.",
        "fr": "Une mise en scène efficace du mouvement dépend de lisibilité et coordination, non de la mise en danger des participants.",
        "pt": "Encenação eficaz do movimento depende de legibilidade e coordenação, não de expor participantes a perigo."
      }
    }
  },
  "scenario_my_beautiful_laundrette_1985": {
    "reflection": {
      "nb": "Hvordan kan små produksjonsrammer og et konkret arbeidsmiljø forme en fortelling om relasjoner?",
      "en": "How can modest production resources and a specific workplace shape a story about relationships?",
      "fr": "Comment moyens de production modestes et lieu de travail précis façonnent-ils un récit de relations ?",
      "pt": "Como podem recursos modestos de produção e um local de trabalho específico moldar uma narrativa de relações?"
    },
    "reference": {
      "nb": "Planlegg en egen scene i et fiktivt vaskeri. Prioriter lokasjon og prøvetid i et øvingsbudsjett og skill opptaksformat fra visningsformat i utgaveloggen.",
      "en": "Plan an original scene in a fictional laundrette. Prioritize location and rehearsal time in an exercise budget and distinguish capture from exhibition in an edition log.",
      "fr": "Planifiez une scène originale dans une laverie fictive. Priorisez lieu et répétitions dans un budget d’exercice et distinguez prise de vues et projection dans le registre des éditions.",
      "pt": "Planeie uma cena original numa lavandaria fictícia. Priorize local e ensaios num orçamento de exercício e distinga captação de exibição no registo de edições."
    },
    "consequences": {
      "mybeautifullaundrette-finance/alternative-a": {
        "nb": "En forventet kinosuksess kan ikke finansiere opptak før inntektene faktisk er sikret.",
        "en": "Anticipated theatrical success cannot finance filming before revenue is actually secured.",
        "fr": "Un succès en salles anticipé ne finance pas le tournage avant que les recettes soient assurées.",
        "pt": "Sucesso de cinema antecipado não financia filmagens antes de receitas estarem garantidas."
      },
      "mybeautifullaundrette-finance/alternative-b": {
        "nb": "Utelatte produsent- og kringkasterroller skjuler hvordan TV-prosjektet fikk finansiering og produksjonsrammer.",
        "en": "Omitting producer and broadcaster roles obscures how the television project obtained funding and production conditions.",
        "fr": "Omettre producteurs et diffuseur masque comment le projet télévisuel a obtenu financement et moyens de production.",
        "pt": "Omitir produtores e emissora oculta como o projeto televisivo obteve financiamento e condições de produção."
      },
      "mybeautifullaundrette-location/alternative-a": {
        "nb": "Et generisk miljø kan fjerne forbindelsen mellom arbeid, nærmiljø og karakterenes konkrete relasjoner.",
        "en": "A generic setting can remove the link between work, neighborhood and specific character relationships.",
        "fr": "Un décor générique peut supprimer le lien entre travail, quartier et relations précises des personnages.",
        "pt": "Um ambiente genérico pode eliminar a ligação entre trabalho, bairro e relações específicas das personagens."
      },
      "mybeautifullaundrette-location/alternative-b": {
        "nb": "Fiktive figurer representerer utvalgte perspektiver, ikke alle innbyggernes erfaringer.",
        "en": "Fictional characters represent selected perspectives, not every resident's experience.",
        "fr": "Les personnages fictifs représentent des perspectives choisies, non l’expérience de tous les habitants.",
        "pt": "Personagens fictícias representam perspetivas selecionadas, não a experiência de todos os moradores."
      },
      "mybeautifullaundrette-format/alternative-a": {
        "nb": "En 35 mm visningskopi kan være fremstilt fra et annet opptaksformat og beviser ikke originalformatet alene.",
        "en": "A 35 mm exhibition print may derive from another capture format and cannot establish the original format alone.",
        "fr": "Une copie de projection 35 mm peut provenir d’un autre format et ne prouve pas seule le format original.",
        "pt": "Uma cópia de exibição de 35 mm pode derivar de outro formato e não comprova sozinha o formato original."
      },
      "mybeautifullaundrette-format/alternative-b": {
        "nb": "Senere visninger dokumenterer distribusjon og resepsjon, ikke nødvendigvis vilkårene under innspillingen.",
        "en": "Later screenings document distribution and reception, not necessarily the conditions during filming.",
        "fr": "Les projections ultérieures documentent diffusion et réception, pas nécessairement les conditions du tournage.",
        "pt": "Exibições posteriores documentam distribuição e receção, não necessariamente as condições durante filmagens."
      }
    }
  },
  "scenario_yeelen_1987": {
    "reflection": {
      "nb": "Hvordan påvirker naturlig lys og respekt for kulturell kunnskap en films visuelle og praktiske valg?",
      "en": "How do natural light and respect for cultural knowledge shape a film's visual and practical choices?",
      "fr": "Comment lumière naturelle et respect des savoirs culturels façonnent-ils les choix visuels et pratiques d’un film ?",
      "pt": "Como moldam luz natural e respeito pelo conhecimento cultural escolhas visuais e práticas de um filme?"
    },
    "reference": {
      "nb": "Lag et fiktivt landskapsbildemanus med to lysperioder og reservedager. Registrer fagkrediteringer med kilder og begrens analysen til det filmen faktisk viser.",
      "en": "Create a fictional landscape storyboard with two lighting periods and contingency days. Record craft credits with sources and limit analysis to what the film actually presents.",
      "fr": "Créez un storyboard de paysage fictif avec deux périodes lumineuses et jours de réserve. Notez les crédits avec sources et limitez l’analyse à ce que le film présente.",
      "pt": "Crie um storyboard de paisagem fictícia com dois períodos de luz e dias de reserva. Registe créditos com fontes e limite análise ao que o filme apresenta."
    },
    "consequences": {
      "yeelen-light/alternative-a": {
        "nb": "Solens posisjon og vær endrer kontrast og farge; samme plan kan derfor gi ulike bilder gjennom dagen.",
        "en": "Sun position and weather change contrast and color; the same framing may therefore yield different images throughout the day.",
        "fr": "Position du soleil et météo modifient contraste et couleur ; le même cadre peut donc varier au fil du jour.",
        "pt": "Posição solar e clima alteram contraste e cor; o mesmo enquadramento pode variar ao longo do dia."
      },
      "yeelen-light/alternative-b": {
        "nb": "Uten reserve for skiftende lys kan produksjonen miste kontinuitet eller måtte utsette planlagte bilder.",
        "en": "Without contingency for changing light, production may lose continuity or need to postpone planned shots.",
        "fr": "Sans réserve pour la lumière changeante, la production peut perdre la continuité ou reporter des plans.",
        "pt": "Sem reserva para luz variável, a produção pode perder continuidade ou adiar planos previstos."
      },
      "yeelen-collaboration/alternative-a": {
        "nb": "En kreditering viser et bidrag, men fastslår ikke at personen var til stede gjennom hele innspillingen.",
        "en": "A credit identifies a contribution but does not establish presence throughout the entire shoot.",
        "fr": "Un crédit identifie une contribution sans établir une présence pendant tout le tournage.",
        "pt": "Um crédito identifica uma contribuição mas não estabelece presença durante toda a filmagem."
      },
      "yeelen-collaboration/alternative-b": {
        "nb": "Å gjette datoer gjør kildeuenighet til falsk presisjon; ulike oppføringer bør dokumenteres hver for seg.",
        "en": "Guessing dates turns source disagreement into false precision; conflicting records should be documented separately.",
        "fr": "Deviner les dates transforme les divergences en fausse précision ; les notices doivent être documentées séparément.",
        "pt": "Adivinhar datas transforma divergências em falsa precisão; registos distintos devem ser documentados separadamente."
      },
      "yeelen-representation/alternative-a": {
        "nb": "En kunstnerisk framstilling viser et utvalg og gir ikke full tilgang til levende eller avgrensede tradisjoner.",
        "en": "An artistic representation presents a selection and does not grant full access to living or restricted traditions.",
        "fr": "Une représentation artistique présente une sélection et ne donne pas accès intégral aux traditions vivantes ou réservées.",
        "pt": "Uma representação artística apresenta uma seleção e não concede acesso integral a tradições vivas ou reservadas."
      },
      "yeelen-representation/alternative-b": {
        "nb": "Eksotiserende dekor kan viske ut kulturell betydning og gjøre ulike tradisjoner feilaktig utskiftbare.",
        "en": "Exoticizing decoration can erase cultural meaning and falsely render distinct traditions interchangeable.",
        "fr": "Un décor exotisant peut effacer le sens culturel et rendre à tort des traditions distinctes interchangeables.",
        "pt": "Decoração exotizante pode apagar significado cultural e tornar incorretamente tradições distintas intercambiáveis."
      }
    }
  },
  "scenario_sugar_cane_alley_1983": {
    "reflection": {
      "nb": "Hvordan kan materialresearch, casting og sangtradisjoner forme et historisk miljø uten å forenkle det?",
      "en": "How can material research, casting and song traditions shape a historical setting without simplifying it?",
      "fr": "Comment recherche matérielle, casting et traditions chantées façonnent-ils un milieu historique sans le simplifier ?",
      "pt": "Como podem investigação material, elenco e tradições de canto moldar um ambiente histórico sem o simplificar?"
    },
    "reference": {
      "nb": "Lag en original tidsinspirert palett med tre materialprøver. Planlegg samtykkebaserte rolleprøver og skill komponert musikk fra tradisjonelle sanger i en kildelogg.",
      "en": "Create an original period-inspired palette with three material samples. Plan consent-based auditions and distinguish composed music from traditional songs in a source log.",
      "fr": "Créez une palette originale d’inspiration historique avec trois échantillons. Prévoyez des essais consentis et distinguez musique composée et chants traditionnels dans un registre.",
      "pt": "Crie uma paleta original de inspiração histórica com três amostras. Planeie audições consentidas e distinga música composta de cantos tradicionais num registo."
    },
    "consequences": {
      "sugarcanealley-palette/alternative-a": {
        "nb": "Et ensartet sepiafilter kan skjule materialenes fargeforskjeller og redusere perioden til en nostalgisk klisjé.",
        "en": "A uniform sepia filter can obscure material color differences and reduce the period to a nostalgic cliché.",
        "fr": "Un filtre sépia uniforme peut masquer les couleurs des matériaux et réduire l’époque à un cliché nostalgique.",
        "pt": "Um filtro sépia uniforme pode ocultar diferenças cromáticas dos materiais e reduzir a época a um cliché nostálgico."
      },
      "sugarcanealley-palette/alternative-b": {
        "nb": "Uten materialresearch kan kostymer og overflater miste historisk troverdighet og sammenheng med lysplanen.",
        "en": "Without material research, costumes and surfaces may lose period credibility and coherence with lighting.",
        "fr": "Sans recherche matérielle, costumes et surfaces peuvent perdre crédibilité historique et cohérence avec la lumière.",
        "pt": "Sem investigação material, figurinos e superfícies podem perder credibilidade histórica e coerência com iluminação."
      },
      "sugarcanealley-casting/alternative-a": {
        "nb": "Stereotyp casting begrenser karakterenes individualitet og kan gjenta fordommer som fortellingen undersøker.",
        "en": "Stereotyped casting limits individuality and may reproduce prejudices the narrative examines.",
        "fr": "Un casting stéréotypé limite l’individualité et peut reproduire les préjugés étudiés par le récit.",
        "pt": "Elenco estereotipado limita individualidade e pode reproduzir preconceitos examinados pela narrativa."
      },
      "sugarcanealley-casting/alternative-b": {
        "nb": "En skuespillerframføring er iscenesatt, selv når den bygger på research; den er ikke et direkte historisk vitnesbyrd.",
        "en": "A performance is staged even when informed by research; it is not direct historical testimony.",
        "fr": "Un jeu est mis en scène même s’il s’appuie sur la recherche ; ce n’est pas un témoignage historique direct.",
        "pt": "Uma atuação é encenada mesmo quando informada por investigação; não é testemunho histórico direto."
      },
      "sugarcanealley-songs/alternative-a": {
        "nb": "Utskiftbar bakgrunnsmusikk kan fjerne sangenes forbindelse til arbeid, fellesskap og lokal historie.",
        "en": "Interchangeable background music can sever songs' connections to work, community and local history.",
        "fr": "Une musique de fond interchangeable peut couper les chants de leur lien au travail, à la communauté et à l’histoire locale.",
        "pt": "Música de fundo intercambiável pode romper ligações dos cantos ao trabalho, comunidade e história local."
      },
      "sugarcanealley-songs/alternative-b": {
        "nb": "Tradisjonelle sanger kan ha eksistert før filmen; å kreditere alt som nykomponert skjuler deres opphav.",
        "en": "Traditional songs may predate the film; crediting everything as newly composed obscures their origins.",
        "fr": "Des chants traditionnels peuvent précéder le film ; tout créditer comme composition nouvelle masque leur origine.",
        "pt": "Cantos tradicionais podem anteceder o filme; creditar tudo como composição nova oculta as origens."
      }
    }
  },
  "scenario_the_terminator_1984": {
    "reflection": {
      "nb": "Hvordan kan kontrast, modellvalg og manusrevisjoner samordnes under begrensede ressurser?",
      "en": "How can contrast, model selection and script revisions be coordinated under limited resources?",
      "fr": "Comment contraste, choix de maquettes et révisions du scénario se coordonnent-ils avec des moyens limités ?",
      "pt": "Como podem contraste, escolha de maquetes e revisões do argumento coordenar-se com recursos limitados?"
    },
    "reference": {
      "nb": "Tegn en trygg miniatyrscene med en egen mekanisk figur i papir. Prøv to lysretninger og to utsnitt, og før et ansvarskart og en revisjonslogg.",
      "en": "Storyboard a safe miniature scene with an original paper mechanical character. Test two light directions and two framings, and keep a responsibility map and revision log.",
      "fr": "Dessinez une scène miniature sûre avec un personnage mécanique original en papier. Testez deux directions lumineuses et deux cadres, puis tenez un tableau des responsabilités et révisions.",
      "pt": "Desenhe uma cena segura em miniatura com uma figura mecânica original em papel. Teste duas direções de luz e dois enquadramentos e mantenha mapa de responsabilidades e revisões."
    },
    "consequences": {
      "theterminator-night/alternative-a": {
        "nb": "Flatt lys overalt kan svekke silhuetter og det motiverte skillet mellom belyste og mørke partier.",
        "en": "Flat light everywhere can weaken silhouettes and motivated distinctions between lit and dark areas.",
        "fr": "Une lumière plate partout peut affaiblir silhouettes et séparation motivée entre zones claires et sombres.",
        "pt": "Luz plana em toda parte pode enfraquecer silhuetas e distinção motivada entre áreas claras e escuras."
      },
      "theterminator-night/alternative-b": {
        "nb": "Mørke kan skjule ønskede detaljer; eksponeringstester hjelper å bevare lesbarhet i skyggepartier.",
        "en": "Darkness may conceal intended details; exposure tests help preserve legibility in shadows.",
        "fr": "L’obscurité peut masquer des détails voulus ; les essais d’exposition préservent la lisibilité des ombres.",
        "pt": "Escuridão pode ocultar detalhes pretendidos; testes de exposição ajudam a preservar legibilidade nas sombras."
      },
      "theterminator-models/alternative-a": {
        "nb": "Én modell kan være uegnet for både detaljerte nærbilder og helfigursbevegelse; utsnittet styrer valget.",
        "en": "One model may be unsuitable for both detailed close-ups and full-body movement; framing guides selection.",
        "fr": "Une seule maquette peut être inadaptée aux gros plans détaillés et au mouvement en pied ; le cadrage guide le choix.",
        "pt": "Uma única maquete pode ser inadequada para grandes planos detalhados e movimento de corpo inteiro; o enquadramento guia a escolha."
      },
      "theterminator-models/alternative-b": {
        "nb": "En ufarlig papirmodell viser komposisjon og leddbevegelse uten risiko fra mekanisk utstyr.",
        "en": "A harmless paper model demonstrates composition and articulation without risks from mechanical equipment.",
        "fr": "Une maquette en papier inoffensive illustre composition et articulation sans risques mécaniques.",
        "pt": "Uma maquete inofensiva de papel demonstra composição e articulação sem riscos de equipamento mecânico."
      },
      "theterminator-development/alternative-a": {
        "nb": "En enkelt kreditering skjuler det særskilte arbeidet med manus, modeller, foto og effekter.",
        "en": "A single credit obscures the distinct work of writing, models, cinematography and effects.",
        "fr": "Un crédit unique masque les apports distincts du scénario, des maquettes, de la photographie et des effets.",
        "pt": "Um crédito único oculta trabalhos distintos de argumento, maquetes, fotografia e efeitos."
      },
      "theterminator-development/alternative-b": {
        "nb": "Senere kommersiell suksess var ikke en sikker finansieringskilde da den første filmen ble utviklet.",
        "en": "Later commercial success was not a secured funding source when the first film was developed.",
        "fr": "Le succès commercial ultérieur n’était pas une source de financement garantie lors du développement du premier film.",
        "pt": "Sucesso comercial posterior não era fonte de financiamento garantida durante desenvolvimento do primeiro filme."
      }
    }
  },
  "scenario_back_to_the_future_1985": {
    "reflection": {
      "nb": "Hvordan påvirker rollebytte, tidsperiodedesign og visuelle effekter kontinuiteten i en film?",
      "en": "How do recasting, period design and visual effects affect film continuity?",
      "fr": "Comment changement d’interprète, décors d’époque et effets visuels influencent-ils la continuité ?",
      "pt": "Como afetam substituição de elenco, design de época e efeitos visuais a continuidade de um filme?"
    },
    "reference": {
      "nb": "Lag en fiktiv opptaksplan der en rolle må besettes på nytt. Tegn samme torg i to tidsperioder og et ufarlig miniatyrbilde med felles lys- og perspektivreferanser.",
      "en": "Create a fictional shooting plan requiring a recast. Draw one square in two periods and a harmless miniature shot with shared lighting and perspective references.",
      "fr": "Créez un planning fictif nécessitant un changement d’interprète. Dessinez une place à deux époques et un plan miniature anodin avec références communes de lumière et perspective.",
      "pt": "Crie um plano fictício de filmagem que exige substituição de elenco. Desenhe uma praça em duas épocas e um plano seguro em miniatura com referências comuns de luz e perspetiva."
    },
    "consequences": {
      "backtothefuture-recast/alternative-a": {
        "nb": "Tidligere bilder kan inneholde den opprinnelige skuespilleren eller reaksjoner som ikke matcher den nye framføringen.",
        "en": "Earlier footage may contain the original actor or reactions that do not match the replacement performance.",
        "fr": "Les images antérieures peuvent contenir l’interprète initial ou des réactions incompatibles avec le nouveau jeu.",
        "pt": "Imagens anteriores podem conter o intérprete original ou reações incompatíveis com a nova atuação."
      },
      "backtothefuture-recast/alternative-b": {
        "nb": "Å ignorere andre arbeidsavtaler kan skape kollisjoner i planen og urimelig belastning for skuespiller og team.",
        "en": "Ignoring other work commitments can create schedule conflicts and unreasonable burdens for performer and crew.",
        "fr": "Ignorer les autres engagements peut créer des conflits de planning et une charge excessive pour interprète et équipe.",
        "pt": "Ignorar outros compromissos pode criar conflitos de horários e carga excessiva para intérprete e equipa."
      },
      "backtothefuture-periods/alternative-a": {
        "nb": "Hvis alle landemerker forsvinner, mister publikum holdepunkter for å gjenkjenne samme sted i en annen tid.",
        "en": "Replacing every landmark removes viewers' reference points for recognizing the same place in another era.",
        "fr": "Remplacer tous les repères prive le public des indices permettant de reconnaître le même lieu à une autre époque.",
        "pt": "Substituir todos os marcos retira referências para reconhecer o mesmo lugar noutra época."
      },
      "backtothefuture-periods/alternative-b": {
        "nb": "Identiske rekvisitter og klær kan svekke den synlige forskjellen mellom periodenes teknologi, mote og hverdagsliv.",
        "en": "Identical props and costumes can weaken visible distinctions in technology, fashion and everyday life between periods.",
        "fr": "Des accessoires et costumes identiques peuvent atténuer les différences visibles de technologie, mode et vie quotidienne entre époques.",
        "pt": "Adereços e figurinos idênticos podem enfraquecer diferenças visíveis de tecnologia, moda e quotidiano entre épocas."
      },
      "backtothefuture-effects/alternative-a": {
        "nb": "Uforenlig perspektiv og lys i opptakene kan kreve kostbare korrigeringer og begrense komposittmulighetene.",
        "en": "Mismatched perspective and lighting in footage can require costly corrections and limit composite options.",
        "fr": "Une perspective et une lumière incompatibles peuvent nécessiter des corrections coûteuses et limiter les composites.",
        "pt": "Perspetiva e luz incompatíveis nas imagens podem exigir correções dispendiosas e limitar opções de composição."
      },
      "backtothefuture-effects/alternative-b": {
        "nb": "Å planlegge effekter i hvert bilde sløser med ressurser når mange scener kan realiseres direkte foran kamera.",
        "en": "Planning effects for every shot wastes resources when many scenes can be realized directly in camera.",
        "fr": "Prévoir des effets pour chaque plan gaspille des ressources lorsque de nombreuses scènes peuvent être réalisées directement devant la caméra.",
        "pt": "Planear efeitos em cada plano desperdiça recursos quando muitas cenas podem ser realizadas diretamente perante a câmara."
      }
    }
  },
  "scenario_shes_gotta_have_it_1986": {
    "reflection": {
      "nb": "Hvordan kan et lite budsjett, et bevisst fargebrudd og et valgt opptaksformat støtte en selvstendig filmstemme?",
      "en": "How can a small budget, deliberate color transition and capture format support an independent film voice?",
      "fr": "Comment petit budget, transition chromatique voulue et format de prise de vues soutiennent-ils une voix cinématographique indépendante ?",
      "pt": "Como podem orçamento pequeno, transição cromática deliberada e formato de captação apoiar uma voz cinematográfica independente?"
    },
    "reference": {
      "nb": "Planlegg en original kortfilm med et realistisk øvingsbudsjett, tillatelser og arbeidsvern. Tegn et svart-hvitt-forløp med én motivert fargeovergang og før formatlogg.",
      "en": "Plan an original short film with a realistic exercise budget, permissions and worker protection. Draw a monochrome sequence with one motivated color transition and keep a format log.",
      "fr": "Planifiez un court métrage original avec budget d’exercice réaliste, autorisations et protection des travailleurs. Dessinez une séquence monochrome avec une transition chromatique motivée et tenez un registre des formats.",
      "pt": "Planeie uma curta original com orçamento de exercício realista, autorizações e proteção laboral. Desenhe uma sequência monocromática com uma transição cromática motivada e mantenha registo de formatos."
    },
    "consequences": {
      "shesgottahaveit-budget/alternative-a": {
        "nb": "Å utelate tillatelser og forsikring flytter risiko til deltakere og kan stanse opptak eller distribusjon.",
        "en": "Omitting permissions and insurance transfers risk to participants and may halt filming or distribution.",
        "fr": "Omettre autorisations et assurance transfère le risque aux participants et peut interrompre tournage ou distribution.",
        "pt": "Omitir autorizações e seguro transfere risco para participantes e pode interromper filmagem ou distribuição."
      },
      "shesgottahaveit-budget/alternative-b": {
        "nb": "Framtidige distribusjonsinntekter er usikre og kan ikke behandles som disponibel kapital før opptak.",
        "en": "Future distribution revenue is uncertain and cannot be treated as available capital before filming.",
        "fr": "Les recettes futures de distribution sont incertaines et ne constituent pas un capital disponible avant tournage.",
        "pt": "Receitas futuras de distribuição são incertas e não podem ser tratadas como capital disponível antes da filmagem."
      },
      "shesgottahaveit-color/alternative-a": {
        "nb": "Tilfeldig fargebruk kan svekke kontrasten til svart-hvitt og gjøre overgangen dramaturgisk utydelig.",
        "en": "Random color use can weaken contrast with monochrome and make the transition narratively unclear.",
        "fr": "Un usage aléatoire de la couleur peut affaiblir le contraste avec le monochrome et brouiller la transition narrative.",
        "pt": "Uso aleatório da cor pode enfraquecer contraste com monocromia e tornar a transição narrativa pouco clara."
      },
      "shesgottahaveit-color/alternative-b": {
        "nb": "Å anta fargeopptak gjennom hele filmen skjuler den dokumenterte forskjellen mellom hoveduttrykket og fargedansen.",
        "en": "Assuming color capture throughout obscures the documented distinction between the main visual register and the color dance.",
        "fr": "Supposer une prise de vues en couleur intégrale masque la distinction documentée entre registre principal et danse en couleur.",
        "pt": "Presumir captação integral a cores oculta a distinção documentada entre registo principal e dança a cores."
      },
      "shesgottahaveit-format/alternative-a": {
        "nb": "En senere kinokopi kan ha et annet format enn kameramaterialet; originalformatet krever produksjonskilder.",
        "en": "A later theatrical print may differ in format from the camera material; original capture requires production evidence.",
        "fr": "Une copie cinéma ultérieure peut différer du format caméra ; le format original exige des sources de production.",
        "pt": "Uma cópia de cinema posterior pode diferir do material de câmara; o formato original exige fontes de produção."
      },
      "shesgottahaveit-format/alternative-b": {
        "nb": "Senere bevaringsanerkjennelse viser filmens kulturhistoriske betydning, ikke den tekniske arbeidsflyten under opptak.",
        "en": "Later preservation recognition reflects cultural significance, not the technical workflow during filming.",
        "fr": "Une reconnaissance patrimoniale ultérieure reflète l’importance culturelle, non le processus technique du tournage.",
        "pt": "Reconhecimento patrimonial posterior reflete importância cultural, não fluxo técnico durante filmagens."
      }
    }
  },
  "scenario_a_better_tomorrow_1986": {
    "reflection": {
      "nb": "Hvordan kan en ny adaptasjon endre relasjonene og samtidig bevare et tema?",
      "en": "How can a new adaptation change relationships while retaining a theme?",
      "fr": "Comment une adaptation peut-elle modifier les relations tout en conservant un thème ?",
      "pt": "Como pode uma adaptação alterar relações mantendo um tema?"
    },
    "reference": {
      "nb": "Skriv to versjoner av et ufarlig vennskapsmøte. Sammenlign rolleendringer, pauser og original musikk, og noter fagbidrag.",
      "en": "Write two versions of a benign meeting between friends. Compare role changes, pauses and original music, and log craft contributions.",
      "fr": "Écrivez deux versions d’une rencontre anodine entre amis. Comparez rôles, pauses et musique originale, puis notez les contributions.",
      "pt": "Escreva duas versões de um encontro inofensivo entre amigos. Compare papéis, pausas e música original e registe contributos."
    },
    "consequences": {
      "abettertomorrow-adaptation/alternative-a": {
        "nb": "Uendrede figurer skjuler hvordan nye roller kan forandre fortellingens relasjoner.",
        "en": "Unchanged characters obscure how new roles can transform narrative relationships.",
        "fr": "Des personnages inchangés masquent comment de nouveaux rôles transforment les relations.",
        "pt": "Personagens inalteradas ocultam como novos papéis transformam relações narrativas."
      },
      "abettertomorrow-adaptation/alternative-b": {
        "nb": "Utelatt manussamarbeid gjør det vanskelig å spore hvem som utviklet de nye relasjonene.",
        "en": "Omitting writing collaboration makes the development of new relationships harder to trace.",
        "fr": "Omettre la collaboration scénaristique complique le suivi des nouvelles relations.",
        "pt": "Omitir colaboração na escrita dificulta rastrear o desenvolvimento de novas relações."
      },
      "abettertomorrow-rhythm/alternative-a": {
        "nb": "Fare er unødvendig; en kontaktfri øvelse kan vise hvordan rytme oppstår gjennom pauser og klipp.",
        "en": "Danger is unnecessary; a non-contact exercise can demonstrate rhythm through pauses and cuts.",
        "fr": "Le danger est inutile ; un exercice sans contact montre le rythme des pauses et raccords.",
        "pt": "O perigo é desnecessário; um exercício sem contacto demonstra ritmo através de pausas e cortes."
      },
      "abettertomorrow-rhythm/alternative-b": {
        "nb": "Lik bildelengde kan skjule variasjoner i gester og reaksjoner som fortjener ulik tid.",
        "en": "Uniform shot duration can obscure variations in gestures and reactions that need different timing.",
        "fr": "Une durée uniforme peut masquer les variations de gestes et réactions demandant des durées différentes.",
        "pt": "Duração uniforme pode ocultar variações de gestos e reações que exigem tempos distintos."
      },
      "abettertomorrow-studio/alternative-a": {
        "nb": "Én regissørkreditering skjuler støtten fra produksjonspartnerne og andre fagroller.",
        "en": "A director-only credit obscures production partners' support and other craft roles.",
        "fr": "Créditer le seul réalisateur masque le soutien des partenaires et des autres métiers.",
        "pt": "Creditar só o realizador oculta apoio dos parceiros e outras funções."
      },
      "abettertomorrow-studio/alternative-b": {
        "nb": "Kinosuksess dokumenterer mottakelse, ikke hvordan den opprinnelige finansieringen var fordelt.",
        "en": "Box-office success documents reception, not how original financing was allocated.",
        "fr": "Le succès commercial documente la réception, non la répartition du financement initial.",
        "pt": "Sucesso comercial documenta receção, não a distribuição do financiamento inicial."
      }
    }
  },
  "scenario_robocop_1987": {
    "reflection": {
      "nb": "Hvordan påvirker gradvis visuell avsløring publikums forståelse av en ny figur?",
      "en": "How does gradual visual revelation shape viewers' understanding of a new character?",
      "fr": "Comment une révélation visuelle progressive façonne-t-elle la compréhension d’un nouveau personnage ?",
      "pt": "Como molda a revelação visual gradual a compreensão de uma nova personagem?"
    },
    "reference": {
      "nb": "Tegn en original papirrobot først i detaljer og deretter i helfigur. Match bakgrunn og lys i en trygg modellstudie og loggfør filmutgaver separat.",
      "en": "Draw an original paper robot first in details and then in full view. Match background and light in a safe model study and log film editions separately.",
      "fr": "Dessinez un robot original en papier, d’abord en détails puis en entier. Raccordez fond et lumière dans une maquette sûre et notez séparément les éditions.",
      "pt": "Desenhe um robô original de papel primeiro em detalhes e depois por inteiro. Combine fundo e luz numa maquete segura e registe edições separadamente."
    },
    "consequences": {
      "robocop-reveal/alternative-a": {
        "nb": "Full visning i hvert bilde fjerner muligheten til å bygge nysgjerrighet gjennom utvalgte detaljer.",
        "en": "Full views in every shot remove opportunities to build curiosity through selected details.",
        "fr": "Montrer la figure entière à chaque plan supprime la curiosité créée par des détails choisis.",
        "pt": "Mostrar a figura inteira em cada plano elimina curiosidade criada por detalhes selecionados."
      },
      "robocop-reveal/alternative-b": {
        "nb": "Et subjektivt utsnitt velger informasjon og kan ikke behandles som et fullstendig objektivt bilde.",
        "en": "Subjective framing selects information and cannot be treated as a complete objective image.",
        "fr": "Un cadrage subjectif sélectionne l’information et ne constitue pas une image objective complète.",
        "pt": "Enquadramento subjetivo seleciona informação e não constitui imagem objetiva completa."
      },
      "robocop-miniature/alternative-a": {
        "nb": "Uforenlig bakgrunnsgeometri kan gjøre modellens størrelse og plassering lite troverdig.",
        "en": "Mismatched background geometry can make a model's scale and placement unconvincing.",
        "fr": "Une géométrie de fond incompatible peut rendre échelle et position de la maquette peu crédibles.",
        "pt": "Geometria de fundo incompatível pode tornar escala e posição da maquete pouco credíveis."
      },
      "robocop-miniature/alternative-b": {
        "nb": "En digital forklaring alene skjuler det dokumenterte arbeidet med stop-motion og projiserte bakgrunner.",
        "en": "A digital-only explanation obscures documented stop-motion and projected backgrounds.",
        "fr": "Une explication purement numérique masque le travail documenté en stop motion et fonds projetés.",
        "pt": "Uma explicação apenas digital oculta trabalho documentado de stop motion e fundos projetados."
      },
      "robocop-versions/alternative-a": {
        "nb": "Spilletid alene identifiserer ikke hvilke bilder som ble endret; sammenlign dokumenterte utgaver.",
        "en": "Runtime alone cannot identify altered shots; compare documented editions.",
        "fr": "La durée seule n’identifie pas les plans modifiés ; comparez les éditions documentées.",
        "pt": "Duração por si só não identifica planos alterados; compare edições documentadas."
      },
      "robocop-versions/alternative-b": {
        "nb": "Metadata fra hjemmekino kan beskrive en senere utgave, men erstatter ikke samtidige produksjonskilder.",
        "en": "Home-video metadata may describe a later edition but cannot replace contemporary production sources.",
        "fr": "Les métadonnées vidéo peuvent décrire une édition ultérieure sans remplacer les sources de production contemporaines.",
        "pt": "Metadados de vídeo doméstico podem descrever edição posterior mas não substituem fontes contemporâneas de produção."
      }
    }
  },
  "scenario_salaam_bombay_1988": {
    "reflection": {
      "nb": "Hvordan kan en sosialrealistisk produksjon gi unge utøvere trygghet og selvstendighet?",
      "en": "How can social realist filmmaking support young performers' safety and agency?",
      "fr": "Comment un film réaliste social peut-il assurer sécurité et autonomie aux jeunes interprètes ?",
      "pt": "Como pode cinema realista social apoiar segurança e autonomia de jovens intérpretes?"
    },
    "reference": {
      "nb": "Planlegg en fiktiv, alderspassende teaterøvelse med samtykke og støtte. Tegn et hverdagsmiljø og kartlegg dokumenterte partnerroller.",
      "en": "Plan a fictional age-appropriate theater exercise with consent and support. Draw an everyday setting and map documented partner roles.",
      "fr": "Planifiez un exercice théâtral fictif adapté à l’âge avec consentement et soutien. Dessinez un cadre quotidien et cartographiez les partenaires documentés.",
      "pt": "Planeie um exercício teatral fictício adequado à idade com consentimento e apoio. Desenhe um ambiente quotidiano e mapeie papéis documentados dos parceiros."
    },
    "consequences": {
      "salaambombay-workshop/alternative-a": {
        "nb": "Personlige erfaringer tilhører deltakerne; uautorisert bruk kan krenke privatliv og tillit.",
        "en": "Personal experiences belong to participants; unauthorized use can violate privacy and trust.",
        "fr": "Les expériences personnelles appartiennent aux participants ; leur usage non autorisé peut violer intimité et confiance.",
        "pt": "Experiências pessoais pertencem aos participantes; uso não autorizado pode violar privacidade e confiança."
      },
      "salaambombay-workshop/alternative-b": {
        "nb": "Sårbarhet erstatter ikke skuespillerarbeid; trygge prøver gir rom for lek, valg og forberedelse.",
        "en": "Vulnerability is not a substitute for acting; safe rehearsals support play, choice and preparation.",
        "fr": "La vulnérabilité ne remplace pas le jeu ; des répétitions sûres favorisent jeu, choix et préparation.",
        "pt": "Vulnerabilidade não substitui atuação; ensaios seguros favorecem jogo, escolha e preparação."
      },
      "salaambombay-street/alternative-a": {
        "nb": "Anonym lidelse som dekor skjuler menneskenes valg og de konkrete sosiale forholdene.",
        "en": "Anonymous hardship as scenery obscures people's choices and specific social conditions.",
        "fr": "La souffrance anonyme comme décor masque les choix humains et les conditions sociales précises.",
        "pt": "Sofrimento anónimo como cenário oculta escolhas humanas e condições sociais específicas."
      },
      "salaambombay-street/alternative-b": {
        "nb": "Gateopptak kan gi realisme, men iscenesatte scener er ikke direkte vitnesbyrd.",
        "en": "Location filming may create realism, but staged scenes are not direct testimony.",
        "fr": "Le tournage en rue peut créer du réalisme, mais les scènes jouées ne sont pas des témoignages directs.",
        "pt": "Filmagem de rua pode criar realismo, mas cenas encenadas não são testemunhos diretos."
      },
      "salaambombay-finance/alternative-a": {
        "nb": "Partnerlisten viser samarbeid, ikke nødvendigvis lik økonomisk deltakelse.",
        "en": "The partner list shows collaboration, not necessarily equal financial participation.",
        "fr": "La liste des partenaires montre une collaboration, non nécessairement des apports financiers égaux.",
        "pt": "A lista de parceiros mostra colaboração, não necessariamente participação financeira igual."
      },
      "salaambombay-finance/alternative-b": {
        "nb": "Festivalpriser kom etter produksjonen og fastslår ikke de opprinnelige finansieringsbeløpene.",
        "en": "Festival awards followed production and cannot establish original funding amounts.",
        "fr": "Les prix de festival sont postérieurs à la production et ne prouvent pas les montants initiaux.",
        "pt": "Prémios de festivais sucederam à produção e não estabelecem montantes iniciais."
      }
    }
  },
  "scenario_do_the_right_thing_1989": {
    "reflection": {
      "nb": "Hvordan kan lokalt samarbeid, varm fargepalett og musikk gi en gatefortelling et særpreget uttrykk?",
      "en": "How can community collaboration, a warm palette and music give a street narrative a distinct expression?",
      "fr": "Comment collaboration locale, palette chaude et musique donnent-elles une expression singulière à un récit de rue ?",
      "pt": "Como podem colaboração comunitária, paleta quente e música dar expressão própria a uma narrativa de rua?"
    },
    "reference": {
      "nb": "Tegn et fiktivt gatemøte og planlegg nabodialog og tillatelser. Test varme farger uten fysisk varme og skriv en original sangbestilling.",
      "en": "Storyboard a fictional street encounter and plan neighborhood consultation and permissions. Test warm colors without physical heat and write an original song brief.",
      "fr": "Dessinez une rencontre fictive dans la rue et prévoyez consultation du voisinage et autorisations. Testez des couleurs chaudes sans chaleur physique et rédigez une commande de chanson originale.",
      "pt": "Desenhe um encontro fictício na rua e planeie consulta aos moradores e autorizações. Teste cores quentes sem calor físico e escreva um pedido de canção original."
    },
    "consequences": {
      "dotherightthing-neighborhood/alternative-a": {
        "nb": "Manglende dialog kan skade tillit og overse beboernes behov for tilgang og ro.",
        "en": "Lack of consultation may damage trust and overlook residents' needs for access and quiet.",
        "fr": "L’absence de consultation peut nuire à la confiance et négliger l’accès et la tranquillité des habitants.",
        "pt": "Falta de consulta pode prejudicar confiança e ignorar necessidades de acesso e sossego dos moradores."
      },
      "dotherightthing-neighborhood/alternative-b": {
        "nb": "Historiske arrangementsformer er stedsspesifikke; et nytt opptak trenger egne forsvarlige avtaler.",
        "en": "Historical arrangements are location-specific; a new shoot needs its own appropriate agreements.",
        "fr": "Les dispositions historiques sont propres au lieu ; un nouveau tournage exige ses propres accords adaptés.",
        "pt": "Disposições históricas são específicas do local; nova filmagem exige acordos próprios adequados."
      },
      "dotherightthing-heat/alternative-a": {
        "nb": "Et ekstremfilter kan forvrenge hudtoner og materialfarger som krever individuell testing.",
        "en": "An extreme filter can distort skin tones and material colors that need individual testing.",
        "fr": "Un filtre extrême peut déformer les carnations et couleurs des matériaux qui demandent des essais.",
        "pt": "Um filtro extremo pode distorcer tons de pele e cores de materiais que exigem testes."
      },
      "dotherightthing-heat/alternative-b": {
        "nb": "Farge og lys kan uttrykke hete uten å utsette mennesker for skadelige temperaturer.",
        "en": "Color and light can suggest heat without exposing people to harmful temperatures.",
        "fr": "Couleur et lumière peuvent suggérer la chaleur sans exposer les personnes à des températures dangereuses.",
        "pt": "Cor e luz podem sugerir calor sem expor pessoas a temperaturas perigosas."
      },
      "dotherightthing-song/alternative-a": {
        "nb": "En samlet musikkreditering skjuler forskjellen mellom sangbestilling, filmmusikk og lydarbeid.",
        "en": "A single music credit obscures distinctions among commissioned song, score and sound work.",
        "fr": "Un crédit musical unique masque les différences entre chanson commandée, partition et travail sonore.",
        "pt": "Um crédito musical único oculta diferenças entre canção encomendada, partitura e trabalho sonoro."
      },
      "dotherightthing-song/alternative-b": {
        "nb": "Kopiering erstatter ikke en selvstendig sangbestilling og kan kreve rettighetsklarering.",
        "en": "Copying is not a substitute for an original song brief and may require rights clearance.",
        "fr": "Copier ne remplace pas une commande originale et peut nécessiter des autorisations.",
        "pt": "Copiar não substitui uma encomenda original e pode exigir autorização de direitos."
      }
    }
  },
  "scenario_brazil_1985": {
    "reflection": {
      "nb": "Hvordan kan gjentatte designmotiver og ulike avslutninger forme en satirisk verden?",
      "en": "How can recurring design motifs and different endings shape a satirical world?",
      "fr": "Comment motifs de décor récurrents et fins différentes façonnent-ils un univers satirique ?",
      "pt": "Como podem motivos recorrentes de design e finais diferentes moldar um mundo satírico?"
    },
    "reference": {
      "nb": "Tegn et originalt fiktivt kontor med historiske formreferanser. Lag to ulike sluttbilder og varier et eget musikalsk motiv i hver versjon.",
      "en": "Draw an original fictional office with historical design references. Create two different final images and vary an original musical motif in each version.",
      "fr": "Dessinez un bureau fictif original avec références historiques de design. Créez deux images finales et variez un motif musical original dans chaque version.",
      "pt": "Desenhe um escritório fictício original com referências históricas de design. Crie duas imagens finais e varie um motivo musical original em cada versão."
    },
    "consequences": {
      "brazil-design/alternative-a": {
        "nb": "Urelaterte motiver kan svekke inntrykket av at rommene tilhører samme institusjonelle verden.",
        "en": "Unrelated motifs may weaken the impression that rooms belong to the same institutional world.",
        "fr": "Des motifs sans lien peuvent affaiblir l’impression que les pièces appartiennent au même univers institutionnel.",
        "pt": "Motivos sem ligação podem enfraquecer a impressão de que salas pertencem ao mesmo mundo institucional."
      },
      "brazil-design/alternative-b": {
        "nb": "Historiske former kan gi en fiktiv fremtid visuell dybde og gjøre satirens referanser lesbare.",
        "en": "Historical forms can give a fictional future visual depth and make satirical references legible.",
        "fr": "Des formes historiques donnent de la profondeur à un futur fictif et rendent lisibles les références satiriques.",
        "pt": "Formas históricas podem dar profundidade a um futuro fictício e tornar referências satíricas legíveis."
      },
      "brazil-cuts/alternative-a": {
        "nb": "Den korteste utgaven er ikke nødvendigvis den eldste; utgivelseshistorie må dokumenteres.",
        "en": "The shortest edition is not necessarily the earliest; release history needs documentation.",
        "fr": "L’édition la plus courte n’est pas nécessairement la première ; l’histoire des sorties doit être documentée.",
        "pt": "A edição mais curta não é necessariamente a primeira; história de estreia precisa de documentação."
      },
      "brazil-cuts/alternative-b": {
        "nb": "Å likestille utgavene skjuler hvordan ulike avslutninger kan endre hele fortellingens betydning.",
        "en": "Equating editions obscures how different endings can change the meaning of the entire narrative.",
        "fr": "Assimiler les éditions masque comment différentes fins modifient le sens de tout le récit.",
        "pt": "Equiparar edições oculta como finais diferentes alteram sentido de toda a narrativa."
      },
      "brazil-motif/alternative-a": {
        "nb": "Uendret musikk mister muligheten til å endre betydning gjennom arrangement, tempo og plassering.",
        "en": "Unchanged music loses opportunities to shift meaning through arrangement, tempo and placement.",
        "fr": "Une musique inchangée perd la possibilité de modifier son sens par arrangement, tempo et placement.",
        "pt": "Música inalterada perde oportunidades de mudar sentido através de arranjo, tempo e colocação."
      },
      "brazil-motif/alternative-b": {
        "nb": "Å kreditere filmkomponisten for kildemelodien skjuler opphavspersonens selvstendige verk.",
        "en": "Crediting the film composer for the source melody obscures the original author's distinct work.",
        "fr": "Créditer le compositeur du film pour la mélodie source masque l’œuvre distincte de son auteur.",
        "pt": "Creditar o compositor do filme pela melodia original oculta a obra distinta do autor."
      }
    }
  },
  "scenario_cinema_paradiso_1988": {
    "reflection": {
      "nb": "Hvordan kan kinorom, publikumsblikk og montasje uttrykke et forhold til filmhistorien?",
      "en": "How can cinema spaces, audience viewpoints and montage express a relationship to film history?",
      "fr": "Comment espaces de cinéma, regards du public et montage expriment-ils un rapport à l’histoire du cinéma ?",
      "pt": "Como podem espaços de cinema, olhares do público e montagem expressar uma relação com história do cinema?"
    },
    "reference": {
      "nb": "Tegn en egen kinosal og tre publikumsutsnitt. Lag en kort montasje av egne bilder, og sammenlign identifiserte filmutgaver med en kildelogg.",
      "en": "Draw an original auditorium and three audience views. Create a short montage from your own images and compare identified editions using a source log.",
      "fr": "Dessinez une salle originale et trois vues du public. Créez un bref montage d’images personnelles et comparez les éditions identifiées avec un registre des sources.",
      "pt": "Desenhe uma sala original e três vistas do público. Crie uma breve montagem de imagens próprias e compare edições identificadas com registo de fontes."
    },
    "consequences": {
      "cinemaparadiso-space/alternative-a": {
        "nb": "Generiske kinobakgrunner skjuler hvordan salens størrelse og organisering påvirker publikums opplevelse.",
        "en": "Generic cinema backgrounds obscure how auditorium size and organization shape audience experience.",
        "fr": "Des décors génériques masquent l’effet de la taille et de l’organisation de la salle sur le public.",
        "pt": "Cenários genéricos ocultam como dimensão e organização da sala moldam experiência do público."
      },
      "cinemaparadiso-space/alternative-b": {
        "nb": "Uklare blikkretninger kan gjøre det vanskelig å forstå forholdet mellom lerret, projektor og tilskuere.",
        "en": "Unclear eyelines can obscure the relationship among screen, projector and viewers.",
        "fr": "Des regards mal raccordés peuvent brouiller le rapport entre écran, projecteur et spectateurs.",
        "pt": "Direções de olhar pouco claras podem obscurecer a relação entre ecrã, projetor e espectadores."
      },
      "cinemaparadiso-montage/alternative-a": {
        "nb": "Uidentifiserte klipp gjør opphav, historisk kontekst og rettigheter vanskeligere å etterprøve.",
        "en": "Unidentified clips make provenance, historical context and rights harder to verify.",
        "fr": "Des extraits non identifiés rendent provenance, contexte et droits moins vérifiables.",
        "pt": "Excertos não identificados dificultam verificar proveniência, contexto histórico e direitos."
      },
      "cinemaparadiso-montage/alternative-b": {
        "nb": "En ny sammenstilling endrer klippenes funksjon, men opphever ikke eksisterende rettigheter.",
        "en": "A new arrangement changes the clips' function but does not extinguish existing rights.",
        "fr": "Un nouvel assemblage change la fonction des extraits sans supprimer les droits existants.",
        "pt": "Uma nova montagem altera função dos excertos mas não extingue direitos existentes."
      },
      "cinemaparadiso-editions/alternative-a": {
        "nb": "Arkivene kan registrere ulike klippversjoner; en felles spilletid kan skjule relevante forskjeller.",
        "en": "Archives may catalogue different cuts; a shared runtime can conceal relevant differences.",
        "fr": "Les archives peuvent cataloguer des montages différents ; une durée commune masque des différences pertinentes.",
        "pt": "Arquivos podem catalogar montagens distintas; uma duração comum pode ocultar diferenças relevantes."
      },
      "cinemaparadiso-editions/alternative-b": {
        "nb": "En pris dokumenterer anerkjennelse, ikke hvilken utgave som var den første historiske versjonen.",
        "en": "An award documents recognition, not which edition was historically first.",
        "fr": "Un prix documente la reconnaissance, non l’édition historiquement première.",
        "pt": "Um prémio documenta reconhecimento, não qual edição foi historicamente a primeira."
      }
    }
  },
  "scenario_goodfellas_1990": {
    "reflection": {
      "nb": "Hvordan kan kamerakoreografi, tidskomprimering og musikk etablere et subjektivt fortellerforløp?",
      "en": "How can camera choreography, temporal compression and music establish a subjective narrative progression?",
      "fr": "Comment chorégraphie de caméra, compression temporelle et musique établissent-elles un récit subjectif ?",
      "pt": "Como podem coreografia de câmara, compressão temporal e música estabelecer um percurso narrativo subjetivo?"
    },
    "reference": {
      "nb": "Tegn en ufarlig vandring gjennom et fiktivt galleri. Planlegg gester og utsnitt, marker tidsellipser i en oppdiktet livshistorie og bruk original eller klarert musikk.",
      "en": "Storyboard a benign walk through a fictional gallery. Plan gestures and framing, mark ellipses in an invented life story and use original or cleared music.",
      "fr": "Dessinez une promenade anodine dans une galerie fictive. Prévoyez gestes et cadrages, marquez les ellipses d’une vie inventée et utilisez une musique originale ou autorisée.",
      "pt": "Desenhe um passeio inofensivo numa galeria fictícia. Planeie gestos e enquadramentos, marque elipses numa história de vida inventada e use música original ou autorizada."
    },
    "consequences": {
      "goodfellas-movement/alternative-a": {
        "nb": "Kamerabevegelse uten samspill kan miste reaksjoner og gjøre forholdet mellom figur og rom uklart.",
        "en": "Camera movement without coordination may miss reactions and obscure the relationship between character and space.",
        "fr": "Un mouvement de caméra non coordonné peut manquer des réactions et brouiller le rapport personnage-espace.",
        "pt": "Movimento de câmara sem coordenação pode perder reações e obscurecer relação entre personagem e espaço."
      },
      "goodfellas-movement/alternative-b": {
        "nb": "En sammenhengende tagning krever koordinering for at timing, fokus og framføring skal fungere sammen.",
        "en": "A continuous shot requires coordination so timing, focus and performance work together.",
        "fr": "Un plan continu exige une coordination entre rythme, mise au point et jeu.",
        "pt": "Um plano contínuo exige coordenação para que ritmo, foco e atuação funcionem juntos."
      },
      "goodfellas-montage/alternative-a": {
        "nb": "En dramatisert scene velger og bearbeider hendelser; den er ikke uavhengig bekreftet vitnesbyrd.",
        "en": "A dramatized scene selects and reshapes events; it is not independently verified testimony.",
        "fr": "Une scène dramatisée sélectionne et remanie des événements ; ce n’est pas un témoignage vérifié indépendamment.",
        "pt": "Uma cena dramatizada seleciona e reformula acontecimentos; não é testemunho verificado independentemente."
      },
      "goodfellas-montage/alternative-b": {
        "nb": "Klipperen former varighet, utelatelser og sammenstillinger som er avgjørende for filmens tidsstruktur.",
        "en": "The editor shapes duration, omissions and juxtapositions central to the film's temporal structure.",
        "fr": "Le monteur façonne durées, omissions et juxtapositions essentielles à la structure temporelle.",
        "pt": "O montador molda duração, omissões e justaposições centrais à estrutura temporal."
      },
      "goodfellas-music/alternative-a": {
        "nb": "Musikk uten tidsbevissthet kan skape utilsiktede anakronismer og svekke opplevelsen av tiårene.",
        "en": "Music chosen without period awareness can create unintended anachronisms and weaken the sense of passing decades.",
        "fr": "Une musique choisie sans attention à l’époque peut créer des anachronismes et affaiblir la sensation des décennies.",
        "pt": "Música escolhida sem atenção à época pode criar anacronismos e enfraquecer sensação das décadas."
      },
      "goodfellas-music/alternative-b": {
        "nb": "Et lydspor kan fremkalle en tidsperiode, men beviser ikke at den dramatiserte hendelsen fant sted.",
        "en": "A soundtrack can evoke an era but does not prove that a dramatized event occurred.",
        "fr": "Une bande sonore évoque une époque sans prouver qu’un événement dramatisé a eu lieu.",
        "pt": "Uma faixa sonora pode evocar uma época mas não prova que um acontecimento dramatizado ocorreu."
      }
    }
  },
  "scenario_boyz_n_the_hood_1991": {
    "reflection": {
      "nb": "Hvordan kan kunstnerisk kontroll, gjentatte nærmiljøer og lyd uttrykke ulike livserfaringer uten stereotypier?",
      "en": "How can creative control, recurring neighborhood spaces and sound express varied lives without stereotypes?",
      "fr": "Comment contrôle créatif, lieux de quartier récurrents et son expriment-ils des vies diverses sans stéréotypes ?",
      "pt": "Como podem controlo criativo, espaços recorrentes do bairro e som expressar vidas diversas sem estereótipos?"
    },
    "reference": {
      "nb": "Skriv en egen ufarlig scene om vennskap i et fiktivt nabolag. Fordel kreative roller, tegn hjem og gate og sammenlign egen musikk med miljølyd.",
      "en": "Write an original benign friendship scene in a fictional neighborhood. Allocate creative roles, draw homes and street and compare original music with ambience.",
      "fr": "Écrivez une scène originale anodine d’amitié dans un quartier fictif. Répartissez les rôles créatifs, dessinez maisons et rue et comparez musique originale et ambiance.",
      "pt": "Escreva uma cena original inofensiva de amizade num bairro fictício. Distribua funções criativas, desenhe casas e rua e compare música original com ambiente."
    },
    "consequences": {
      "boyznthehood-authorship/alternative-a": {
        "nb": "Salg av et manus sikrer ikke automatisk retten til å regissere; kreativ kontroll må avklares særskilt.",
        "en": "Selling a script does not automatically secure directing rights; creative control must be agreed separately.",
        "fr": "Vendre un scénario ne garantit pas la réalisation ; le contrôle créatif doit être convenu séparément.",
        "pt": "Vender um argumento não garante realização; controlo criativo deve ser acordado separadamente."
      },
      "boyznthehood-authorship/alternative-b": {
        "nb": "Utelatt samarbeid skjuler produsentenes og andre fagpersoners bidrag selv når regissøren har en tydelig stemme.",
        "en": "Omitting collaboration obscures producers' and other contributors' work even when the director has a distinct voice.",
        "fr": "Omettre la collaboration masque les apports des producteurs et autres métiers malgré une voix de réalisation distincte.",
        "pt": "Omitir colaboração oculta trabalho de produtores e outros profissionais mesmo com voz própria do realizador."
      },
      "boyznthehood-neighborhood/alternative-a": {
        "nb": "Utskiftbare steder kan fjerne de romlige forbindelsene som gir vennskap og familierelasjoner lokal forankring.",
        "en": "Interchangeable locations can erase spatial links grounding friendships and family relationships locally.",
        "fr": "Des lieux interchangeables effacent les liens spatiaux ancrant amitiés et relations familiales dans le quartier.",
        "pt": "Locais intercambiáveis podem apagar ligações espaciais que enraízam amizades e relações familiares no bairro."
      },
      "boyznthehood-neighborhood/alternative-b": {
        "nb": "En fiktiv historie viser enkelte perspektiver og kan ikke brukes som bevis om alle som bor i området.",
        "en": "A fictional story presents selected perspectives and cannot establish facts about everyone living in the area.",
        "fr": "Un récit fictif présente des perspectives choisies et ne prouve rien sur tous les habitants.",
        "pt": "Uma narrativa fictícia apresenta perspetivas selecionadas e não estabelece factos sobre todos os moradores."
      },
      "boyznthehood-score/alternative-a": {
        "nb": "En musikalsk stereotypi kan skjule variasjon i smak, alder og individuelle erfaringer i et fellesskap.",
        "en": "A musical stereotype can obscure differences in taste, age and individual experience within a community.",
        "fr": "Un stéréotype musical masque les différences de goûts, d’âge et d’expériences individuelles dans une communauté.",
        "pt": "Um estereótipo musical pode ocultar diferenças de gosto, idade e experiências individuais numa comunidade."
      },
      "boyznthehood-score/alternative-b": {
        "nb": "Komponistens arbeid må skilles fra dialogopptak, miljølyd og lydmiks for å synliggjøre fagbidragene.",
        "en": "The composer's work must be distinguished from dialogue recording, ambience and mixing to recognize craft contributions.",
        "fr": "Le travail du compositeur doit être distingué des dialogues enregistrés, ambiances et mixage pour reconnaître les métiers.",
        "pt": "Trabalho do compositor deve distinguir-se de gravação de diálogo, ambiente e mistura para reconhecer contributos."
      }
    }
  },
  "scenario_my_own_private_idaho_1991": {
    "reflection": {
      "nb": "Hvordan kan ulike tekstkilder, skuespillersamarbeid og en åpen avslutning danne et personlig filmspråk?",
      "en": "How can different textual sources, performance collaboration and an open ending form a personal cinematic language?",
      "fr": "Comment sources textuelles diverses, collaboration des interprètes et fin ouverte forment-elles un langage filmique personnel ?",
      "pt": "Como podem fontes textuais distintas, colaboração de intérpretes e final aberto formar uma linguagem cinematográfica pessoal?"
    },
    "reference": {
      "nb": "Kombiner to egne tekstfragmenter om vennskap. Prøv to versjoner av dialogen med revisjonslogg, og tegn avslutninger med ulik grad av åpenhet.",
      "en": "Combine two original text fragments about friendship. Try two dialogue versions with a revision log and storyboard endings with differing openness.",
      "fr": "Combinez deux fragments personnels sur l’amitié. Essayez deux dialogues avec registre de révisions et dessinez des fins plus ou moins ouvertes.",
      "pt": "Combine dois fragmentos próprios sobre amizade. Experimente duas versões de diálogo com registo de revisões e desenhe finais com graus distintos de abertura."
    },
    "consequences": {
      "myownprivateidaho-hybrid/alternative-a": {
        "nb": "Ubegrunnet sammenstilling kan gi brudd som ikke bidrar til fortellingens tema eller rytme.",
        "en": "Unmotivated juxtaposition can create ruptures that do not contribute to narrative theme or rhythm.",
        "fr": "Une juxtaposition non motivée peut créer des ruptures qui ne servent ni thème ni rythme.",
        "pt": "Justaposição sem motivação pode criar ruturas que não contribuem para tema ou ritmo."
      },
      "myownprivateidaho-hybrid/alternative-b": {
        "nb": "Én kildeantakelse skjuler hvordan flere skriveprosjekter og litterære referanser ble kombinert.",
        "en": "Assuming one source obscures how multiple writing projects and literary references were combined.",
        "fr": "Supposer une source unique masque la combinaison de plusieurs projets d’écriture et références littéraires.",
        "pt": "Presumir uma fonte única oculta combinação de vários projetos de escrita e referências literárias."
      },
      "myownprivateidaho-performance/alternative-a": {
        "nb": "Regissørkreditering alene skjuler skuespillernes dokumenterte medvirkning til utviklingen av scenen.",
        "en": "Crediting the director alone obscures performers' documented contributions to scene development.",
        "fr": "Créditer seulement le réalisateur masque la participation documentée des interprètes au développement de la scène.",
        "pt": "Creditar apenas o realizador oculta participação documentada dos intérpretes no desenvolvimento da cena."
      },
      "myownprivateidaho-performance/alternative-b": {
        "nb": "Å gjette hvem som skrev en bestemt replikk skaper falsk presisjon; noter bare dokumenterte bidrag.",
        "en": "Guessing who wrote a particular line creates false precision; record only documented contributions.",
        "fr": "Deviner l’auteur d’une réplique crée une fausse précision ; notez seulement les contributions documentées.",
        "pt": "Adivinhar autoria de uma fala cria falsa precisão; registe apenas contributos documentados."
      },
      "myownprivateidaho-ending/alternative-a": {
        "nb": "Uten tematisk forbindelse kan en åpen avslutning oppleves tilfeldig snarere enn meningsfullt uavklart.",
        "en": "Without thematic connections, an open ending may feel arbitrary rather than meaningfully unresolved.",
        "fr": "Sans liens thématiques, une fin ouverte peut paraître arbitraire plutôt que significativement irrésolue.",
        "pt": "Sem ligações temáticas, um final aberto pode parecer arbitrário em vez de significativamente irresoluto."
      },
      "myownprivateidaho-ending/alternative-b": {
        "nb": "En entydig forklaring kan fjerne rommet for ulike tolkninger som en åpen slutt bevisst bevarer.",
        "en": "A definitive explanation can remove the room for multiple interpretations deliberately preserved by an open ending.",
        "fr": "Une explication définitive peut supprimer la place aux interprétations multiples préservées par une fin ouverte.",
        "pt": "Uma explicação definitiva pode eliminar espaço para múltiplas interpretações preservadas deliberadamente por um final aberto."
      }
    }
  },
  "scenario_hyenas_1992": {
    "reflection": {
      "nb": "Hvordan kan kulturelt forankret adaptasjon, kostymematerialer og produksjonsavbrudd påvirke et filmspråk?",
      "en": "How can culturally grounded adaptation, costume materials and production interruptions shape cinematic language?",
      "fr": "Comment adaptation ancrée culturellement, matières des costumes et interruptions de production façonnent-elles un langage filmique ?",
      "pt": "Como podem adaptação culturalmente situada, materiais de figurinos e interrupções de produção moldar linguagem cinematográfica?"
    },
    "reference": {
      "nb": "Flytt en egen fiktiv fortelling til et nytt undersøkt miljø. Tegn kostymer med rimelige materialer og lag en tenkt plan for gjenopptakelse etter en pause.",
      "en": "Move an original fictional story to a new researched setting. Draw costumes using inexpensive materials and create a fictional restart plan after a break.",
      "fr": "Transposez un récit fictif personnel dans un nouveau milieu étudié. Dessinez des costumes en matériaux abordables et prévoyez une reprise fictive après une pause.",
      "pt": "Transponha uma narrativa fictícia própria para novo ambiente investigado. Desenhe figurinos com materiais acessíveis e planeie uma retoma fictícia após pausa."
    },
    "consequences": {
      "hyenas-adaptation/alternative-a": {
        "nb": "En rent dekorativ flytting skjuler hvordan nye sosiale relasjoner kan endre fortellingens betydning.",
        "en": "A purely decorative relocation obscures how new social relationships can change narrative meaning.",
        "fr": "Un déplacement purement décoratif masque comment de nouvelles relations sociales changent le sens du récit.",
        "pt": "Uma mudança meramente decorativa oculta como novas relações sociais podem alterar sentido narrativo."
      },
      "hyenas-adaptation/alternative-b": {
        "nb": "Én adaptasjon representerer utvalgte perspektiver og kan ikke stå for alle lokale tradisjoner.",
        "en": "One adaptation represents selected perspectives and cannot stand for every local tradition.",
        "fr": "Une adaptation représente des perspectives choisies et ne peut incarner toutes les traditions locales.",
        "pt": "Uma adaptação representa perspetivas selecionadas e não pode representar todas as tradições locais."
      },
      "hyenas-costume/alternative-a": {
        "nb": "Materialpris sier lite om tekstur, silhuett og den betydningen et kostyme får i scenen.",
        "en": "Material price says little about texture, silhouette and the meaning a costume gains in a scene.",
        "fr": "Le prix d’un matériau renseigne peu sur texture, silhouette et sens du costume dans la scène.",
        "pt": "Preço do material diz pouco sobre textura, silhueta e significado do figurino na cena."
      },
      "hyenas-costume/alternative-b": {
        "nb": "Kopiering uten kontekst kan gjøre kulturelt spesifikke plagg til generiske dekorasjoner og skjule designerens bidrag.",
        "en": "Copying without context may turn culturally specific clothing into generic decoration and obscure the designer's contribution.",
        "fr": "Copier sans contexte peut réduire des vêtements culturellement spécifiques à des décors génériques et masquer l’apport du créateur.",
        "pt": "Copiar sem contexto pode reduzir vestuário culturalmente específico a decoração genérica e ocultar contributo do designer."
      },
      "hyenas-schedule/alternative-a": {
        "nb": "Uten gjennomgang av eksisterende materiale kan nye opptak bryte kontinuitet eller gjenta kostbart arbeid.",
        "en": "Without reviewing existing footage, new filming may break continuity or duplicate costly work.",
        "fr": "Sans examiner les images existantes, la reprise peut rompre la continuité ou répéter un travail coûteux.",
        "pt": "Sem rever imagens existentes, nova filmagem pode romper continuidade ou duplicar trabalho dispendioso."
      },
      "hyenas-schedule/alternative-b": {
        "nb": "Et dokumentert tilskudd er én finansieringsopplysning og kan ikke uten videre likestilles med hele budsjettet.",
        "en": "A documented grant is one financing record and cannot automatically be equated with the full budget.",
        "fr": "Une subvention documentée est une donnée de financement et ne peut être assimilée automatiquement au budget total.",
        "pt": "Um subsídio documentado é um dado de financiamento e não equivale automaticamente ao orçamento total."
      }
    }
  },
  "scenario_the_piano_1993": {
    "reflection": {
      "nb": "Hvordan kan finansiering, landskap og kultursamarbeid understøtte regivisjonen?",
      "en": "How can financing, landscape and cultural collaboration support the directing vision?",
      "fr": "Comment financement, paysage et collaboration culturelle soutiennent-ils la vision de réalisation ?",
      "pt": "Como podem financiamento, paisagem e colaboração cultural apoiar a visão de realização?"
    },
    "reference": {
      "nb": "Lag to finansieringsplaner med forskjellige kreative rettigheter, en trygg stedsplan og en konsultasjonslogg for en egen historisk scene.",
      "en": "Draft two financing plans with different creative rights, a safe location plan and a consultation log for an original period scene.",
      "fr": "Préparez deux financements aux droits créatifs distincts, un plan de lieu sûr et un registre de consultation pour une scène historique originale.",
      "pt": "Prepare dois planos financeiros com direitos criativos distintos, um plano seguro de localização e um registo de consulta para uma cena histórica original."
    },
    "consequences": {
      "thepiano-financing/alternative-a": {
        "nb": "Ulike finansieringsavtaler kan begrense regissørens handlingsrom på forskjellige måter.",
        "en": "Different financing agreements can constrain the director's choices in different ways.",
        "fr": "Les accords de financement peuvent limiter différemment les choix de réalisation.",
        "pt": "Acordos financeiros distintos podem limitar de modos diferentes as escolhas de realização."
      },
      "thepiano-financing/alternative-b": {
        "nb": "Senere priser dokumenterer ikke hvilke finansieringsvilkår som fantes før opptak.",
        "en": "Later awards cannot establish what financing terms were available before filming.",
        "fr": "Les prix ultérieurs ne prouvent pas quelles conditions de financement existaient avant le tournage.",
        "pt": "Prémios posteriores não provam quais condições financeiras existiam antes das filmagens."
      },
      "thepiano-landscape/alternative-a": {
        "nb": "Et dekorativt panorama kan svekke intimiteten dersom skala og blikkretning ikke knyttes til figurene.",
        "en": "A decorative panorama may weaken intimacy if scale and eyelines are unrelated to the characters.",
        "fr": "Un panorama décoratif peut affaiblir l’intimité si échelle et regards ne sont pas liés aux personnages.",
        "pt": "Um panorama decorativo pode enfraquecer a intimidade se escala e olhares não se ligarem às personagens."
      },
      "thepiano-landscape/alternative-b": {
        "nb": "Manglende sikkerhetsplan og tillatelser kan stoppe opptak og utsette medvirkende for risiko.",
        "en": "Missing safety plans and permits can halt filming and expose participants to risk.",
        "fr": "L’absence de sécurité et d’autorisations peut interrompre le tournage et exposer les participants à des risques.",
        "pt": "A falta de segurança e licenças pode interromper filmagens e expor participantes a riscos."
      },
      "thepiano-culture/alternative-a": {
        "nb": "En konsultasjon gir ikke generell fullmakt til å representere andre grupper eller senere prosjekter.",
        "en": "One consultation does not authorize representation of other communities or later projects.",
        "fr": "Une consultation n’autorise pas la représentation d’autres communautés ou projets ultérieurs.",
        "pt": "Uma consulta não autoriza a representação de outras comunidades ou projetos posteriores."
      },
      "thepiano-culture/alternative-b": {
        "nb": "Kopiering uten samtykke kan krenke kulturelle grenser og frata medvirkende kontroll over fremstillingen.",
        "en": "Copying without consent may violate cultural boundaries and deprive collaborators of control over representation.",
        "fr": "Copier sans consentement peut franchir des limites culturelles et priver les collaborateurs de contrôle sur leur représentation.",
        "pt": "Copiar sem consentimento pode violar limites culturais e retirar aos colaboradores controlo sobre a representação."
      }
    }
  },
  "scenario_hoop_dreams_1994": {
    "reflection": {
      "nb": "Hvordan kan samtykke, opptaksøkonomi og klippelogger styrke en langtidsdokumentar?",
      "en": "How can consent, recording economics and editing logs strengthen a longitudinal documentary?",
      "fr": "Comment consentement, économie du tournage et journaux de montage renforcent-ils un documentaire au long cours ?",
      "pt": "Como podem consentimento, economia de captação e registos de montagem reforçar um documentário longitudinal?"
    },
    "reference": {
      "nb": "Planlegg en fiktiv flerårsfilm med faste samtykkesamtaler, lagringskostnader og en klippelogg som viser utelatelser.",
      "en": "Plan a fictional multi-year film with regular consent discussions, storage costs and an editing log recording omissions.",
      "fr": "Planifiez un film fictif sur plusieurs années avec échanges réguliers sur le consentement, coûts de stockage et journal des omissions.",
      "pt": "Planeie um filme fictício plurianual com conversas regulares sobre consentimento, custos de armazenamento e registo das omissões."
    },
    "consequences": {
      "hoopdreams-longitudinal/alternative-a": {
        "nb": "Førstegangssamtykke kan ikke dekke alle nye livssituasjoner eller fremtidige publiseringsformer.",
        "en": "Initial consent cannot cover every new life circumstance or future mode of publication.",
        "fr": "Un consentement initial ne couvre pas toutes les nouvelles situations de vie ou formes futures de diffusion.",
        "pt": "O consentimento inicial não cobre todas as novas situações de vida ou formas futuras de publicação."
      },
      "hoopdreams-longitudinal/alternative-b": {
        "nb": "Fastlåste forventninger til deltakernes utvikling kan gjøre dokumentaren blind for uventede endringer.",
        "en": "Fixed expectations about participants' development can blind the documentary to unexpected changes.",
        "fr": "Des attentes figées sur l’évolution des participants peuvent masquer des changements inattendus.",
        "pt": "Expectativas fixas sobre a evolução dos participantes podem ocultar mudanças inesperadas."
      },
      "hoopdreams-video/alternative-a": {
        "nb": "Et dyrt format kan redusere tiden med deltakerne og gjøre langtidsopptak økonomisk uholdbare.",
        "en": "An expensive format may reduce time with participants and make extended filming financially unsustainable.",
        "fr": "Un format coûteux peut réduire le temps auprès des participants et rendre le tournage prolongé non viable.",
        "pt": "Um formato caro pode reduzir o tempo com participantes e tornar a captação prolongada insustentável."
      },
      "hoopdreams-video/alternative-b": {
        "nb": "Lineær videoklipping og digital klipping har ulike begrensninger for søk, revisjon og kopiering.",
        "en": "Linear video editing and digital editing impose different constraints on search, revision and copying.",
        "fr": "Le montage vidéo linéaire et numérique diffèrent pour la recherche, la révision et la copie.",
        "pt": "A montagem linear em vídeo e digital têm limites distintos de pesquisa, revisão e cópia."
      },
      "hoopdreams-editing/alternative-a": {
        "nb": "Uten kontekstloggen blir det vanskelig å kontrollere om et valgt utsagn har fått endret betydning.",
        "en": "Without context logs it becomes difficult to check whether a selected statement has changed meaning.",
        "fr": "Sans journal de contexte, il devient difficile de vérifier si un propos sélectionné a changé de sens.",
        "pt": "Sem registo contextual torna-se difícil verificar se uma declaração selecionada mudou de sentido."
      },
      "hoopdreams-editing/alternative-b": {
        "nb": "Et komprimert livsforløp er et redaksjonelt utvalg, ikke en fullstendig biografi eller et nøytralt bevis.",
        "en": "A compressed life story is an editorial selection, not a complete biography or neutral evidence.",
        "fr": "Un parcours condensé est une sélection éditoriale, non une biographie complète ou une preuve neutre.",
        "pt": "Um percurso condensado é uma seleção editorial, não uma biografia completa nem prova neutra."
      }
    }
  },
  "scenario_sankofa_1993": {
    "reflection": {
      "nb": "Hvordan kan selvdistribusjon, stedsvalg og historisk research bevare filmens perspektiv?",
      "en": "How can self-distribution, location choices and historical research preserve the film's perspective?",
      "fr": "Comment autodistribution, choix des lieux et recherche historique préservent-ils le regard du film ?",
      "pt": "Como podem autodistribuição, escolha de locais e pesquisa histórica preservar a perspetiva do filme?"
    },
    "reference": {
      "nb": "Lag et fiktivt visningsbudsjett, et stedsark som skiller opptakssted fra fortellingssted og en kildebasert researchlogg.",
      "en": "Create a fictional screening budget, a location sheet separating filming site from story setting and a source-based research log.",
      "fr": "Créez un budget fictif de projection, une fiche distinguant lieu de tournage et lieu du récit, et un journal de sources.",
      "pt": "Crie um orçamento fictício de exibição, uma ficha que distinga local de filmagem e espaço narrativo e um registo de fontes."
    },
    "consequences": {
      "sankofa-distribution/alternative-a": {
        "nb": "Antatt distribusjon kan føre til at filmen ferdigstilles uten en realistisk vei til publikum.",
        "en": "Assumed distribution can leave a completed film without a realistic route to its audience.",
        "fr": "Une distribution présumée peut laisser un film achevé sans véritable accès à son public.",
        "pt": "Uma distribuição presumida pode deixar um filme concluído sem acesso real ao público."
      },
      "sankofa-distribution/alternative-b": {
        "nb": "Utelatte visningsutgifter og publikumskontakt kan gjøre selvdistribusjonen økonomisk sårbar.",
        "en": "Ignoring screening expenses and audience partnerships can make self-distribution financially fragile.",
        "fr": "Négliger les frais de projection et les liens avec le public fragilise financièrement l’autodistribution.",
        "pt": "Ignorar custos de exibição e parcerias com o público pode fragilizar financeiramente a autodistribuição."
      },
      "sankofa-location/alternative-a": {
        "nb": "Fortellingens geografi og opptakssted kan avvike; sammenblanding gir feilaktig produksjonshistorie.",
        "en": "Story geography and shooting locations can differ; conflating them creates inaccurate production history.",
        "fr": "La géographie du récit peut différer du tournage ; les confondre fausse l’histoire de production.",
        "pt": "A geografia narrativa pode diferir da rodagem; confundi-las falseia a história da produção."
      },
      "sankofa-location/alternative-b": {
        "nb": "Forkastet research kan svekke historiske detaljer som fortsatt er relevante etter et stedsbytte.",
        "en": "Discarded research can weaken historical details that remain relevant after relocation.",
        "fr": "Abandonner les recherches peut affaiblir des détails historiques toujours pertinents après un changement de lieu.",
        "pt": "Descartar a pesquisa pode enfraquecer pormenores históricos ainda relevantes após a mudança de local."
      },
      "sankofa-history/alternative-a": {
        "nb": "Iscenesatte bilder kan fortolke historiske kilder, men blir ikke selv samtidige arkivvitnesbyrd.",
        "en": "Staged images may interpret historical sources but do not thereby become contemporary archival testimony.",
        "fr": "Des images mises en scène interprètent des sources sans devenir pour autant des témoignages d’archives contemporains.",
        "pt": "Imagens encenadas podem interpretar fontes sem se tornarem testemunhos de arquivo contemporâneos."
      },
      "sankofa-history/alternative-b": {
        "nb": "En utskiftbar fremstilling kan utslette forskjeller i historiske vilkår, lokalsamfunn og motstandsformer.",
        "en": "An interchangeable depiction may erase differences in historical conditions, communities and forms of resistance.",
        "fr": "Une représentation interchangeable peut effacer les différences de conditions historiques, communautés et formes de résistance.",
        "pt": "Uma representação intercambiável pode apagar diferenças de condições históricas, comunidades e formas de resistência."
      }
    }
  },
  "scenario_pulp_fiction_1994": {
    "reflection": {
      "nb": "Hvordan kan visningsrekkefølge, budsjettreserve og kulissepaletter samordnes i en ikke-lineær film?",
      "en": "How can presentation order, contingency budgets and set palettes work together in a nonlinear film?",
      "fr": "Comment ordre de présentation, réserve budgétaire et palettes de décors se coordonnent-ils dans un film non linéaire ?",
      "pt": "Como podem ordem de apresentação, reserva orçamental e paletas de cenários coordenar-se num filme não linear?"
    },
    "reference": {
      "nb": "Lag et originalt scenekart med to tidsrekkefølger, en reservepost for revisjoner og fargeskisser for hvert miljø.",
      "en": "Make an original scene map with two timelines, a revision contingency and palette sketches for each setting.",
      "fr": "Créez un plan de scènes original avec deux chronologies, une réserve pour les révisions et des palettes pour chaque lieu.",
      "pt": "Crie um mapa original de cenas com duas cronologias, uma reserva para revisões e esboços de paleta para cada ambiente."
    },
    "consequences": {
      "pulpfiction-structure/alternative-a": {
        "nb": "Tilfeldig omstokking kan ødelegge forberedelse og tilbakebetaling av informasjon som bærer publikums forståelse.",
        "en": "Random reordering may destroy setups and payoffs that sustain the audience's understanding.",
        "fr": "Un réagencement aléatoire peut détruire les préparations et résolutions qui soutiennent la compréhension du public.",
        "pt": "Uma reordenação aleatória pode destruir preparações e resoluções que sustentam a compreensão do público."
      },
      "pulpfiction-structure/alternative-b": {
        "nb": "Å likestille historieopphav og manus skjuler ulike dokumenterte opphavs- og bearbeidingsbidrag.",
        "en": "Equating story authorship and screenplay obscures distinct documented creative contributions.",
        "fr": "Assimiler l’idée narrative au scénario masque des contributions créatives documentées distinctes.",
        "pt": "Equiparar autoria da história e argumento oculta contributos criativos documentados distintos."
      },
      "pulpfiction-finance/alternative-a": {
        "nb": "Ulike budsjettanslag kan inkludere ulike poster; sammenblanding gjør reservebehovet vanskelig å vurdere.",
        "en": "Different budget estimates may include different items; conflating them hampers contingency assessment.",
        "fr": "Les estimations peuvent inclure des postes différents ; les confondre entrave l’évaluation de la réserve.",
        "pt": "Estimativas podem incluir rubricas diferentes; confundi-las dificulta avaliar a reserva."
      },
      "pulpfiction-finance/alternative-b": {
        "nb": "En senere festivalpris kan ikke dokumentere en tidligere finansierings- eller ferdigstillelsesgaranti.",
        "en": "A later festival award cannot establish an earlier financing or completion guarantee.",
        "fr": "Un prix ultérieur ne prouve pas une garantie antérieure de financement ou d’achèvement.",
        "pt": "Um prémio posterior não comprova uma garantia anterior de financiamento ou conclusão."
      },
      "pulpfiction-color/alternative-a": {
        "nb": "Identiske paletter kan fjerne visuelle orienteringspunkter mellom fortellingsdelene.",
        "en": "Identical palettes may remove visual landmarks between narrative strands.",
        "fr": "Des palettes identiques peuvent supprimer les repères visuels entre les différents fils narratifs.",
        "pt": "Paletas idênticas podem eliminar referências visuais entre os diferentes fios narrativos."
      },
      "pulpfiction-color/alternative-b": {
        "nb": "Et scenografiintervju dokumenterer ikke alene lysstyrke, lysplassering eller fotografens tekniske beslutninger.",
        "en": "A production-design interview alone cannot establish light intensity, placement or cinematography decisions.",
        "fr": "Un entretien sur les décors ne suffit pas à établir l’intensité, le placement des lumières ou les choix photographiques.",
        "pt": "Uma entrevista de cenografia não comprova por si só intensidade, posição da luz ou decisões de fotografia."
      }
    }
  },
  "scenario_chungking_express_1994": {
    "reflection": {
      "nb": "Hvordan kan manusrevisjon, delt fotoarbeid og lydversjoner forvaltes uten å miste filmens sammenheng?",
      "en": "How can script revisions, shared cinematography and sound editions be managed without losing coherence?",
      "fr": "Comment gérer révisions du scénario, photographie partagée et versions sonores sans perdre la cohérence du film ?",
      "pt": "Como gerir revisões do argumento, fotografia partilhada e versões sonoras sem perder a coerência do filme?"
    },
    "reference": {
      "nb": "Lag en datert revisjonslogg for to originale fortellingsdeler, et fotooverleveringsark og en sammenligning av to egne lydmikser.",
      "en": "Make a dated revision log for two original story segments, a camera handover sheet and a comparison of two original sound mixes.",
      "fr": "Créez un journal daté pour deux récits originaux, une fiche de transmission photo et une comparaison de deux mixages personnels.",
      "pt": "Crie um registo datado para dois segmentos originais, uma ficha de passagem de fotografia e uma comparação de duas misturas sonoras próprias."
    },
    "consequences": {
      "chungkingexpress-revision/alternative-a": {
        "nb": "Uten kontinuitetsnotater kan raske manusendringer føre til motstridende rekvisitter og sceneforløp.",
        "en": "Without continuity notes, rapid rewrites can produce conflicting props and scene progression.",
        "fr": "Sans notes de continuité, des réécritures rapides peuvent entraîner des accessoires et enchaînements contradictoires.",
        "pt": "Sem notas de continuidade, reescritas rápidas podem gerar adereços e sequências contraditórios."
      },
      "chungkingexpress-revision/alternative-b": {
        "nb": "Materiale flyttet til en annen film må ikke registreres som del av den opprinnelige utgivelsen uten belegg.",
        "en": "Material moved to another film must not be recorded as part of the original release without evidence.",
        "fr": "Du matériel transféré à un autre film ne doit pas être attribué à la sortie originale sans preuve.",
        "pt": "Material transferido para outro filme não deve ser registado como parte da versão original sem provas."
      },
      "chungkingexpress-handoff/alternative-a": {
        "nb": "Utelatte fotokrediteringer gjør det vanskelig å forstå hvem som utviklet de ulike visuelle løsningene.",
        "en": "Omitted cinematography credits obscure who developed the distinct visual solutions.",
        "fr": "Omettre les crédits photo masque les auteurs des différentes solutions visuelles.",
        "pt": "Omitir créditos de fotografia oculta quem desenvolveu as diferentes soluções visuais."
      },
      "chungkingexpress-handoff/alternative-b": {
        "nb": "Identiske utsnitt kan undergrave fortellingsdelenes særpreg selv når farge og rytme skaper enhet.",
        "en": "Identical framing can undermine each segment's identity even when color and rhythm provide unity.",
        "fr": "Des cadrages identiques peuvent nuire à la singularité des récits même si couleur et rythme les unifient.",
        "pt": "Enquadramentos idênticos podem prejudicar a identidade dos segmentos mesmo quando cor e ritmo os unem."
      },
      "chungkingexpress-sound/alternative-a": {
        "nb": "En senere surroundmiks kan endre romopplevelsen og må ikke uten belegg beskrives som original lyd.",
        "en": "A later surround mix can alter spatial experience and must not be described as original sound without evidence.",
        "fr": "Un mixage surround ultérieur peut modifier l’espace sonore et ne doit pas être présenté sans preuve comme original.",
        "pt": "Uma mistura surround posterior pode alterar a experiência espacial e não deve ser apresentada como original sem provas."
      },
      "chungkingexpress-sound/alternative-b": {
        "nb": "Uten utgaveidentifikasjon kan forskjeller skyldes restaurering eller avspilling snarere enn originalproduksjonen.",
        "en": "Without edition identification, differences may arise from restoration or playback rather than original production.",
        "fr": "Sans identifier l’édition, les différences peuvent venir de la restauration ou de la lecture plutôt que du tournage original.",
        "pt": "Sem identificar a edição, diferenças podem resultar do restauro ou reprodução e não da produção original."
      }
    }
  },
  "scenario_three_colours_red_1994": {
    "reflection": {
      "nb": "Hvordan kan trilogiplanlegging, skuespillerplassering og presise krediteringer bevare hver films identitet?",
      "en": "How can trilogy planning, actor placement and accurate credits preserve each film's identity?",
      "fr": "Comment planification d’une trilogie, placement des acteurs et crédits précis préservent-ils l’identité de chaque film ?",
      "pt": "Como podem planeamento de trilogia, posição dos atores e créditos precisos preservar a identidade de cada filme?"
    },
    "reference": {
      "nb": "Planlegg tre korte originalfilmer med felles ressurser, ulike interiørforløp og separate krediteringsark for hver produksjon.",
      "en": "Plan three original shorts with shared resources, distinct interior progressions and separate credit sheets for each production.",
      "fr": "Planifiez trois courts métrages originaux avec ressources communes, évolutions intérieures distinctes et fiches de crédits séparées.",
      "pt": "Planeie três curtas originais com recursos comuns, evoluções interiores distintas e fichas de créditos separadas."
    },
    "consequences": {
      "threecoloursred-trilogy/alternative-a": {
        "nb": "Identiske produksjonskrav kan gi feil ressursfordeling når filmene har ulike roller og tidsplaner.",
        "en": "Identical production assumptions can misallocate resources when films have different roles and schedules.",
        "fr": "Des exigences supposées identiques peuvent mal répartir les ressources entre des rôles et calendriers différents.",
        "pt": "Pressupostos idênticos podem distribuir mal recursos entre papéis e calendários distintos."
      },
      "threecoloursred-trilogy/alternative-b": {
        "nb": "En sammenslått krediteringsliste kan tilskrive samarbeidspartnere arbeid de ikke utførte på den enkelte filmen.",
        "en": "A merged credit list can attribute work to collaborators who did not perform it on an individual film.",
        "fr": "Une liste fusionnée peut attribuer à des collaborateurs un travail non effectué sur un film donné.",
        "pt": "Uma lista fundida pode atribuir a colaboradores trabalho que não realizaram num filme específico."
      },
      "threecoloursred-interior/alternative-a": {
        "nb": "Uendrede posisjoner kan skjule endret nærhet eller avstand mellom figurene gjennom interiørscenene.",
        "en": "Unchanged positions may conceal shifts in intimacy or distance between characters across interior scenes.",
        "fr": "Des positions inchangées peuvent masquer l’évolution de la proximité entre personnages dans les scènes intérieures.",
        "pt": "Posições inalteradas podem ocultar mudanças de proximidade entre personagens nas cenas interiores."
      },
      "threecoloursred-interior/alternative-b": {
        "nb": "En muntlig erindring kan informere lysanalysen uten å fastslå eksakte historiske tekniske innstillinger.",
        "en": "An oral recollection can inform lighting analysis without establishing exact historical technical settings.",
        "fr": "Un souvenir oral peut éclairer l’analyse de la lumière sans établir les réglages techniques historiques exacts.",
        "pt": "Uma recordação oral pode informar a análise de luz sem estabelecer parâmetros técnicos históricos exatos."
      },
      "threecoloursred-credits/alternative-a": {
        "nb": "Å gjøre konsulenter til manusforfattere uten belegg forveksler rådgivning med dokumentert manusopphav.",
        "en": "Treating consultants as screenwriters without evidence confuses advisory work with documented authorship.",
        "fr": "Assimiler sans preuve les consultants aux scénaristes confond conseil et paternité documentée.",
        "pt": "Tratar consultores como argumentistas sem provas confunde aconselhamento com autoria documentada."
      },
      "threecoloursred-credits/alternative-b": {
        "nb": "Å forkaste motstridende oppføringer skjuler kildeavvik som ellers kunne undersøkes og forklares.",
        "en": "Discarding conflicting records hides source discrepancies that could otherwise be investigated and explained.",
        "fr": "Écarter les notices contradictoires masque des divergences de sources qui pourraient être étudiées et expliquées.",
        "pt": "Descartar registos contraditórios oculta divergências de fontes que poderiam ser investigadas e explicadas."
      }
    }
  },
  "scenario_bandit_queen_1994": {
    "reflection": {
      "nb": "Hvordan kan biografisk research, løpende samtykke og utgavekontroll hindre at dramatisering forveksles med bevis?",
      "en": "How can biographical research, ongoing consent and edition control prevent dramatization from being mistaken for evidence?",
      "fr": "Comment recherche biographique, consentement continu et contrôle des versions évitent-ils de confondre dramatisation et preuve ?",
      "pt": "Como podem pesquisa biográfica, consentimento contínuo e controlo de versões evitar confundir dramatização com prova?"
    },
    "reference": {
      "nb": "Lag en fiktiv researchlogg med avtalte grenser for skuespillere og en utgaveliste som skiller foreslåtte endringer fra bekreftede klipp.",
      "en": "Create a fictional research log with agreed performer boundaries and an edition list distinguishing proposed changes from confirmed edits.",
      "fr": "Créez un journal de recherche fictif avec limites convenues pour les interprètes et liste distinguant modifications proposées et coupes confirmées.",
      "pt": "Crie um registo fictício de pesquisa com limites acordados para intérpretes e uma lista que distinga alterações propostas de cortes confirmados."
    },
    "consequences": {
      "banditqueen-adaptation/alternative-a": {
        "nb": "En adaptasjonsavtale dokumenterer bestemte rettigheter, ikke nødvendigvis samtykke til enhver senere fremstilling.",
        "en": "An adaptation agreement documents specific rights, not necessarily consent to every later depiction.",
        "fr": "Un contrat d’adaptation documente des droits précis, pas nécessairement le consentement à toute représentation ultérieure.",
        "pt": "Um acordo de adaptação documenta direitos específicos, não necessariamente consentimento para toda representação posterior."
      },
      "banditqueen-adaptation/alternative-b": {
        "nb": "Dramatisert dialog kan være en fortolkning eller oppfinnelse og kan ikke alene løse en biografisk tvist.",
        "en": "Dramatized dialogue may be interpretation or invention and cannot by itself settle a biographical dispute.",
        "fr": "Un dialogue dramatisé peut relever de l’interprétation ou de l’invention et ne résout pas seul une contestation biographique.",
        "pt": "Diálogo dramatizado pode ser interpretação ou invenção e não resolve por si só uma disputa biográfica."
      },
      "banditqueen-consent/alternative-a": {
        "nb": "Å overstyre senere samtykkebekymringer kan skade medvirkende og undergrave tilliten i produksjonen.",
        "en": "Overriding later consent concerns may harm performers and undermine trust during production.",
        "fr": "Ignorer les réserves ultérieures sur le consentement peut nuire aux interprètes et compromettre la confiance durant le tournage.",
        "pt": "Ignorar preocupações posteriores de consentimento pode prejudicar intérpretes e comprometer a confiança na produção."
      },
      "banditqueen-consent/alternative-b": {
        "nb": "Et historisk vitnesbyrd kan belyse én erfaring, men erstatter ikke en moderne samtykkeprotokoll.",
        "en": "Historical testimony can illuminate one experience but cannot replace a modern consent protocol.",
        "fr": "Un témoignage historique éclaire une expérience mais ne remplace pas un protocole moderne de consentement.",
        "pt": "Um testemunho histórico esclarece uma experiência mas não substitui um protocolo moderno de consentimento."
      },
      "banditqueen-certification/alternative-a": {
        "nb": "Foreslåtte klipp kan ha blitt avvist, endret eller brukt i enkelte utgaver; de må verifiseres separat.",
        "en": "Proposed cuts may have been rejected, modified or applied to particular editions; each must be verified separately.",
        "fr": "Des coupes proposées peuvent avoir été refusées, modifiées ou appliquées à certaines versions ; vérifiez-les séparément.",
        "pt": "Cortes propostos podem ter sido rejeitados, alterados ou aplicados a certas versões; devem ser verificados separadamente."
      },
      "banditqueen-certification/alternative-b": {
        "nb": "Spilletid alene identifiserer ikke hvilke scener, rettsavgjørelser eller sensurtiltak som gjelder.",
        "en": "Runtime alone cannot identify the relevant scenes, rulings or censorship measures.",
        "fr": "La durée seule n’identifie pas les scènes, décisions ou mesures de censure concernées.",
        "pt": "A duração isolada não identifica cenas, decisões judiciais ou medidas de censura relevantes."
      }
    }
  },
  "scenario_the_white_balloon_1995": {
    "reflection": {
      "nb": "Hvordan kan sanntidsdramaturgi, trygg barneinstruksjon og presise krediteringer forenes i en byfortelling?",
      "en": "How can real-time dramaturgy, safe child direction and accurate credits combine in an urban story?",
      "fr": "Comment dramaturgie en temps réel, direction sûre des enfants et crédits précis se conjuguent-ils dans un récit urbain ?",
      "pt": "Como podem dramaturgia em tempo real, direção segura de crianças e créditos precisos unir-se numa narrativa urbana?"
    },
    "reference": {
      "nb": "Tegn en kort original leterute med tidsmerker, planlegg alderstilpassede prøver og lag et kildeark for opphavsrollene.",
      "en": "Map a short original search route with time markers, plan age-appropriate rehearsals and make a source sheet for creative roles.",
      "fr": "Tracez un bref parcours de recherche original avec repères temporels, répétitions adaptées à l’âge et fiche de sources pour les rôles créatifs.",
      "pt": "Desenhe um breve percurso de procura original com marcas temporais, ensaios adequados à idade e ficha de fontes dos papéis criativos."
    },
    "consequences": {
      "thewhiteballoon-time/alternative-a": {
        "nb": "Uforklarte tidshopp kan svekke opplevelsen av en tidsfrist og gjøre gjentatte møter vanskelige å plassere.",
        "en": "Unexplained time jumps can weaken the sense of a deadline and make recurring encounters difficult to place.",
        "fr": "Des sauts temporels inexpliqués peuvent affaiblir l’urgence et rendre les rencontres récurrentes difficiles à situer.",
        "pt": "Saltos temporais inexplicados podem enfraquecer a urgência e dificultar situar encontros recorrentes."
      },
      "thewhiteballoon-time/alternative-b": {
        "nb": "Sanntid kan skapes med kontinuerlig handlingsforløp gjennom flere klipp, ikke bare én lang tagning.",
        "en": "Real time can be created through continuous action across multiple cuts, not only one long take.",
        "fr": "Le temps réel peut se construire par une action continue à travers plusieurs coupes, pas seulement un long plan.",
        "pt": "O tempo real pode ser criado por ação contínua através de vários cortes, não apenas um plano longo."
      },
      "thewhiteballoon-performance/alternative-a": {
        "nb": "Å fremkalle ekte ubehag ved å skjule nødvendig informasjon kan skade barnet og svekke tilliten til regien.",
        "en": "Creating real distress by withholding necessary information may harm a child and undermine trust in direction.",
        "fr": "Provoquer une détresse réelle en cachant des informations nécessaires peut nuire à l’enfant et à sa confiance envers la réalisation.",
        "pt": "Provocar sofrimento real ocultando informação necessária pode prejudicar a criança e a confiança na direção."
      },
      "thewhiteballoon-performance/alternative-b": {
        "nb": "Uten alderstilpassede trygghetstiltak kan produksjonens tempo og krav overskride barnets grenser.",
        "en": "Without age-appropriate safeguards, production demands and pace can exceed a child's boundaries.",
        "fr": "Sans protections adaptées à l’âge, rythme et exigences du tournage peuvent dépasser les limites de l’enfant.",
        "pt": "Sem proteções adequadas à idade, ritmo e exigências da produção podem ultrapassar limites da criança."
      },
      "thewhiteballoon-credits/alternative-a": {
        "nb": "En nåværende rettighetshaver kan ha overtatt rettigheter senere uten å ha hatt en opprinnelig produsentrolle.",
        "en": "A current rights holder may have acquired rights later without having been an original producer.",
        "fr": "Un ayant droit actuel peut avoir acquis les droits plus tard sans avoir été producteur original.",
        "pt": "Um titular atual pode ter adquirido direitos posteriormente sem ter sido produtor original."
      },
      "thewhiteballoon-credits/alternative-b": {
        "nb": "Å slette festivalkrediteringen fjerner en historisk kilde som kan forklare avvik i dagens kataloger.",
        "en": "Deleting festival credits removes a historical source that may explain discrepancies in current catalogs.",
        "fr": "Supprimer les crédits du festival retire une source historique susceptible d’expliquer les écarts des catalogues actuels.",
        "pt": "Apagar os créditos do festival elimina uma fonte histórica que pode explicar divergências dos catálogos atuais."
      }
    }
  },
  "scenario_toy_story_1995": {
    "reflection": {
      "nb": "Hvordan kan tidlig historierevisjon, fargemanus og tydelig oppgavefordeling redusere kostbart animasjonsarbeid?",
      "en": "How can early story revision, color scripting and clear roles reduce costly animation work?",
      "fr": "Comment révision précoce du récit, scénario coloré et répartition claire des tâches réduisent-ils le travail d’animation coûteux ?",
      "pt": "Como podem revisão precoce da história, guião de cor e papéis claros reduzir trabalho de animação dispendioso?"
    },
    "reference": {
      "nb": "Lag en original animatikk med revisjonsstopp, en egen fargebue og en arbeidsplan fra modellering til rendering.",
      "en": "Build an original animatic with revision checkpoints, an original color arc and a workflow from modeling to rendering.",
      "fr": "Créez une animatique originale avec points de révision, progression colorée personnelle et flux de la modélisation au rendu.",
      "pt": "Crie uma animática original com pontos de revisão, arco cromático próprio e fluxo da modelação à renderização."
    },
    "consequences": {
      "toystory-revision/alternative-a": {
        "nb": "Rendering før strukturkontroll kan binde store ressurser i scener som senere må bygges om eller fjernes.",
        "en": "Rendering before structural review can commit major resources to scenes later rebuilt or removed.",
        "fr": "Un rendu avant contrôle de la structure peut mobiliser d’importantes ressources sur des scènes ensuite refaites ou supprimées.",
        "pt": "Renderizar antes da revisão estrutural pode consumir recursos em cenas depois refeitas ou removidas."
      },
      "toystory-revision/alternative-b": {
        "nb": "Historieendringer kan påvirke rigging, skuespill, klipp og lys, og krever derfor oppdatert ressursplanlegging.",
        "en": "Story changes may affect rigging, performance, editing and lighting, requiring updated resource planning.",
        "fr": "Les changements narratifs peuvent toucher rig, jeu, montage et lumière, exigeant une planification actualisée.",
        "pt": "Alterações narrativas podem afetar rigging, atuação, montagem e luz, exigindo planeamento atualizado."
      },
      "toystory-colorscript/alternative-a": {
        "nb": "Urelaterte farger bilde for bilde kan bryte den følelsesmessige kontinuiteten mellom animasjonens sekvenser.",
        "en": "Unrelated shot-by-shot colors may break emotional continuity across animated sequences.",
        "fr": "Des couleurs sans lien d’un plan à l’autre peuvent rompre la continuité émotionnelle entre les séquences animées.",
        "pt": "Cores sem relação entre planos podem quebrar a continuidade emocional das sequências animadas."
      },
      "toystory-colorscript/alternative-b": {
        "nb": "Kopiering av eksisterende figurer og paletter reduserer rommet for egne designvalg og kan skape rettighetsproblemer.",
        "en": "Copying existing characters and palettes limits original design decisions and may raise rights concerns.",
        "fr": "Copier personnages et palettes existants réduit les choix créatifs personnels et peut soulever des questions de droits.",
        "pt": "Copiar personagens e paletas existentes limita escolhas criativas próprias e pode criar questões de direitos."
      },
      "toystory-render/alternative-a": {
        "nb": "En renderer beregner bilder fra scenedata, men erstatter ikke kunstneriske beslutninger om bevegelse og uttrykk.",
        "en": "A renderer computes images from scene data but does not replace artistic decisions about movement and expression.",
        "fr": "Un moteur de rendu calcule des images à partir de données de scène sans remplacer les choix artistiques de mouvement et d’expression.",
        "pt": "Um motor de renderização calcula imagens a partir de dados da cena mas não substitui decisões artísticas de movimento e expressão."
      },
      "toystory-render/alternative-b": {
        "nb": "Moderne programvarestandarder dokumenterer ikke historisk maskinvare, beregningstid eller produksjonens spesifikke verktøy.",
        "en": "Modern software standards do not establish historical hardware, computation time or production-specific tools.",
        "fr": "Les normes logicielles modernes ne prouvent ni matériel historique, ni temps de calcul, ni outils propres à la production.",
        "pt": "Normas modernas de software não comprovam hardware histórico, tempo de cálculo nem ferramentas específicas da produção."
      }
    }
  },
  "scenario_fire_1996": {
    "reflection": {
      "nb": "Hvordan kan språkvalg, tilbakevendende farger og hverdagsdetaljer uttrykke individuelle liv uten eksotifisering?",
      "en": "How can language choices, recurring colors and everyday details convey individual lives without exoticization?",
      "fr": "Comment choix linguistiques, couleurs récurrentes et détails du quotidien expriment-ils des vies individuelles sans exotisation ?",
      "pt": "Como podem escolhas linguísticas, cores recorrentes e detalhes quotidianos transmitir vidas individuais sem exotização?"
    },
    "reference": {
      "nb": "Utvikle en original dialogscene med språknotater, en motivert fargebue og research som skiller enkeltfigurer fra brede kulturpåstander.",
      "en": "Develop an original dialogue scene with language notes, a motivated color arc and research distinguishing individuals from broad cultural claims.",
      "fr": "Développez une scène dialoguée originale avec notes linguistiques, progression colorée motivée et recherche distinguant individus et généralisations culturelles.",
      "pt": "Desenvolva uma cena dialogada original com notas linguísticas, arco cromático motivado e pesquisa que distinga indivíduos de generalizações culturais."
    },
    "consequences": {
      "fire-language/alternative-a": {
        "nb": "Å anta at språkvalgene var fastlagt fra starten skjuler revisjoner og mulige endringer i skuespillernes arbeid.",
        "en": "Assuming language choices were fixed from the start obscures revisions and possible changes to performers' work.",
        "fr": "Supposer les choix linguistiques fixés dès le début masque les révisions et les changements possibles du travail des interprètes.",
        "pt": "Presumir escolhas linguísticas fixas desde o início oculta revisões e possíveis mudanças no trabalho dos intérpretes."
      },
      "fire-language/alternative-b": {
        "nb": "Generisk dialog kan fjerne sosial og personlig nyansering som språkbytter og uttrykksmåter tilfører scenen.",
        "en": "Generic dialogue can remove social and personal nuances supplied by language shifts and modes of expression.",
        "fr": "Un dialogue générique peut effacer les nuances sociales et personnelles apportées par les changements de langue et d’expression.",
        "pt": "Diálogo genérico pode apagar nuances sociais e pessoais criadas por mudanças de língua e modos de expressão."
      },
      "fire-color/alternative-a": {
        "nb": "Et mekanisk filter kan skjule forskjeller mellom kostymer, rekvisitter og motivert lys som gir fargen dramatisk funksjon.",
        "en": "A mechanical filter may obscure differences in costumes, props and motivated light that give color its dramatic function.",
        "fr": "Un filtre mécanique peut masquer les différences de costumes, accessoires et lumière motivée qui donnent sa fonction dramatique à la couleur.",
        "pt": "Um filtro mecânico pode ocultar diferenças de figurinos, adereços e luz motivada que dão função dramática à cor."
      },
      "fire-color/alternative-b": {
        "nb": "Universelle symbolpåstander kan overse hvordan fargens betydning avhenger av kulturell og dramatisk sammenheng.",
        "en": "Universal symbolic claims may overlook how color meaning depends on cultural and dramatic context.",
        "fr": "Des affirmations symboliques universelles peuvent ignorer la dépendance du sens des couleurs au contexte culturel et dramatique.",
        "pt": "Afirmações simbólicas universais podem ignorar como o significado da cor depende do contexto cultural e dramático."
      },
      "fire-representation/alternative-a": {
        "nb": "Utskiftbare kultursymboler kan redusere et hjem til dekor og overskygge figurenes individuelle relasjoner.",
        "en": "Interchangeable cultural symbols may reduce a home to decoration and overshadow individual relationships.",
        "fr": "Des symboles culturels interchangeables peuvent réduire un foyer à un décor et masquer les relations individuelles.",
        "pt": "Símbolos culturais intercambiáveis podem reduzir um lar a decoração e ocultar relações individuais."
      },
      "fire-representation/alternative-b": {
        "nb": "Én oppdiktet husholdning kan gi innsikt i bestemte perspektiver, men kan ikke dokumentere et helt samfunn.",
        "en": "One fictional household can illuminate particular perspectives but cannot document an entire society.",
        "fr": "Un foyer fictif peut éclairer certains points de vue mais ne documente pas une société entière.",
        "pt": "Um lar fictício pode esclarecer perspetivas específicas mas não documenta uma sociedade inteira."
      }
    }
  },
  "scenario_eves_bayou_1997": {
    "reflection": {
      "nb": "Hvordan kan erindring, bildekomposisjon og utgavehistorie endre vår forståelse av en familiescene?",
      "en": "How can memory, composition and edition history change our understanding of a family scene?",
      "fr": "Comment mémoire, composition et histoire des versions changent-elles notre compréhension d’une scène familiale ?",
      "pt": "Como podem memória, composição e história das versões mudar a compreensão de uma cena familiar?"
    },
    "reference": {
      "nb": "Film en egen familiesamtale fra to perspektiver, sammenlign klipperytmen og noter forskjellen mellom opptaksvalg og senere utgavebehandling.",
      "en": "Film an original family conversation from two perspectives, compare editing rhythms and distinguish shooting choices from later edition processing.",
      "fr": "Filmez une conversation familiale originale selon deux perspectives, comparez les rythmes de montage et distinguez tournage et traitement ultérieur des versions.",
      "pt": "Filme uma conversa familiar original de duas perspetivas, compare ritmos de montagem e distinga escolhas de filmagem de tratamento posterior das versões."
    },
    "consequences": {
      "evesbayou-memory/alternative-a": {
        "nb": "Erindringer kan inneholde utelatelser og forskyvninger; de bør ikke erstatte uavhengig dokumentasjon.",
        "en": "Memories may contain omissions and shifts; they should not replace independent evidence.",
        "fr": "Les souvenirs peuvent comporter omissions et déplacements ; ils ne remplacent pas des preuves indépendantes.",
        "pt": "Memórias podem conter omissões e deslocamentos; não devem substituir provas independentes."
      },
      "evesbayou-memory/alternative-b": {
        "nb": "Når perspektivforskjeller fjernes, mister publikum muligheten til å vurdere fortellernes ulike erfaringer.",
        "en": "Removing differences in perspective deprives viewers of the chance to assess narrators' differing experiences.",
        "fr": "Supprimer les différences de perspective prive le public de la possibilité d’évaluer les expériences distinctes des narrateurs.",
        "pt": "Eliminar diferenças de perspetiva impede o público de avaliar experiências distintas dos narradores."
      },
      "evesbayou-collaboration/alternative-a": {
        "nb": "Eneansvar for regissøren skjuler fotografens og klipperens bidrag til relasjonenes visuelle utvikling.",
        "en": "Sole attribution to the director obscures cinematography and editing contributions to the visual development of relationships.",
        "fr": "Attribuer tout à la réalisation masque les apports de la photographie et du montage à l’évolution visuelle des relations.",
        "pt": "Atribuir tudo à realização oculta contributos de fotografia e montagem para a evolução visual das relações."
      },
      "evesbayou-collaboration/alternative-b": {
        "nb": "En hovedkreditering identifiserer fagpersonen, men ikke brennvidden eller objektivet i hvert bilde.",
        "en": "A principal credit identifies a craft contributor, not the focal length or lens used for each shot.",
        "fr": "Un crédit principal identifie un professionnel, non la focale ou l’objectif de chaque plan.",
        "pt": "Um crédito principal identifica o profissional, não a distância focal ou objetiva de cada plano."
      },
      "evesbayou-edition/alternative-a": {
        "nb": "En senere mastering kan endre kontrast og farge uten å dokumentere hvordan originalbildene ble tatt opp.",
        "en": "Later mastering can change contrast and color without establishing how original images were photographed.",
        "fr": "Un mastering ultérieur peut modifier contraste et couleur sans établir comment les images originales ont été tournées.",
        "pt": "Uma masterização posterior pode mudar contraste e cor sem comprovar como as imagens originais foram captadas."
      },
      "evesbayou-edition/alternative-b": {
        "nb": "Bevaringsstatus dokumenterer filmens anerkjennelse, ikke hvilket teknisk utstyr som ble brukt i produksjonen.",
        "en": "Preservation status documents recognition, not the technical equipment used in production.",
        "fr": "Le statut de conservation documente la reconnaissance, non le matériel technique employé lors du tournage.",
        "pt": "O estatuto de preservação documenta reconhecimento, não o equipamento técnico usado na produção."
      }
    }
  },
  "scenario_princess_mononoke_1997": {
    "reflection": {
      "nb": "Hvordan kan hybridanimasjon, storyboardrevisjon og språkversjoner samordnes i en stor produksjon?",
      "en": "How can hybrid animation, storyboard revision and language versions be coordinated in a large production?",
      "fr": "Comment coordonner animation hybride, révision du storyboard et versions linguistiques dans une grande production ?",
      "pt": "Como coordenar animação híbrida, revisão de storyboard e versões linguísticas numa grande produção?"
    },
    "reference": {
      "nb": "Lag en egen kort animatikk med håndtegnede figurer, digital fargelegging, revisjonslogg og separate lydspor med tydelig kreditering.",
      "en": "Make an original short animatic with hand-drawn characters, digital coloring, a revision log and separately credited soundtracks.",
      "fr": "Créez une animatique originale avec personnages dessinés, coloration numérique, journal de révision et pistes sonores créditées séparément.",
      "pt": "Crie uma animática original com figuras desenhadas, coloração digital, registo de revisão e faixas sonoras creditadas separadamente."
    },
    "consequences": {
      "princessmononoke-hybrid/alternative-a": {
        "nb": "En heldigital forklaring overser tradisjonelt tegne- og cellearbeid og gir et misvisende bilde av ressursfordelingen.",
        "en": "An all-digital account overlooks traditional drawing and cel work and misrepresents resource allocation.",
        "fr": "Une description tout numérique néglige dessin et celluloïds traditionnels et déforme la répartition des ressources.",
        "pt": "Uma descrição totalmente digital ignora desenho e acetatos tradicionais e distorce a distribuição de recursos."
      },
      "princessmononoke-hybrid/alternative-b": {
        "nb": "Digital fargelegging bearbeider bildenes farge, men erstatter ikke nødvendigvis tegning eller karakterenes bevegelsesarbeid.",
        "en": "Digital coloring processes image color but does not necessarily replace drawing or character motion work.",
        "fr": "La coloration numérique traite les couleurs sans nécessairement remplacer le dessin ou le travail de mouvement des personnages.",
        "pt": "A coloração digital trata a cor sem necessariamente substituir desenho ou trabalho de movimento das personagens."
      },
      "princessmononoke-revision/alternative-a": {
        "nb": "En låst plan etter lengdeendringer kan gi feil bemanning, lydtiming og arbeidsmengde for animatørene.",
        "en": "A locked plan after duration changes can misallocate staffing, sound timing and animation workload.",
        "fr": "Un plan figé après changement de durée peut fausser effectifs, synchronisation sonore et charge d’animation.",
        "pt": "Um plano fixo após mudança de duração pode comprometer pessoal, sincronização sonora e carga de animação."
      },
      "princessmononoke-revision/alternative-b": {
        "nb": "Et foreløpig storyboard viser en utviklingsfase; det dokumenterer ikke hvilke sekvenser som finnes i sluttfilmen.",
        "en": "A preliminary storyboard records a development stage, not which sequences appear in the finished film.",
        "fr": "Un storyboard provisoire documente une étape de développement, non les séquences présentes dans le film achevé.",
        "pt": "Um storyboard provisório regista uma fase de desenvolvimento, não as sequências presentes no filme concluído."
      },
      "princessmononoke-voices/alternative-a": {
        "nb": "Felles stemmekreditering kan usynliggjøre oversettere, stemmeregissører og skuespillere i senere språkversjoner.",
        "en": "Merged voice credits can erase translators, voice directors and performers in later language versions.",
        "fr": "Des crédits vocaux fusionnés peuvent effacer traducteurs, directeurs de voix et interprètes des versions ultérieures.",
        "pt": "Créditos vocais fundidos podem ocultar tradutores, diretores de voz e intérpretes de versões posteriores."
      },
      "princessmononoke-voices/alternative-b": {
        "nb": "En språktilpasning sier ikke sikkert noe om mikrofoner eller opptaksutstyr brukt under originalproduksjonen.",
        "en": "A language adaptation does not establish microphones or recording equipment used during original production.",
        "fr": "Une adaptation linguistique ne prouve pas les microphones ou le matériel employés lors de la production originale.",
        "pt": "Uma adaptação linguística não comprova microfones ou equipamento usados na produção original."
      }
    }
  },
  "scenario_titanic_1997": {
    "reflection": {
      "nb": "Hvordan kan opptaksteam, komposittbilder og kildeproveniens samordnes uten å blande historiske opptak og fiksjon?",
      "en": "How can shooting units, composites and source provenance be coordinated without conflating historical footage and fiction?",
      "fr": "Comment coordonner équipes, composites et provenance sans confondre images historiques et fiction ?",
      "pt": "Como coordenar equipas, compósitos e proveniência sem confundir imagens históricas e ficção?"
    },
    "reference": {
      "nb": "Lag en trygg bordmodellscene, avtal bildereferanser mellom to team og merk hvert element som egenopptak, modell eller digital konstruksjon.",
      "en": "Make a safe tabletop model scene, agree visual references between two teams and label each element as original footage, model or digital construction.",
      "fr": "Créez une scène sûre sur maquette, partagez des références entre deux équipes et identifiez chaque élément comme prise originale, maquette ou construction numérique.",
      "pt": "Crie uma cena segura com maquete, partilhe referências entre duas equipas e identifique cada elemento como filmagem própria, modelo ou construção digital."
    },
    "consequences": {
      "titanic-units/alternative-a": {
        "nb": "En samlet fotokreditering kan skjule forskjeller i ansvar mellom team som arbeider med ulike tidsplan og miljøer.",
        "en": "A single cinematography attribution can obscure responsibility across units working on different periods and settings.",
        "fr": "Un crédit photo unique peut masquer les responsabilités d’équipes travaillant sur des époques et lieux différents.",
        "pt": "Um crédito único de fotografia pode ocultar responsabilidades de equipas em épocas e ambientes distintos."
      },
      "titanic-units/alternative-b": {
        "nb": "Antatte identiske arbeidsforhold gir svake overleveringsplaner når teamene trenger forskjellig lys, skala og logistikk.",
        "en": "Assuming identical working conditions weakens handovers when teams need different lighting, scale and logistics.",
        "fr": "Supposer des conditions identiques fragilise la transmission lorsque lumière, échelle et logistique diffèrent.",
        "pt": "Presumir condições idênticas fragiliza a passagem quando luz, escala e logística diferem."
      },
      "titanic-composite/alternative-a": {
        "nb": "En fullskalaforklaring overser hvordan modeller og digitale utvidelser kan kombineres til ett troverdig bilde.",
        "en": "A full-scale explanation overlooks how models and digital extensions can combine into one convincing image.",
        "fr": "Une explication à taille réelle néglige la combinaison de maquettes et extensions numériques en une image convaincante.",
        "pt": "Uma explicação à escala real ignora como maquetes e extensões digitais se combinam numa imagem convincente."
      },
      "titanic-composite/alternative-b": {
        "nb": "Vannstudioarbeid innebærer risiko som ikke hører hjemme i en undervisningsøvelse; en tørr bordmodell kan demonstrere perspektiv.",
        "en": "Water-stage work involves risks unsuitable for a classroom; a dry tabletop model can demonstrate perspective.",
        "fr": "Le travail en bassin comporte des risques inadaptés à la classe ; une maquette sèche permet d’étudier la perspective.",
        "pt": "Trabalho em tanque envolve riscos inadequados à aula; uma maquete seca permite estudar perspetiva."
      },
      "titanic-wreck/alternative-a": {
        "nb": "Feilmerking gjør det umulig å skille dokumentarisk ekspedisjonsmateriale fra konstruerte visuelle effekter.",
        "en": "Mislabeling makes it impossible to distinguish expedition documentation from constructed visual effects.",
        "fr": "Un étiquetage erroné empêche de distinguer documentation d’expédition et effets visuels construits.",
        "pt": "Uma identificação errada impede distinguir documentação de expedição de efeitos visuais construídos."
      },
      "titanic-wreck/alternative-b": {
        "nb": "Et overbevisende kompositt er ikke i seg selv bevis for at den avbildede historiske hendelsen fant sted slik.",
        "en": "A convincing composite is not itself evidence that the depicted historical event occurred as shown.",
        "fr": "Un composite convaincant ne prouve pas en soi que l’événement historique s’est déroulé ainsi.",
        "pt": "Um compósito convincente não prova por si que o acontecimento histórico ocorreu como mostrado."
      }
    }
  },
  "scenario_ringu_1998": {
    "reflection": {
      "nb": "Hvordan kan en hverdagslig mediegjenstand skape filmatisk uro samtidig som utgaveopplysninger behandles kritisk?",
      "en": "How can an everyday media object create cinematic unease while edition records are treated critically?",
      "fr": "Comment un objet médiatique quotidien crée-t-il l’inquiétude tout en traitant les notices de versions avec esprit critique ?",
      "pt": "Como pode um objeto mediático quotidiano criar inquietação enquanto se analisam criticamente os registos de versões?"
    },
    "reference": {
      "nb": "Lag et originalt uromotiv med en kjent gjenstand, og før en utgavelogg som skiller visningsformat, datering og dokumenterte produksjonsopplysninger.",
      "en": "Create an original unsettling motif with a familiar object and keep an edition log separating exhibition format, dates and documented production details.",
      "fr": "Créez un motif inquiétant original avec un objet familier et un registre distinguant format de projection, dates et données de production documentées.",
      "pt": "Crie um motivo inquietante original com um objeto familiar e um registo que distinga formato de exibição, datas e dados documentados de produção."
    },
    "consequences": {
      "ringu-media/alternative-a": {
        "nb": "En teknologisk gjenstand kan bære en fiktiv trussel uten at filmens fortelling dokumenterer overnaturlige fenomener.",
        "en": "A technological object may carry a fictional threat without the story documenting supernatural phenomena.",
        "fr": "Un objet technologique peut porter une menace fictive sans que le récit documente des phénomènes surnaturels.",
        "pt": "Um objeto tecnológico pode transmitir uma ameaça fictícia sem que a narrativa documente fenómenos sobrenaturais."
      },
      "ringu-media/alternative-b": {
        "nb": "Nøyaktig kopiering av eksisterende videobilder begrenser egne uttrykksvalg og kan skape rettighetsproblemer.",
        "en": "Exact copying of existing video imagery limits original expression and may raise rights concerns.",
        "fr": "Copier exactement des images vidéo existantes limite l’expression personnelle et peut poser des problèmes de droits.",
        "pt": "Copiar exatamente imagens de vídeo existentes limita expressão própria e pode suscitar questões de direitos."
      },
      "ringu-catalogue/alternative-a": {
        "nb": "Å overskrive katalogdatoer fjerner informasjon om ulike registrerings- og utgivelseskonvensjoner.",
        "en": "Overwriting catalog dates removes information about different cataloging and release conventions.",
        "fr": "Écraser les dates de catalogue supprime des informations sur différentes conventions de catalogage et de sortie.",
        "pt": "Sobrescrever datas de catálogo elimina informação sobre diferentes convenções de catalogação e estreia."
      },
      "ringu-catalogue/alternative-b": {
        "nb": "Spilletidsforskjeller kan ha flere årsaker og kan ikke alene identifisere en bestemt sensurendring.",
        "en": "Runtime differences can have multiple causes and cannot independently establish a particular censorship change.",
        "fr": "Des écarts de durée peuvent avoir plusieurs causes et ne suffisent pas à identifier une coupe de censure précise.",
        "pt": "Diferenças de duração podem ter várias causas e não identificam isoladamente uma alteração de censura."
      },
      "ringu-format/alternative-a": {
        "nb": "En DTS-oppføring beskriver et lydformat, ikke nødvendigvis mikrofoner, opptak eller hele etterarbeidskjeden.",
        "en": "A DTS listing describes a sound format, not necessarily microphones, recording or the full post-production workflow.",
        "fr": "Une mention DTS décrit un format sonore, non nécessairement les microphones, prises ou toute la chaîne de postproduction.",
        "pt": "Uma indicação DTS descreve um formato sonoro, não necessariamente microfones, gravação ou toda a pós-produção."
      },
      "ringu-format/alternative-b": {
        "nb": "Dagens strømmeformat dokumenterer ikke objektivvalg eller øvrige fotografiske beslutninger ved originalopptak.",
        "en": "Today's streaming format does not establish lens choices or other cinematography decisions during original filming.",
        "fr": "Le format de streaming actuel ne documente pas les objectifs ou autres choix photographiques du tournage original.",
        "pt": "O formato atual de streaming não comprova objetivas ou outras decisões fotográficas da filmagem original."
      }
    }
  },
  "scenario_the_idiots_1998": {
    "reflection": {
      "nb": "Hvordan kan et filmmanifest inspirere praktiske begrensninger uten å erstatte trygghet eller historisk kildekritikk?",
      "en": "How can a film manifesto inspire practical constraints without replacing safety or historical source criticism?",
      "fr": "Comment un manifeste cinématographique inspire-t-il des contraintes sans remplacer sécurité et critique des sources ?",
      "pt": "Como pode um manifesto cinematográfico inspirar restrições sem substituir segurança ou crítica das fontes?"
    },
    "reference": {
      "nb": "Lag to trygge versjoner av en original dialogscene, sammenlign virkningen av én selvvalgt begrensning og før separate kildeark for regler og festivalvisning.",
      "en": "Make two safe versions of an original dialogue scene, compare the effect of one chosen constraint and keep separate source sheets for rules and festival exhibition.",
      "fr": "Réalisez deux versions sûres d’une scène originale, comparez l’effet d’une contrainte choisie et séparez les sources sur règles et projection en festival.",
      "pt": "Faça duas versões seguras de uma cena original, compare uma restrição escolhida e separe fontes sobre regras e exibição em festival."
    },
    "consequences": {
      "theidiots-constraints/alternative-a": {
        "nb": "En begrensning kan skjerpe nærvær eller svekke lesbarhet; virkningen må undersøkes i den konkrete scenen.",
        "en": "A constraint can sharpen immediacy or weaken readability; its effect must be tested in the specific scene.",
        "fr": "Une contrainte peut renforcer la présence ou réduire la lisibilité ; son effet doit être testé dans la scène précise.",
        "pt": "Uma restrição pode reforçar presença ou reduzir legibilidade; o efeito deve ser testado na cena concreta."
      },
      "theidiots-constraints/alternative-b": {
        "nb": "Et manifest kan aldri erstatte samtykke og skuespillertrygghet; usikre forhold svekker både tillit og produksjon.",
        "en": "A manifesto cannot replace consent and performer safety; unsafe conditions undermine trust and production.",
        "fr": "Un manifeste ne remplace ni consentement ni sécurité des interprètes ; des conditions dangereuses nuisent à la confiance et au tournage.",
        "pt": "Um manifesto não substitui consentimento nem segurança dos intérpretes; condições inseguras prejudicam confiança e produção."
      },
      "theidiots-evidence/alternative-a": {
        "nb": "Et normativt dokument angir ønskede regler, ikke nødvendigvis det konkrete utstyret som faktisk ble brukt.",
        "en": "A normative document states intended rules, not necessarily the equipment actually used.",
        "fr": "Un document normatif énonce des règles voulues, non nécessairement le matériel effectivement utilisé.",
        "pt": "Um documento normativo enuncia regras pretendidas, não necessariamente o equipamento efetivamente utilizado."
      },
      "theidiots-evidence/alternative-b": {
        "nb": "Manglende dokumentasjon gir usikkerhet; det er ikke positivt belegg for at alle reglene ble fulgt.",
        "en": "Missing documentation creates uncertainty; it is not positive evidence that every rule was followed.",
        "fr": "L’absence de documentation crée une incertitude ; elle ne prouve pas que toutes les règles furent suivies.",
        "pt": "A falta de documentação cria incerteza; não prova que todas as regras foram cumpridas."
      },
      "theidiots-festival/alternative-a": {
        "nb": "Festivalutvelgelse etablerer visningshistorie, men sier ikke sikkert hvordan kamera, lyd eller klipp ble utført.",
        "en": "Festival selection establishes exhibition history but not how camera, sound or editing work was performed.",
        "fr": "Une sélection en festival établit l’histoire de diffusion, non la manière dont photo, son ou montage furent réalisés.",
        "pt": "Uma seleção em festival estabelece história de exibição, não como fotografia, som ou montagem foram realizados."
      },
      "theidiots-festival/alternative-b": {
        "nb": "Én festivaloppføring kan ikke erstatte produksjonskilder som dokumenterer særskilte fagroller og arbeidsprosesser.",
        "en": "One festival entry cannot replace production sources documenting distinct craft roles and workflows.",
        "fr": "Une notice de festival ne remplace pas les sources de production documentant métiers et méthodes spécifiques.",
        "pt": "Um registo de festival não substitui fontes de produção que documentam funções e processos específicos."
      }
    }
  },
  "scenario_the_matrix_1999": {
    "reflection": {
      "nb": "Hvordan kan palettkontrast, opplevd tid og lydfaglig samarbeid skille to fiktive verdener?",
      "en": "How can palette contrast, perceived time and sound collaboration distinguish two fictional worlds?",
      "fr": "Comment contraste chromatique, temps perçu et collaboration sonore distinguent-ils deux mondes fictifs ?",
      "pt": "Como podem contraste cromático, tempo percebido e colaboração sonora distinguir dois mundos fictícios?"
    },
    "reference": {
      "nb": "Utform to originale paletter, fotografer en stillestående gjenstand fra flere vinkler og lag en lydplan som skiller opptak, klipp og miks.",
      "en": "Design two original palettes, photograph a stationary object from several angles and create a sound plan distinguishing recording, editing and mixing.",
      "fr": "Créez deux palettes originales, photographiez un objet immobile sous plusieurs angles et distinguez prise de son, montage et mixage.",
      "pt": "Crie duas paletas originais, fotografe um objeto imóvel de vários ângulos e distinga captação, edição e mistura sonora."
    },
    "consequences": {
      "thematrix-worlds/alternative-a": {
        "nb": "Lik bildebehandling kan svekke publikums orientering dersom fortellingen trenger et synlig skille mellom miljøene.",
        "en": "Identical image treatment may weaken audience orientation when the story requires a visible distinction between settings.",
        "fr": "Un traitement identique peut désorienter le public si le récit exige une distinction visible entre les lieux.",
        "pt": "Tratamento idêntico pode dificultar a orientação do público se a narrativa exigir uma distinção visível entre ambientes."
      },
      "thematrix-worlds/alternative-b": {
        "nb": "Å kopiere filmens design gir mindre rom for å utvikle egne visuelle regler og kan skape rettighetsproblemer.",
        "en": "Copying the film's design leaves less room for original visual rules and may raise rights concerns.",
        "fr": "Copier les décors du film réduit la place de règles visuelles propres et peut poser des problèmes de droits.",
        "pt": "Copiar o design do filme reduz espaço para regras visuais próprias e pode suscitar questões de direitos."
      },
      "thematrix-time/alternative-a": {
        "nb": "Ett antatt historisk oppsett skjuler variasjoner i effektarbeid som kan skyldes ulike utsnitt og produksjonsbehov.",
        "en": "One assumed historical setup obscures variations in effects work driven by different framing and production needs.",
        "fr": "Un dispositif historique supposé unique masque les variations d’effets liées aux cadrages et besoins de production.",
        "pt": "Um dispositivo histórico presumido como único oculta variações de efeitos ligadas a enquadramentos e necessidades de produção."
      },
      "thematrix-time/alternative-b": {
        "nb": "Farlig handling tilfører unødig risiko; en stillestående gjenstand er tilstrekkelig til å undersøke synsvinkel og opplevd tid.",
        "en": "Dangerous action adds unnecessary risk; a stationary object suffices to study viewpoint and perceived time.",
        "fr": "Une action dangereuse ajoute un risque inutile ; un objet immobile suffit pour étudier point de vue et temps perçu.",
        "pt": "Ação perigosa acrescenta risco desnecessário; um objeto imóvel basta para estudar ponto de vista e tempo percebido."
      },
      "thematrix-sound/alternative-a": {
        "nb": "Å tilskrive lyden effektansvarlig skjuler særskilt arbeid med dialog, lydklipp, musikk og miks.",
        "en": "Attributing sound to the visual effects lead obscures distinct work on dialogue, sound editing, music and mixing.",
        "fr": "Attribuer le son au responsable des effets visuels masque le travail distinct sur dialogues, montage sonore, musique et mixage.",
        "pt": "Atribuir som ao responsável de efeitos visuais oculta trabalho distinto de diálogo, edição sonora, música e mistura."
      },
      "thematrix-sound/alternative-b": {
        "nb": "Priskrediteringer anerkjenner bestemte bidrag, men er ikke en uttømmende oversikt over produksjonens arbeidsdeling.",
        "en": "Award credits recognize specific contributions but are not an exhaustive record of production responsibilities.",
        "fr": "Les crédits de prix reconnaissent certains apports sans dresser un inventaire exhaustif des responsabilités.",
        "pt": "Créditos de prémios reconhecem contributos específicos, mas não constituem um registo exaustivo de responsabilidades."
      }
    }
  },
  "scenario_the_blair_witch_project_1999": {
    "reflection": {
      "nb": "Hvordan kan skuespillerstyrt kamera, selektiv klipping og tydelig fiksjonsmerking skape troverdighet uten å villede?",
      "en": "How can performer-operated cameras, selective editing and clear fiction labeling create credibility without deception?",
      "fr": "Comment caméra tenue par les interprètes, montage sélectif et indication claire de fiction créent-ils la crédibilité sans tromper ?",
      "pt": "Como podem câmaras operadas por intérpretes, montagem seletiva e indicação clara de ficção criar credibilidade sem enganar?"
    },
    "reference": {
      "nb": "Spill inn en trygg improvisert samtale med avtalte rammer, noter valgte og utelatte klipp og utform en uttrykkelig fiktiv presentasjon.",
      "en": "Record a safe improvised conversation within agreed boundaries, log included and omitted clips and design an explicitly fictional presentation.",
      "fr": "Enregistrez une conversation improvisée sûre avec limites convenues, notez plans retenus et écartés et concevez une présentation explicitement fictive.",
      "pt": "Grave uma conversa improvisada segura com limites acordados, registe planos incluídos e omitidos e crie uma apresentação explicitamente fictícia."
    },
    "consequences": {
      "theblairwitchproject-improvisation/alternative-a": {
        "nb": "Å holde tilbake sikkerhetsinformasjon kan skade medvirkende og undergrave den tilliten improvisasjon trenger.",
        "en": "Withholding safety information may harm participants and undermine the trust improvisation requires.",
        "fr": "Cacher des informations de sécurité peut nuire aux participants et compromettre la confiance nécessaire à l’improvisation.",
        "pt": "Ocultar informação de segurança pode prejudicar participantes e comprometer a confiança necessária à improvisação."
      },
      "theblairwitchproject-improvisation/alternative-b": {
        "nb": "Improvisasjon uten forberedelse kan gi uklar ansvarsdeling, dårlig opptakskvalitet og uavklarte grenser for medvirkende.",
        "en": "Unprepared improvisation can create unclear responsibilities, poor recording quality and unresolved participant boundaries.",
        "fr": "L’improvisation sans préparation peut entraîner responsabilités floues, prises médiocres et limites non définies.",
        "pt": "Improvisação sem preparação pode gerar responsabilidades vagas, má captação e limites indefinidos dos participantes."
      },
      "theblairwitchproject-selection/alternative-a": {
        "nb": "Opptaksarkivet inneholder mer enn sluttfilmen; utvalget må dokumenteres for at klippebeslutningene skal være forståelige.",
        "en": "The footage archive contains more than the final film; selection must be documented to make editing decisions intelligible.",
        "fr": "Les archives de tournage dépassent le film fini ; la sélection doit être documentée pour comprendre les choix de montage.",
        "pt": "O arquivo de filmagem contém mais que o filme final; a seleção deve ser documentada para compreender decisões de montagem."
      },
      "theblairwitchproject-selection/alternative-b": {
        "nb": "Uten versjonskontroll kan en analyse feilaktig tilskrive materiale fra én visning til alle utgitte versjoner.",
        "en": "Without edition control, analysis may wrongly attribute material from one screening to all released versions.",
        "fr": "Sans contrôle des versions, l’analyse peut attribuer à tort des images d’une projection à toutes les éditions.",
        "pt": "Sem controlo de versões, a análise pode atribuir indevidamente material de uma exibição a todas as edições."
      },
      "theblairwitchproject-promotion/alternative-a": {
        "nb": "Falske nødopplysninger kan skape reell uro og misbruke publikums tillit; fiksjonsstatusen må være tydelig.",
        "en": "False emergency claims can cause real distress and abuse audience trust; fictional status must be clear.",
        "fr": "De fausses alertes peuvent susciter une détresse réelle et abuser de la confiance du public ; la fiction doit être claire.",
        "pt": "Falsas emergências podem causar angústia real e abusar da confiança do público; o estatuto ficcional deve ser claro."
      },
      "theblairwitchproject-promotion/alternative-b": {
        "nb": "Markedsføringsmateriale har et salgsformål og kan ikke uten uavhengig kontroll behandles som historisk dokumentasjon.",
        "en": "Promotional material serves a marketing purpose and cannot be treated as historical evidence without independent verification.",
        "fr": "Le matériel promotionnel vise la vente et ne constitue pas une preuve historique sans vérification indépendante.",
        "pt": "Material promocional tem finalidade comercial e não constitui prova histórica sem verificação independente."
      }
    }
  },
  "scenario_boys_dont_cry_1999": {
    "reflection": {
      "nb": "Hvordan kan kildekritikk, skuespillersamarbeid og prøvevisninger bevare et respektfullt biografisk perspektiv?",
      "en": "How can source criticism, performer collaboration and test screenings preserve a respectful biographical perspective?",
      "fr": "Comment critique des sources, collaboration des interprètes et projections tests préservent-elles un regard biographique respectueux ?",
      "pt": "Como podem crítica das fontes, colaboração de intérpretes e exibições teste preservar uma perspetiva biográfica respeitosa?"
    },
    "reference": {
      "nb": "Utvikle en oppdiktet ikke-voldelig karakterscene med researchlogg, avtalte skuespillergrenser og begrunnede revisjoner etter en prøvevisning.",
      "en": "Develop an invented nonviolent character scene with a research log, agreed performer boundaries and reasoned revisions after a test screening.",
      "fr": "Développez une scène de personnage fictive non violente avec journal de recherche, limites convenues et révisions motivées après une projection test.",
      "pt": "Desenvolva uma cena fictícia não violenta com registo de pesquisa, limites acordados e revisões justificadas após uma exibição teste."
    },
    "consequences": {
      "boysdontcry-research/alternative-a": {
        "nb": "Manusreplikker kan være bearbeidet eller oppdiktet; de må ikke presenteres som verifiserte historiske sitater.",
        "en": "Screenplay lines may be adapted or invented; they must not be presented as verified historical quotations.",
        "fr": "Les répliques peuvent être adaptées ou inventées ; elles ne doivent pas être présentées comme citations historiques vérifiées.",
        "pt": "Falas do argumento podem ser adaptadas ou inventadas; não devem ser apresentadas como citações históricas verificadas."
      },
      "boysdontcry-research/alternative-b": {
        "nb": "Unødvendig publisering av sensitive opplysninger kan krenke privatliv uten å styrke den biografiske forståelsen.",
        "en": "Unnecessary publication of sensitive information can violate privacy without improving biographical understanding.",
        "fr": "Publier inutilement des données sensibles peut porter atteinte à la vie privée sans améliorer la compréhension biographique.",
        "pt": "Publicar desnecessariamente dados sensíveis pode violar privacidade sem melhorar compreensão biográfica."
      },
      "boysdontcry-performance/alternative-a": {
        "nb": "Å kreve traumegjenskaping kan påføre skuespillere skade; en trygg originalscene kan undersøke perspektiv og karakterarbeid.",
        "en": "Demanding trauma reenactment may harm performers; a safe original scene can explore perspective and character work.",
        "fr": "Exiger la reconstitution d’un traumatisme peut nuire aux interprètes ; une scène originale sûre permet d’étudier perspective et personnage.",
        "pt": "Exigir reconstituição de trauma pode prejudicar intérpretes; uma cena original segura permite estudar perspetiva e personagem."
      },
      "boysdontcry-performance/alternative-b": {
        "nb": "Historisk casting er kontekstbundet og kan ikke erstatte dagens krav til samtykke, respekt og støtte.",
        "en": "Historical casting is context-specific and cannot replace current consent, respect and support requirements.",
        "fr": "Le casting historique dépend du contexte et ne remplace pas les exigences actuelles de consentement, respect et soutien.",
        "pt": "O casting histórico depende do contexto e não substitui exigências atuais de consentimento, respeito e apoio."
      },
      "boysdontcry-screenings/alternative-a": {
        "nb": "Å følge alle publikumsønsker ukritisk kan svekke filmens perspektiv og skape motstridende dramaturgiske endringer.",
        "en": "Following every audience request uncritically may weaken the film's perspective and create contradictory narrative revisions.",
        "fr": "Suivre sans recul toutes les demandes du public peut affaiblir le regard du film et produire des révisions contradictoires.",
        "pt": "Seguir sem crítica todos os pedidos do público pode enfraquecer a perspetiva do filme e criar revisões contraditórias."
      },
      "boysdontcry-screenings/alternative-b": {
        "nb": "Ulike spilletider kan ikke alene vise hvilke endringer som fulgte av bestemte prøvevisninger.",
        "en": "Different runtimes cannot independently reveal which changes resulted from particular test screenings.",
        "fr": "Des durées différentes ne révèlent pas à elles seules les changements dus à certaines projections tests.",
        "pt": "Durações diferentes não revelam isoladamente quais alterações resultaram de determinadas exibições teste."
      }
    }
  },
  "scenario_in_the_mood_for_love_2000": {
    "reflection": {
      "nb": "Hvordan kan en fortelling i utvikling beholde visuell kontinuitet og musikalske motiver på tvers av opptaksperioder?",
      "en": "How can an evolving story retain visual continuity and musical motifs across shooting periods?",
      "fr": "Comment un récit en évolution conserve-t-il continuité visuelle et motifs musicaux entre périodes de tournage ?",
      "pt": "Como pode uma narrativa em evolução conservar continuidade visual e motivos musicais entre períodos de filmagem?"
    },
    "reference": {
      "nb": "Lag en original scene i to opptaksperioder, før revisjonslogg, del bildereferanser og prøv et eget lydmotiv i kontrasterende sammenhenger.",
      "en": "Make an original scene in two shooting periods, keep a revision log, share visual references and test an original sound motif in contrasting contexts.",
      "fr": "Réalisez une scène originale en deux périodes, tenez un journal de révision, partagez des références visuelles et testez un motif sonore original en contextes contrastés.",
      "pt": "Faça uma cena original em dois períodos, mantenha registo de revisão, partilhe referências visuais e teste um motivo sonoro próprio em contextos contrastantes."
    },
    "consequences": {
      "inthemoodforlove-revision/alternative-a": {
        "nb": "Opptak som senere forkastes kan belyse utviklingen, men må ikke registreres som del av den ferdige utgaven.",
        "en": "Footage later discarded can illuminate development but must not be recorded as part of the finished edition.",
        "fr": "Des prises ensuite écartées éclairent le développement mais ne doivent pas être recensées comme partie de la version finale.",
        "pt": "Imagens posteriormente descartadas esclarecem o desenvolvimento, mas não devem ser registadas como parte da versão final."
      },
      "inthemoodforlove-revision/alternative-b": {
        "nb": "Å ignorere avbrudd kan gi urealistiske planer og kontinuitetsbrudd i kostymer, lys og skuespill.",
        "en": "Ignoring interruptions may produce unrealistic plans and continuity breaks in costume, lighting and performance.",
        "fr": "Ignorer les interruptions peut produire des plans irréalistes et des ruptures de continuité de costumes, lumière et jeu.",
        "pt": "Ignorar interrupções pode gerar planos irrealistas e ruturas de continuidade em figurinos, luz e atuação."
      },
      "inthemoodforlove-handoff/alternative-a": {
        "nb": "En samlet kreditering til første fotograf kan skjule senere medarbeideres kreative løsninger og overleveringsarbeid.",
        "en": "Crediting only the first cinematographer can obscure later collaborators' creative solutions and handover work.",
        "fr": "Créditer uniquement le premier directeur photo peut masquer les solutions créatives et la transmission des collaborateurs ultérieurs.",
        "pt": "Creditar apenas o primeiro diretor de fotografia pode ocultar soluções criativas e passagem de colaboradores posteriores."
      },
      "inthemoodforlove-handoff/alternative-b": {
        "nb": "Restaureringsmetadata kan beskrive etterbehandling, men dokumenterer ikke brennvidde og blender for originalopptakene.",
        "en": "Restoration metadata may describe processing but does not establish focal length and aperture for original shots.",
        "fr": "Les métadonnées de restauration décrivent parfois le traitement, non la focale et l’ouverture des prises originales.",
        "pt": "Metadados de restauro podem descrever tratamento, mas não comprovam distância focal e abertura das filmagens originais."
      },
      "inthemoodforlove-motif/alternative-a": {
        "nb": "Uendret motivbruk uten hensyn til scene kan gjøre gjentakelsen mekanisk i stedet for å gi den ny følelsesmessig betydning.",
        "en": "Unchanged motif use regardless of scene may make repetition mechanical rather than emotionally recontextualized.",
        "fr": "Un motif inchangé quel que soit le contexte peut rendre la répétition mécanique plutôt que lui donner un sens émotionnel nouveau.",
        "pt": "Um motivo inalterado independentemente da cena pode tornar a repetição mecânica em vez de lhe dar novo sentido emocional."
      },
      "inthemoodforlove-motif/alternative-b": {
        "nb": "Senere lydmikser kan ha andre romlige egenskaper; premiereversjonen må identifiseres før sammenligning.",
        "en": "Later sound mixes may have different spatial properties; the premiere edition must be identified before comparison.",
        "fr": "Des mixages ultérieurs peuvent avoir d’autres propriétés spatiales ; identifiez la version de première avant comparaison.",
        "pt": "Misturas sonoras posteriores podem ter outras propriedades espaciais; identifique a versão de estreia antes da comparação."
      }
    }
  },
  "scenario_yi_yi_2000": {
    "reflection": {
      "nb": "Hvordan kan refleksjoner, tilbakevendende hverdagsrom og lydbevaring forme en lagdelt ensemblefortelling?",
      "en": "How can reflections, recurring everyday spaces and sound preservation shape a layered ensemble story?",
      "fr": "Comment reflets, espaces quotidiens récurrents et conservation sonore façonnent-ils un récit choral stratifié ?",
      "pt": "Como podem reflexos, espaços quotidianos recorrentes e preservação sonora moldar uma narrativa coral em camadas?"
    },
    "reference": {
      "nb": "Tegn et originalt ensemblekart med gjentatte rom, fotografer en trygg refleksjonsstudie og registrer opptakslyd separat fra en senere lydkopi.",
      "en": "Draw an original ensemble map with recurring spaces, photograph a safe reflection study and record original sound separately from a later sound copy.",
      "fr": "Dessinez une carte chorale originale avec espaces récurrents, photographiez une étude sûre de reflets et distinguez prise de son et copie ultérieure.",
      "pt": "Desenhe um mapa coral original com espaços recorrentes, fotografe um estudo seguro de reflexos e distinga captação sonora de cópia posterior."
    },
    "consequences": {
      "yiyi-reflection/alternative-a": {
        "nb": "Å anta én metode for refleksjoner skjuler mulige forskjeller i plassering, lys og optiske forhold uten kildebelegg.",
        "en": "Assuming one reflection method obscures possible differences in placement, lighting and optics without supporting evidence.",
        "fr": "Supposer une seule méthode de reflets masque d’éventuelles différences de placement, lumière et optique sans preuve.",
        "pt": "Presumir um único método de reflexo oculta possíveis diferenças de posição, luz e ótica sem provas."
      },
      "yiyi-reflection/alternative-b": {
        "nb": "Refleksjoner uten sammenheng med figurens oppmerksomhet kan gjøre samtidige handlinger vanskelige å lese.",
        "en": "Reflections unrelated to a character's attention can make simultaneous actions difficult to read.",
        "fr": "Des reflets sans lien avec l’attention d’un personnage peuvent rendre des actions simultanées difficiles à lire.",
        "pt": "Reflexos sem ligação à atenção da personagem podem dificultar a leitura de ações simultâneas."
      },
      "yiyi-time/alternative-a": {
        "nb": "Urelaterte bakgrunner kan fjerne romlige forbindelser mellom familiemedlemmene og deres tilbakevendende møter.",
        "en": "Unrelated backgrounds may erase spatial connections between family members and their recurring encounters.",
        "fr": "Des arrière-plans sans lien peuvent effacer les relations spatiales entre membres de la famille et leurs rencontres récurrentes.",
        "pt": "Fundos sem relação podem apagar ligações espaciais entre familiares e os seus encontros recorrentes."
      },
      "yiyi-time/alternative-b": {
        "nb": "Lang varighet alene skaper ikke sammenheng; publikum trenger motiver eller relasjoner som knytter situasjonene sammen.",
        "en": "Duration alone does not create coherence; viewers need motifs or relationships connecting situations.",
        "fr": "La durée seule ne crée pas la cohérence ; le public a besoin de motifs ou relations reliant les situations.",
        "pt": "A duração isolada não cria coerência; o público precisa de motivos ou relações que liguem situações."
      },
      "yiyi-sound/alternative-a": {
        "nb": "En bevart Hi8-kilde viser et ledd i lydens proveniens, ikke nødvendigvis hvilket apparat som gjorde opptaket på settet.",
        "en": "A preserved Hi8 source establishes a link in sound provenance, not necessarily the device that recorded on set.",
        "fr": "Une source Hi8 conservée établit un maillon de provenance sonore, non nécessairement l’appareil de prise sur le plateau.",
        "pt": "Uma fonte Hi8 preservada estabelece um elo de proveniência sonora, não necessariamente o aparelho de captação no cenário."
      },
      "yiyi-sound/alternative-b": {
        "nb": "En restaurert miks kan endre balanse eller romopplevelse og må sammenlignes med en identifisert originalutgave.",
        "en": "A restored mix may alter balance or spatial experience and must be compared with an identified original edition.",
        "fr": "Un mixage restauré peut modifier équilibre ou espace sonore et doit être comparé à une version originale identifiée.",
        "pt": "Uma mistura restaurada pode alterar equilíbrio ou espaço sonoro e deve ser comparada com uma versão original identificada."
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
