import { getNorwegianCanonExpansionProductionBrief } from "./scenarioProductionBriefsNorwegianCanonExpansion";
import type { FilmScenarioSeed } from "./filmScenarios";
import { getEarlyCinemaExpansionProductionBrief } from "./scenarioProductionBriefsEarlyCinemaExpansion";
import { getRussianArkProductionBrief } from "./scenarioProductionBriefsRussianArk";
import { getAtanarjuatProductionBrief } from "./scenarioProductionBriefsAtanarjuat";
import { getVerifiedHistoryMappedProductionBrief } from "./scenarioProductionBriefsVerifiedHistory";

export type ScenarioProductionBriefType = "production_case" | "seed_fallback";

export type ProductionCaseMissionPhase =
  | "case_orientation"
  | "screenplay"
  | "cinematography"
  | "editing"
  | "sound"
  | "reflection";

export type ProductionCaseMissionChoiceQuality = "match" | "partial" | "miss";

export type ProductionCaseMissionChoice = {
  readonly id: string;
  readonly label: string;
  readonly quality: ProductionCaseMissionChoiceQuality;
  readonly feedback: string;
};

export type ProductionCaseMission = {
  readonly id: string;
  readonly phase: ProductionCaseMissionPhase;
  readonly title: string;
  readonly prompt: string;
  readonly targets: readonly string[];
  readonly learningFocus: string;
  readonly choices: readonly ProductionCaseMissionChoice[];
};

export type ScenarioProductionBrief = {
  readonly scenarioId: string;
  readonly briefType: ScenarioProductionBriefType;
  readonly title: string;
  readonly logline: string;
  readonly genreTargets: readonly string[];
  readonly toneTargets: readonly string[];
  readonly screenplayTargets: readonly string[];
  readonly cinematographyTargets: readonly string[];
  readonly editingTargets: readonly string[];
  readonly soundTargets: readonly string[];
  readonly learningGoals: readonly string[];
  readonly verificationStatus: "seeded" | "needs_research" | "verified";
};

type ManualScenarioProductionBrief = Omit<ScenarioProductionBrief, "briefType">;

