import type { WorkshopText, SourceBackedCaseWorkshop, WorkshopQuestion, WorkshopOption } from './scenarioProductionSourceWorkshops.js';

// Integrated reference strategies for hypothetical exercises; not historical production findings.
export const norwegianCanonReferenceStrategies: Readonly<Partial<Record<string, WorkshopText>>> = {
  "scenario_fant_1937": {
    "nb": "Trangt rom og parallellklipp kan gjøre Josefas ufrihet til både en romlig og tidslig konflikt; litterært forarbeid gir grunnlag for hva som må bevares i filmatiseringen.",
    "en": "Confined space and parallel editing can make Josefa’s confinement both a spatial and temporal conflict; literary research clarifies what the adaptation needs to preserve.",
    "fr": "L’espace clos et le montage parallèle peuvent rendre le confinement de Josefa spatial et temporel ; l’étude littéraire éclaire ce que l’adaptation doit préserver.",
    "pt": "O espaço fechado e a montagem paralela podem tornar o confinamento de Josefa espacial e temporal; a pesquisa literária esclarece o que preservar na adaptação."
  },
  "scenario_battle_for_heavy_water_1948": {
    "nb": "Kildekritikk må styre både rekonstruksjon og klipp: seeren skal kunne forstå hendelsesforløpet uten å ta iscenesettelse for arkivbevis.",
    "en": "Source criticism must guide reconstruction and editing alike: viewers should follow events without mistaking staging for archival evidence.",
    "fr": "La critique des sources doit guider reconstitution et montage : le public doit suivre les événements sans confondre mise en scène et archives.",
    "pt": "A crítica das fontes deve orientar a reconstituição e a montagem: o público deve seguir os acontecimentos sem confundir encenação e arquivo."
  },
  "scenario_cold_tracks_1962": {
    "nb": "Tydelige tidsskifter kan gi fjellbildene en erindringsfunksjon, mens sparsom lyd lar skyldfølelsen oppstå uten en ferdig musikalsk forklaring.",
    "en": "Clear temporal shifts can make mountain images evoke memory, while sparse sound lets guilt emerge without a ready-made musical explanation.",
    "fr": "Des changements temporels lisibles peuvent donner aux montagnes une fonction mémorielle, tandis qu’un son discret laisse émerger la culpabilité sans explication musicale toute faite.",
    "pt": "Mudanças temporais claras podem transformar as imagens da montanha em memória, enquanto o som discreto deixa emergir a culpa sem explicação musical pronta."
  },
  "scenario_an_magritt_1969": {
    "nb": "Kunnskap om arbeid og hierarki kan forme plasseringen av kroppene og lydmiljøet slik at An-Magritts handlekraft blir synlig og hørbar.",
    "en": "Knowledge of labor and hierarchy can shape blocking and sound so that An-Magritt’s agency becomes visible and audible.",
    "fr": "La connaissance du travail et de la hiérarchie peut orienter les placements et le son pour rendre visible et audible la capacité d’action d’An-Magritt.",
    "pt": "O conhecimento do trabalho e da hierarquia pode orientar a marcação e o som, tornando visível e audível a capacidade de ação de An-Magritt."
  },
  "scenario_wives_1975": {
    "nb": "Ensemblebilder og hverdagsklipp kan gi venninnene ulike posisjoner i samme konflikt, mens samfunnskonteksten skjerper hva komedien undersøker.",
    "en": "Ensemble framing and everyday editing can give the friends distinct positions in the same conflict, while social context sharpens the comedy’s inquiry.",
    "fr": "Les cadrages collectifs et le montage du quotidien peuvent donner aux amies des positions distinctes dans un même conflit ; le contexte social précise l’objet de la comédie.",
    "pt": "Os enquadramentos coletivos e a montagem do quotidiano podem dar às amigas posições distintas no mesmo conflito; o contexto social precisa o objeto da comédia."
  },
  "scenario_orions_belt_1985": {
    "nb": "Begrenset sikt og lyd utenfor bildet kan skape usikkerhet fra personenes ståsted; historisk research setter grenser for hvilke slutninger fiksjonen kan bære.",
    "en": "Restricted visibility and offscreen sound can create uncertainty from the characters’ viewpoint; historical research limits what conclusions the fiction can support.",
    "fr": "La visibilité réduite et le son hors champ peuvent créer l’incertitude des personnages ; la recherche historique limite les conclusions que la fiction peut soutenir.",
    "pt": "A visibilidade reduzida e o som fora de campo podem criar a incerteza das personagens; a pesquisa histórica limita as conclusões que a ficção sustenta."
  },
  "scenario_pathfinder_1987": {
    "nb": "Samisk kulturkompetanse bør informere både landskapets lesbarhet og språkets funksjon, slik at orientering og fortelling ikke løsriver seg fra kulturell kontekst.",
    "en": "Sámi cultural expertise should inform both landscape legibility and language, keeping orientation and storytelling connected to cultural context.",
    "fr": "Les compétences culturelles samies doivent éclairer la lisibilité du paysage et le rôle de la langue afin de maintenir le récit dans son contexte culturel.",
    "pt": "A competência cultural sámi deve informar a legibilidade da paisagem e o papel da língua, mantendo a orientação e a narrativa ligadas ao contexto cultural."
  },
  "scenario_death_at_oslo_central_1990": {
    "nb": "Ungdommenes ferdsel kan gi mysteriet en konkret geografi, mens vennskap og ansvar i klippen gjør at filmatiseringen ikke bare bruker utsatte ungdommer som spenningsmotor.",
    "en": "The young characters’ routes can give the mystery a concrete geography, while editing for friendship and responsibility prevents vulnerable youth from becoming merely a suspense device.",
    "fr": "Les trajets des jeunes peuvent donner au mystère une géographie concrète ; le montage de l’amitié et de la responsabilité évite de réduire leur vulnérabilité à un ressort de suspense.",
    "pt": "Os percursos dos jovens podem dar ao mistério uma geografia concreta; a montagem da amizade e da responsabilidade evita reduzir a vulnerabilidade a um recurso de suspense."
  },
  "scenario_laila_1929": {
    "nb": "Blikk og romlige holdepunkter kan gjøre stumfilmens parallelle handling tydelig; kritisk forarbeid må samtidig informere hvordan samisk liv blir fremstilt.",
    "en": "Looks and spatial anchors can clarify parallel silent-film action; critical research must also inform how Sámi life is represented.",
    "fr": "Les regards et les repères spatiaux peuvent clarifier les actions parallèles du muet ; la recherche critique doit aussi éclairer la représentation de la vie samie.",
    "pt": "Os olhares e as referências espaciais podem clarificar a ação paralela do cinema mudo; a pesquisa crítica deve também orientar a representação da vida sámi."
  },
  "scenario_death_is_a_caress_1949": {
    "nb": "Klassekontraster kan gi forholdets utvikling materiell form, mens fortellerstrukturen undergraver romantikken og kildekritikken avgrenser fiksjonen.",
    "en": "Class contrasts can give the relationship material form, while narrative structure undermines romance and source criticism establishes the boundary of fiction.",
    "fr": "Les contrastes de classe peuvent matérialiser la relation, tandis que la structure narrative sape la romance et la critique des sources délimite la fiction.",
    "pt": "Os contrastes de classe podem materializar a relação, enquanto a estrutura narrativa mina o romance e a crítica das fontes delimita a ficção."
  },
  "scenario_nine_lives_1957": {
    "nb": "Begrenset perspektiv og sparsom lyd kan gjøre anstrengelsen konkret, mens hjelpernes beslutninger viser at overlevelse også avhenger av andre.",
    "en": "Restricted perspective and sparse sound can make exertion tangible, while the helpers’ decisions show that survival also depends on others.",
    "fr": "Le point de vue restreint et le son discret peuvent matérialiser l’effort, tandis que les décisions des aidants montrent que la survie dépend aussi d’autrui.",
    "pt": "O ponto de vista limitado e o som discreto podem tornar o esforço concreto, enquanto as decisões dos ajudantes mostram que a sobrevivência depende também de outros."
  },
  "scenario_the_hunt_1959": {
    "nb": "Blikk mot kamera, uforenlige versjoner og motstridende fortellerstemme kan sammen utfordre autoritet uten at ett virkemiddel automatisk avgjør sannheten.",
    "en": "Direct looks, incompatible accounts and contradictory narration can challenge authority together without letting one device settle the truth automatically.",
    "fr": "Les regards caméra, les versions incompatibles et la narration contradictoire peuvent contester l’autorité sans qu’un procédé tranche automatiquement la vérité.",
    "pt": "Os olhares para a câmara, as versões incompatíveis e a narração contraditória podem questionar a autoridade sem que um recurso decida automaticamente a verdade."
  },
  "scenario_hunger_1966": {
    "nb": "Subjektiv fotografering og tilbakeholden musikk kan formidle utmattelse, mens trygge prøver gjør uttrykket mulig uten faktisk fysisk belastning.",
    "en": "Subjective cinematography and restrained music can convey exhaustion, while safe rehearsals make the expression possible without actual physical harm.",
    "fr": "La photographie subjective et une musique retenue peuvent exprimer l’épuisement, tandis que des répétitions sûres permettent cet effet sans souffrance physique réelle.",
    "pt": "A fotografia subjetiva e a música contida podem transmitir o esgotamento, enquanto ensaios seguros permitem esse efeito sem sofrimento físico real."
  },
  "scenario_remonstrance_1972": {
    "nb": "Selvstendige moduler og synlig produksjonsarbeid gir grunnlag for å teste hvordan en endret rekkefølge påvirker politisk mening fremfor bare rytmen.",
    "en": "Independent modules and visible production work allow tests of how changing the sequence affects political meaning rather than merely rhythm.",
    "fr": "Des modules autonomes et un travail de production visible permettent de tester comment l’ordre modifie le sens politique plutôt que le seul rythme.",
    "pt": "Módulos autónomos e trabalho de produção visível permitem testar como a ordem modifica o sentido político e não apenas o ritmo."
  },
  "scenario_pinchcliffe_grand_prix_1975": {
    "nb": "Presis enkeltbildetiming og en samstemt bakgrunnstest gir klipperen lesbare bevegelser og romlige holdepunkter før løpets tempo økes.",
    "en": "Precise frame timing and coordinated background tests give the editor legible motion and spatial anchors before the race accelerates.",
    "fr": "Une animation précise et des essais de fond coordonnés donnent au montage des mouvements lisibles et des repères spatiaux avant l’accélération de la course.",
    "pt": "A animação precisa e os testes de fundo coordenados dão à montagem movimentos legíveis e referências espaciais antes da aceleração da corrida."
  },
  "scenario_betrayal_1981": {
    "nb": "Begrenset kameraperspektiv, små hendelser og delvis overhørt tale kan la Kamillas forståelse vokse gradvis uten at voksne forklarer konflikten for henne.",
    "en": "Restricted camera perspective, small events and partially overheard speech can let Kamilla’s understanding grow gradually without adults explaining the conflict to her.",
    "fr": "Le point de vue restreint, les petits événements et les paroles partiellement entendues peuvent faire grandir progressivement la compréhension de Kamilla sans explication adulte.",
    "pt": "O ponto de vista limitado, os pequenos acontecimentos e a fala parcialmente ouvida podem fazer crescer a compreensão de Kamilla sem explicações dos adultos."
  },
  "scenario_farewell_solidarity_1985": {
    "nb": "Tidsskiftene kan gi ensembleprøvene retning, mens komposisjonen gjør forskjellen mellom tidligere idealer, offentlig autoritet og privat tvil konkret.",
    "en": "Time shifts can guide ensemble rehearsals, while composition makes the gap between earlier ideals, public authority and private doubt concrete.",
    "fr": "Les changements temporels peuvent guider les répétitions collectives, tandis que la composition matérialise l’écart entre idéaux passés, autorité publique et doute privé.",
    "pt": "As mudanças temporais podem orientar os ensaios coletivos, enquanto a composição materializa a distância entre ideais passados, autoridade pública e dúvida privada."
  },
  "scenario_x_1986": {
    "nb": "Assosiativ montasje og musikalske kontraster kan forbinde bymiljøer uten å gjøre dem ensartede; etisk forarbeid setter nødvendige rammer for fremstillingen av makt.",
    "en": "Associative montage and musical contrasts can connect urban settings without homogenizing them; ethical preparation sets necessary boundaries for depicting power.",
    "fr": "Le montage associatif et les contrastes musicaux peuvent relier les milieux urbains sans les uniformiser ; la préparation éthique fixe les limites de la représentation du pouvoir.",
    "pt": "A montagem associativa e os contrastes musicais podem ligar ambientes urbanos sem os uniformizar; a preparação ética estabelece limites para representar o poder."
  },
  "scenario_uno_2004": {
    "nb": "Romkontraster kan forankre Davids dilemma fysisk, mens vendepunkt og prøver gir fotografiet et konkret mål: å synliggjøre to uforenlige forpliktelser.",
    "en": "Contrasting spaces can ground David’s dilemma physically, while the turning point and rehearsals give cinematography a concrete aim: showing two incompatible commitments.",
    "fr": "Les contrastes spatiaux peuvent ancrer le dilemme de David, tandis que le tournant et les répétitions donnent à la photographie un objectif : montrer deux obligations incompatibles.",
    "pt": "Os contrastes espaciais podem ancorar o dilema de David, enquanto o ponto de viragem e os ensaios dão à fotografia um objetivo: mostrar dois compromissos incompatíveis."
  },
  "scenario_reprise_2006": {
    "nb": "Montasje, fortellerstemme og visuelle forskjeller kan gjøre hypotetiske framtider levende samtidig som tilbakekomsten til nåtiden bevarer fortellingens orientering.",
    "en": "Montage, narration and visual distinctions can animate hypothetical futures while a return to the present preserves narrative orientation.",
    "fr": "Le montage, la narration et les distinctions visuelles peuvent animer les futurs hypothétiques, tandis que le retour au présent maintient les repères narratifs.",
    "pt": "A montagem, a narração e as distinções visuais podem animar futuros hipotéticos, enquanto o regresso ao presente mantém a orientação narrativa."
  },
  "scenario_out_of_nature_2014": {
    "nb": "Den indre stemmen kan skape kontrast til kroppens alminnelige arbeid, og klipperytmen kan gjøre skiftende oppmerksomhet til selve turens dramaturgi.",
    "en": "Inner voice can contrast with ordinary bodily exertion, and editing rhythm can make shifting attention the dramaturgy of the walk itself.",
    "fr": "La voix intérieure peut contraster avec l’effort corporel ordinaire, et le rythme du montage faire de l’attention fluctuante la dramaturgie de la marche.",
    "pt": "A voz interior pode contrastar com o esforço corporal comum, e o ritmo da montagem transformar a atenção variável na dramaturgia da caminhada."
  },
  "scenario_thelma_2017": {
    "nb": "Optikk og effektplanlegging kan etablere en sammenhengende visuell verden, mens lydtekstur kan endre dens følelsesmessige betydning uten å forklare trusselen direkte.",
    "en": "Optics and effects planning can establish a coherent visual world, while sound texture changes its emotional meaning without explicitly explaining the threat.",
    "fr": "L’optique et la préparation des effets peuvent établir un monde visuel cohérent, tandis que la texture sonore modifie son sens affectif sans expliquer directement la menace.",
    "pt": "A ótica e o planeamento de efeitos podem estabelecer um mundo visual coerente, enquanto a textura sonora altera o seu sentido emocional sem explicar diretamente a ameaça."
  },
  "scenario_what_will_people_say_2017": {
    "nb": "Prøver og utsnitt kan bevare Nishas handlekraft, og språkbevisst teksting kan gjøre relasjonenes skiftende betydning tilgjengelig uten å viske ut forskjellene.",
    "en": "Rehearsals and framing can preserve Nisha’s agency, while language-sensitive subtitles make changing relationships accessible without erasing differences.",
    "fr": "Les répétitions et le cadrage peuvent préserver la capacité d’action de Nisha, tandis que des sous-titres attentifs aux langues rendent les relations accessibles sans effacer les différences.",
    "pt": "Os ensaios e o enquadramento podem preservar a capacidade de ação de Nisha, enquanto legendas atentas às línguas tornam as relações acessíveis sem apagar diferenças."
  },
  "scenario_beware_of_children_2019": {
    "nb": "Fordeling av informasjon, plassering i gruppen og hørbar overlappende dialog kan holde flere forklaringer åpne samtidig som seeren forstår hvem som reagerer på hva.",
    "en": "Distributed information, group blocking and intelligible overlapping dialogue can keep several accounts open while viewers understand who reacts to what.",
    "fr": "La répartition des informations, les placements collectifs et les dialogues superposés intelligibles peuvent maintenir plusieurs versions ouvertes tout en rendant les réactions lisibles.",
    "pt": "A distribuição de informação, a marcação coletiva e o diálogo sobreposto inteligível podem manter várias versões abertas enquanto o público compreende as reações."
  },
  "scenario_hope_2019": {
    "nb": "Fleksibel kameraføring kan gi skuespillernes selvstendige fortolkninger plass, mens klippen bevarer følelsesskiftene uten å miste manusets utvikling.",
    "en": "Flexible camera work can accommodate actors’ independent interpretations, while editing preserves emotional shifts without losing the script’s progression.",
    "fr": "Une caméra souple peut accueillir les interprétations autonomes des acteurs, tandis que le montage préserve les nuances sans perdre la progression du scénario.",
    "pt": "A câmara flexível pode acolher interpretações autónomas dos atores, enquanto a montagem preserva as nuances sem perder a progressão do argumento."
  },
  "scenario_the_painter_and_the_thief_2020": {
    "nb": "Åpen observasjon kan gi materiale til flere perspektiver, mens kronologisk klarhet og etisk klippegjennomgang beskytter forståelighet og deltakernes verdighet.",
    "en": "Open observation can provide material for multiple perspectives, while chronological clarity and ethical editing review protect intelligibility and participants’ dignity.",
    "fr": "L’observation ouverte peut nourrir plusieurs perspectives, tandis que la clarté chronologique et la révision éthique du montage protègent la lisibilité et la dignité des participants.",
    "pt": "A observação aberta pode fornecer material para várias perspetivas, enquanto a clareza cronológica e a revisão ética da montagem protegem a compreensão e a dignidade dos participantes."
  },
  "scenario_ninjababy_2021": {
    "nb": "Tidlig animasjonsarbeid gir rom for felles timingprøver med klipperen, og stemmeprøver kan finjustere pauser og reaksjoner slik at tegning og realfilm fungerer som dialog.",
    "en": "Early animation development enables shared timing tests with the editor, and voice tests can refine pauses and reactions so drawings and live action work as dialogue.",
    "fr": "Un développement précoce de l’animation permet des essais de rythme avec le montage ; les essais de voix affinent les pauses et réactions pour faire dialoguer dessin et prises de vues réelles.",
    "pt": "O desenvolvimento inicial da animação permite testes de ritmo com a montagem; os testes de voz afinam pausas e reações para que desenho e imagem real funcionem como diálogo."
  },
  "scenario_the_innocents_2021": {
    "nb": "Sanselige utsnitt og nøytrale totalbilder kan skape ubehag gjennom klipp, slik at barneskuespillernes trygge, alderstilpassede spill ikke trenger å bygge på virkelig frykt.",
    "en": "Sensory close views and neutral wide shots can create unease through editing, so children’s safe, age-appropriate performances need not rely on real fear.",
    "fr": "Les détails sensoriels et les plans larges neutres peuvent créer le malaise au montage, sans que le jeu sûr et adapté à l’âge des enfants repose sur une peur réelle.",
    "pt": "Os detalhes sensoriais e os planos gerais neutros podem criar inquietação na montagem, sem que a interpretação segura e adequada à idade das crianças dependa de medo real."
  },
  "scenario_gritt_2021": {
    "nb": "En bærekraftig forsøksplan gir plass til utforsking av performancerom, mens klippen kan forme både oppdagelser og tilbakeslag til aktiv kunstnerisk utvikling.",
    "en": "A sustainable experimental schedule allows exploration of performance spaces, while editing can shape both discoveries and setbacks into active artistic development.",
    "fr": "Un calendrier expérimental soutenable permet d’explorer les espaces de performance, tandis que le montage transforme découvertes et revers en développement artistique actif.",
    "pt": "Um calendário experimental sustentável permite explorar espaços de performance, enquanto a montagem transforma descobertas e contratempos em desenvolvimento artístico ativo."
  },
  "scenario_let_the_river_flow_2023": {
    "nb": "Kritisk forarbeid og tilgjengelig teksting kan forankre språk og historie, mens fortellerstrukturen knytter individuell utvikling til kollektiv handling uten å gjøre dem identiske.",
    "en": "Critical research and accessible subtitles can ground language and history, while narrative structure connects individual development to collective action without equating them.",
    "fr": "La recherche critique et les sous-titres accessibles peuvent ancrer langue et histoire, tandis que le récit relie développement individuel et action collective sans les confondre.",
    "pt": "A pesquisa crítica e as legendas acessíveis podem fundamentar língua e história, enquanto a narrativa liga desenvolvimento individual e ação coletiva sem os confundir."
  },
  "scenario_armand_2024": {
    "nb": "En opptaksplan som tar høyde for ensemblets utvikling kan samordnes med skolens rom og koreografiske overganger, slik at eskaleringen får en tydelig fysisk form.",
    "en": "A schedule that accommodates ensemble development can coordinate school spaces and choreographic transitions, giving escalation a clear physical form.",
    "fr": "Un calendrier tenant compte de l’évolution du groupe peut coordonner les espaces scolaires et les transitions chorégraphiques, donnant une forme physique claire à l’escalade.",
    "pt": "Um calendário que considere a evolução do elenco pode coordenar os espaços escolares e as transições coreográficas, dando uma forma física clara à escalada."
  },
  "scenario_the_ugly_stepsister_2025": {
    "nb": "Trygt protesearbeid og felles tester av lys og kostyme kan gi klippen sammenhengende motivmateriale som viser forvandlingens kostnad fremfor bare resultatet.",
    "en": "Safe prosthetic work and integrated lighting and costume tests can give the edit coherent motifs showing the transformation’s cost rather than merely its result.",
    "fr": "Un travail sûr des prothèses et des essais conjoints de lumière et de costume peuvent fournir au montage des motifs cohérents montrant le coût de la transformation plutôt que son seul résultat.",
    "pt": "O trabalho seguro com próteses e os testes conjuntos de luz e guarda-roupa podem fornecer à montagem motivos coerentes que mostrem o custo da transformação e não apenas o resultado."
  }
};

// This evaluates alignment with the exercise's reference goals, not artistic merit.
export function evaluateNorwegianCanonStrategy(workshop: SourceBackedCaseWorkshop, selections: Readonly<Record<string, string>>) {
  const reference = norwegianCanonReferenceStrategies[workshop.scenarioId];
  if (!reference || workshop.questions.length !== 3) return null;
  const decisions: { question: WorkshopQuestion; selected: WorkshopOption; recommended: WorkshopOption }[] = [];
  for (const question of workshop.questions) {
    const selected = question.options.find(option => option.id === selections[question.id]);
    const recommended = question.options.find(option => option.id === question.bestSupportedOptionId);
    if (!selected || !recommended) return null;
    decisions.push({ question, selected, recommended });
  }
  const aligned = decisions.filter(d => d.selected.id === d.recommended.id);
  const revisions = decisions.filter(d => d.selected.id !== d.recommended.id);
  const alignment = revisions.length === 0 ? "aligned" : aligned.length === 0 ? "alternative" : "mixed";
  return { reference, alignment, aligned, revisions } as const;
}