const scenarioProductionBriefs: Record<string, ManualScenarioProductionBrief> = {
  scenario_the_machinist_2004: {
    scenarioId: "scenario_the_machinist_2004",
    title: "The Machinist production brief",
    logline: "Build a paranoid thriller where a worn-down worker cannot trust his body, memory, or surroundings.",
    genreTargets: ["Paranoid psychological thriller", "Body-under-pressure mystery", "Isolated character study"],
    toneTargets: ["Uneasy and restrained", "Physically depleted", "Threateningly quiet"],
    screenplayTargets: ["Make perception unreliable", "Let small clues contradict memory", "Tie guilt to deterioration"],
    cinematographyTargets: ["Use industrial spaces as pressure", "Frame isolation in hard lines", "Show the body as evidence"],
    editingTargets: ["Hold an uneasy rhythm", "Disrupt certainty with brief flashes", "Delay answers without losing clarity"],
    soundTargets: ["Use machinery as anxiety", "Let repetition become pressure", "Make silence feel exposed"],
    learningGoals: ["Externalize mental strain through craft", "Make limited spaces feel unsafe", "Control reveals without final certainty"],
    verificationStatus: "needs_research"
  },
  scenario_the_lives_of_others_2006: {
    scenarioId: "scenario_the_lives_of_others_2006",
    title: "The Lives of Others production brief",
    logline: "Stage a surveillance drama where watching and listening force a choice between duty and conscience.",
    genreTargets: ["Surveillance drama", "Political moral conflict", "Observer character study"],
    toneTargets: ["Controlled and quiet", "Institutionally pressured", "Morally tense"],
    screenplayTargets: ["Let listening become dramatic action", "Pressure private choices with rules", "Track conscience through small decisions"],
    cinematographyTargets: ["Frame rooms within systems", "Use distance to show power", "Keep compositions controlled"],
    editingTargets: ["Cross-cut watcher and watched", "Build tension through procedure", "Release emotion sparingly"],
    soundTargets: ["Make listening the hook", "Use muted interiors", "Let silence carry suspicion"],
    learningGoals: ["Turn observation into conflict", "Show moral change without speeches", "Use restraint to raise stakes"],
    verificationStatus: "needs_research"
  },
  scenario_lost_in_translation_2003: {
    scenarioId: "scenario_lost_in_translation_2003",
    title: "Lost in Translation production brief",
    logline: "Create a quiet city-and-hotel story where two displaced people find temporary intimacy in loneliness.",
    genreTargets: ["Romantic melancholy", "Alienation drama", "Mood-led comedy"],
    toneTargets: ["Wry and tender", "Culturally adrift", "Restrainedly intimate"],
    screenplayTargets: ["Favor mood over plot", "Build connection through pauses", "Keep intimacy temporary and open"],
    cinematographyTargets: ["Make the hotel emotional space", "Use the city as distance", "Hold faces in quiet moments"],
    editingTargets: ["Let scenes breathe", "Use a drifting episodic rhythm", "Cut gently between solitude and connection"],
    soundTargets: ["Layer ambient city noise", "Keep rooms quietly charged", "Use music as emotional texture"],
    learningGoals: ["Make alienation playable", "Create intimacy through restraint", "Let place carry emotion"],
    verificationStatus: "needs_research"
  },
  scenario_12_angry_men_1957: {
    scenarioId: "scenario_12_angry_men_1957",
    title: "12 Angry Men production brief",
    logline: "Drive a one-room chamber drama where argument, doubt, and group pressure become the action.",
    genreTargets: ["Chamber drama", "Jury-room conflict", "Ensemble debate"],
    toneTargets: ["Claustrophobic", "Combative", "Increasingly doubtful"],
    screenplayTargets: ["Build tension through argument", "Let doubt shift alliances", "Turn evidence into character conflict"],
    cinematographyTargets: ["Use one-room blocking", "Track power through positions", "Tighten faces as pressure rises"],
    editingTargets: ["Shape dialogue rhythm", "Cut on argument turns", "Hold reactions after challenges"],
    soundTargets: ["Make voices the engine", "Use room tone as heat", "Let silence follow key doubts"],
    learningGoals: ["Sustain drama without spectacle", "Use blocking as persuasion", "Escalate through performance"],
    verificationStatus: "needs_research"
  },
  scenario_a_prophet_2009: {
    scenarioId: "scenario_a_prophet_2009",
    title: "A Prophet production brief",
    logline: "Follow a prison crime story where survival, adaptation, and compromise reshape a vulnerable newcomer.",
    genreTargets: ["Prison crime drama", "Survival ascent story", "Institutional power drama"],
    toneTargets: ["Tense and controlled", "Pragmatic", "Morally compromised"],
    screenplayTargets: ["Make adaptation costly", "Map power through favors and threats", "Escalate choices step by step"],
    cinematographyTargets: ["Build the prison as a system", "Frame bodies under threat", "Use confined movement for pressure"],
    editingTargets: ["Control escalation", "Mark consequences clearly", "Balance routine with sudden danger"],
    soundTargets: ["Use hard institutional texture", "Let crowds signal danger", "Drop into quiet for calculation"],
    learningGoals: ["Build world rules through pressure", "Show power structures in action", "Track moral compromise clearly"],
    verificationStatus: "needs_research"
  },
  scenario_3_iron_2004: {
    scenarioId: "scenario_3_iron_2004",
    title: "3-Iron production brief",
    logline: "Shape a quiet crime-romance drama where borrowed spaces and small gestures create intimacy without conventional dialogue.",
    genreTargets: ["Quiet crime-romance drama", "Intimate outsider story", "Borrowed-space character study"],
    toneTargets: ["Silent and observant", "Tenderly uneasy", "Silent, weightless and tender"],
    screenplayTargets: ["Let silence carry intention", "Build connection through gestures", "Use empty rooms as story turns"],
    cinematographyTargets: ["Frame borrowed spaces carefully", "Observe bodies at a distance", "Let rooms reveal character"],
    editingTargets: ["Keep an observational rhythm", "Hold on quiet discoveries", "Let actions replace exposition"],
    soundTargets: ["Practice sound restraint", "Use room tone as intimacy", "Let silence stay active"],
    learningGoals: ["Create intimacy without dialogue", "Make spaces feel temporarily owned", "Tell emotion through gesture"],
    verificationStatus: "needs_research"
  },
  scenario_one_flew_over_the_cuckoo_s_nest_1975: {
    scenarioId: "scenario_one_flew_over_the_cuckoo_s_nest_1975",
    title: "One Flew Over the Cuckoo's Nest production brief",
    logline: "Stage an institutional drama where rebellion, control, and ensemble pressure escalate through character conflict.",
    genreTargets: ["Institutional drama", "Rebellion-versus-control story", "Ensemble character conflict"],
    toneTargets: ["Pressurized and human", "Defiant under restraint", "Performance-driven"],
    screenplayTargets: ["Set rules against rebellion", "Escalate through character conflict", "Let the ensemble create pressure"],
    cinematographyTargets: ["Use institutional space as pressure", "Frame control in interiors", "Track power through blocking"],
    editingTargets: ["Build performance-driven escalation", "Cut around group reactions", "Let confrontations gather force"],
    soundTargets: ["Let voices define power", "Use routine as pressure", "Hold silence after defiance"],
    learningGoals: ["Dramatize rebellion inside rules", "Use ensemble pressure clearly", "Escalate conflict through performance"],
    verificationStatus: "needs_research"
  },
  scenario_last_life_in_the_universe_2003: {
    scenarioId: "scenario_last_life_in_the_universe_2003",
    title: "Last Life in the Universe production brief",
    logline: "Build a melancholic crime-romance mood piece where loneliness, drift, and alienation matter more than plot mechanics.",
    genreTargets: ["Melancholic crime romance", "Loneliness drama", "Drifting character study"],
    toneTargets: ["Quietly alienated", "Melancholic and sparse", "Tender but distant"],
    screenplayTargets: ["Favor mood over plot", "Use sparse dialogue", "Let alienation shape choices"],
    cinematographyTargets: ["Hold quiet visual rhythm", "Frame distance between people", "Use spaces for emotional drift"],
    editingTargets: ["Let scenes linger", "Move with a drifting pace", "Cut gently between moods"],
    soundTargets: ["Keep dialogue spare", "Use quiet textures", "Let silence suggest loneliness"],
    learningGoals: ["Make loneliness playable", "Build romance through distance", "Let mood guide structure"],
    verificationStatus: "needs_research"
  },
  scenario_moonrise_kingdom_2012: {
    scenarioId: "scenario_moonrise_kingdom_2012",
    title: "Moonrise Kingdom production brief",
    logline: "Create a stylized coming-of-age adventure where childlike seriousness, ritual, and composed frames turn escape into a storybook quest.",
    genreTargets: ["Stylized coming-of-age adventure", "Ensemble comedy adventure", "Storybook escape romance"],
    toneTargets: ["Childlike and serious", "Playfully melancholic", "Precise and warm"],
    screenplayTargets: ["Treat young stakes seriously", "Build rituals into conflict", "Use ensemble timing for comedy"],
    cinematographyTargets: ["Compose symmetrical frames", "Build a map-like world", "Use objects as story clues"],
    editingTargets: ["Keep comedy timing crisp", "Move like a planned expedition", "Balance play with melancholy"],
    soundTargets: ["Use cues with playful precision", "Let objects and rituals sound clear", "Support wonder without clutter"],
    learningGoals: ["Build a world with maps and rituals", "Direct comedy through composition", "Balance innocence with melancholy"],
    verificationStatus: "needs_research"
  },
  scenario_true_romance_1993: {
    scenarioId: "scenario_true_romance_1993",
    title: "True Romance production brief",
    logline: "Drive a crime-romance thriller where lovers-on-the-run momentum, pop-culture voice, and sudden danger create violent tonal shifts.",
    genreTargets: ["Crime romance thriller", "Lovers-on-the-run story", "Pop-culture crime tale"],
    toneTargets: ["Fast and heightened", "Romantic under threat", "Violently unpredictable"],
    screenplayTargets: ["Give lovers active momentum", "Use heightened dialogue", "Let danger interrupt fantasy"],
    cinematographyTargets: ["Frame romance inside threat", "Use bold locations as pressure", "Make confrontations feel sudden"],
    editingTargets: ["Keep run-away energy", "Snap into danger quickly", "Shape sharp tonal shifts"],
    soundTargets: ["Let dialogue drive rhythm", "Use music for romantic charge", "Make violence arrive abruptly"],
    learningGoals: ["Blend romance with crime stakes", "Control violent tonal shifts", "Write voice-forward conflict"],
    verificationStatus: "needs_research"
  },
  scenario_waltz_with_bashir_2008: {
    scenarioId: "scenario_waltz_with_bashir_2008",
    title: "Waltz with Bashir production brief",
    logline: "Shape an animated documentary memory journey where trauma returns through fragments, witnesses, and subjective reconstruction.",
    genreTargets: ["Animated documentary", "Memory journey", "Trauma investigation"],
    toneTargets: ["Haunted and reflective", "Fragmented but focused", "Dreamlike under pressure"],
    screenplayTargets: ["Let memory fragments guide structure", "Use witnesses as perspective shifts", "Keep reconstruction subjective"],
    cinematographyTargets: ["Build a dreamlike visual language", "Make memory feel unstable", "Frame testimony as inner landscape"],
    editingTargets: ["Transition between memory fragments", "Let association drive movement", "Balance drift with discovery"],
    soundTargets: ["Use music as emotional pressure", "Let voices carry uncertainty", "Make silence expose trauma"],
    learningGoals: ["Use stylization to explore memory", "Turn testimony into structure", "Make documentary form playable"],
    verificationStatus: "needs_research"
  },
  scenario_into_the_wild_2007: {
    scenarioId: "scenario_into_the_wild_2007",
    title: "Into the Wild production brief",
    logline: "Follow a biographical road adventure where idealism, escape, and consequence turn travel into inner transformation.",
    genreTargets: ["Biographical road drama", "Adventure character study", "Escape-and-consequence journey"],
    toneTargets: ["Idealistic and searching", "Free but isolated", "Reflective and bittersweet"],
    screenplayTargets: ["Build an episodic journey structure", "Let freedom clash with isolation", "Track idealism toward consequence"],
    cinematographyTargets: ["Use landscape as inner state", "Frame travel as transformation", "Make distance feel emotional"],
    editingTargets: ["Keep a reflective rhythm", "Let episodes accumulate meaning", "Balance movement with stillness"],
    soundTargets: ["Use music as reflection", "Let nature carry solitude", "Let wind and river swallow speech"],
    learningGoals: ["Let place and travel carry transformation", "Make escape reveal character", "Use landscape as emotional pressure"],
    verificationStatus: "needs_research"
  },
  scenario_ex_machina_2014: {
    scenarioId: "scenario_ex_machina_2014",
    title: "Ex Machina production brief",
    logline: "Stage a contained sci-fi psychological thriller where dialogue, control, and ambiguity make every exchange feel like a test.",
    genreTargets: ["Contained sci-fi thriller", "Psychological chamber drama", "Control-and-manipulation story"],
    toneTargets: ["Controlled and uneasy", "Ambiguous under the surface", "Intimate but threatening"],
    screenplayTargets: ["Make dialogue feel like a test", "Withhold information carefully", "Let manipulation shift power"],
    cinematographyTargets: ["Use clean controlled spaces", "Frame glass and distance as pressure", "Make symmetry feel trapped"],
    editingTargets: ["Build slow tension", "Delay certainty between scenes", "Cut around withheld information"],
    soundTargets: ["Keep sound sparse", "Suggest machine unease", "Let quiet rooms feel monitored"],
    learningGoals: ["Stage science fiction as chamber drama", "Create suspense through dialogue", "Use controlled space as conflict"],
    verificationStatus: "needs_research"
  },
  scenario_winter_s_bone_2010: {
    scenarioId: "scenario_winter_s_bone_2010",
    title: "Winter's Bone production brief",
    logline: "Build a rural mystery drama where survival, family pressure, and community silence turn every boundary into suspense.",
    genreTargets: ["Rural mystery drama", "Survival family story", "Community-boundary investigation"],
    toneTargets: ["Harsh and restrained", "Quietly threatening", "Grounded in silence"],
    screenplayTargets: ["Investigate through community boundaries", "Let family pressure drive choices", "Make silence block answers"],
    cinematographyTargets: ["Use harsh landscape as pressure", "Favor lived-in realism", "Frame survival in everyday spaces"],
    editingTargets: ["Advance by wary, deliberate steps", "Let encounters reveal risk", "Hold tension after refusals"],
    soundTargets: ["Keep threats quiet in dialogue", "Use ambient sound as pressure", "Let silence signal danger"],
    learningGoals: ["Use social worldbuilding to create suspense", "Make restraint feel dangerous", "Turn community rules into stakes"],
    verificationStatus: "needs_research"
  },

  scenario_district_9_2009: {
    scenarioId: "scenario_district_9_2009",
    title: "District 9 production brief",
    logline: "Build a sci-fi action thriller where social pressure, body change, and institutional force collide in restricted zones.",
    genreTargets: ["Sci-fi action thriller", "Social-pressure survival story", "Institutional alienation drama"],
    toneTargets: ["Immediate and unstable", "Chaotic but readable", "Physically escalating"],
    screenplayTargets: ["Make bureaucracy part of the worldbuilding", "Turn transformation into escalation", "Push alienation through institutional force"],
    cinematographyTargets: ["Use documentary-style immediacy", "Frame restricted zones as pressure", "Keep action legible inside chaos"],
    editingTargets: ["Cut media fragments into world rules", "Escalate from procedure to panic", "Keep action geography readable"],
    soundTargets: ["Layer crowd and media pressure", "Make body change unsettling", "Use alarms and orders as threat"],
    learningGoals: ["Science fiction can make social conflict physical and immediate", "Ground the impossible in documentary texture", "Let bureaucracy make cruelty feel routine"],
    verificationStatus: "needs_research"
  },
  scenario_it_s_a_wonderful_life_1946: {
    scenarioId: "scenario_it_s_a_wonderful_life_1946",
    title: "It's a Wonderful Life production brief",
    logline: "Shape a fantasy-inflected community drama where moral crisis reveals one person's value through relationships.",
    genreTargets: ["Fantasy-inflected community drama", "Moral crisis story", "Ensemble small-town drama"],
    toneTargets: ["Warm but pressured", "Despairing then communal", "Emotionally generous"],
    screenplayTargets: ["Reveal value through relationships", "Turn the community into the emotional stakes", "Make ordinary choices feel moral"],
    cinematographyTargets: ["Make the town a dramatic universe", "Frame belonging through groups", "Contrast isolation with community"],
    editingTargets: ["Keep a warm ensemble rhythm", "Let crisis beats accumulate", "Move clearly between despair and support"],
    soundTargets: ["Let voices create belonging", "Use quiet to expose despair", "Make community sound restorative"],
    learningGoals: ["Fantasy can reframe everyday life as moral drama", "Show a town's debt to one ordinary life", "Let despair earn the film's warmth"],
    verificationStatus: "needs_research"
  },
  scenario_no_country_for_old_men_2007: {
    scenarioId: "scenario_no_country_for_old_men_2007",
    title: "No Country for Old Men production brief",
    logline: "Build a sparse crime thriller where pursuit, silence, and moral exhaustion make fate feel unavoidable.",
    genreTargets: ["Sparse crime thriller", "Pursuit suspense story", "Moral exhaustion drama"],
    toneTargets: ["Bleak and restrained", "Inevitable", "Quietly threatening"],
    screenplayTargets: ["Let pursuit define structure", "Withhold explanations for pressure", "Use minimal dialogue as tension"],
    cinematographyTargets: ["Make landscape feel dangerous", "Frame absence as threat", "Hold distance around violence"],
    editingTargets: ["Control suspense with restraint", "Delay releases of information", "Let silence stretch before action"],
    soundTargets: ["Let silence create threat", "Keep footsteps and objects precise", "Use absence of sound as pressure"],
    learningGoals: ["Suspense can come from restraint, silence and inevitability", "Let the antagonist embody a rule, not a motive", "End on consequence instead of confrontation"],
    verificationStatus: "needs_research"
  },
  scenario_beasts_of_the_southern_wild_2012: {
    scenarioId: "scenario_beasts_of_the_southern_wild_2012",
    title: "Beasts of the Southern Wild production brief",
    logline: "Create a mythic coming-of-age survival drama where a child's perspective turns place, community, and catastrophe into legend.",
    genreTargets: ["Mythic coming-of-age drama", "Survival community story", "Heightened realism fable"],
    toneTargets: ["Raw and wondrous", "Energetic and intimate", "Defiant under catastrophe"],
    screenplayTargets: ["Scale events through a child perspective", "Tie community to survival", "Let catastrophe feel personal and mythic"],
    cinematographyTargets: ["Use tactile worldbuilding", "Keep a rough visual energy", "Make landscape feel alive"],
    editingTargets: ["Move with rough momentum", "Balance wonder with danger", "Let memory and sensation guide rhythm"],
    soundTargets: ["Layer weather and community texture", "Make the world feel handmade", "Let music lift mythic moments"],
    learningGoals: ["Place can become myth through perspective", "Let a child's voice narrate catastrophe", "Build myth from found materials and bodies"],
    verificationStatus: "needs_research"
  },
  scenario_moon_2009: {
    scenarioId: "scenario_moon_2009",
    title: "Moon production brief",
    logline: "Stage a contained sci-fi mystery drama where isolation, routine, and doubt turn identity into the central question.",
    genreTargets: ["Contained sci-fi mystery", "Isolation identity drama", "Minimal-cast chamber story"],
    toneTargets: ["Lonely and controlled", "Quietly doubtful", "Restrained and uncanny"],
    screenplayTargets: ["Use routine to make doubt visible", "Let repetition expose identity questions", "Build a slow reveal structure"],
    cinematographyTargets: ["Control space tightly", "Frame isolation inside routine", "Make work areas feel repetitive"],
    editingTargets: ["Pace reveals patiently", "Repeat patterns with small changes", "Keep the mystery contained"],
    soundTargets: ["Use restrained machine ambience", "Let quiet rooms feel isolated", "Make repeated sounds signal routine"],
    learningGoals: ["Science fiction can use confinement to explore selfhood", "Double the actor to dramatize identity", "Make corporate design feel quietly hostile"],
    verificationStatus: "needs_research"
  },
  scenario_midnight_in_paris_2011: {
    scenarioId: "scenario_midnight_in_paris_2011",
    title: "Midnight in Paris production brief",
    logline: "Create a romantic fantasy comedy where nostalgia, city enchantment, and a whimsical time-shift premise reveal present longing.",
    genreTargets: ["Romantic fantasy comedy", "Whimsical time-shift story", "City dream-space romance"],
    toneTargets: ["Light and wistful", "Whimsical but clear", "Romantic with comic ease"],
    screenplayTargets: ["Let nostalgia become the central conflict", "Make the premise simple to play", "Contrast longing with present life"],
    cinematographyTargets: ["Use the city as dream space", "Make streets feel enchanted", "Frame wonder through movement"],
    editingTargets: ["Keep a light comic rhythm", "Let time shifts feel graceful", "Balance fantasy with conversation"],
    soundTargets: ["Use music as period mood", "Let city ambience feel inviting", "Keep fantasy cues light"],
    learningGoals: ["Externalize longing through fantasy", "Make nostalgia playable", "Use place as romantic imagination"],
    verificationStatus: "needs_research"
  },
  scenario_the_big_lebowski_1998: {
    scenarioId: "scenario_the_big_lebowski_1998",
    title: "The Big Lebowski production brief",
    logline: "Build a comic crime mystery where mistaken identity turns an absurd investigation into a relaxed character maze.",
    genreTargets: ["Comic crime mystery", "Absurd investigation", "Mistaken-identity comedy"],
    toneTargets: ["Deadpan and odd", "Relaxed under pressure", "Playfully escalating"],
    screenplayTargets: ["Let absurd detours drive the mystery", "Set relaxed characters against crime structure", "Use social rituals as comic turns"],
    cinematographyTargets: ["Use Los Angeles as a comic maze", "Frame hangouts as investigation spaces", "Make ordinary rooms feel strange"],
    editingTargets: ["Build rhythm from detours", "Hold reactions for deadpan comedy", "Escalate through odd encounters"],
    soundTargets: ["Let dialogue carry dry humor", "Use room texture for social awkwardness", "Keep crime beats lightly off-balance"],
    learningGoals: ["Crime structure can carry absurd comedy", "Let digression carry the comedy", "Anchor absurdity in an unbothered protagonist"],
    verificationStatus: "needs_research"
  },
  scenario_leaving_las_vegas_1995: {
    scenarioId: "scenario_leaving_las_vegas_1995",
    title: "Leaving Las Vegas production brief",
    logline: "Shape an intimate tragic romance where self-destruction and fragile connection meet without a rescue fantasy.",
    genreTargets: ["Intimate tragic romance", "Two-character drama", "Self-destruction character study"],
    toneTargets: ["Emotionally honest", "Fragile and nocturnal", "Tender without rescue"],
    screenplayTargets: ["Build romance around acceptance", "Keep connection fragile", "Let honesty matter more than solutions"],
    cinematographyTargets: ["Use nightlife as emotional atmosphere", "Frame city drift as loneliness", "Hold restrained intimacy between two people"],
    editingTargets: ["Let quiet encounters breathe", "Drift between closeness and distance", "Avoid easy recovery beats"],
    soundTargets: ["Use music as loneliness", "Let nightlife sound feel adrift", "Keep intimate silences exposed"],
    learningGoals: ["Romance can be built around acceptance, not solution", "Refuse rescue as a story engine", "Score self-destruction with tenderness"],
    verificationStatus: "needs_research"
  },
  scenario_gran_torino_2008: {
    scenarioId: "scenario_gran_torino_2008",
    title: "Gran Torino production brief",
    logline: "Stage a character drama where isolation, neighbor conflict, and a changing community pressure moral change.",
    genreTargets: ["Character drama", "Neighbor-conflict story", "Moral-change drama"],
    toneTargets: ["Guarded and confrontational", "Grounded in community tension", "Controlled toward choice"],
    screenplayTargets: ["Use reluctant connection as pressure", "Set old values against change", "Show moral change through community conflict"],
    cinematographyTargets: ["Use domestic space as boundary", "Frame streets as contested ground", "Mark distance between neighbors"],
    editingTargets: ["Build toward moral choice", "Let confrontations play through performance", "Control rhythm around boundary shifts"],
    soundTargets: ["Make neighborhood sound present", "Let silence follow confrontation", "Keep dialogue pressure direct"],
    learningGoals: ["Character change can be shown through community pressure", "Let prejudice erode through proximity", "Stage sacrifice as the only honest ending"],
    verificationStatus: "needs_research"
  },
  scenario_mesrine_public_enemy_no_1_2008: {
    scenarioId: "scenario_mesrine_public_enemy_no_1_2008",
    title: "Mesrine: Public Enemy No. 1 production brief",
    logline: "Drive a biographical crime-action thriller where notoriety, pursuit, and public image become story pressure.",
    genreTargets: ["Biographical crime thriller", "Action pursuit story", "Notoriety-driven drama"],
    toneTargets: ["Urgent and consequential", "Publicly exposed", "Escalating under pressure"],
    screenplayTargets: ["Turn reputation into story pressure", "Use pursuit as structure", "Let criminal pressure escalate choices"],
    cinematographyTargets: ["Frame public identity as threat", "Use institutions as pressure", "Keep action grounded in consequence"],
    editingTargets: ["Build action rhythm with fallout", "Escalate through chase structure", "Cut between pressure and reaction"],
    soundTargets: ["Layer media and public noise", "Use pursuit sounds as tension", "Let consequences land after action"],
    learningGoals: ["Crime biography can turn reputation into story engine", "Let celebrity accelerate the downfall", "Stage violence as performance for the press"],
    verificationStatus: "needs_research"
  },
  scenario_mesrine_killer_instinct_2008: {
    scenarioId: "scenario_mesrine_killer_instinct_2008",
    title: "Mesrine: Killer Instinct production brief",
    logline: "Shape a biographical crime origin story where violence, ambition, and identity push survival choices into moral descent.",
    genreTargets: ["Biographical crime origin story", "Criminal-rise drama", "Violent survival thriller"],
    toneTargets: ["Hard-edged and volatile", "Ambitious under threat", "Morally descending"],
    screenplayTargets: ["Connect formation to system pressure", "Escalate from choice to criminal life", "Tie survival to identity"],
    cinematographyTargets: ["Build period crime-world texture", "Frame physical danger closely", "Show systems around personal choices"],
    editingTargets: ["Use sharp escalation", "Keep momentum through danger", "Track descent step by step"],
    soundTargets: ["Make danger feel physical", "Use crime-world texture sparingly", "Let quiet choices precede escalation"],
    learningGoals: ["Origin stories can connect character formation to system pressure", "Show the system teaching brutality", "Build charisma the audience must distrust"],
    verificationStatus: "needs_research"
  },
  scenario_the_bothersome_man_2006: {
    scenarioId: "scenario_the_bothersome_man_2006",
    title: "The Bothersome Man production brief",
    logline: "Build an absurd social satire where a pleasant world makes conformity feel like existential captivity.",
    genreTargets: ["Absurd speculative satire", "Conformity drama", "Trapped-normality mystery"],
    toneTargets: ["Pleasant but wrong", "Dryly comic", "Existentially uneasy"],
    screenplayTargets: ["Make conformity the pressure", "Reveal mystery through small disruptions", "Let alienation grow under politeness"],
    cinematographyTargets: ["Use controlled clean spaces", "Let design feel emotionally wrong", "Frame normality as a trap"],
    editingTargets: ["Keep a dry comic rhythm", "Hold discomfort after disruptions", "Let repetition expose unease"],
    soundTargets: ["Use uncomfortable silence", "Keep surfaces calmly polished", "Let small sounds disturb order"],
    learningGoals: ["Speculative worlds can critique normal life through design and tone", "Make comfort itself the horror", "Use blank design to starve emotion"],
    verificationStatus: "needs_research"
  },
  scenario_buffalo_66_1998: {
    scenarioId: "scenario_buffalo_66_1998",
    title: "Buffalo '66 production brief",
    logline: "Shape an offbeat romantic tragicomedy where defensive performance hides loneliness and emotional damage.",
    genreTargets: ["Offbeat romantic tragicomedy", "Loneliness character study", "Awkward intimacy drama"],
    toneTargets: ["Defensive and wounded", "Awkwardly funny", "Suddenly vulnerable"],
    screenplayTargets: ["Make performance reveal damage", "Use awkward pauses as character action", "Let intimacy grow through contradiction"],
    cinematographyTargets: ["Use stylized framing", "Make memory feel subjective", "Frame closeness as uncomfortable"],
    editingTargets: ["Hold discomfort before release", "Let pauses create tension", "Cut sharply into vulnerability"],
    soundTargets: ["Use music as emotional rupture", "Let silence expose defenses", "Shift sound with memory and feeling"],
    learningGoals: ["Romance can grow from contradiction and awkward performance", "Let neediness drive both cruelty and charm", "Stage memory as a posed tableau"],
    verificationStatus: "needs_research"
  },
  scenario_dogville_2003: {
    scenarioId: "scenario_dogville_2003",
    title: "Dogville production brief",
    logline: "Stage a theatrical moral crime drama where community pressure turns a social experiment into exploitation.",
    genreTargets: ["Theatrical moral crime drama", "Community pressure story", "Social experiment drama"],
    toneTargets: ["Severe and analytical", "Morally escalating", "Exposed and judgmental"],
    screenplayTargets: ["Repeat situations to shift power", "Make staging expose the community's rules", "Escalate exploitation through consent"],
    cinematographyTargets: ["Use stripped-down staging", "Make space function as judgment", "Frame bodies inside social rules"],
    editingTargets: ["Build chapter-like escalation", "Track power shifts clearly", "Let repetition become accusation"],
    soundTargets: ["Use voice as judgment", "Let empty space speak", "Keep community pressure audible"],
    learningGoals: ["Stripped-down staging can expose social rules and moral violence", "Let the audience furnish the missing walls", "Test mercy until it becomes judgment"],
    verificationStatus: "needs_research"
  },
  scenario_down_by_law_1986: {
    scenarioId: "scenario_down_by_law_1986",
    title: "Down by Law production brief",
    logline: "Create a deadpan prison and escape comedy drama where mismatched outsiders drift into reluctant friendship.",
    genreTargets: ["Deadpan prison comedy drama", "Escape story", "Mismatched outsider friendship"],
    toneTargets: ["Dry and spare", "Slowly comic", "Detached but tender"],
    screenplayTargets: ["Keep plot minimal", "Build rhythm from character friction", "Let friendship arrive reluctantly"],
    cinematographyTargets: ["Use black-and-white spareness", "Frame outsiders in empty space", "Keep the world visually restrained"],
    editingTargets: ["Hold slow comic timing", "Let pauses do story work", "Make small shifts feel dramatic"],
    soundTargets: ["Use music as mood and drift", "Let voices define rhythm", "Keep silence relaxed and strange"],
    learningGoals: ["Deadpan rhythm can make small character shifts feel dramatic", "Compose poverty in patient black and white", "Let an outsider's optimism crack the deadpan"],
    verificationStatus: "needs_research"
  },
  scenario_american_splendor_2003: {
    scenarioId: "scenario_american_splendor_2003",
    title: "American Splendor production brief",
    logline: "Build a biographical comic drama where ordinary frustration becomes story through self-reflexive form.",
    genreTargets: ["Biographical comic drama", "Everyday-life character study", "Self-reflexive biography"],
    toneTargets: ["Dry and observant", "Plainspoken and frustrated", "Funny without polish"],
    screenplayTargets: ["Turn ordinary frustration into story material", "Mix biography with self-commentary", "Let everyday routines reveal character"],
    cinematographyTargets: ["Mix realism with performance", "Use comic-book framing lightly", "Frame ordinary spaces as expressive"],
    editingTargets: ["Cut between forms clearly", "Use dry humor through observation", "Let routine create rhythm"],
    soundTargets: ["Use voiceover texture", "Keep interview-like directness", "Let ordinary noise ground the humor"],
    learningGoals: ["Biography can use form-mixing to show ordinary experience", "Let the real subject interrupt the fiction", "Find heroism in unglamorous persistence"],
    verificationStatus: "needs_research"
  },
  scenario_mystery_train_1989: {
    scenarioId: "scenario_mystery_train_1989",
    title: "Mystery Train production brief",
    logline: "Build a deadpan ensemble comedy-crime drama where lonely travellers cross through one shared city night.",
    genreTargets: ["Deadpan ensemble comedy", "Crime-tinged city drama", "Intersecting traveller stories"],
    toneTargets: ["Lonely and offbeat", "Dryly comic", "Slow and atmospheric"],
    screenplayTargets: ["Connect separate stories through shared place", "Let rituals reveal lonely travellers", "Use pop memory as mood"],
    cinematographyTargets: ["Make the hotel a narrative junction", "Treat city spaces as memory", "Frame encounters with distance"],
    editingTargets: ["Hold pauses for deadpan timing", "Let stories echo through rhythm", "Keep intersections clear and quiet"],
    soundTargets: ["Use music as identity", "Let voices shape atmosphere", "Make city sound feel nocturnal"],
    learningGoals: ["Separate stories can be joined through place, rhythm and mood", "Let one offscreen event sync the stories", "Make a shabby hotel the film's heart"],
    verificationStatus: "needs_research"
  },
  scenario_dheepan_2015: {
    scenarioId: "scenario_dheepan_2015",
    title: "Dheepan production brief",
    logline: "Shape an immigrant crime-social drama where a false family seeks belonging as private trauma meets public violence.",
    genreTargets: ["Immigrant social drama", "Crime-pressure thriller", "False-family survival story"],
    toneTargets: ["Restrained and fragile", "Grounded in realism", "Suddenly threatening"],
    screenplayTargets: ["Build belonging through survival", "Let private trauma meet public violence", "Make family roles practical and tense"],
    cinematographyTargets: ["Use housing space as pressure", "Frame community distance clearly", "Keep danger close to routine"],
    editingTargets: ["Let realism tighten into thriller", "Hold quiet before sudden threat", "Track stakes through environment"],
    soundTargets: ["Use social noise as pressure", "Make distance audible", "Let danger enter through sound"],
    learningGoals: ["Social realism can become thriller through environment and stakes", "Let a false family become a real one", "Carry war reflexes into peacetime spaces"],
    verificationStatus: "needs_research"
  },
  scenario_the_pianist_2002: {
    scenarioId: "scenario_the_pianist_2002",
    title: "The Pianist production brief",
    logline: "Create a historical survival drama where isolation, hiding, and music make endurance experiential.",
    genreTargets: ["Historical survival drama", "Music-focused character study", "Isolation under threat"],
    toneTargets: ["Restrained and grave", "Isolated and watchful", "Cumulatively pressured"],
    screenplayTargets: ["Build survival through absence", "Make hiding active drama", "Tie endurance to artistic identity"],
    cinematographyTargets: ["Use rooms as danger and refuge", "Frame observation under threat", "Make city space unstable"],
    editingTargets: ["Let survival time pass unhurried", "Let pressure accumulate", "Hold survival moments without rush"],
    soundTargets: ["Make silence part of survival", "Use music as emotional structure", "Let absence shape tension"],
    learningGoals: ["Historical drama can use restraint to make survival experiential", "Strip the survivor down to pure observation", "Let music interrupt barbarity"],
    verificationStatus: "needs_research"
  },
  scenario_crash_2004: {
    scenarioId: "scenario_crash_2004",
    title: "Crash production brief",
    logline: "Build an ensemble social crime drama where intersecting lives turn prejudice, fear, and coincidence into collision.",
    genreTargets: ["Ensemble social crime drama", "Intersecting-lives structure", "Moral collision story"],
    toneTargets: ["Tense and confrontational", "Urban and volatile", "Charged with prejudice under the surface"],
    screenplayTargets: ["Intersect lives through consequence", "Turn fear into sudden action", "Expose prejudice through confrontation"],
    cinematographyTargets: ["Use the city as a network", "Frame encounters as pressure points", "Keep collisions visually direct"],
    editingTargets: ["Cross-cut social tension", "Use coincidence as structure", "Build impact through collision"],
    soundTargets: ["Let dialogue confront and expose", "Use city noise as pressure", "Hold silence after impact"],
    learningGoals: ["Ensemble structure can turn social tension into dramatic collision", "Let coincidence force moral reversal", "Give every stereotype a counter-scene"],
    verificationStatus: "needs_research"
  },
  scenario_groundhog_day_1993: {
    scenarioId: "scenario_groundhog_day_1993",
    title: "Groundhog Day production brief",
    logline: "Design a fantasy romantic comedy where a repeating day turns comic routine into self-knowledge and moral change.",
    genreTargets: ["Fantasy romantic comedy", "Repetition-premise comedy", "Moral-change character story"],
    toneTargets: ["Playful and structured", "Comic under pressure", "Warmly transformational"],
    screenplayTargets: ["Use repetition as character pressure", "Turn routine into transformation", "Let fantasy rules drive growth"],
    cinematographyTargets: ["Make the town a game board", "Repeat spaces with variation", "Frame routine as a reset"],
    editingTargets: ["Build rhythm from variation", "Pay off repeated setups", "Keep resets clear and comic"],
    soundTargets: ["Use cues as ritual", "Make reset sounds readable", "Let repetition become payoff"],
    learningGoals: ["Fantasy rules can drive comedy, structure and character growth", "Repeat scenes with escalating variation", "Let mastery come before sincerity"],
    verificationStatus: "needs_research"
  },
  scenario_the_truman_show_1998: {
    scenarioId: "scenario_the_truman_show_1998",
    title: "The Truman Show production brief",
    logline: "Build a media satire and character drama where artificial normality traps a life performed under watch.",
    genreTargets: ["Media satire", "Character drama", "Staged-reality mystery"],
    toneTargets: ["Bright but controlled", "Uneasy under routine", "Human and suspicious"],
    screenplayTargets: ["Question identity and performance", "Let freedom grow from suspicion", "Make routine reveal control"],
    cinematographyTargets: ["Design the world as a trap", "Use hidden-camera feeling", "Frame normal life as staged"],
    editingTargets: ["Cut between routine and doubt", "Build suspicion through repetition", "Shape revelation as release"],
    soundTargets: ["Keep cheerful surfaces brittle", "Use public sound as pressure", "Let silence expose control"],
    learningGoals: ["Production design can make an entire world feel like a trap", "Hide the cut so the world stays seamless", "Let sponsorship puncture sincerity"],
    verificationStatus: "needs_research"
  },
  scenario_stranger_than_paradise_1984: {
    scenarioId: "scenario_stranger_than_paradise_1984",
    title: "Stranger Than Paradise production brief",
    logline: "Create a minimalist deadpan road and immigrant comedy drama where drift and awkward companionship become movement.",
    genreTargets: ["Minimalist deadpan comedy", "Road drama", "Immigrant character study"],
    toneTargets: ["Dry and alienated", "Awkwardly companionable", "Quietly bored"],
    screenplayTargets: ["Let drift create structure", "Use repetition with tiny shifts", "Keep plot minimal but active"],
    cinematographyTargets: ["Use spare black-and-white language", "Frame distance in plain spaces", "Let emptiness shape mood"],
    editingTargets: ["Let pauses become the rhythm", "Hold anti-dramatic beats", "Make small changes register"],
    soundTargets: ["Use music as distance", "Let silence carry boredom", "Keep voices dry and sparse"],
    learningGoals: ["Minimal plot can still create strong tone and character movement", "Hold each scene in a single take", "Let boredom become deadpan music"],
    verificationStatus: "needs_research"
  },
  scenario_forrest_gump_1994: {
    scenarioId: "scenario_forrest_gump_1994",
    title: "Forrest Gump production brief",
    logline: "Shape a character-led historical life journey where innocence and memory carry one life across public history.",
    genreTargets: ["Historical life journey", "Character-led drama", "Episodic memory story"],
    toneTargets: ["Innocent and reflective", "Warm through change", "Bittersweet across time"],
    screenplayTargets: ["Structure life as episodes", "Cross personal story with larger events", "Let memory guide transitions"],
    cinematographyTargets: ["Track time through visual change", "Keep the character centered", "Make history feel personal"],
    editingTargets: ["Use montage as memory structure", "Bridge time jumps emotionally", "Keep episodes connected"],
    soundTargets: ["Use music as memory engine", "Let narration feel personal", "Carry emotion across eras"],
    learningGoals: ["One character’s life can structure a broad historical panorama", "Composite the hero into archive history", "Let simplicity judge a cynical era"],
    verificationStatus: "needs_research"
  },
  scenario_the_man_who_wasn_t_there_2001: {
    scenarioId: "scenario_the_man_who_wasn_t_there_2001",
    title: "The Man Who Wasn't There production brief",
    logline: "Build a noir crime drama where quiet restraint, moral drift, and fatal choice tighten around an empty life.",
    genreTargets: ["Noir crime drama", "Fatalistic character study", "Blackmail pressure story"],
    toneTargets: ["Quiet and restrained", "Bleakly controlled", "Detached but doomed"],
    screenplayTargets: ["Pressure crime through restraint", "Let fate narrow choices", "Track moral drift quietly"],
    cinematographyTargets: ["Use stark composition", "Frame negative space", "Make emptiness feel active"],
    editingTargets: ["Keep a slow fatalistic rhythm", "Delay consequences calmly", "Let restraint build pressure"],
    soundTargets: ["Use voiceover as distance", "Let silence suggest interior life", "Keep sound sparse and fatal"],
    learningGoals: ["Noir can be built from restraint, emptiness and fatal choice", "Let stillness make the protagonist opaque", "Light smoke and shadow as fate"],
    verificationStatus: "needs_research"
  },
  scenario_searching_for_sugar_man_2012: {
    scenarioId: "scenario_searching_for_sugar_man_2012",
    title: "Searching for Sugar Man production brief",
    logline: "Create an investigative music documentary where research becomes mystery, rediscovery, and public memory.",
    genreTargets: ["Investigative music documentary", "Archive mystery", "Witness-led rediscovery"],
    toneTargets: ["Curious and suspenseful", "Reflective about memory", "Emotionally rediscovering"],
    screenplayTargets: ["Turn research into mystery", "Use witnesses as perspective", "Build artist myth carefully"],
    cinematographyTargets: ["Blend archive and present inquiry", "Frame evidence as discovery", "Let interviews carry memory"],
    editingTargets: ["Reveal through evidence and music", "Shape inquiry as suspense", "Connect testimony into momentum"],
    soundTargets: ["Use songs as evidence", "Let music carry emotion", "Balance interviews with listening"],
    learningGoals: ["Documentary can turn research into suspense and rediscovery", "Withhold the subject until the myth is built", "Let the fans narrate the legend first"],
    verificationStatus: "needs_research"
  },
  scenario_smoke_1995: {
    scenarioId: "scenario_smoke_1995",
    title: "Smoke production brief",
    logline: "Turn everyday neighborhood stories into gentle comedy-drama about grief, lies, and connection.",
    genreTargets: ["Character comedy-drama", "Neighborhood story exchange", "Everyday ensemble drama"],
    toneTargets: ["Warm and observant", "Gently melancholic", "Human and conversational"],
    screenplayTargets: ["Turn routine into encounter", "Reveal grief through small lies", "Use storytelling as structure"],
    cinematographyTargets: ["Make the corner shop a hub", "Frame routine as community", "Let faces carry reveals"],
    editingTargets: ["Keep a conversational rhythm", "Let stories unfold gently", "Hold room for small reactions"],
    soundTargets: ["Let voices create intimacy", "Use street texture lightly", "Keep storytelling emotionally clear"],
    learningGoals: ["Everyday encounters can become dramatic through story exchange", "Let one photograph slow the film down", "Trade stories as acts of care"],
    verificationStatus: "needs_research"
  },
  scenario_the_class_2008: {
    scenarioId: "scenario_the_class_2008",
    title: "The Class production brief",
    logline: "Use one classroom as a social pressure system where language, authority, and identity collide.",
    genreTargets: ["Classroom social drama", "Institutional ensemble drama", "Discussion-led conflict"],
    toneTargets: ["Observational and tense", "Socially noisy", "Grounded and immediate"],
    screenplayTargets: ["Build conflict through discussion", "Let misunderstanding escalate", "Test authority through language"],
    cinematographyTargets: ["Use one room as pressure", "Track ensemble reactions", "Frame group dynamics clearly"],
    editingTargets: ["Cut with debate momentum", "Hold reaction chains", "Let misunderstandings accumulate"],
    soundTargets: ["Layer overlapping dialogue", "Use classroom noise as pressure", "Let voices compete for power"],
    learningGoals: ["A single social space can reveal power, identity and conflict", "Cast the real to sharpen the fiction", "Let classroom debate expose the institution"],
    verificationStatus: "needs_research"
  },
  scenario_requiem_for_a_dream_2000: {
    scenarioId: "scenario_requiem_for_a_dream_2000",
    title: "Requiem for a Dream production brief",
    logline: "Make desire and obsession feel physical as parallel characters push toward psychological collapse.",
    genreTargets: ["Psychological character drama", "Addiction pressure story", "Parallel collapse drama"],
    toneTargets: ["Intense and subjective", "Compulsive", "Escalating toward collapse"],
    screenplayTargets: ["Parallel character pressure", "Turn desire into obsession", "Escalate choices into collapse"],
    cinematographyTargets: ["Make inner states visible", "Use subjective visual rhythm", "Frame bodies under pressure"],
    editingTargets: ["Make editing feel like compulsion", "Use repetition as escalation", "Cut fast when pressure spikes"],
    soundTargets: ["Use music as pressure", "Repeat sounds like urges", "Make compulsion audible"],
    learningGoals: ["Editing and sound can make inner states feel physical", "Repeat montage until craving becomes structure", "Split the screen to isolate intimacy"],
    verificationStatus: "needs_research"
  },
  scenario_the_shining_1980: {
    scenarioId: "scenario_the_shining_1980",
    title: "The Shining production brief",
    logline: "Let space create dread as family pressure and isolation turn an interior world into a threat.",
    genreTargets: ["Psychological horror", "Isolation drama", "Family pressure nightmare"],
    toneTargets: ["Dread-filled", "Cold and uncanny", "Patient before shock"],
    screenplayTargets: ["Tie family pressure to space", "Let routine become warning", "Build threat through isolation"],
    cinematographyTargets: ["Use symmetry as unease", "Frame negative space", "Make interiors feel hostile"],
    editingTargets: ["Build slow dread first", "Delay shocks with patience", "Use repetition as warning"],
    soundTargets: ["Make sound feel uneasy", "Repeat cues as warnings", "Let quiet spaces threaten"],
    learningGoals: ["Horror can be built from space, rhythm and anticipation", "Track the corridors until geography menaces", "Let the family unit be the monster"],
    verificationStatus: "needs_research"
  },
  scenario_the_return_2003: {
    scenarioId: "scenario_the_return_2003",
    title: "The Return production brief",
    logline: "Use a sparse journey to test family bonds through authority, absence, landscape, and silence.",
    genreTargets: ["Austere family drama", "Coming-of-age journey", "Authority and absence story"],
    toneTargets: ["Restrained and mysterious", "Quietly tense", "Emotionally loaded"],
    screenplayTargets: ["Make the journey an emotional test", "Keep authority uncertain", "Let absence shape conflict"],
    cinematographyTargets: ["Use landscape as pressure", "Make water feel charged", "Frame distance in family bonds"],
    editingTargets: ["Keep pacing restrained", "Let silence lengthen tension", "Hold uncertainty between scenes"],
    soundTargets: ["Use silence as family tension", "Let place sound distant", "Keep dialogue minimal"],
    learningGoals: ["Minimal dialogue can make relationships feel mysterious and loaded", "Withhold the father's motive to the end", "Use weather and water as judgment"],
    verificationStatus: "needs_research"
  },
  scenario_kitchen_stories_2003: {
    scenarioId: "scenario_kitchen_stories_2003",
    title: "Kitchen Stories production brief",
    logline: "Let observation, distance, and small rule-breaks turn a controlled domestic experiment into awkward friendship.",
    genreTargets: ["Nordic deadpan comedy-drama", "Domestic social experiment", "Awkward friendship story"],
    toneTargets: ["Dry and restrained", "Observational", "Quietly awkward"],
    screenplayTargets: ["Build comedy from protocol", "Let tiny breaches matter", "Turn routine into friendship"],
    cinematographyTargets: ["Keep controlled domestic distance", "Frame observation as behavior", "Use space for visual restraint"],
    editingTargets: ["Hold dry pauses", "Let small routines repeat", "Time tiny comic shifts"],
    soundTargets: ["Use quiet room sound", "Let silence create tension", "Keep reactions understated"],
    learningGoals: ["Comedy can grow from observation, distance, and small rule-breaks", "Make the observer the one who changes", "Let furniture and placement carry the comedy"],
    verificationStatus: "needs_research"
  },
  scenario_the_celebration_1998: {
    scenarioId: "scenario_the_celebration_1998",
    title: "The Celebration production brief",
    logline: "Turn a contained family ritual into a pressure cooker where truth breaks social order.",
    genreTargets: ["Intense family chamber drama", "Ritual collapse story", "Contained ensemble drama"],
    toneTargets: ["Immediate and volatile", "Socially pressured", "Emotionally raw"],
    screenplayTargets: ["Turn ritual into pressure", "Escalate through speeches", "Make reactions change the room"],
    cinematographyTargets: ["Use handheld immediacy", "Stay close to the gathering", "Let rooms feel unstable"],
    editingTargets: ["Cut through interruptions", "Track social collapse", "Build pressure from reactions"],
    soundTargets: ["Layer overlapping voices", "Use room tension", "Let silence follow truth"],
    learningGoals: ["A social ritual can become a dramatic pressure system", "Let handheld video make scandal intimate", "Stage the revelation as a toast"],
    verificationStatus: "needs_research"
  },
  scenario_the_400_blows_1959: {
    scenarioId: "scenario_the_400_blows_1959",
    title: "The 400 Blows production brief",
    logline: "Make youth, authority, and escape collide as ordinary institutions become emotional confinement.",
    genreTargets: ["Coming-of-age crime drama", "Youth authority conflict", "Escape story"],
    toneTargets: ["Observational and restless", "Tender but pressured", "Institutionally restricted"],
    screenplayTargets: ["Pressure youth with authority", "Let episodes drift toward consequence", "Make escape feel necessary"],
    cinematographyTargets: ["Use everyday spaces as confinement", "Follow street movement", "Keep realism observational"],
    editingTargets: ["Shape episodic drift", "Let consequences accumulate", "Balance routine with escape"],
    soundTargets: ["Use city and school pressure", "Let silence isolate", "Keep ordinary noise restrictive"],
    learningGoals: ["Youth drama can turn ordinary institutions into conflict", "End on a frozen, unanswered face", "Let small lies escalate into exile"],
    verificationStatus: "needs_research"
  },
  scenario_the_straight_story_1999: {
    scenarioId: "scenario_the_straight_story_1999",
    title: "The Straight Story production brief",
    logline: "Use a simple slow journey to carry age, reconciliation, and emotional repair.",
    genreTargets: ["Gentle biographical road drama", "Reconciliation journey", "Slow travel character study"],
    toneTargets: ["Gentle and patient", "Reflective", "Warmly restrained"],
    screenplayTargets: ["Make the journey emotional structure", "Let encounters reveal memory", "Keep repair simple and clear"],
    cinematographyTargets: ["Use landscape as patience", "Frame travel as reflection", "Let distance hold memory"],
    editingTargets: ["Keep calm pacing", "Let quiet encounters breathe", "Build repair gradually"],
    soundTargets: ["Use music as warmth", "Let natural sound support reflection", "Ride engine hum into night silence"],
    learningGoals: ["A small journey can carry large emotional repair", "Travel at the speed of reflection", "Let strangers carry pieces of the confession"],
    verificationStatus: "needs_research"
  },
  scenario_troll_hunter_2010: {
    scenarioId: "scenario_troll_hunter_2010",
    title: "Troll Hunter production brief",
    logline: "Make folklore feel credible by filtering monster mystery through documentary rules and local detail.",
    genreTargets: ["Found-footage fantasy thriller", "Folklore investigation", "Bureaucratic monster mystery"],
    toneTargets: ["Documentary-grounded", "Tense but understated", "Locally comic"],
    screenplayTargets: ["Investigate the monster mystery", "Mix folklore with bureaucracy", "Let rules make fantasy credible"],
    cinematographyTargets: ["Use handheld field footage", "Restrict visibility", "Scale fantasy through glimpses"],
    editingTargets: ["Balance documentary tone and scale", "Reveal threats through investigation", "Keep field tension readable"],
    soundTargets: ["Use natural field sound", "Make creature threat audible", "Keep comic understatement"],
    learningGoals: ["Fantasy can feel credible through documentary rules and local detail", "Play bureaucracy against the monstrous", "Let found footage set the rules of proof"],
    verificationStatus: "needs_research"
  },
  scenario_alamar_2009: {
    scenarioId: "scenario_alamar_2009",
    title: "Alamar production brief",
    logline: "Shape an observational documentary-drama where parent-child care and the natural world create temporary belonging.",
    genreTargets: ["Observational documentary-drama", "Parent-child intimacy", "Nature-rooted character study"],
    toneTargets: ["Gentle and lived-in", "Tenderly observant", "Temporary but warm"],
    screenplayTargets: ["Let daily work reveal care", "Build belonging through routine", "Keep separation quietly present"],
    cinematographyTargets: ["Make sea and land emotional", "Observe work without forcing drama", "Hold intimate everyday moments"],
    editingTargets: ["Keep a gentle rhythm", "Let lived-in moments breathe", "Move through care and routine"],
    soundTargets: ["Use natural sound as presence", "Let water and wind hold memory", "Keep quiet moments open"],
    learningGoals: ["Observation can make ordinary care feel cinematic", "Let father and son teach without plot", "Trust water, light and routine as story"],
    verificationStatus: "needs_research"
  },
  scenario_hugo_2011: {
    scenarioId: "scenario_hugo_2011",
    title: "Hugo production brief",
    logline: "Build a family fantasy mystery where a child follows machines, spaces, and clues into hidden history.",
    genreTargets: ["Adventure family fantasy", "Child-perspective mystery", "Discovery story"],
    toneTargets: ["Curious and wondrous", "Mechanical but magical", "Warmly mysterious"],
    screenplayTargets: ["Turn objects into mystery clues", "Reveal history through spaces", "Let curiosity drive discovery"],
    cinematographyTargets: ["Make the station a magical world", "Use machines as visual wonder", "Frame hidden spaces as invitations"],
    editingTargets: ["Move with curiosity", "Build reveal structure clearly", "Balance motion with discovery"],
    soundTargets: ["Use clocks as story texture", "Let machines carry memory", "Make quiet discoveries feel intimate"],
    learningGoals: ["Production design can turn film history into playable mystery", "Make the machine a metaphor for purpose", "Restage early cinema as living wonder"],
    verificationStatus: "needs_research"
  },
  scenario_the_hunt_2012: {
    scenarioId: "scenario_the_hunt_2012",
    title: "The Hunt production brief",
    logline: "Stage a social character drama where accusation breaks trust and turns ordinary community life into moral pressure.",
    genreTargets: ["Social character drama", "Community collapse story", "Accusation-driven drama"],
    toneTargets: ["Warm community turning watchful", "Civil on the surface, accusatory beneath", "Quietly escalating"],
    screenplayTargets: ["Show trust collapsing through reactions", "Let ordinary life become pressure", "Escalate through exclusion"],
    cinematographyTargets: ["Use restrained realism", "Read the room across glances", "Frame community space as judgment"],
    editingTargets: ["Build through looks and silences", "Let exclusion accumulate", "Hold reactions after suspicion"],
    soundTargets: ["Use social sound as pressure", "Let absence create isolation", "Keep accusations emotionally sharp"],
    learningGoals: ["Drama can build suspense through social trust breaking down", "Let a child's half-lie become communal truth", "Stage friendship as the site of violence"],
    verificationStatus: "needs_research"
  },
  scenario_breathless_1960: {
    scenarioId: "scenario_breathless_1960",
    title: "Breathless production brief",
    logline: "Create a crime drama where fugitives, identity, and casual rebellion move with restless modern energy.",
    genreTargets: ["Restless crime drama", "Fugitive character story", "Modern urban rebellion"],
    toneTargets: ["Casual and defiant", "Restless and cool", "Romantic but unstable"],
    screenplayTargets: ["Let identity stay in motion", "Use conversation as drift", "Keep rebellion casual and risky"],
    cinematographyTargets: ["Use loose urban movement", "Make street life the style", "Keep the camera feeling restless"],
    editingTargets: ["Make editing feel restless", "Use jumpy rhythm", "Let scenes drift conversationally"],
    soundTargets: ["Mix music with city sound", "Use pauses as attitude", "Let street noise keep momentum"],
    learningGoals: ["Editing and camera style can become a film’s personality", "Jump-cut to make crime feel casual", "Let the couple improvise toward betrayal"],
    verificationStatus: "needs_research"
  },
  scenario_bombon_el_perro_2004: {
    scenarioId: "scenario_bombon_el_perro_2004",
    title: "Bombón: El Perro production brief",
    logline: "Shape a gentle character drama where loneliness, dignity, and unexpected companionship open a small road of possibility.",
    genreTargets: ["Gentle character drama", "Companionship journey", "Small-opportunity road story"],
    toneTargets: ["Warm and restrained", "Quietly comic", "Patient and humane"],
    screenplayTargets: ["Use companionship as character movement", "Let dignity guide choices", "Make small opportunities matter"],
    cinematographyTargets: ["Use sparse landscape patiently", "Observe character without pressure", "Frame the road as possibility"],
    editingTargets: ["Keep quiet comic timing", "Let restraint carry feeling", "Move patiently between encounters"],
    soundTargets: ["Use natural sound as warmth", "Let silence feel companionable", "Keep the world gently present"],
    learningGoals: ["A simple relationship can carry a whole character journey", "Let the dog restore a man's standing", "Underplay hope in a flat landscape"],
    verificationStatus: "needs_research"
  },
  scenario_trainspotting_1996: {
    scenarioId: "scenario_trainspotting_1996",
    title: "Trainspotting production brief",
    logline: "Drive a kinetic crime character drama where addiction, friendship, and self-destruction make inner chaos feel physical.",
    genreTargets: ["Kinetic crime drama", "Addiction character study", "Friendship under pressure"],
    toneTargets: ["Subjective and chaotic", "Darkly comic", "Self-destructive"],
    screenplayTargets: ["Tie friendship to damage", "Make choices feel compulsive", "Let voice expose denial"],
    cinematographyTargets: ["Stylize urban spaces", "Push physical extremes", "Make bodies feel trapped"],
    editingTargets: ["Keep a fast rhythm", "Use montage pressure", "Let voice drive momentum"],
    soundTargets: ["Use music as identity", "Accelerate with sound", "Let noise feel social"],
    learningGoals: ["Make style feel like inner chaos.", "Narrate addiction with seductive energy", "Cut euphoria against consequence"],
    verificationStatus: "needs_research"
  },
  scenario_the_motorcycle_diaries_2004: {
    scenarioId: "scenario_the_motorcycle_diaries_2004",
    title: "The Motorcycle Diaries production brief",
    logline: "Shape a biographical road adventure where travel, friendship, and political awakening turn movement into transformation.",
    genreTargets: ["Biographical road drama", "Adventure friendship story", "Political awakening journey"],
    toneTargets: ["Reflective and open", "Curious and humane", "Gradually awakened"],
    screenplayTargets: ["Build through encounters", "Let friendship test perspective", "Turn travel into change"],
    cinematographyTargets: ["Use geography as discovery", "Frame landscapes morally", "Let distance reshape viewpoint"],
    editingTargets: ["Keep episodic movement", "Balance travel and reflection", "Let encounters accumulate"],
    soundTargets: ["Use music as distance", "Let ambience carry memory", "Mark change through sound"],
    learningGoals: ["Turn travel into transformation.", "Let the landscapes radicalize the traveler", "Shift register as awareness grows"],
    verificationStatus: "needs_research"
  },
  scenario_mean_streets_1973: {
    scenarioId: "scenario_mean_streets_1973",
    title: "Mean Streets production brief",
    logline: "Build a street-level crime drama where loyalty, guilt, and local pressure turn the neighborhood into a moral trap.",
    genreTargets: ["Street-level crime drama", "Loyalty conflict story", "Neighborhood character study"],
    toneTargets: ["Restless and pressured", "Guilty and volatile", "Locally trapped"],
    screenplayTargets: ["Use debts as pressure", "Let hangouts create tension", "Make loyalty costly"],
    cinematographyTargets: ["Stay close to bodies", "Use restless observation", "Make streets feel binding"],
    editingTargets: ["Build tension through hangouts", "Let violence interrupt routine", "Keep pressure local"],
    soundTargets: ["Use music as energy", "Layer street sound", "Let voices crowd choices"],
    learningGoals: ["Use the neighborhood as moral pressure.", "Score penance to jukebox rock", "Let loyalty be the trap"],
    verificationStatus: "needs_research"
  },
  scenario_clockers_1995: {
    scenarioId: "scenario_clockers_1995",
    title: "Clockers production brief",
    logline: "Stage an urban crime mystery where street economy, suspicion, and institutional pressure reveal a social system.",
    genreTargets: ["Urban crime mystery", "Social pressure drama", "Street economy investigation"],
    toneTargets: ["Suspicious and pressured", "Public and exposed", "Morally trapped"],
    screenplayTargets: ["Trap young characters morally", "Mix clues with social observation", "Let institutions press choices"],
    cinematographyTargets: ["Use public space as danger", "Frame surveillance in the open", "Show community pressure"],
    editingTargets: ["Blend investigation and observation", "Track suspicion clearly", "Let pressure accumulate"],
    soundTargets: ["Layer streets and police", "Use community sound as pressure", "Let public noise threaten"],
    learningGoals: ["Let investigation expose a system.", "Circle one shooting from every side", "Make the corner a stage under surveillance"],
    verificationStatus: "needs_research"
  },
  scenario_rumble_fish_1983: {
    scenarioId: "scenario_rumble_fish_1983",
    title: "Rumble Fish production brief",
    logline: "Create a stylized youth crime drama where myth, brotherhood, and lost identity make conflict feel symbolic.",
    genreTargets: ["Stylized youth crime drama", "Brotherhood myth story", "Lost-identity character drama"],
    toneTargets: ["Dreamlike and alienated", "Mythic and wounded", "Emotionally dislocated"],
    screenplayTargets: ["Make conflict symbolic", "Tie brotherhood to identity", "Let youth drift toward myth"],
    cinematographyTargets: ["Use high contrast", "Build a dreamlike street world", "Frame conflict as symbol"],
    editingTargets: ["Keep rhythm fragmented", "Let emotion feel displaced", "Move like memory"],
    soundTargets: ["Use music as mood", "Let sound suggest memory", "Make alienation audible"],
    learningGoals: ["Make youth conflict feel mythic.", "Shoot the present as memory in monochrome", "Reserve color for what freedom looks like"],
    verificationStatus: "needs_research"
  },
  scenario_in_the_house_2012: {
    scenarioId: "scenario_in_the_house_2012",
    title: "In the House production brief",
    logline: "Build a literary mystery-thriller where writing, voyeurism, and manipulation turn domestic life into suspense.",
    genreTargets: ["Literary mystery thriller", "Domestic observation drama", "Manipulation character study"],
    toneTargets: ["Intellectual and tense", "Tempting and uneasy", "Quietly suspicious"],
    screenplayTargets: ["Use story-within-story structure", "Make narration change reality", "Shift perspective to control information"],
    cinematographyTargets: ["Turn home into temptation", "Frame watching as pressure", "Make domestic space feel observed"],
    editingTargets: ["Control reveals carefully", "Shift between layers clearly", "Let perspective changes create suspense"],
    soundTargets: ["Make dialogue intellectual tension", "Let narration unsettle reality", "Use quiet rooms as pressure"],
    learningGoals: ["Writing can become suspense when narration changes reality", "Blur the line between draft and event", "Make the reader complicit in the intrusion"],
    verificationStatus: "needs_research"
  },
  scenario_amelie_2001: {
    scenarioId: "scenario_amelie_2001",
    title: "Amélie production brief",
    logline: "Create a whimsical romantic comedy where loneliness, imagination, and small interventions make kindness feel magical.",
    genreTargets: ["Whimsical romantic comedy", "Urban fairy-tale romance", "Imagination-led character story"],
    toneTargets: ["Playful and tender", "Lonely but hopeful", "Wonderfully heightened"],
    screenplayTargets: ["Build playful cause and effect", "Turn small kindness into action", "Let imagination map desire"],
    cinematographyTargets: ["Heighten the city world", "Use detail as emotion", "Make places feel like a private map"],
    editingTargets: ["Cut quick visual details", "Time comedy precisely", "Link small actions with rhythm"],
    soundTargets: ["Use music as wonder", "Give private feelings rhythm", "Let sound support whimsy"],
    learningGoals: ["Stylized detail can turn everyday kindness into cinematic magic", "Saturate color until the city smiles", "Catalogue characters by their tiny pleasures"],
    verificationStatus: "needs_research"
  },
  scenario_taxidermia_2006: {
    scenarioId: "scenario_taxidermia_2006",
    title: "Taxidermia production brief",
    logline: "Shape a grotesque black comedy-horror where bodies, inheritance, and appetite fuse family history into one system.",
    genreTargets: ["Grotesque black comedy horror", "Body-focused family saga", "Surreal generational nightmare"],
    toneTargets: ["Grotesque and absurd", "Physically uncomfortable", "Darkly comic"],
    screenplayTargets: ["Use episodic generations", "Tie appetite to inheritance", "Make bodies carry family history"],
    cinematographyTargets: ["Heighten grotesque details", "Make bodies unavoidable", "Build a surreal visual world"],
    editingTargets: ["Use shocking rhythm", "Bridge generations boldly", "Let surreal transitions disturb"],
    soundTargets: ["Make sound physically uncomfortable", "Use absurdity as pressure", "Let bodies shape the soundscape"],
    learningGoals: ["Grotesque style can expose family, body, and history as one system", "Escalate body imagery across generations", "Preserve history as literal flesh"],
    verificationStatus: "needs_research"
  },
  scenario_a_somewhat_gentle_man_2010: {
    scenarioId: "scenario_a_somewhat_gentle_man_2010",
    title: "A Somewhat Gentle Man production brief",
    logline: "Stage a Nordic deadpan crime comedy-drama where an ex-criminal meets routine, violence, and awkward kindness.",
    genreTargets: ["Nordic deadpan crime comedy", "Ex-criminal re-entry drama", "Awkward redemption story"],
    toneTargets: ["Grubby deadpan with warmth beneath", "Awkwardly kind", "Quietly violent"],
    screenplayTargets: ["Test re-entry through routine", "Let small choices matter", "Mix violence with ordinary life"],
    cinematographyTargets: ["Use cold everyday spaces", "Frame routine as pressure", "Keep compositions understated"],
    editingTargets: ["Hold dry timing", "Escalate without fuss", "Let awkward pauses land"],
    soundTargets: ["Use silence as comedy", "Keep delivery flat", "Let quiet reactions carry tension"],
    learningGoals: ["Crime comedy can work through restraint, awkwardness, and small choices", "Let flat delivery defuse the crime cliches", "Give redemption modest, grubby stakes"],
    verificationStatus: "needs_research"
  },
  scenario_walle_2008: {
    scenarioId: "scenario_walle_2008",
    title: "WALL·E production brief",
    logline: "Build an animated sci-fi adventure-romance where loneliness, care, and ruined environments become visual character story.",
    genreTargets: ["Animated sci-fi adventure", "Robot romance", "Environmental discovery story"],
    toneTargets: ["Lonely and tender", "Curious and hopeful", "Comic but sincere"],
    screenplayTargets: ["Tell story with minimal dialogue", "Make care the central action", "Use discovery to reveal emotion"],
    cinematographyTargets: ["Design worlds through objects", "Show machines and waste clearly", "Frame scale through loneliness"],
    editingTargets: ["Build physical comedy", "Cut around discovery", "Let gestures carry emotion"],
    soundTargets: ["Make machines feel alive", "Use sound as character voice", "Turn movement into feeling"],
    learningGoals: ["Animation can build character through movement, objects, and sound", "Hold dialogue back for a full act", "Make trash a museum of humanity"],
    verificationStatus: "needs_research"
  },
  scenario_antonia_s_line_1995: {
    scenarioId: "scenario_antonia_s_line_1995",
    title: "Antonia's Line production brief",
    logline: "Turn family history into a warm community story about women, independence, and change across generations.",
    genreTargets: ["Generational comedy-drama", "Family and community ensemble", "Village life social story"],
    toneTargets: ["Warm and humane", "Memory-shaped", "Socially changing"],
    screenplayTargets: ["Follow women across generations", "Build family as community", "Turn independence into action"],
    cinematographyTargets: ["Make village life an ecosystem", "Frame gatherings as belonging", "Use time passing visibly"],
    editingTargets: ["Keep a warm rhythm", "Move clearly across time", "Let ensemble stories accumulate"],
    soundTargets: ["Use voice as family history", "Let community sound feel alive", "Keep storytelling intimate"],
    learningGoals: ["Ensemble drama can turn family history into community myth", "Chronicle decades in fable rhythm", "Let matriarchy rewrite the village rules"],
    verificationStatus: "needs_research"
  },
  scenario_noi_the_albino_2003: {
    scenarioId: "scenario_noi_the_albino_2003",
    title: "Noi the Albino production brief",
    logline: "Make teenage alienation visible through deadpan stillness, remote landscape, and escape fantasy.",
    genreTargets: ["Nordic deadpan coming-of-age", "Comedy-drama of isolation", "Escape fantasy character story"],
    toneTargets: ["Awkwardly still", "Dry and melancholic", "Quietly rebellious"],
    screenplayTargets: ["Pressure boredom into fantasy", "Let small rebellions matter", "Keep alienation understated"],
    cinematographyTargets: ["Make landscape show isolation", "Use remote space as confinement", "Frame stillness around the character"],
    editingTargets: ["Hold dry timing", "Let pauses become mood", "Keep rebellion small and clear"],
    soundTargets: ["Use silence as mood", "Let weather create pressure", "Keep sparse sound lonely"],
    learningGoals: ["Place can make teenage alienation visible", "Trap ambition under snow and routine", "Keep the escape fantasy just offshore"],
    verificationStatus: "needs_research"
  },
  scenario_the_impossible_2012: {
    scenarioId: "scenario_the_impossible_2012",
    title: "The Impossible production brief",
    logline: "Keep disaster scale tied to human stakes as separation, shock, and endurance drive survival suspense.",
    genreTargets: ["Survival disaster drama", "Family separation thriller", "Endurance character story"],
    toneTargets: ["Immediate and frightening", "Physically vulnerable", "Emotionally urgent"],
    screenplayTargets: ["Keep family stakes central", "Restrict viewpoint during danger", "Turn uncertainty into suspense"],
    cinematographyTargets: ["Show disaster as bodily pressure", "Stay close to immediate danger", "Frame recovery as fragile"],
    editingTargets: ["Cut around shock and confusion", "Build suspense through uncertainty", "Balance chaos with recovery"],
    soundTargets: ["Use sound as chaos", "Make impact feel physical", "Let vulnerability stay audible"],
    learningGoals: ["Disaster drama works when scale stays tied to human stakes", "Choreograph chaos around family sightlines", "Let injury detail keep spectacle human"],
    verificationStatus: "needs_research"
  },
  scenario_taste_of_cherry_1997: {
    scenarioId: "scenario_taste_of_cherry_1997",
    title: "Taste of Cherry production brief",
    logline: "Use conversation, distance, and repetition to create deep tension from minimal action.",
    genreTargets: ["Minimalist character drama", "Existential conversation story", "Landscape chamber drama"],
    toneTargets: ["Restrained and searching", "Morally open", "Quietly tense"],
    screenplayTargets: ["Center existential choice", "Use conversation as action", "Let distance shape meaning"],
    cinematographyTargets: ["Use car and landscape as chamber", "Hold long observations", "Keep visual restraint"],
    editingTargets: ["Use pauses as moral pressure", "Build rhythm through repetition", "Let scenes breathe"],
    soundTargets: ["Let silence create moral space", "Use ambient sound carefully", "Keep speech exposed"],
    learningGoals: ["Minimal action can create deep dramatic tension through conversation", "Loop the same roads as moral repetition", "Let each passenger argue for life"],
    verificationStatus: "needs_research"
  },
  scenario_land_of_mine_2015: {
    scenarioId: "scenario_land_of_mine_2015",
    title: "Land of Mine production brief",
    logline: "Build war-drama tension through aftermath, responsibility, procedure, and fragile empathy under danger.",
    genreTargets: ["Historical war drama", "Aftermath survival story", "Moral responsibility drama"],
    toneTargets: ["Taut discipline over dread", "Physically vulnerable", "Fragilely empathetic"],
    screenplayTargets: ["Focus on guilt and duty", "Make survival procedural", "Let empathy stay fragile"],
    cinematographyTargets: ["Use dangerous landscape as moral test", "Frame bodies as vulnerable", "Keep realism restrained"],
    editingTargets: ["Build suspense through procedure", "Hold waiting and risk", "Let danger arrive clearly"],
    soundTargets: ["Use sand and breath as suspense", "Make danger sound close", "Keep quiet moments tense"],
    learningGoals: ["War drama can focus on aftermath, responsibility and fragile empathy", "Count each defusal as moral arithmetic", "Make the captor's conscience the arc"],
    verificationStatus: "needs_research"
  },
  scenario_revanche_2008: {
    scenarioId: "scenario_revanche_2008",
    title: "Revanche production brief",
    logline: "Let revenge unfold through guilt, restraint, and moral hesitation.",
    genreTargets: ["Crime romance thriller", "Revenge drama", "Moral suspense story"],
    toneTargets: ["Restrained and tense", "Guilt-driven", "Morally uncertain"],
    screenplayTargets: ["Cross-cut hidden consequences", "Delay revenge decisions", "Let guilt pressure choices"],
    cinematographyTargets: ["Contrast rural and urban spaces", "Frame distance as pressure", "Use quiet settings for tension"],
    editingTargets: ["Delay emotional release", "Build suspense through restraint", "Let consequences surface slowly"],
    soundTargets: ["Use silence as inner pressure", "Keep tension understated", "Let quiet moments unsettle"],
    learningGoals: ["Revenge drama can work through restraint, delay and moral ambiguity", "Let two households converge by accident", "Hide the crime inside pastoral quiet"],
    verificationStatus: "needs_research"
  },
  scenario_paris_texas_1984: {
    scenarioId: "scenario_paris_texas_1984",
    title: "Paris, Texas production brief",
    logline: "Use landscape as missing memory in a quiet road drama about absence and family connection.",
    genreTargets: ["Road character drama", "Broken-family story", "Memory journey"],
    toneTargets: ["Lonely and quiet", "Searching", "Emotionally withheld"],
    screenplayTargets: ["Reveal history through encounters", "Let absence drive connection", "Use pauses as discovery"],
    cinematographyTargets: ["Use landscape as emptiness", "Frame distance between people", "Observe movement quietly"],
    editingTargets: ["Let revelations arrive slowly", "Hold pauses between encounters", "Keep the journey patient"],
    soundTargets: ["Use music as loneliness", "Let silence carry memory", "Keep ambient space open"],
    learningGoals: ["Landscape and silence can carry a character’s missing history", "Reunite through glass and one-way speech", "Let color code loss and longing"],
    verificationStatus: "needs_research"
  },
  scenario_being_john_malkovich_1999: {
    scenarioId: "scenario_being_john_malkovich_1999",
    title: "Being John Malkovich production brief",
    logline: "Treat absurd rules as practical reality in a surreal comedy about identity and desire.",
    genreTargets: ["Surreal comedy", "Fantasy drama", "Identity farce"],
    toneTargets: ["Deadpan and strange", "Awkwardly intellectual", "Absurd but practical"],
    screenplayTargets: ["Play the impossible premise seriously", "Make desire distort identity", "Set clear portal rules"],
    cinematographyTargets: ["Use strange spaces as worldbuilding", "Frame cramped absurdity plainly", "Make the portal feel practical"],
    editingTargets: ["Balance deadpan reactions and escalation", "Cut for awkward timing", "Let absurdity build logically"],
    soundTargets: ["Use dialogue as awkward comedy", "Keep reactions dry", "Let ordinary sounds ground fantasy"],
    learningGoals: ["Fantasy comedy works when absurd rules are treated as practical reality", "Escalate the premise past its own rules", "Let desire hijack identity"],
    verificationStatus: "needs_research"
  },
  scenario_45_years_2015: {
    scenarioId: "scenario_45_years_2015",
    title: "45 Years production brief",
    logline: "Make small discoveries destabilize a life in an intimate marriage drama.",
    genreTargets: ["Intimate marriage drama", "Late-life uncertainty story", "Domestic emotional crisis"],
    toneTargets: ["Restrained and intimate", "Uneasy", "Quietly devastating"],
    screenplayTargets: ["Let memory disturb routine", "Turn jealousy into uncertainty", "Make small shifts decisive"],
    cinematographyTargets: ["Hold reactions past the point of comfort", "Use domestic space as pressure", "Frame restraint before rupture"],
    editingTargets: ["Escalate through pauses", "Hold withheld feelings", "Track looks as story turns"],
    soundTargets: ["Use silence as relationship pressure", "Let room tone hold tension", "Keep speech exposed"],
    learningGoals: ["Small discoveries can transform an entire relationship drama", "Let the past arrive as an object", "Frame distance growing inside routine"],
    verificationStatus: "needs_research"
  },
  scenario_blue_jasmine_2013: {
    scenarioId: "scenario_blue_jasmine_2013",
    title: "Blue Jasmine production brief",
    logline: "Let dialogue reveal status and panic as a social identity collapses.",
    genreTargets: ["Social character comedy-drama", "Class-collapse drama", "Identity performance story"],
    toneTargets: ["Brittle and comic", "Anxious", "Socially exposed"],
    screenplayTargets: ["Fracture present and past", "Make denial active", "Use status as conflict"],
    cinematographyTargets: ["Contrast social worlds", "Frame performance against reality", "Make spaces expose class pressure"],
    editingTargets: ["Track emotional unravelling", "Cut memory against collapse", "Shape performance rhythm"],
    soundTargets: ["Use dialogue as status", "Let panic break composure", "Make self-deception audible"],
    learningGoals: ["Character drama can expose collapse through voice, memory and social contrast", "Intercut the fall with the gilded before", "Let self-narration outrun reality"],
    verificationStatus: "needs_research"
  },
  scenario_rush_2013: {
    scenarioId: "scenario_rush_2013",
    title: "Rush production brief",
    logline: "Turn a sports rivalry into a character engine about ambition, risk, and pressure.",
    genreTargets: ["Biographical sports drama", "Rivalry character drama", "Period competition story"],
    toneTargets: ["Driven and competitive", "Risk-aware", "Emotionally pressurized"],
    screenplayTargets: ["Contrast two personalities", "Make ambition test identity", "Turn rivalry into structure"],
    cinematographyTargets: ["Show speed as pressure", "Build a period racing world", "Frame competition as character"],
    editingTargets: ["Shape race rhythm clearly", "Cross-cut emotion and action", "Build pressure through pace"],
    soundTargets: ["Use machines as tension", "Make breath audible", "Let pressure build in sound"],
    learningGoals: ["Turn rivalry into character structure", "Use risk to reveal ambition", "Let opposing temperaments define craft"],
    verificationStatus: "needs_research"
  },
  scenario_her_2013: {
    scenarioId: "scenario_her_2013",
    title: "Her production brief",
    logline: "Make a speculative romance where technology becomes the space for loneliness and intimacy.",
    genreTargets: ["Speculative romance drama", "Near-future character study", "Intimate technology story"],
    toneTargets: ["Tender and lonely", "Softly futuristic", "Interior and reflective"],
    screenplayTargets: ["Center intimacy without presence", "Make technology emotional space", "Let loneliness shape connection"],
    cinematographyTargets: ["Design the future emotionally", "Use soft spaces for intimacy", "Frame solitude gently"],
    editingTargets: ["Keep pacing soft", "Follow interior rhythm", "Let quiet moments breathe"],
    soundTargets: ["Use voice as intimacy", "Make interfaces feel personal", "Let music hold emotion"],
    learningGoals: ["Make technology feel like emotional space", "Use voice to build intimacy", "Design a near future that feels soft and plausible"],
    verificationStatus: "needs_research"
  },
  scenario_the_lobster_2015: {
    scenarioId: "scenario_the_lobster_2015",
    title: "The Lobster production brief",
    logline: "Treat absurd social rules as normal to make romance, loneliness, and coercion feel threatening.",
    genreTargets: ["Deadpan speculative romance", "Absurdist thriller", "Social-rule drama"],
    toneTargets: ["Deadpan and restrained", "Coercive under calm", "Comic but menacing"],
    screenplayTargets: ["Treat absurd rules as normal", "Make loneliness procedural", "Let coercion define choices"],
    cinematographyTargets: ["Use institutional spaces as pressure", "Frame rules plainly", "Keep compositions controlled"],
    editingTargets: ["Hold a dry rhythm", "Use restraint before threat", "Let sudden danger interrupt calm"],
    soundTargets: ["Keep dialogue flat", "Use silence as menace", "Let stillness support comedy"],
    learningGoals: ["Treat absurd rules as normal", "Let restraint sharpen comic menace", "Flatten performance to expose the system"],
    verificationStatus: "needs_research"
  },
  scenario_4_months_3_weeks_and_2_days_2007: {
    scenarioId: "scenario_4_months_3_weeks_and_2_days_2007",
    title: "4 Months, 3 Weeks and 2 Days production brief",
    logline: "Build austere real-time suspense through friendship, moral pressure, waiting, and constraint.",
    genreTargets: ["Austere social realist drama", "Real-time tension story", "Friendship under pressure drama"],
    toneTargets: ["Urgent and restrained", "Grim, clenched and unsentimental", "Anxious without relief"],
    screenplayTargets: ["Make ordinary rooms dangerous", "Pressure friendship through choices", "Build tension through waiting"],
    cinematographyTargets: ["Use long takes", "Restrict the viewpoint", "Turn rooms into danger zones"],
    editingTargets: ["Let duration create suspense", "Hold negotiation in real time", "Withhold relief after choices"],
    soundTargets: ["Use ambient silence", "Keep practical sound exposed", "Let anxiety sit in quiet"],
    learningGoals: ["Build suspense through waiting", "Use constraint to withhold relief", "Put the camera in real time with the crisis"],
    verificationStatus: "needs_research"
  },
  scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014: {
    scenarioId: "scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014",
    title: "A Pigeon Sat on a Branch Reflecting on Existence production brief",
    logline: "Use fixed comic tableaux to turn human loneliness, repetition, and anti-climax into philosophy.",
    genreTargets: ["Absurdist tableau comedy-drama", "Existential deadpan", "Sketch-like human comedy"],
    toneTargets: ["Flatly absurd", "Melancholic and repetitive", "Deadpan philosophical"],
    screenplayTargets: ["Repeat human loneliness", "Build scenes as comic paintings", "Let anti-climax carry meaning"],
    cinematographyTargets: ["Use static scenes", "Construct pale spaces", "Block figures precisely"],
    editingTargets: ["Keep sketch-like rhythm", "Hold fixed frames", "Let anti-climax land"],
    soundTargets: ["Keep dialogue flat", "Use sound as absurdity", "Let silence expose repetition"],
    learningGoals: ["Use fixed frames as comic philosophy", "Turn repetition into existential comedy", "Stage each tableau as a complete world"],
    verificationStatus: "needs_research"
  },
  scenario_boyhood_2014: {
    scenarioId: "scenario_boyhood_2014",
    title: "Boyhood production brief",
    logline: "Let ordinary family life become a long-form coming-of-age drama about time, change, and memory.",
    genreTargets: ["Long-form coming-of-age drama", "Family life chronicle", "Everyday memory story"],
    toneTargets: ["Gentle and observant", "Accumulated over time", "Ordinary but moving"],
    screenplayTargets: ["Let life stages shape structure", "Favor ordinary change over plot", "Track family through time"],
    cinematographyTargets: ["Use everyday spaces as memory markers", "Frame growth through routine", "Keep places emotionally specific"],
    editingTargets: ["Use gentle ellipses", "Accumulate small moments", "Let time pass cleanly"],
    soundTargets: ["Use music as period and mood", "Let sound suggest growth", "Keep family spaces lived-in"],
    learningGoals: ["Let time become dramatic structure", "Build meaning from accumulated moments", "Let the cast age instead of the makeup"],
    verificationStatus: "needs_research"
  },
  scenario_nightcrawler_2014: {
    scenarioId: "scenario_nightcrawler_2014",
    title: "Nightcrawler production brief",
    logline: "Make ambition drive an urban crime thriller about media ethics, predatory watching, and danger.",
    genreTargets: ["Urban crime thriller", "Media ethics character study", "Night-city suspense story"],
    toneTargets: ["Predatory and tense", "Neon and threatening", "Morally hungry"],
    screenplayTargets: ["Make ambition drive the thriller", "Turn footage into leverage", "Escalate through deals and danger"],
    cinematographyTargets: ["Make the protagonist hunter and camera", "Use night city as market and threat", "Frame observation as appetite"],
    editingTargets: ["Build tension through footage", "Cut deals against danger", "Escalate pressure clearly"],
    soundTargets: ["Use police scanners as pressure", "Layer traffic and news sound", "Make night movement urgent"],
    learningGoals: ["Make ambition drive the thriller", "Turn visual appetite into suspense", "Make the audience complicit in the footage"],
    verificationStatus: "needs_research"
  },
  scenario_nebraska_2013: {
    scenarioId: "scenario_nebraska_2013",
    title: "Nebraska production brief",
    logline: "Use a modest road story to reveal aging, dignity, family history, and small-town memory.",
    genreTargets: ["Restrained road drama", "Family confrontation story", "Small-town memory drama"],
    toneTargets: ["Dry and understated", "Melancholic but humane", "Plainspoken"],
    screenplayTargets: ["Use the road to reveal family history", "Make aging and dignity central", "Let the journey force confrontation"],
    cinematographyTargets: ["Use stark landscape", "Frame plain social spaces", "Make towns hold memory"],
    editingTargets: ["Hold dry pauses", "Understate emotional reveals", "Let encounters gather history"],
    soundTargets: ["Use quiet room tone", "Let travel sound carry melancholy", "Keep conversations exposed"],
    learningGoals: ["Use the road to reveal family history", "Find dignity in modest drama", "Shoot the plains as faded memory"],
    verificationStatus: "needs_research"
  },
  scenario_detachment_2011: {
    scenarioId: "scenario_detachment_2011",
    title: "Detachment production brief",
    logline: "Show a school system through one exhausted observer facing burnout, empathy, and institutional failure.",
    genreTargets: ["School social drama", "Burnout character study", "Institutional failure story"],
    toneTargets: ["Worn down and intense", "Empathetic under pressure", "Reflective and troubled"],
    screenplayTargets: ["Make classrooms emotional battlefields", "Fragment lives around one teacher", "Show a system through one observer"],
    cinematographyTargets: ["Frame school spaces as pressure", "Observe exhaustion closely", "Contrast public roles with private strain"],
    editingTargets: ["Use intense performance rhythm", "Break pressure with reflective pauses", "Connect fragmented lives clearly"],
    soundTargets: ["Use voice as pressure", "Let silence expose burnout", "Layer school noise as stress"],
    learningGoals: ["Show a system through one exhausted observer", "Turn empathy into social drama", "Let temporary bonds expose permanent neglect"],
    verificationStatus: "needs_research"
  },
  scenario_homesick_2015: {
    scenarioId: "scenario_homesick_2015",
    title: "Homesick production brief",
    logline: "Build intimate drama tension from closeness, absence, taboo, and confused emotional boundaries.",
    genreTargets: ["Intimate family drama", "Identity and need story", "Boundary-confusion drama"],
    toneTargets: ["Restrained and uneasy", "Emotionally exposed", "Close but unstable"],
    screenplayTargets: ["Build tension from closeness and boundaries", "Let taboo emerge through need", "Escalate through discomfort and desire"],
    cinematographyTargets: ["Use private spaces as unstable intimacy", "Observe bodies and distance", "Keep closeness visually tense"],
    editingTargets: ["Escalate discomfort slowly", "Hold moments of uncertainty", "Let absence shape rhythm"],
    soundTargets: ["Use silence as unease", "Keep domestic sounds small", "Let quiet suggest boundaries"],
    learningGoals: ["Build tension from closeness and boundaries", "Make absence and need dramatic", "Keep the taboo tension unresolved"],
    verificationStatus: "needs_research"
  },
  scenario_tangerines_2013: {
    scenarioId: "scenario_tangerines_2013",
    title: "Tangerines production brief",
    logline: "Use containment, shelter, and reluctant care to make wartime enemies feel fragile and human.",
    genreTargets: ["Intimate war drama", "Contained moral conflict", "Enemies-under-shelter story"],
    toneTargets: ["Restrained and humane", "Quietly threatened", "Fragile under pressure"],
    screenplayTargets: ["Make shelter a moral test", "Build tension through proximity", "Use reluctant care as change"],
    cinematographyTargets: ["Use house and orchard as arena", "Observe threat with restraint", "Frame enemies in shared space"],
    editingTargets: ["Let the lulls between shellings stretch", "Hold proximity under threat", "Let care shift slowly"],
    soundTargets: ["Keep domestic stillness quiet", "Let distant danger intrude", "Use silence as fragile safety"],
    learningGoals: ["War drama can become powerful through containment and fragile empathy", "Use containment to create fragile empathy", "Let craft and harvest measure what war wastes"],
    verificationStatus: "needs_research"
  },
  scenario_it_follows_2014: {
    scenarioId: "scenario_it_follows_2014",
    title: "It Follows production brief",
    logline: "Make ordinary suburbs unsafe through simple invisible rules, patient pursuit, and dangerous empty space.",
    genreTargets: ["Supernatural horror", "Mystery thriller", "Pursuit dread story"],
    toneTargets: ["Patiently fearful", "Uncertain and exposed", "Ordinary but unsafe"],
    screenplayTargets: ["Define simple threat rules", "Withhold certainty carefully", "Turn anticipation into suspense"],
    cinematographyTargets: ["Use wide frames", "Make negative space dangerous", "Track slow threat movement"],
    editingTargets: ["Stretch anticipation", "Delay confirmation", "Let suspense grow patiently"],
    soundTargets: ["Use synth dread as pressure", "Let quiet spaces feel watched", "Keep pursuit sonically present"],
    learningGoals: ["Horror can grow from simple rules, space and patient threat", "Make empty space feel dangerous", "Keep the threat at walking pace"],
    verificationStatus: "needs_research"
  },
  scenario_mad_max_fury_road_2015: {
    scenarioId: "scenario_mad_max_fury_road_2015",
    title: "Mad Max: Fury Road production brief",
    logline: "Tell an escape story through survival momentum, clear pursuit geography, and kinetic wasteland design.",
    genreTargets: ["Action sci-fi road adventure", "Survival escape story", "Wasteland pursuit film"],
    toneTargets: ["Kinetic and urgent", "Mythic but physical", "Relentlessly survival-driven"],
    screenplayTargets: ["Use pursuit as structure", "Set clear physical objectives", "Let escape define choices"],
    cinematographyTargets: ["Build world through vehicles", "Use bodies and factions as design", "Keep action geography clear"],
    editingTargets: ["Maintain action clarity", "Escalate rhythm and stakes", "Cut movement for momentum"],
    soundTargets: ["Make engines kinetic force", "Use impact as punctuation", "Drive momentum with music"],
    learningGoals: ["Action can tell story through movement, geography and design", "Tell story through movement and geography", "Cut for clarity inside chaos"],
    verificationStatus: "needs_research"
  },
  scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014: {
    scenarioId: "scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014",
    title: "Birdman or (The Unexpected Virtue of Ignorance) production brief",
    logline: "Make backstage anxiety feel continuous as ego, performance, and desperation move through a pressure maze.",
    genreTargets: ["Backstage comedy-drama", "Performance anxiety story", "Artistic desperation drama"],
    toneTargets: ["Nervous and comic", "Desperate under performance", "Continuous and pressurized"],
    screenplayTargets: ["Pressure ego through performance", "Use corridors as a maze", "Escalate entrances and exits"],
    cinematographyTargets: ["Use fluid camera movement", "Preserve performance continuity", "Make backstage space close in"],
    editingTargets: ["Build rhythm from entrances", "Let exits trigger breakdowns", "Keep anxiety flowing"],
    soundTargets: ["Use drums as nervous energy", "Layer voices and backstage noise", "Let performance sound bleed"],
    learningGoals: ["Camera movement can make performance anxiety feel continuous", "Make anxiety continuous through camera flow", "Let percussion drive the nervous system"],
    verificationStatus: "needs_research"
  },
  scenario_the_road_warrior_1981: {
    scenarioId: "scenario_the_road_warrior_1981",
    title: "The Road Warrior production brief",
    logline: "Build mythic post-apocalyptic conflict through scarcity, convoy stakes, and escalating road action.",
    genreTargets: ["Post-apocalyptic action adventure", "Survival thriller", "Mythic road conflict"],
    toneTargets: ["Scarce and dangerous", "Mythic but practical", "Hard-edged and kinetic"],
    screenplayTargets: ["Use convoy as structure", "Make scarcity drive conflict", "Tie survival to road stakes"],
    cinematographyTargets: ["Build desert world through vehicles", "Use costume and tribes as story", "Frame pursuit geography clearly"],
    editingTargets: ["Escalate chase rhythm", "Keep action geography readable", "Cut stakes into movement"],
    soundTargets: ["Use engines as world language", "Let metal and impact threaten", "Make danger audible"],
    learningGoals: ["Action worldbuilding can be built through movement, vehicles and stakes", "Build world through vehicles and stakes", "Strip dialogue until action is language"],
    verificationStatus: "needs_research"
  },
  scenario_inside_out_2015: {
    scenarioId: "scenario_inside_out_2015",
    title: "Inside Out production brief",
    logline: "Turn inner life, memory, and growing up into an animated emotional adventure.",
    genreTargets: ["Animated emotional adventure", "Family comedy journey", "Inner-life worldbuilding"],
    toneTargets: ["Colorful and playful", "Tender about growing up", "Comic with emotional payoff"],
    screenplayTargets: ["Make feelings playable characters", "Turn memory into story mechanics", "Tie adventure to growing up"],
    cinematographyTargets: ["Build mental spaces with color", "Make abstract ideas readable", "Use visual rhythm for emotion"],
    editingTargets: ["Balance comic timing and feeling", "Move between inner and outer stakes", "Land emotional payoff clearly"],
    soundTargets: ["Use voice as feeling language", "Let music guide emotion", "Make inner worlds sound distinct"],
    learningGoals: ["Animation can turn inner emotion into visible story mechanics", "Turn emotion into visible mechanics", "Give abstraction physical stakes"],
    verificationStatus: "needs_research"
  },
  scenario_victoria_2015: {
    scenarioId: "scenario_victoria_2015",
    title: "Victoria production brief",
    logline: "Build a night-city thriller where attraction, danger, and consequence escalate in real time.",
    genreTargets: ["Real-time crime thriller", "Romance-under-danger story", "Night-city pressure path"],
    toneTargets: ["Immediate and urgent", "Romantic under threat", "Escalating and breathless"],
    screenplayTargets: ["Let attraction invite risk", "Narrow choices with time pressure", "Escalate consequence through movement"],
    cinematographyTargets: ["Use mobile camera feeling", "Turn streets into a pressure path", "Stay close to shifting danger"],
    editingTargets: ["Build tension through momentum", "Keep urgency continuous", "Let choices close in"],
    soundTargets: ["Use street sound as pressure", "Let music carry momentum", "Make breath and movement tense"],
    learningGoals: ["Thriller tension can grow from movement, time pressure and emotional risk", "Build tension through continuous urgency", "Commit to one take and let it strain"],
    verificationStatus: "needs_research"
  },
  scenario_the_game_1997: {
    scenarioId: "scenario_the_game_1997",
    title: "The Game production brief",
    logline: "Destabilize a controlled life through paranoia, puzzles, and manipulated reality.",
    genreTargets: ["Psychological mystery thriller", "Paranoia puzzle story", "Manipulated-reality thriller"],
    toneTargets: ["Controlled then unstable", "Suspicious and tense", "Threateningly uncertain"],
    screenplayTargets: ["Make every rule uncertain", "Withhold certainty carefully", "Use reversals as pressure"],
    cinematographyTargets: ["Make private spaces threatening", "Frame wealth as isolation", "Use controlled spaces against him"],
    editingTargets: ["Control information and doubt", "Turn clues into reversals", "Delay stable answers"],
    soundTargets: ["Use silence as suspicion", "Let small sounds feel staged", "Make quiet spaces distrustful"],
    learningGoals: ["Mystery can destabilize the viewer by making every rule uncertain", "Make every rule uncertain", "Weaponize the protagonist's need for control"],
    verificationStatus: "needs_research"
  },
  scenario_brothers_2015: {
    scenarioId: "scenario_brothers_2015",
    title: "Brothers production brief",
    logline: "Observe childhood, time, and sibling closeness through everyday family life.",
    genreTargets: ["Observational documentary", "Family portrait", "Childhood time study"],
    toneTargets: ["Intimate and patient", "Everyday and warm", "Reflective about growth"],
    screenplayTargets: ["Use family life as observation", "Let small changes show time", "Follow sibling closeness gently"],
    cinematographyTargets: ["Keep intimate camera distance", "Notice everyday detail", "Observe growth without forcing it"],
    editingTargets: ["Build memory through fragments", "Let time pass in details", "Shape growth with quiet rhythm"],
    soundTargets: ["Use natural sound as presence", "Let home sounds mark time", "Keep observation unobtrusive"],
    learningGoals: ["Documentary can make time visible through small observed changes", "Use observation to make time visible", "Let the years between shots do the storytelling"],
    verificationStatus: "needs_research"
  },
  scenario_my_skinny_sister_2015: {
    scenarioId: "scenario_my_skinny_sister_2015",
    title: "My Skinny Sister production brief",
    logline: "Build family tension from sibling care, body pressure, and hidden distress.",
    genreTargets: ["Intimate family drama", "Coming-of-age drama", "Sibling pressure story"],
    toneTargets: ["Quietly anxious", "Tender but uneasy", "Tender surface over quiet alarm"],
    screenplayTargets: ["Let hidden distress surface slowly", "Use sibling care as pressure", "Escalate through family silence"],
    cinematographyTargets: ["Observe discomfort closely", "Use home as a pressure zone", "Frame sport and social spaces as stress"],
    editingTargets: ["Slowly escalate secrets", "Hold pauses for anxiety", "Let silence reveal family pressure"],
    soundTargets: ["Use quiet sound as anxiety", "Let pauses carry pressure", "Keep family silence present"],
    learningGoals: ["Family drama can build tension from what is hidden in plain sight", "Let silence reveal family pressure", "Watch illness through a sibling's envy and love"],
    verificationStatus: "needs_research"
  },
  scenario_mommy_2014: {
    scenarioId: "scenario_mommy_2014",
    title: "Mommy production brief",
    logline: "Make parent-child love, volatility, and pressure feel physical inside a close family drama.",
    genreTargets: ["Intense family character drama", "Parent-child pressure story", "Home-neighborhood drama"],
    toneTargets: ["Volatile and tender", "Pressurized and intimate", "Explosive with relief"],
    screenplayTargets: ["Make love and conflict inseparable", "Let pressure reshape family choices", "Build relief after emotional explosions"],
    cinematographyTargets: ["Keep character focus tight", "Use home as pressure space", "Make closeness expressive"],
    editingTargets: ["Rhythm between explosions and tenderness", "Let relief arrive as release", "Hold close emotional turns"],
    soundTargets: ["Use music as release", "Let sound trigger memory", "Make emotion overflow"],
    learningGoals: ["Family drama can make emotional intensity feel physical", "Narrow the frame to hold the pressure", "Open the aspect ratio as hope"],
    verificationStatus: "needs_research"
  },
  scenario_adam_s_apples_2005: {
    scenarioId: "scenario_adam_s_apples_2005",
    title: "Adam's Apples production brief",
    logline: "Let moral seriousness collide with absurd behavior in an isolated dark crime comedy-drama.",
    genreTargets: ["Dark crime comedy-drama", "Absurd redemption story", "Isolated community drama"],
    toneTargets: ["Deadpan and cruel", "Absurd but serious", "Innocent under threat"],
    screenplayTargets: ["Collide faith with violence", "Use denial as pressure", "Let redemption stay absurd"],
    cinematographyTargets: ["Use isolation as moral pressure", "Frame innocence beside cruelty", "Keep contrasts dry"],
    editingTargets: ["Escalate through collision", "Time blunt reversals", "Let deadpan beats land"],
    soundTargets: ["Use silence for comedy", "Keep dialogue blunt", "Make sudden impact funny"],
    learningGoals: ["Black comedy works when moral seriousness meets absurd behavior", "Test faith with escalating misfortune", "Keep the tone deadpan while stakes turn biblical"],
    verificationStatus: "needs_research"
  },
  scenario_taxi_2015: {
    scenarioId: "scenario_taxi_2015",
    title: "Taxi production brief",
    logline: "Use one small moving space to reveal society through conversation, rules, and observation.",
    genreTargets: ["Contained comedy-drama", "Public conversation film", "Everyday observation story"],
    toneTargets: ["Conversational and alert", "Wry about social rules", "Contained but expansive"],
    screenplayTargets: ["Turn passengers into social episodes", "Let public conversation reveal rules", "Use interruptions as structure"],
    cinematographyTargets: ["Make the car a moving stage", "Restrict perspective clearly", "Keep encounters lived-in"],
    editingTargets: ["Build episodic passenger rhythm", "Cut around interruptions", "Let conversations accumulate"],
    soundTargets: ["Use street sound as texture", "Keep conversation central", "Let traffic shape pace"],
    learningGoals: ["A small contained space can reveal a whole society", "Turn censorship into the film's form", "Let passengers argue the state of the nation"],
    verificationStatus: "needs_research"
  },
  scenario_rams_2015: {
    scenarioId: "scenario_rams_2015",
    title: "Rams production brief",
    logline: "Turn stubborn distance, brotherhood, and rural survival into dry emotional stakes.",
    genreTargets: ["Nordic rural deadpan comedy-drama", "Brotherhood conflict story", "Rural survival drama"],
    toneTargets: ["Deadpan and restrained", "Dryly funny", "Quietly isolated"],
    screenplayTargets: ["Make stubbornness drive stakes", "Let brotherhood stay buried", "Tie survival to rural routines"],
    cinematographyTargets: ["Use landscape as isolation", "Frame distance between brothers", "Find dry visual humor"],
    editingTargets: ["Keep rhythm restrained", "Let small human shifts matter", "Hold stillness for pressure"],
    soundTargets: ["Use wind as pressure", "Let animals shape the world", "Make silence rural and tense"],
    learningGoals: ["Deadpan drama can turn stubborn distance into emotional stakes", "Let the sheep carry brotherly love", "Play isolation for dry comedy until it breaks"],
    verificationStatus: "needs_research"
  },
  scenario_anomalisa_2015: {
    scenarioId: "scenario_anomalisa_2015",
    title: "Anomalisa production brief",
    logline: "Make loneliness visible through voice, texture, repetition, and one fragile connection.",
    genreTargets: ["Animated adult comedy-drama-romance", "Loneliness character study", "Fragile connection story"],
    toneTargets: ["Awkward and intimate", "Lonely and repetitive", "Tender but uneasy"],
    screenplayTargets: ["Make sameness a pressure", "Build connection through small pauses", "Let fragility guide romance"],
    cinematographyTargets: ["Use interiors as alienation machine", "Animate faces and bodies intimately", "Hold pauses in close detail"],
    editingTargets: ["Keep slow emotional rhythm", "Time awkward encounters", "Let repetition become pressure"],
    soundTargets: ["Use voice as identity pressure", "Let repetition expose loneliness", "Hold silence around connection"],
    learningGoals: ["Animation can make loneliness visible through voice, texture and repetition", "Give every stranger the same voice", "Let the puppet seams show the fragile self"],
    verificationStatus: "needs_research"
  },
  scenario_leviathan_2014: {
    scenarioId: "scenario_leviathan_2014",
    title: "Leviathan production brief",
    logline: "Make power visible through legal pressure, family conflict, and personal collapse.",
    genreTargets: ["Social crime drama", "Legal pressure story", "Family-property conflict"],
    toneTargets: ["Grave and restrained", "Institutionally pressured", "Morally heavy"],
    screenplayTargets: ["Pressure family through property conflict", "Escalate through procedure", "Tie law to personal collapse"],
    cinematographyTargets: ["Use landscape as moral weight", "Frame institutions as pressure", "Hold rooms under strain"],
    editingTargets: ["Build slow humiliation", "Let procedures tighten", "Delay relief after setbacks"],
    soundTargets: ["Use official voices as pressure", "Let silence fill rooms", "Keep institutions audible"],
    learningGoals: ["Social drama can make power visible through everyday legal pressure", "Make collapse grow from ordinary systems", "Frame the state as a landscape-scale antagonist"],
    verificationStatus: "needs_research"
  },
  scenario_the_hateful_eight_2015: {
    scenarioId: "scenario_the_hateful_eight_2015",
    title: "The Hateful Eight production brief",
    logline: "Turn one hostile room into a suspicion machine of stories, silence, and violence.",
    genreTargets: ["Contained western crime mystery", "Ensemble thriller", "Frontier pressure chamber"],
    toneTargets: ["Hostile and distrustful", "Menacingly talkative", "Violent under restraint"],
    screenplayTargets: ["Control information carefully", "Shift stories and alliances", "Delay reveals for pressure"],
    cinematographyTargets: ["Block suspicion in one room", "Use ensemble distance", "Keep frontier atmosphere hostile"],
    editingTargets: ["Time reversals clearly", "Hold tension before violence", "Let suspicion change the room"],
    soundTargets: ["Make dialogue a weapon", "Use storm as menace", "Let silence threaten"],
    learningGoals: ["A contained space can turn dialogue into suspense and violence", "Turn one room into a suspicion machine", "Let width and distance stage distrust"],
    verificationStatus: "needs_research"
  },
  scenario_drifters_2015: {
    scenarioId: "scenario_drifters_2015",
    title: "Drifters production brief",
    logline: "Show survival through debt, marginal life, and choices that keep narrowing.",
    genreTargets: ["Social crime drama", "Street-level survival story", "Marginal-life character drama"],
    toneTargets: ["Rough and vulnerable", "Economically pressured", "Unstable but grounded"],
    screenplayTargets: ["Tie debt to daily choices", "Narrow options scene by scene", "Keep vulnerability close"],
    cinematographyTargets: ["Use rough spaces as pressure", "Stay close to street realism", "Frame survival without polish"],
    editingTargets: ["Build tension through small choices", "Let consequences accumulate", "Keep momentum uncertain"],
    soundTargets: ["Use ambient city instability", "Let silence expose risk", "Keep streets present"],
    learningGoals: ["Crime drama can show social pressure through everyday survival", "Show survival through narrowing choices", "Keep loyalty and self-interest indistinguishable"],
    verificationStatus: "needs_research"
  },
  scenario_the_measure_of_a_man_2015: {
    scenarioId: "scenario_the_measure_of_a_man_2015",
    title: "The Measure of a Man production brief",
    logline: "Make ordinary procedures dramatic through dignity, work pressure, and moral compromise.",
    genreTargets: ["Realist work drama", "Social dignity story", "Employment pressure drama"],
    toneTargets: ["Restrained and observant", "Quietly humiliating", "Morally pressured"],
    screenplayTargets: ["Turn workplace systems into pressure", "Make waiting dramatic", "Expose compromise in small choices"],
    cinematographyTargets: ["Observe plain spaces", "Frame work as pressure", "Keep distance respectful"],
    editingTargets: ["Hold interviews and waiting", "Let small humiliations land", "Build tension through procedure"],
    soundTargets: ["Use room tone for realism", "Keep institutional sound present", "Let silence show discomfort"],
    learningGoals: ["Social realism can make ordinary procedures feel dramatic", "Make ordinary procedures dramatic", "Hold on the face that must comply"],
    verificationStatus: "needs_research"
  },
  scenario_dogtooth_2009: {
    scenarioId: "scenario_dogtooth_2009",
    title: "Dogtooth production brief",
    logline: "Build tension from rules, confinement, distorted language, and controlled family reality.",
    genreTargets: ["Controlled psychological drama", "Confinement thriller", "Family rule-system story"],
    toneTargets: ["Flat and unsettling", "Controlled but volatile", "Strangely clinical"],
    screenplayTargets: ["Make language distort reality", "Withhold outside context", "Let rigid routines create threat"],
    cinematographyTargets: ["Use home as a closed system", "Frame behavior at a distance", "Keep compositions static"],
    editingTargets: ["Repeat routines with tension", "Cut around missing context", "Let rules tighten slowly"],
    soundTargets: ["Use flat sound as violence", "Let silence feel controlled", "Keep the home emotionally cold"],
    learningGoals: ["Thriller tension can come from rules, confinement and distorted language", "Build tension from rules and confinement", "Invent a vocabulary to show control"],
    verificationStatus: "needs_research"
  },
  scenario_amy_2015: {
    scenarioId: "scenario_amy_2015",
    title: "Amy production brief",
    logline: "Shape an intimate documentary portrait where fame, voice, and pressure are felt through fragments and performance traces.",
    genreTargets: ["Documentary music portrait", "Biographical fame study", "Public-private pressure story"],
    toneTargets: ["Intimate and reflective", "Tender under pressure", "Haunted by absence"],
    screenplayTargets: ["Build character through archive", "Use witnesses as emotional structure", "Let public pressure close in"],
    cinematographyTargets: ["Treat fragments as portraiture", "Let performance traces carry presence", "Contrast public image and private space"],
    editingTargets: ["Edit as memory", "Shape rise and collapse", "Let absence create turns"],
    soundTargets: ["Use music as evidence", "Let interviews carry intimacy", "Make silence emotionally present"],
    learningGoals: ["Build character through archive, sound, and absence", "Make fragments feel intimate", "Let the lyrics annotate the life"],
    verificationStatus: "needs_research"
  },
  scenario_nerve_2016: {
    scenarioId: "scenario_nerve_2016",
    title: "Nerve production brief",
    logline: "Drive a digital-age thriller where identity, spectators, and escalating dares turn the city into a public risk arena.",
    genreTargets: ["Digital-age adventure thriller", "Crime game thriller", "Online pressure story"],
    toneTargets: ["Fast and exposed", "Playful then dangerous", "Publicly pressurized"],
    screenplayTargets: ["Use rules to raise risk", "Escalate dares clearly", "Make spectators drive pressure"],
    cinematographyTargets: ["Turn night streets into stage", "Frame screens as social pressure", "Use movement as performance"],
    editingTargets: ["Cut with screen rhythm", "Accelerate through danger", "Keep game stakes legible"],
    soundTargets: ["Use notifications as pressure", "Layer crowd noise", "Let music push risk"],
    learningGoals: ["Grow thriller structure from rules, spectators, and risk", "Use spectators to raise risk", "Make the phone screen part of the grammar"],
    verificationStatus: "needs_research"
  },
  scenario_cafe_society_2016: {
    scenarioId: "scenario_cafe_society_2016",
    title: "Café Society production brief",
    logline: "Stage a romantic comedy-drama where ambition, love, and social performance reveal desire and compromise.",
    genreTargets: ["Nostalgic Hollywood romance", "Social ambition story", "Bittersweet love triangle"],
    toneTargets: ["Witty and wistful", "Polished but regretful", "Light with longing"],
    screenplayTargets: ["Contrast two social worlds", "Reveal desire through status", "Let compromise shape romance"],
    cinematographyTargets: ["Polish period social spaces", "Use glamour as emotional surface", "Contrast intimacy and display"],
    editingTargets: ["Keep gentle comic rhythm", "Balance wit with longing", "Let regret land softly"],
    soundTargets: ["Use dialogue as status", "Let music carry nostalgia", "Keep mood elegant"],
    learningGoals: ["Reveal compromise through social setting", "Use social worlds to expose desire", "Light nostalgia until it aches"],
    verificationStatus: "needs_research"
  },
  scenario_room_2015: {
    scenarioId: "scenario_room_2015",
    title: "Room production brief",
    logline: "Build an intimate survival drama where confinement, care, and transition change what space means.",
    genreTargets: ["Intimate survival drama", "Character trauma drama", "Confinement-to-transition story"],
    toneTargets: ["Close and vulnerable", "Protective under fear", "Tender but traumatic"],
    screenplayTargets: ["Make limited space a world", "Structure inside and outside", "Track care through transition"],
    cinematographyTargets: ["Restrict viewpoint closely", "Make confinement emotionally specific", "Stay near vulnerable faces"],
    editingTargets: ["Build around space change", "Let transition alter rhythm", "Hold small emotional shifts"],
    soundTargets: ["Use breath as vulnerability", "Make small room sounds matter", "Let silence feel protective"],
    learningGoals: ["Make space change meaning", "Turn world into memory through craft", "Split the film at the escape"],
    verificationStatus: "needs_research"
  },
  scenario_manchester_by_the_sea_2016: {
    scenarioId: "scenario_manchester_by_the_sea_2016",
    title: "Manchester by the Sea production brief",
    logline: "Let a restrained family drama unfold through loss, responsibility, memory pressure, and everyday duty.",
    genreTargets: ["Restrained grief drama", "Family responsibility story", "Coastal memory drama"],
    toneTargets: ["Quiet and blocked", "Wintry and restrained", "Everyday under grief"],
    screenplayTargets: ["Let duty expose grief", "Reveal memory in fragments", "Keep emotional blockage active"],
    cinematographyTargets: ["Use coastal town as pressure", "Observe daily tasks plainly", "Frame distance without force"],
    editingTargets: ["Reveal grief non-linearly", "Cut memory as emotional pressure", "Let pauses carry turns"],
    soundTargets: ["Keep winter space quiet", "Use pauses as grief", "Let ordinary sound continue"],
    learningGoals: ["Let grief unfold through restraint", "Use everyday duty as character pressure", "Withhold the backstory until it breaks the film open"],
    verificationStatus: "needs_research"
  },
  scenario_paterson_2016: {
    scenarioId: "scenario_paterson_2016",
    title: "Paterson production brief",
    logline: "Shape a quiet character comedy-drama where routine, poetry, and everyday attention become structure.",
    genreTargets: ["Quiet character comedy-drama", "Everyday romance", "Poetic routine story"],
    toneTargets: ["Gentle and observant", "Warmly understated", "Quietly funny"],
    screenplayTargets: ["Turn routine into structure", "Use small repetitions as story turns", "Let tiny shifts reveal feeling"],
    cinematographyTargets: ["Make ordinary city spaces emotional", "Observe everyday details", "Frame routine with care"],
    editingTargets: ["Pace through repeated patterns", "Let tiny changes register", "Keep a gentle daily rhythm"],
    soundTargets: ["Layer ambient city sound", "Use conversation as texture", "Keep quiet music understated"],
    learningGoals: ["Everyday routine can become cinematic structure through attention and repetition", "Turn routine into structure", "Find variation inside repetition"],
    verificationStatus: "needs_research"
  },
  scenario_before_sunrise_1995: {
    scenarioId: "scenario_before_sunrise_1995",
    title: "Before Sunrise production brief",
    logline: "Build a romantic walking-and-talking comedy-drama from chance, connection, and one-night intimacy.",
    genreTargets: ["Romantic walking comedy-drama", "One-night intimacy story", "Conversation-led romance"],
    toneTargets: ["Curious and intimate", "Playful but sincere", "Open to chance"],
    screenplayTargets: ["Build romance through conversation", "Let connection drive scenes", "Use time together as stakes"],
    cinematographyTargets: ["Make the city walk an emotional map", "Frame movement as discovery", "Use streets as shared space"],
    editingTargets: ["Hold long conversational rhythm", "Let natural pauses breathe", "Keep the walk flowing"],
    soundTargets: ["Use street sound as intimacy", "Let silence make space", "Keep voices close"],
    learningGoals: ["Romance can be built from time, place and honest conversation", "Build romance through conversation", "Let the deadline charge every minute"],
    verificationStatus: "needs_research"
  },
  scenario_before_sunset_2004: {
    scenarioId: "scenario_before_sunset_2004",
    title: "Before Sunset production brief",
    logline: "Stage an intimate real-time romantic drama where memory, regret, and unfinished love press against the clock.",
    genreTargets: ["Intimate real-time romantic drama", "Unfinished love story", "Walking conversation drama"],
    toneTargets: ["Tender and regretful", "Compressed and alert", "Emotionally restrained"],
    screenplayTargets: ["Make almost-said feelings dramatic", "Use compressed time pressure", "Let memory reopen conflict"],
    cinematographyTargets: ["Make city movement a countdown", "Track closeness through walking", "Frame private feeling in public spaces"],
    editingTargets: ["Build restraint through pauses", "Hold glances and unfinished sentences", "Keep real-time pressure present"],
    soundTargets: ["Use ambient city sound privately", "Let pauses carry regret", "Keep conversation exposed"],
    learningGoals: ["Dramatic tension can come from what characters almost say", "Make almost-said feelings dramatic", "Play it in real time to raise the stakes"],
    verificationStatus: "needs_research"
  },
  scenario_i_daniel_blake_2016: {
    scenarioId: "scenario_i_daniel_blake_2016",
    title: "I, Daniel Blake production brief",
    logline: "Make a social realist character drama where dignity, bureaucracy, and human solidarity create conflict.",
    genreTargets: ["Social realist character drama", "Bureaucracy pressure story", "Human solidarity drama"],
    toneTargets: ["Plain and dignified", "Quietly angry", "Human and grounded"],
    screenplayTargets: ["Make bureaucracy feel like conflict", "Use institutions as pressure machines", "Let solidarity answer humiliation"],
    cinematographyTargets: ["Observe practical spaces plainly", "Frame ordinary institutions as pressure", "Frame institutions at eye level"],
    editingTargets: ["Cut to the rhythm of queues and holds", "Let forms create obstacles", "Hold small humiliations"],
    soundTargets: ["Use quiet rooms as pressure", "Let official voices dominate", "Make silence socially heavy"],
    learningGoals: ["Social drama can make bureaucracy feel like conflict", "Make bureaucracy feel like conflict", "Document the forms and queues exactly"],
    verificationStatus: "needs_research"
  },
  scenario_the_big_sick_2017: {
    scenarioId: "scenario_the_big_sick_2017",
    title: "The Big Sick production brief",
    logline: "Shape a romantic comedy-drama where love, family, culture, and crisis turn humor toward vulnerability.",
    genreTargets: ["Romantic comedy-drama", "Family crisis romance", "Culture-and-love story"],
    toneTargets: ["Funny and vulnerable", "Awkward but warm", "Tender under pressure"],
    screenplayTargets: ["Let humor meet real vulnerability", "Use comedy and illness as contrast", "Make family pressure personal"],
    cinematographyTargets: ["Use family spaces for warmth and pressure", "Frame social spaces as negotiation", "Keep intimacy grounded"],
    editingTargets: ["Balance jokes with real fear", "Time awkwardness honestly", "Let crisis shift rhythm"],
    soundTargets: ["Use dialogue as humor and defense", "Let conversation build connection", "Keep fear close under jokes"],
    learningGoals: ["Romantic comedy can deepen when humor meets real vulnerability", "Let humor meet real vulnerability", "Let the coma rearrange the romance"],
    verificationStatus: "needs_research"
  },
  scenario_on_body_and_soul_2017: {
    scenarioId: "scenario_on_body_and_soul_2017",
    title: "On Body and Soul production brief",
    logline: "Shape a quiet romantic fantasy-drama where loneliness and shared inner life make connection feel fragile.",
    genreTargets: ["Quiet romantic fantasy-drama", "Loneliness and connection story", "Shared inner-life drama"],
    toneTargets: ["Hushed, dreamlike and tentative", "Lonely but hopeful", "Ordinary with dream logic"],
    screenplayTargets: ["Treat the impossible with restraint", "Let recognition build connection", "Contrast routine with inner life"],
    cinematographyTargets: ["Observe work spaces plainly", "Use visual motifs gently", "Frame distance before closeness"],
    editingTargets: ["Keep a slow emotional rhythm", "Build through distance and recognition", "Let quiet moments linger"],
    soundTargets: ["Use silence as intimacy", "Keep natural sound present", "Let sparse music feel private"],
    learningGoals: ["Fantasy can feel intimate when the impossible is treated with restraint", "Share one dream between strangers", "Let workplace routine frame tenderness"],
    verificationStatus: "needs_research"
  },
  scenario_good_time_2017: {
    scenarioId: "scenario_good_time_2017",
    title: "Good Time production brief",
    logline: "Drive an urgent crime-thriller drama where loyalty, desperation, and bad decisions turn the city into a trap.",
    genreTargets: ["Urgent crime-thriller drama", "Desperation survival story", "Night-city pressure maze"],
    toneTargets: ["Panicked and relentless", "Loyal but reckless", "Unstable under pressure"],
    screenplayTargets: ["Let one bad choice narrow every option", "Escalate through mistakes", "Make loyalty create danger"],
    cinematographyTargets: ["Stay close to panic", "Use kinetic movement", "Make night city feel trapped"],
    editingTargets: ["Keep escapes tightening", "Cut around narrowing options", "Let mistakes accelerate rhythm"],
    soundTargets: ["Use electronic tension", "Layer street noise as pressure", "Keep breath close"],
    learningGoals: ["Thriller momentum can come from one bad choice making every next choice worse", "Grade the night in neon pressure", "Let charm reveal itself as exploitation"],
    verificationStatus: "needs_research"
  },
  scenario_tradgardsgatan_2017: {
    scenarioId: "scenario_tradgardsgatan_2017",
    title: "Trädgårdsgatan production brief",
    logline: "Build an intimate drama-romance where memory, youth, and emotional return turn the past into present pressure.",
    genreTargets: ["Intimate drama-romance", "Memory and youth story", "Emotional return drama"],
    toneTargets: ["Tender and unresolved", "Reflective but immediate", "Quietly pressured"],
    screenplayTargets: ["Turn memory into present conflict", "Let the past pressure choices", "Keep feelings unresolved"],
    cinematographyTargets: ["Observe closeness with restraint", "Frame distance as emotion", "Let places carry memory"],
    editingTargets: ["Move through recollection", "Hold silence after feeling", "Let unresolved moments breathe"],
    soundTargets: ["Use domestic sound as memory", "Keep street sound quiet", "Let silence texture return"],
    learningGoals: ["Romance drama can turn memory into present-tense conflict", "Keep the trauma offscreen but present", "Let a place hold what people cannot say"],
    verificationStatus: "needs_research"
  },
  scenario_clerks_1994: {
    scenarioId: "scenario_clerks_1994",
    title: "Clerks production brief",
    logline: "Make a low-key workplace comedy where boredom, routine, and talk turn one ordinary place into a comic world.",
    genreTargets: ["Low-key workplace comedy", "Routine frustration story", "Talk-driven comic world"],
    toneTargets: ["Deadpan and restless", "Everyday and absurd", "Frustrated but playful"],
    screenplayTargets: ["Build comedy from place and talk", "Let boredom create action", "Turn arguments into set pieces"],
    cinematographyTargets: ["Use simple blocking", "Keep the workplace readable", "Favor conversational energy"],
    editingTargets: ["Time interruptions sharply", "Hold deadpan reactions", "Let arguments set rhythm"],
    soundTargets: ["Make dialogue the engine", "Use room noise for texture", "Let everyday sound support jokes"],
    learningGoals: ["Comedy can be built from place, talk and everyday frustration", "Shoot conversation as the main event", "Let dead-end jobs sharpen the wit"],
    verificationStatus: "needs_research"
  },
  scenario_virgin_mountain_2015: {
    scenarioId: "scenario_virgin_mountain_2015",
    title: "Virgin Mountain production brief",
    logline: "Shape a gentle character drama-romance where loneliness, dignity, and small emotional risk make courage feel large.",
    genreTargets: ["Gentle character drama-romance", "Loneliness and dignity story", "Small emotional risk drama"],
    toneTargets: ["Gentle and awkward", "Tenderly restrained", "Quietly hopeful"],
    screenplayTargets: ["Make small courage feel large", "Use routine as protection", "Let hesitation reveal desire"],
    cinematographyTargets: ["Observe stillness softly", "Give the big man room in the frame", "Frame routines as shelter"],
    editingTargets: ["Move through tiny gestures", "Let hesitant connection grow", "Keep the rhythm slow"],
    soundTargets: ["Use silence as tenderness", "Keep everyday sound close", "Let awkward pauses breathe"],
    learningGoals: ["Quiet drama can make small acts of courage feel large", "Let routine shield a gentle giant", "Risk humiliation as the price of contact"],
    verificationStatus: "needs_research"
  },
  scenario_a_monster_calls_2016: {
    scenarioId: "scenario_a_monster_calls_2016",
    title: "A Monster Calls production brief",
    logline: "Shape a dark family fantasy-drama where grief and fear become visible through a monster's symbolic presence.",
    genreTargets: ["Dark family fantasy-drama", "Grief and fear story", "Symbolic monster tale"],
    toneTargets: ["Dread-filled but tender", "Storybook wonder under pain", "Emotionally truthful"],
    screenplayTargets: ["Make fantasy inner conflict", "Turn grief into structure", "Let fear seek comfort"],
    cinematographyTargets: ["Contrast ordinary life with fantasy", "Make home and school grounded", "Frame symbolic spaces boldly"],
    editingTargets: ["Move between dread and wonder", "Build toward emotional release", "Let fantasy interrupt reality"],
    soundTargets: ["Use voice as fear and comfort", "Let silence hold grief", "Make fantasy sound intimate"],
    learningGoals: ["Fantasy can turn grief into visible story structure", "Turn grief into visible story structure", "Let the tales within the tale argue back"],
    verificationStatus: "needs_research"
  },
  scenario_the_square_2017: {
    scenarioId: "scenario_the_square_2017",
    title: "The Square production brief",
    logline: "Build a social satire comedy-drama where art, status, and public morality make polite spaces unstable.",
    genreTargets: ["Social satire comedy-drama", "Art-world pressure story", "Public morality drama"],
    toneTargets: ["Deadpan and awkward", "Polite but unstable", "Embarrassingly controlled"],
    screenplayTargets: ["Expose rules through hypocrisy", "Make status a pressure point", "Turn culture spaces into arenas"],
    cinematographyTargets: ["Use controlled compositions", "Frame public awkwardness", "Make galleries feel pressurized"],
    editingTargets: ["Escalate through embarrassment", "Hold deadpan discomfort", "Let hypocrisy sharpen slowly"],
    soundTargets: ["Use silence as satire", "Layer public noise lightly", "Keep formal dialogue brittle"],
    learningGoals: ["Satire can expose social rules by making polite spaces unstable", "Make polite spaces unstable", "Stretch discomfort past the polite exit"],
    verificationStatus: "needs_research"
  },
  scenario_the_savages_2007: {
    scenarioId: "scenario_the_savages_2007",
    title: "The Savages production brief",
    logline: "Stage a family comedy-drama where aging, responsibility, and sibling friction turn care into confrontation.",
    genreTargets: ["Family comedy-drama", "Aging responsibility story", "Sibling friction drama"],
    toneTargets: ["Dry and uncomfortable", "Blunt but tender", "Awkwardly humane"],
    screenplayTargets: ["Make care a confrontation", "Let duty expose siblings", "Mix discomfort and tenderness"],
    cinematographyTargets: ["Observe family duty plainly", "Use care spaces as pressure", "Frame awkward closeness"],
    editingTargets: ["Balance dry humor with discomfort", "Let tenderness arrive quietly", "Hold difficult pauses"],
    soundTargets: ["Use room tone as pressure", "Let silence expose duty", "Keep blunt dialogue direct"],
    learningGoals: ["Family drama can mix discomfort and humor without losing tenderness", "Mix discomfort and tenderness", "Let the parent's decline reorder the siblings"],
    verificationStatus: "needs_research"
  },
  scenario_the_million_dollar_hotel_2000: {
    scenarioId: "scenario_the_million_dollar_hotel_2000",
    title: "The Million Dollar Hotel production brief",
    logline: "Shape a mystery/romance drama-thriller where longing and investigation drift through a dreamlike hotel world.",
    genreTargets: ["Mystery/romance drama-thriller", "Outsider community story", "Dreamlike hotel mystery"],
    toneTargets: ["Romantic and uncertain", "Eccentric but fragile", "Dreamlike under mystery"],
    screenplayTargets: ["Make investigation emotional", "Use longing as pressure", "Let outsiders define the world"],
    cinematographyTargets: ["Make hotel a state of mind", "Fragment viewpoint gently", "Frame romance as uncertainty"],
    editingTargets: ["Move through mystery and memory", "Let encounters feel eccentric", "Keep romantic uncertainty alive"],
    soundTargets: ["Use music as atmosphere", "Layer ambient hotel sound", "Let silence feel suspended"],
    learningGoals: ["Mystery can become emotional when place feels like a state of mind", "Make place feel like a state of mind", "Let the misfits investigate themselves"],
    verificationStatus: "needs_research"
  },
  scenario_loveless_2017: {
    scenarioId: "scenario_loveless_2017",
    title: "Loveless production brief",
    logline: "Build an austere family/social drama where neglect, absence, and emotional coldness become the central pressure.",
    genreTargets: ["Austere family/social drama", "Absence and neglect story", "Emotional coldness drama"],
    toneTargets: ["Cold and distant", "Austere but tense", "Emotionally withheld"],
    screenplayTargets: ["Make absence central", "Show breakdown as landscape", "Let refusal create tension"],
    cinematographyTargets: ["Observe from a distance", "Use empty spaces as pressure", "Frame rooms as absence"],
    editingTargets: ["Build slow search tension", "Hold silence and refusal", "Let absence stretch time"],
    soundTargets: ["Use ambient coldness", "Let rooms sound empty", "Keep voices muted"],
    learningGoals: ["Drama can make absence feel like the central character", "Make absence the central character", "Search landscapes that echo the neglect"],
    verificationStatus: "needs_research"
  },
  scenario_the_man_without_a_past_2002: {
    scenarioId: "scenario_the_man_without_a_past_2002",
    title: "The Man Without a Past production brief",
    logline: "Shape a deadpan romantic comedy-drama where memory loss resets a life through kindness and small gestures.",
    genreTargets: ["Deadpan romantic comedy-drama", "Identity rebuilding story", "Kindness-led character drama"],
    toneTargets: ["Dry and gentle", "Plainly hopeful", "Quietly warm"],
    screenplayTargets: ["Use memory loss as social reset", "Rebuild identity through small gestures", "Let kindness create momentum"],
    cinematographyTargets: ["Use plain spaces", "Favor precise understatement", "Frame modest routines clearly"],
    editingTargets: ["Keep a gentle rhythm", "Let small acts accumulate", "Time dry humor with restraint"],
    soundTargets: ["Use music as warmth", "Let silence stay friendly", "Keep modest sounds present"],
    learningGoals: ["Comedy drama can rebuild identity through small human gestures", "Rebuild identity through small gestures", "Start identity again from zero possessions"],
    verificationStatus: "needs_research"
  },
  scenario_blindness_2008: {
    scenarioId: "scenario_blindness_2008",
    title: "Blindness production brief",
    logline: "Build a dystopian mystery-thriller drama where lost vision turns fear and social collapse into moral pressure.",
    genreTargets: ["Dystopian mystery/thriller drama", "Social-collapse pressure story", "Moral survival drama"],
    toneTargets: ["Disorienting and fearful", "Fragile order sliding into squalor", "Uncertain and tense"],
    screenplayTargets: ["Use epidemic premise as social experiment", "Withhold clarity", "Force choices under collapse"],
    cinematographyTargets: ["Restrict visual information", "Create sensory uncertainty", "Frame confinement as vulnerability"],
    editingTargets: ["Build tension through confinement", "Cut through chaos carefully", "Delay clarity for pressure"],
    soundTargets: ["Use crowd noise as threat", "Let silence expose vulnerability", "Make sound guide uncertainty"],
    learningGoals: ["Thriller tension can come from taking vision and certainty away", "Take certainty away", "Whiten the image to share the affliction"],
    verificationStatus: "needs_research"
  },
  scenario_scenes_from_a_marriage_1974: {
    scenarioId: "scenario_scenes_from_a_marriage_1974",
    title: "Scenes from a Marriage production brief",
    logline: "Stage an intimate relationship drama where love, resentment, and negotiation make conversation feel like action.",
    genreTargets: ["Intimate relationship drama", "Emotional negotiation story", "Private-room chamber drama"],
    toneTargets: ["Intimate and raw", "Restrained but painful", "Emotionally exact"],
    screenplayTargets: ["Make conversation feel like action", "Turn private rooms into battlegrounds", "Shift power through speech"],
    cinematographyTargets: ["Observe faces closely", "Hold pauses without escape", "Frame rooms as emotional traps"],
    editingTargets: ["Shape long confrontations", "Track shifting power", "Let pauses change scenes"],
    soundTargets: ["Use dialogue as pressure", "Let silence wound", "Keep rooms emotionally exposed"],
    learningGoals: ["Relationship drama can make conversation feel like action", "Make conversation feel like action", "Stay in the room past the comfortable exit"],
    verificationStatus: "needs_research"
  },
  scenario_the_florida_project_2017: {
    scenarioId: "scenario_the_florida_project_2017",
    title: "The Florida Project production brief",
    logline: "Create a child-view social character drama where play and bright everyday spaces reveal fragile protection.",
    genreTargets: ["Child-view social character drama", "Poverty and play story", "Everyday survival drama"],
    toneTargets: ["Bright but fragile", "Playful under pressure", "Tender and precarious"],
    screenplayTargets: ["Reveal harsh reality indirectly", "Contrast play with adult pressure", "Protect fragility through viewpoint"],
    cinematographyTargets: ["Observe from low angles", "Use bright everyday spaces", "Follow lived-in movement"],
    editingTargets: ["Keep an episodic rhythm", "Follow childhood freedom", "Let adult pressure interrupt"],
    soundTargets: ["Use motel ambience", "Layer street texture", "Let play and pressure coexist"],
    learningGoals: ["Social drama can use a child’s viewpoint to reveal harsh reality indirectly", "Reveal harsh reality indirectly", "Keep the motel's color loud against the poverty"],
    verificationStatus: "needs_research"
  },
  scenario_dog_day_afternoon_1975: {
    scenarioId: "scenario_dog_day_afternoon_1975",
    title: "Dog Day Afternoon production brief",
    logline: "Drive a biographical crime drama-thriller where one public crisis becomes spectacle, pressure, and character exposure.",
    genreTargets: ["Biographical crime drama/thriller", "Contained crisis story", "Public-pressure character drama"],
    toneTargets: ["Hot and desperate", "Publicly exposed", "Tense but human"],
    screenplayTargets: ["Turn public crisis into character pressure", "Use one crisis as social theatre", "Make attention escalate stakes"],
    cinematographyTargets: ["Frame crowd and police pressure", "Keep the crisis contained", "Show media as pressure system"],
    editingTargets: ["Escalate through negotiation", "Let the standoff idle until nerves fray", "Track attention as pressure"],
    soundTargets: ["Use street noise as heat", "Let shouting raise pressure", "Drop into silence for exposure"],
    learningGoals: ["Crime drama can turn a public crisis into character pressure", "Turn public crisis into character pressure", "Let the crowd turn the crime into theater"],
    verificationStatus: "needs_research"
  },
  scenario_taxi_driver_1976: {
    scenarioId: "scenario_taxi_driver_1976",
    title: "Taxi Driver production brief",
    logline: "Build an urban crime character drama where isolation turns the city at night into psychological pressure.",
    genreTargets: ["Urban crime drama", "Character decay story", "Night-city pressure piece"],
    toneTargets: ["Isolated and obsessive", "Morally decaying", "Threatening under restraint"],
    screenplayTargets: ["Make the city feel like a mind", "Use subjective observation", "Escalate alienation into threat"],
    cinematographyTargets: ["Make night streets oppressive", "Frame unstable observation", "Use city light as pressure"],
    editingTargets: ["Build slow escalation", "Hold alienation before action", "Let routine become threat"],
    soundTargets: ["Layer street noise", "Use jazz mood as loneliness", "Let silence isolate the character"],
    learningGoals: ["Character drama can make a city feel like a mind under pressure", "Make the city feel like a mind", "Score alienation as romance gone wrong"],
    verificationStatus: "needs_research"
  },
  scenario_manhattan_1979: {
    scenarioId: "scenario_manhattan_1979",
    title: "Manhattan production brief",
    logline: "Shape a romantic comedy-drama where love, self-image, and city spaces define desire and contradiction.",
    genreTargets: ["Urban romance of ideas", "Urban relationship story", "Self-image character comedy"],
    toneTargets: ["Sophisticated and wistful", "Witty but uncertain", "Romantic and self-questioning"],
    screenplayTargets: ["Use place to shape desire", "Let wit reveal hesitation", "Turn romance into self-deception"],
    cinematographyTargets: ["Compose city spaces elegantly", "Block conversations with precision", "Make place emotional identity"],
    editingTargets: ["Rhythm through wit", "Hold romantic contradiction", "Let hesitation shape pace"],
    soundTargets: ["Use music as nostalgia", "Layer city ambience", "Let pauses soften the comedy"],
    learningGoals: ["Romantic drama can use place to shape desire and self-deception", "Use place to shape desire", "Widen the frame until the people shrink"],
    verificationStatus: "needs_research"
  },
  scenario_bicycle_thieves_1948: {
    scenarioId: "scenario_bicycle_thieves_1948",
    title: "Bicycle Thieves production brief",
    logline: "Follow a social realist drama where one missing object turns an ordinary city journey into survival pressure.",
    genreTargets: ["Social realist drama", "Survival quest", "Human-scale city story"],
    toneTargets: ["Plainspoken and urgent", "Dignified under poverty", "Worn dignity under economic strain"],
    screenplayTargets: ["Make one object carry a life", "Turn searching into survival", "Pressure dignity with need"],
    cinematographyTargets: ["Use observational street realism", "Keep the city human scale", "Frame ordinary spaces plainly"],
    editingTargets: ["Build tension through searching", "Hold waiting and setbacks", "Let public humiliation sting"],
    soundTargets: ["Use ambient street sound", "Let silence show social reality", "Keep crowds grounded"],
    learningGoals: ["Realism can make a simple object carry an entire life", "Make one object carry a life", "Cast non-actors to lower the fiction"],
    verificationStatus: "needs_research"
  },
  scenario_la_strada_1954: {
    scenarioId: "scenario_la_strada_1954",
    title: "La Strada production brief",
    logline: "Create a poetic character drama where innocence, cruelty, and wandering life turn a journey into moral fable.",
    genreTargets: ["Poetic character drama", "Road-and-circus fable", "Wandering life story"],
    toneTargets: ["Innocent and wounded", "Cruel but tender", "Fable-like and sad"],
    screenplayTargets: ["Turn a journey into moral fable", "Build episodes through encounters", "Set innocence against cruelty"],
    cinematographyTargets: ["Center expressive faces", "Use movement as emotion", "Make spaces symbolic"],
    editingTargets: ["Shape episodic encounters", "Let loss mark the rhythm", "Move between wonder and hurt"],
    soundTargets: ["Use music as soul", "Let silence deepen feeling", "Feature performance sound"],
    learningGoals: ["Poetic drama can turn a journey into moral fable", "Turn a journey into moral fable", "Let the brute learn loss too late"],
    verificationStatus: "needs_research"
  },
  scenario_vertigo_1958: {
    scenarioId: "scenario_vertigo_1958",
    title: "Vertigo production brief",
    logline: "Design a psychological mystery-romance thriller where obsession makes desire, identity, and perception unreliable.",
    genreTargets: ["Psychological mystery thriller", "Romance under obsession", "Unstable identity story"],
    toneTargets: ["Hypnotic and uneasy", "Obsessive and haunted", "Romantic but trapped"],
    screenplayTargets: ["Let obsession rebuild a person as an image", "Turn pursuit into a trap", "Link desire to illusion"],
    cinematographyTargets: ["Use subjective camera anxiety", "Make height a threat", "Repeat color and motifs"],
    editingTargets: ["Build suspense through repetition", "Delay revelation", "Cut around fixation"],
    soundTargets: ["Use music as hypnotic unease", "Let silence unsettle desire", "Hold sound around fixation"],
    learningGoals: ["Thriller form can make desire and perception unreliable", "Twist the mystery by revealing it early", "Spiral the camera into obsession"],
    verificationStatus: "needs_research"
  },
  scenario_the_lost_weekend_1945: {
    scenarioId: "scenario_the_lost_weekend_1945",
    title: "The Lost Weekend production brief",
    logline: "Build a noir character drama where addiction, shame, and temptation turn private collapse into pressure.",
    genreTargets: ["Noir character drama", "Addiction and shame story", "Interior pressure piece"],
    toneTargets: ["Ashamed and anxious", "Tempted and trapped", "Subjectively pressured"],
    screenplayTargets: ["Turn weakness into pressure", "Use denial as conflict", "Make relapse reshape choices"],
    cinematographyTargets: ["Use city interiors as traps", "Frame shadow as temptation", "Observe collapse closely"],
    editingTargets: ["Rhythm through relapse", "Cut denial against confrontation", "Let pressure tighten gradually"],
    soundTargets: ["Use silence as shame", "Let room tone press in", "Make music feel anxious"],
    learningGoals: ["Turn inner weakness into pressure", "Make collapse visual and sonic", "Stretch one bender across moral time"],
    verificationStatus: "needs_research"
  },
  scenario_fargo_1996: {
    scenarioId: "scenario_fargo_1996",
    title: "Fargo production brief",
    logline: "Shape a deadpan crime thriller where greed and incompetence collide with plain moral contrast.",
    genreTargets: ["Deadpan crime thriller", "Crime comedy-drama", "Moral contrast story"],
    toneTargets: ["Chipper politeness over cold violence", "Absurd but dangerous", "Plainspoken under threat"],
    screenplayTargets: ["Let greed expose incompetence", "Contrast crime with decency", "Escalate through bad choices"],
    cinematographyTargets: ["Use snow as pressure", "Frame behavior plainly", "Make violence arrive suddenly"],
    editingTargets: ["Balance calm with escalation", "Hold deadpan observation", "Cut sharply into violence"],
    soundTargets: ["Use quiet spaces", "Keep dialogue blunt", "Let violence jar the tone"],
    learningGoals: ["Mix absurdity and violence through restraint", "Make landscape pressure ironic", "Let politeness mask desperation"],
    verificationStatus: "needs_research"
  },
  scenario_eyes_wide_shut_1999: {
    scenarioId: "scenario_eyes_wide_shut_1999",
    title: "Eyes Wide Shut production brief",
    logline: "Create a psychological mystery drama where desire, secrecy, and social masks turn night into a maze.",
    genreTargets: ["Psychological mystery drama", "Erotic thriller pressure", "Night-journey drama"],
    toneTargets: ["Hypnotic and uneasy", "Secretive and controlled", "Tempted but uncertain"],
    screenplayTargets: ["Make desire a maze", "Hide rules behind masks", "Let temptation test identity"],
    cinematographyTargets: ["Control interior spaces", "Make rituals unsettling", "Frame unease subjectively"],
    editingTargets: ["Build slow suspense", "Repeat tempting patterns", "Delay certainty through concealment"],
    soundTargets: ["Use music as threat", "Let footsteps guide tension", "Hold silence hypnotically"],
    learningGoals: ["Make desire feel like a maze", "Turn social masks into suspense", "Slow the pace until desire feels dreamed"],
    verificationStatus: "needs_research"
  },
  scenario_call_me_by_your_name_2017: {
    scenarioId: "scenario_call_me_by_your_name_2017",
    title: "Call Me by Your Name production brief",
    logline: "Shape an intimate romantic drama where summer atmosphere carries first love before words can.",
    genreTargets: ["Intimate romantic drama", "First-love awakening", "Summer memory story"],
    toneTargets: ["Sensual and tender", "Hesitant but open", "Longing and sunlit"],
    screenplayTargets: ["Let hesitation reveal desire", "Use summer as awakening", "Keep emotion before confession"],
    cinematographyTargets: ["Observe bodies and gestures", "Use home as memory", "Frame distance as longing"],
    editingTargets: ["Move through glances", "Let hesitation breathe", "Build awakening slowly"],
    soundTargets: ["Use natural sound as longing", "Let music open feeling", "Keep silence emotionally active"],
    learningGoals: ["Let atmosphere speak before words", "Make memory carry romance", "Let the father's speech land the theme"],
    verificationStatus: "needs_research"
  },
  scenario_filmworker_2017: {
    scenarioId: "scenario_filmworker_2017",
    title: "Filmworker production brief",
    logline: "Build a biographical documentary where testimony and craft detail make hidden creative labor visible.",
    genreTargets: ["Biographical documentary", "Craft and loyalty portrait", "Invisible labor story"],
    toneTargets: ["Reflective and dedicated", "Personal but craft-focused", "Quietly costly"],
    screenplayTargets: ["Structure around working life", "Make loyalty dramatic", "Reveal cost through testimony"],
    cinematographyTargets: ["Center interviews and archive", "Show process as drama", "Use detail to reveal labor"],
    editingTargets: ["Cut through memory", "Balance evidence and cost", "Let craft details accumulate"],
    soundTargets: ["Use voice as legacy", "Let archive sound texture memory", "Hold silence around cost"],
    learningGoals: ["Make hidden labor visible", "Turn testimony into craft drama", "Measure devotion against its cost"],
    verificationStatus: "needs_research"
  },
  scenario_a_clockwork_orange_1971: {
    scenarioId: "scenario_a_clockwork_orange_1971",
    title: "A Clockwork Orange production brief",
    logline: "Build a dystopian crime satire where violence, control, and moral choice collide in a stylized future society.",
    genreTargets: ["Dystopian crime satire", "Sci-fi social experiment", "Stylized moral conflict"],
    toneTargets: ["Provocative and uneasy", "Controlled but dangerous", "Satirical and disturbing"],
    screenplayTargets: ["Test violence against control", "Make moral choice visible", "Use society as experiment"],
    cinematographyTargets: ["Use controlled geometry", "Push bold design", "Frame subjective unease"],
    editingTargets: ["Rhythm through transgression", "Shift into punishment", "Shape conditioning as pressure"],
    soundTargets: ["Contrast music with violence", "Use voice as unease", "Let silence disturb"],
    learningGoals: ["Make social control visible through style and behavior", "Turn speculative style into ethical pressure", "Make the cure more chilling than the crime"],
    verificationStatus: "needs_research"
  },
  scenario_terrified_2017: {
    scenarioId: "scenario_terrified_2017",
    title: "Terrified production brief",
    logline: "Create supernatural horror where ordinary homes become dangerous through invisible rules and escalating fear.",
    genreTargets: ["Supernatural horror", "Domestic dread story", "Neighborhood haunting"],
    toneTargets: ["Fearful and tense", "Ordinary but unsafe", "Escalating and uncanny"],
    screenplayTargets: ["Withhold the rules", "Build dread through investigation", "Let fear spread room by room"],
    cinematographyTargets: ["Use negative space", "Hide threat in darkness", "Stage sudden reveals"],
    editingTargets: ["Stretch the waiting", "Cut shocks cleanly", "Pace fear through discovery"],
    soundTargets: ["Use dread sound", "Make silence threatening", "Keep danger off-screen"],
    learningGoals: ["Make ordinary rooms dangerous through sound and withheld information", "Build fear from invisible rules", "Refuse explanation to keep the fear open"],
    verificationStatus: "needs_research"
  },
  scenario_capernaum_2018: {
    scenarioId: "scenario_capernaum_2018",
    title: "Capernaum production brief",
    logline: "Shape a social realist character drama where childhood survival exposes social abandonment and consequence.",
    genreTargets: ["Social realist drama", "Childhood survival story", "Character-driven city drama"],
    toneTargets: ["Urgent and grounded", "Compassionate but harsh", "Immediate and observant"],
    screenplayTargets: ["Center a child's viewpoint", "Make survival choices concrete", "Show systems through pressure"],
    cinematographyTargets: ["Observe closely", "Move with urgency", "Use streets as pressure"],
    editingTargets: ["Rhythm through hardship", "Track care and consequence", "Keep survival immediate"],
    soundTargets: ["Use street sound", "Layer voices as pressure", "Let silence reveal abandonment"],
    learningGoals: ["Show survival through a child's viewpoint", "Make social pressure feel immediate", "Let the courtroom frame the flashback"],
    verificationStatus: "needs_research"
  },
  scenario_elephant_2003: {
    scenarioId: "scenario_elephant_2003",
    title: "Elephant production brief",
    logline: "Build restrained crime drama from an ordinary school day where routine slowly turns into irreversible violence.",
    genreTargets: ["Restrained crime drama", "School-day character study", "Looming-threat drama"],
    toneTargets: ["Calm and unsettling", "Ordinary but ominous", "Detached and mournful"],
    screenplayTargets: ["Follow ordinary routines", "Let paths overlap", "Avoid overexplaining violence"],
    cinematographyTargets: ["Keep observational distance", "Repeat quiet paths", "Use corridors as pressure"],
    editingTargets: ["Move slowly through routine", "Overlap perspectives", "Let threat loom"],
    soundTargets: ["Use ambient school sound", "Let silence create unease", "Keep threat understated"],
    learningGoals: ["Create dread from routine", "Observe ordinary behavior without overexplaining", "Follow the corridors in overlapping time"],
    verificationStatus: "needs_research"
  },
  scenario_halloween_1978: {
    scenarioId: "scenario_halloween_1978",
    title: "Halloween production brief",
    logline: "Create slasher horror where stalking, vulnerability, and suburban space become a maze of threat.",
    genreTargets: ["Slasher horror", "Suburban thriller", "Stalking suspense story"],
    toneTargets: ["Tense and minimal", "Vulnerable and exposed", "Patiently frightening"],
    screenplayTargets: ["Build stalking into structure", "Make vulnerability clear", "Delay danger for suspense"],
    cinematographyTargets: ["Use negative space", "Build point-of-view tension", "Withhold visible danger"],
    editingTargets: ["Sustain anticipation", "Pace pursuit clearly", "Delay the reveal"],
    soundTargets: ["Use a simple dread motif", "Let silence pressurize", "Make breath feel close"],
    learningGoals: ["Turn ordinary space into danger", "Use framing, rhythm, and sound as threat", "Let the killer watch from the frame's edge"],
    verificationStatus: "needs_research"
  },
  scenario_psychobitch_2019: {
    scenarioId: "scenario_psychobitch_2019",
    title: "Psychobitch production brief",
    logline: "Shape an intense youth drama where labels, vulnerability, and emotional risk pressure fragile trust.",
    genreTargets: ["Intense youth drama", "Character conflict study", "School social pressure story"],
    toneTargets: ["Vulnerable and sharp", "Awkward and unstable", "Emotionally exposed"],
    screenplayTargets: ["Make identity pressure visible", "Test social labels through behavior", "Let trust stay fragile"],
    cinematographyTargets: ["Observe awkwardness closely", "Use school spaces as pressure", "Frame instability in social moments"],
    editingTargets: ["Rhythm through provocation", "Hold silences after risk", "Let fragile trust shift pace"],
    soundTargets: ["Use everyday sound", "Let pauses build tension", "Keep blunt dialogue exposed"],
    learningGoals: ["Make identity pressure visible through social behavior", "Turn emotional risk into youth drama", "Let perfection culture create the outsider"],
    verificationStatus: "needs_research"
  },
  scenario_the_favourite_2018: {
    scenarioId: "scenario_the_favourite_2018",
    title: "The Favourite production brief",
    logline: "Build a dark period comedy-drama where intimacy and manipulation turn court spaces into strategy.",
    genreTargets: ["Dark period comedy-drama", "Power game drama", "Manipulation chamber story"],
    toneTargets: ["Witty and cruel", "Intimate but strategic", "Controlled and excessive"],
    screenplayTargets: ["Turn status games into strategy", "Make intimacy a power move", "Use reversals as pressure"],
    cinematographyTargets: ["Distort perspective", "Block ensembles as rivalry", "Make interiors a game board"],
    editingTargets: ["Rhythm through rivalry", "Cut on reversal", "Let humiliation reset power"],
    soundTargets: ["Use formal dialogue as combat", "Let silence signal power", "Make music sharpen rivalry"],
    learningGoals: ["Turn status games into visual strategy", "Make power visible through blocking", "Distort the lens as power corrupts"],
    verificationStatus: "needs_research"
  },
  scenario_shoplifters_2018: {
    scenarioId: "scenario_shoplifters_2018",
    title: "Shoplifters production brief",
    logline: "Create an intimate crime-family drama where care, poverty, and survival make morality complex.",
    genreTargets: ["Intimate crime drama", "Chosen-family story", "Domestic survival drama"],
    toneTargets: ["Warm and fragile", "Tender but pressured", "Morally ambiguous"],
    screenplayTargets: ["Make morality complex through care", "Reveal pressure through routine", "Tie survival to consequence"],
    cinematographyTargets: ["Use small rooms as refuge", "Observe warmth quietly", "Hide social pressure in details"],
    editingTargets: ["Slowly reveal consequence", "Let care shape rhythm", "Hold routine before rupture"],
    soundTargets: ["Use quiet room tone", "Layer street sound gently", "Let pauses carry tenderness"],
    learningGoals: ["Make morality complex through care", "Show survival as emotional pressure", "Reveal the family's truth only after the love is proven"],
    verificationStatus: "needs_research"
  },
  scenario_the_guilty_2018: {
    scenarioId: "scenario_the_guilty_2018",
    title: "The Guilty production brief",
    logline: "Stage a contained crime thriller where voice, guilt, and limited information build an unseen world.",
    genreTargets: ["Contained crime thriller", "One-room suspense story", "Voice-driven mystery"],
    toneTargets: ["Tense and restricted", "Guilty and urgent", "Uncertain under pressure"],
    screenplayTargets: ["Control information through calls", "Change assumptions scene by scene", "Make guilt drive choices"],
    cinematographyTargets: ["Use one room as arena", "Restrict viewpoint tightly", "Suggest action off-screen"],
    editingTargets: ["Tension through calls", "Hold silence for doubt", "Pivot on new assumptions"],
    soundTargets: ["Build a world through sound", "Use phone audio as suspense", "Make breath and room tone tense"],
    learningGoals: ["Build a world through sound", "Create thriller stakes with limited information", "Trap the drama in one desk and headset"],
    verificationStatus: "needs_research"
  },
  scenario_birds_of_passage_2018: {
    scenarioId: "scenario_birds_of_passage_2018",
    title: "Birds of Passage production brief",
    logline: "Shape a crime-family epic where tradition, trade, and ambition escalate toward cultural collapse.",
    genreTargets: ["Crime-family epic", "Tradition under pressure drama", "Generational consequence story"],
    toneTargets: ["Grave and ritualized", "Expansive but controlled", "Fateful and warning"],
    screenplayTargets: ["Connect ambition to cultural collapse", "Escalate deals into betrayal", "Make tradition pressure choices"],
    cinematographyTargets: ["Use landscape as pressure", "Frame family hierarchy clearly", "Balance ritual with scale"],
    editingTargets: ["Rhythm through deals", "Track betrayals cleanly", "Let generational cost accumulate"],
    soundTargets: ["Use wind as warning", "Let voices carry fate", "Hold silence after consequence"],
    learningGoals: ["Connect ambition to cultural collapse", "Make personal choices carry communal cost", "Ritualize the genre into anthropology"],
    verificationStatus: "needs_research"
  },
  scenario_the_killing_of_a_sacred_deer_2017: {
    scenarioId: "scenario_the_killing_of_a_sacred_deer_2017",
    title: "The Killing of a Sacred Deer production brief",
    logline: "Shape a cold psychological horror-thriller where guilt and punishment turn family and medical spaces into a moral trap.",
    genreTargets: ["Cold psychological horror", "Ritualized thriller", "Moral-trap family drama"],
    toneTargets: ["Sterile and distant", "Guilty and punishing", "Ritualized dread"],
    screenplayTargets: ["Make guilt feel physical", "Build threat through rules", "Force an impossible choice"],
    cinematographyTargets: ["Use sterile distance", "Favor symmetry and negative space", "Trap bodies in clean rooms"],
    editingTargets: ["Let repetition create dread", "Hold slow threat", "Delay release through restraint"],
    soundTargets: ["Use clinical silence", "Let room sound feel exposed", "Make sudden music wound"],
    learningGoals: ["Horror can make guilt feel physical through rules and restraint", "Make guilt feel physical", "Flatten the speech until dread is procedural"],
    verificationStatus: "needs_research"
  },
  scenario_leaving_neverland_2019: {
    scenarioId: "scenario_leaving_neverland_2019",
    title: "Leaving Neverland production brief",
    logline: "Build a testimony-driven documentary where memory, trauma, and ethical witness are held with restraint and care.",
    genreTargets: ["Testimony-driven documentary", "Memory and trauma account", "Ethical witness portrait"],
    toneTargets: ["Restrained and careful", "Grave and attentive", "Emotionally responsible"],
    screenplayTargets: ["Structure around personal accounts", "Move from disclosure to consequence", "Handle testimony with ethical care"],
    cinematographyTargets: ["Keep visual support restrained", "Center the witness space", "Avoid distracting emphasis"],
    editingTargets: ["Edit through disclosure", "Track consequence with care", "Let difficult moments breathe"],
    soundTargets: ["Trust voice and room tone", "Use silence for gravity", "Keep support unobtrusive"],
    learningGoals: ["Documentary can handle painful testimony through structure, restraint and ethical care", "Handle testimony with ethical care", "Hold on faces longer than comfort allows"],
    verificationStatus: "needs_research"
  },
  scenario_happy_as_lazzaro_2018: {
    scenarioId: "scenario_happy_as_lazzaro_2018",
    title: "Happy as Lazzaro production brief",
    logline: "Create a poetic social fantasy-drama where innocence, exploitation, and time displacement become a moral fable.",
    genreTargets: ["Poetic social fantasy", "Moral fable drama", "Rural-urban contrast story"],
    toneTargets: ["Innocent and strange", "Gentle but unjust", "Wondering and mournful"],
    screenplayTargets: ["Make innocence feel out of time", "Contrast rural and urban worlds", "Turn exploitation into fable"],
    cinematographyTargets: ["Observe nature patiently", "Mix realism with wonder", "Let spaces mark displacement"],
    editingTargets: ["Rhythm through patience", "Let rupture transform the story", "Hold wonder after change"],
    soundTargets: ["Use wind as texture", "Keep voices quiet", "Let sparse music suggest fable"],
    learningGoals: ["Fantasy can reveal social injustice by making innocence feel out of time", "Make innocence feel out of time", "Fold time without warning"],
    verificationStatus: "needs_research"
  },
  scenario_the_house_that_jack_built_2018: {
    scenarioId: "scenario_the_house_that_jack_built_2018",
    title: "The House That Jack Built production brief",
    logline: "Shape a dark crime-horror character study where violence, ego, and self-justification drive confession and descent.",
    genreTargets: ["Dark crime horror", "Character study", "Confession descent story"],
    toneTargets: ["Cold and disturbing", "Egotistical and uneasy", "Controlled discomfort"],
    screenplayTargets: ["Expose worldview through structure", "Use episodes as confession", "Turn self-justification into conflict"],
    cinematographyTargets: ["Observe from a distance", "Keep discomfort controlled", "Frame violence coldly"],
    editingTargets: ["Rhythm through chapters", "Escalate moral argument", "Let descent accumulate"],
    soundTargets: ["Use voiceover as unease", "Let silence judge scenes", "Sharpen sudden sounds"],
    learningGoals: ["Horror can expose a character's worldview through structure and distance", "Expose worldview through structure", "Let self-justification indict itself"],
    verificationStatus: "needs_research"
  },
  scenario_brazil_1985: {
    scenarioId: "scenario_brazil_1985",
    title: "Brazil production brief",
    logline: "Build a dystopian sci-fi satire-thriller where bureaucracy, fantasy, and trapped individuality become a nightmare machine.",
    genreTargets: ["Dystopian sci-fi satire", "Bureaucratic thriller", "Absurd system nightmare"],
    toneTargets: ["Oppressive and absurd", "Chaotic but controlled", "Dreamy under pressure"],
    screenplayTargets: ["Make bureaucracy a nightmare machine", "Trap individuality in systems", "Contrast paperwork with fantasy"],
    cinematographyTargets: ["Use cluttered design", "Stage controlled chaos", "Contrast dreams with oppression"],
    editingTargets: ["Rhythm through paperwork", "Escalate pursuit pressure", "Cut into escape fantasy"],
    soundTargets: ["Layer mechanical sound", "Use alarms as pressure", "Let music fight the system"],
    learningGoals: ["Speculative satire can make bureaucracy feel like a nightmare machine", "Make bureaucracy a nightmare machine", "Dream escapes that ducts and forms invade"],
    verificationStatus: "needs_research"
  },
  scenario_once_upon_a_time_in_hollywood_2019: {
    scenarioId: "scenario_once_upon_a_time_in_hollywood_2019",
    title: "Once Upon a Time in... Hollywood production brief",
    logline: "Build a nostalgic comedy-drama where fame, friendship, and a changing industry world feel lived-in.",
    genreTargets: ["Nostalgic comedy-drama", "Industry friendship story", "Fading-identity character study"],
    toneTargets: ["Relaxed and observant", "Warmly nostalgic", "Suddenly consequential"],
    screenplayTargets: ["Explore fame and friendship", "Use hangout scenes as texture", "Let routine reveal fading identity"],
    cinematographyTargets: ["Make Hollywood spaces feel remembered", "Frame streets as performance world", "Use period texture as atmosphere"],
    editingTargets: ["Rhythm through digression", "Let routines breathe", "Shift suddenly into consequence"],
    soundTargets: ["Use music as era texture", "Layer radio and street sound", "Let silence mark change"],
    learningGoals: ["Comedy drama can make an industry world feel lived-in through rhythm and atmosphere", "Make an industry world feel lived-in", "Drift through a day before bending history"],
    verificationStatus: "needs_research"
  },
  scenario_the_lighthouse_2019: {
    scenarioId: "scenario_the_lighthouse_2019",
    title: "The Lighthouse production brief",
    logline: "Shape psychological horror-fantasy drama where isolation, madness, and power struggle become myth.",
    genreTargets: ["Psychological horror", "Fantasy-tinged drama", "Remote workplace nightmare"],
    toneTargets: ["Harsh and claustrophobic", "Mythic and unstable", "Combative and obsessive"],
    screenplayTargets: ["Pressure isolation into madness", "Turn work into power struggle", "Let conflict feed hallucination"],
    cinematographyTargets: ["Use confined geometry", "Hold harsh faces", "Push symbolic imagery"],
    editingTargets: ["Rhythm through repetition", "Escalate through conflict", "Blur routine with hallucination"],
    soundTargets: ["Use wind as pressure", "Let foghorns dominate", "Make sea and silence collapse inward"],
    learningGoals: ["Horror can turn isolation into myth through sound, space and repetition", "Turn isolation into myth", "Box the frame to trap two performances"],
    verificationStatus: "needs_research"
  },
  scenario_tangerine_2015: {
    scenarioId: "scenario_tangerine_2015",
    title: "Tangerine production brief",
    logline: "Drive a street-level comedy-crime drama where friendship, hustle, and city momentum keep colliding.",
    genreTargets: ["Street-level comedy-crime drama", "Friendship hustle story", "Urban momentum drama"],
    toneTargets: ["Kinetic and funny", "Raw but affectionate", "Fast and confrontational"],
    screenplayTargets: ["Let friendship drive pursuit", "Make hustle create momentum", "Turn streets into a social maze"],
    cinematographyTargets: ["Use mobile immediacy", "Push saturated energy", "Stay close to pursuit"],
    editingTargets: ["Rhythm through movement", "Cut with confrontation", "Build comic collisions"],
    soundTargets: ["Use street noise as propulsion", "Let music add velocity", "Layer overlapping voices"],
    learningGoals: ["Low-scale drama can feel huge when movement and place drive every scene", "Let movement and place drive scenes", "Shoot small and fast so the energy leads"],
    verificationStatus: "needs_research"
  },
  scenario_don_t_look_up_2021: {
    scenarioId: "scenario_don_t_look_up_2021",
    title: "Don’t Look Up production brief",
    logline: "Build satirical sci-fi comedy-drama where denial and spectacle make disaster absurd.",
    genreTargets: ["Satirical sci-fi comedy-drama", "Disaster absurdity story", "Institutional failure ensemble"],
    toneTargets: ["Panicked and comic", "Absurdly public", "Angry under the jokes"],
    screenplayTargets: ["Filter threat through performance", "Expose denial and spectacle", "Show systems performing instead of responding"],
    cinematographyTargets: ["Use media screens as pressure", "Stage public rooms as theater", "Track ensemble reactions"],
    editingTargets: ["Rhythm through escalation", "Interrupt certainty often", "Build comic panic"],
    soundTargets: ["Use broadcast sound", "Layer arguments as noise", "Let silence expose absurdity"],
    learningGoals: ["Satire can make disaster feel absurd by showing how systems perform instead of respond", "Show systems performing instead of responding", "Cut to the media gloss mid-catastrophe"],
    verificationStatus: "needs_research"
  },
  scenario_where_is_the_friend_s_house_1987: {
    scenarioId: "scenario_where_is_the_friend_s_house_1987",
    title: "Where Is the Friend’s House? production brief",
    logline: "Shape a quiet child-view adventure-drama where a simple errand becomes a moral quest.",
    genreTargets: ["Quiet child-view adventure", "Moral persistence drama", "Simple-errand journey"],
    toneTargets: ["Gentle and attentive", "Persistent and kind", "Small but urgent"],
    screenplayTargets: ["Turn responsibility into action", "Let kindness drive choices", "Make obstacles simple and clear"],
    cinematographyTargets: ["Map village paths clearly", "Use doors as decisions", "Read faces as geography"],
    editingTargets: ["Rhythm through repetition", "Build gentle obstacles", "Let care guide pace"],
    soundTargets: ["Use footsteps as attention", "Keep voices grounded", "Let rural silence focus the task"],
    learningGoals: ["Adventure drama can turn a small task into a moral quest", "Turn a small task into a moral quest", "Keep adult indifference the true obstacle"],
    verificationStatus: "needs_research"
  },
  scenario_another_round_2020: {
    scenarioId: "scenario_another_round_2020",
    title: "Another Round production brief",
    logline: "Shape a character comedy-drama where midlife risk tests vitality, denial, and consequence.",
    genreTargets: ["Character comedy-drama", "Midlife risk story", "Social experiment drama"],
    toneTargets: ["Funny and uneasy", "Loose but consequential", "Vital and ashamed"],
    screenplayTargets: ["Turn risk into experiment", "Track controlled loss of control", "Let denial meet consequence"],
    cinematographyTargets: ["Observe ensemble behavior", "Use school and social spaces", "Track shifting body language"],
    editingTargets: ["Rhythm through tests", "Escalate into shame", "Release through movement"],
    soundTargets: ["Use music as life-force", "Let silence expose cost", "Contrast social sound with isolation"],
    learningGoals: ["Comedy drama can turn a risky premise into a study of vitality, denial and consequence", "Turn risk into a study of vitality", "End on a release the theory cannot explain"],
    verificationStatus: "needs_research"
  }


};

const missionTargetLimit = 4;

function takeMissionTargets(targets: readonly string[]): readonly string[] {
  return targets.slice(0, missionTargetLimit);
}

function createMissionId(
  brief: ScenarioProductionBrief,
  phase: ProductionCaseMissionPhase,
) {
  return `${brief.scenarioId}-mission-${phase}`;
}

// Decoy choices are drawn from other films' briefs so every option reads as a
// real production answer; choosing well requires knowing what THIS film does.
const missionDecoySourceField: Record<
  ProductionCaseMissionPhase,
  "genreTargets" | "screenplayTargets" | "cinematographyTargets" | "editingTargets" | "soundTargets" | "learningGoals"
> = {
  case_orientation: "genreTargets",
  screenplay: "screenplayTargets",
  cinematography: "cinematographyTargets",
  editing: "editingTargets",
  sound: "soundTargets",
  reflection: "learningGoals",
};

function hashMissionSeed(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index++) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

const genreStopWords = new Set(["and", "the", "with", "over", "under", "into"]);

function genreWordSet(genreTargets: readonly string[]): ReadonlySet<string> {
  return new Set(
    genreTargets
      .join(" ")
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((word) => word.length > 2 && !genreStopWords.has(word)),
  );
}

interface MissionDecoy {
  readonly label: string;
  readonly sourceTitle: string;
}

function pickMissionDecoy(
  brief: ScenarioProductionBrief,
  phase: ProductionCaseMissionPhase,
  donors: readonly ManualScenarioProductionBrief[],
  ownLabels: ReadonlySet<string>,
  salt: string,
): MissionDecoy | undefined {
  if (donors.length === 0) return undefined;
  const field = missionDecoySourceField[phase];
  const start = hashMissionSeed(`${brief.scenarioId}:${phase}:${salt}`);
  for (let offset = 0; offset < donors.length; offset++) {
    const donor = donors[(start + offset) % donors.length];
    if (!donor) continue;
    const lines = donor[field];
    const line = lines[start % Math.max(lines.length, 1)] ?? lines[0];
    if (line && !ownLabels.has(line)) {
      return { label: line, sourceTitle: donor.title.replace(/ production brief$/i, "") };
    }
  }
  return undefined;
}

function createMissionChoices(
  brief: ScenarioProductionBrief,
  phase: ProductionCaseMissionPhase,
  targets: readonly string[],
): readonly ProductionCaseMissionChoice[] {
  if (brief.briefType !== "production_case") return [];

  const matchTargets = targets.slice(0, 2);
  const choices: ProductionCaseMissionChoice[] = matchTargets.map((target, index) => ({
    id: `${brief.scenarioId}-choice-${phase}-match-${index + 1}`,
    label: target,
    quality: "match",
    feedback: "Matches the case",
  }));

  const field = missionDecoySourceField[phase];
  const ownLabels = new Set([...brief[field], ...targets]);
  const allDonors = Object.values(scenarioProductionBriefs)
    .filter((donor) => donor.scenarioId !== brief.scenarioId)
    .sort((left, right) => (left.scenarioId < right.scenarioId ? -1 : 1));
  const ownGenreWords = genreWordSet(brief.genreTargets);
  const nearDonors = allDonors.filter((donor) =>
    [...genreWordSet(donor.genreTargets)].some((word) => ownGenreWords.has(word)),
  );
  const farDonors = allDonors.filter(
    (donor) => ![...genreWordSet(donor.genreTargets)].some((word) => ownGenreWords.has(word)),
  );

  const partialDecoy = pickMissionDecoy(brief, phase, nearDonors.length > 0 ? nearDonors : allDonors, ownLabels, "partial");
  if (partialDecoy) {
    choices.push({
      id: `${brief.scenarioId}-choice-${phase}-partial`,
      label: partialDecoy.label,
      quality: "partial",
      feedback: `Close in craft — but this is how ${partialDecoy.sourceTitle} solves this phase, not this film.`,
    });
    ownLabels.add(partialDecoy.label);
  }

  const missDecoy = pickMissionDecoy(brief, phase, farDonors.length > 0 ? farDonors : allDonors, ownLabels, "miss");
  if (missDecoy) {
    choices.push({
      id: `${brief.scenarioId}-choice-${phase}-miss`,
      label: missDecoy.label,
      quality: "miss",
      feedback: `That is ${missDecoy.sourceTitle}'s answer — a different production logic than this case.`,
    });
  }

  return choices.slice(0, 4);
}

export function createProductionCaseMissions(
  brief: ScenarioProductionBrief,
): readonly ProductionCaseMission[] {
  if (brief.briefType !== "production_case") return [];

  const caseTitle = brief.title.replace(/ production brief$/i, "");

  const makeMission = (mission: Omit<ProductionCaseMission, "choices">): ProductionCaseMission => ({
    ...mission,
    choices: createMissionChoices(brief, mission.phase, mission.targets),
  });

  return [
    makeMission({
      id: createMissionId(brief, "case_orientation"),
      phase: "case_orientation",
      title: "Case orientation",
      prompt: `This is not a new film, but a production case in how ${caseTitle} is built. Identify the production problem and match choices to the film's concrete expression.`,
      targets: takeMissionTargets([
        brief.logline,
        ...brief.genreTargets,
        ...brief.toneTargets,
      ]),
      learningFocus: "Understand how this film solves the overall production challenge.",
    }),
    makeMission({
      id: createMissionId(brief, "screenplay"),
      phase: "screenplay",
      title: "Script choices",
      prompt: "Understand how this film solves the screenplay phase. Identify the production choices behind the scenes before locking in the development.",
      targets: takeMissionTargets(brief.screenplayTargets),
      learningFocus: "Connect premise, conflict, and scene choices to the film's concrete dramaturgy.",
    }),
    makeMission({
      id: createMissionId(brief, "cinematography"),
      phase: "cinematography",
      title: "Visual system",
      prompt: "Understand how this film solves photography and space. Match the choices to the film's concrete expression.",
      targets: takeMissionTargets(brief.cinematographyTargets),
      learningFocus: "Read how image choices, space, and blocking make the production problem playable.",
    }),
    makeMission({
      id: createMissionId(brief, "editing"),
      phase: "editing",
      title: "Cutting rhythm",
      prompt: "Understand how this film solves the editing phase. Identify how rhythm, sequencing, and withholding build the case.",
      targets: takeMissionTargets(brief.editingTargets),
      learningFocus: "See how the edit organizes the audience's understanding of the film.",
    }),
    makeMission({
      id: createMissionId(brief, "sound"),
      phase: "sound",
      title: "Sound world",
      prompt: "Understand how this film solves the sound phase. Match sound choices, silence, and texture to the film's concrete expression.",
      targets: takeMissionTargets(brief.soundTargets),
      learningFocus: "Use sound as a production choice, not generic mood.",
    }),
    makeMission({
      id: createMissionId(brief, "reflection"),
      phase: "reflection",
      title: "What the film teaches you",
      prompt: "This is not a new film, but a case in how the film is built. Summarize what the production choices teach you.",
      targets: takeMissionTargets(brief.learningGoals),
      learningFocus: "Make the learning specific to this film and its built solutions.",
    }),
  ];
}

export function getScenarioProductionBrief(scenarioId: string): ScenarioProductionBrief | undefined {
  const brief = scenarioProductionBriefs[scenarioId];
  return brief ? { ...brief, briefType: "production_case" } : undefined;
}

// Preserve all existing handcrafted and previously registered mission choices.
export function resolveRegisteredScenarioProductionBrief(scenario: FilmScenarioSeed): ScenarioProductionBrief | undefined {
  return getScenarioProductionBrief(scenario.id)
    ?? getRussianArkProductionBrief(scenario)
    ?? getAtanarjuatProductionBrief(scenario)
    ?? getEarlyCinemaExpansionProductionBrief(scenario)
    ?? getNorwegianCanonExpansionProductionBrief(scenario);
}

export function resolveScenarioProductionBrief(scenario: FilmScenarioSeed): ScenarioProductionBrief {
  return resolveRegisteredScenarioProductionBrief(scenario)
    ?? getVerifiedHistoryMappedProductionBrief(scenario)
    ?? getFallbackScenarioProductionBrief(scenario);
}

export function getFallbackScenarioProductionBrief(scenario: FilmScenarioSeed): ScenarioProductionBrief {
  return {
    scenarioId: scenario.id,
    briefType: "seed_fallback",
    title: `${scenario.film.title} production brief`,
    logline: scenario.production_challenge,
    genreTargets: scenario.film.genres.length > 0 ? [...scenario.film.genres] : ["Drama"],
    toneTargets: ["Treat this as an imported seed pending film-specific design", "Keep choices readable"],
    screenplayTargets: ["Focus the central conflict", "Use the seeded learning goals as provisional guidance"],
    cinematographyTargets: ["Choose spaces that support the conflict", "Frame the player task clearly"],
    editingTargets: ["Keep story turns legible", "Build rhythm around consequences"],
    soundTargets: ["Support tone without overexplaining", "Use silence and texture as pressure"],
    learningGoals: [...scenario.learning_goals_seed],
    verificationStatus: "seeded"
  };
}
