import type { HistoricalFilmScenario } from "./earlyCinemaExpansion.js";
import type { ModernCanonExpansionDefinition } from "./modernCanonExpansion.js";

// Editorial learning prompts, not verified production equipment or workflow claims.
export const norwegianCanonExpansionDefinitions = [
  {
    "id": "scenario_fant_1937",
    "title": "Fant",
    "originalTitle": "Fant",
    "aliases": [],
    "year": 1937,
    "directors": [
      "Tancred Ibsen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Early Norwegian sound cinema and literary realism",
    "tone": "Film-specific interpretive study",
    "premise": "Follow a vulnerable runaway in a coastal itinerant community.",
    "screenplay": "Adapt social conflict through character action rather than exposition.",
    "image": "Use coastal geography and confined boat interiors to express vulnerability.",
    "editing": "Alternate pursuit and enclosure to sustain pressure.",
    "sound": "Contrast water, voices and confined spaces.",
    "learning": "Study early norwegian sound cinema and literary realism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_battle_for_heavy_water_1948",
    "title": "Kampen om tungtvannet",
    "originalTitle": "Kampen om tungtvannet",
    "aliases": [
      "The Battle for Heavy Water",
      "Operation Swallow"
    ],
    "year": 1948,
    "directors": [
      "Jean Dréville",
      "Titus Vibe-Müller"
    ],
    "genres": [
      "War",
      "Drama"
    ],
    "tradition": "Postwar reconstruction and documentary realism",
    "tone": "Film-specific interpretive study",
    "premise": "Reconstruct a historical resistance episode while distinguishing testimony from dramatization.",
    "screenplay": "Build a collective narrative around documented decisions.",
    "image": "Distinguish archival material and reconstructed action in visual planning.",
    "editing": "Keep chronology and evidential transitions clear.",
    "sound": "Use dialogue and environmental sound to ground reconstructed scenes.",
    "learning": "Study postwar reconstruction and documentary realism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_cold_tracks_1962",
    "title": "Kalde spor",
    "originalTitle": "Kalde spor",
    "aliases": [
      "Cold Tracks"
    ],
    "year": 1962,
    "directors": [
      "Arne Skouen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Postwar psychological modernism",
    "tone": "Film-specific interpretive study",
    "premise": "Return a guilt-ridden guide to the landscape of his wartime decisions.",
    "screenplay": "Use memory to complicate responsibility.",
    "image": "Make winter terrain a psychological space.",
    "editing": "Control the return of past events through flashbacks.",
    "sound": "Use wind and silence as emotional pressure.",
    "learning": "Study postwar psychological modernism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_an_magritt_1969",
    "title": "An-Magritt",
    "originalTitle": "An-Magritt",
    "aliases": [],
    "year": 1969,
    "directors": [
      "Arne Skouen"
    ],
    "genres": [
      "Drama",
      "History"
    ],
    "tradition": "Historical literary adaptation",
    "tone": "Film-specific interpretive study",
    "premise": "Follow a woman struggling for dignity in a historical mining community.",
    "screenplay": "Translate social hierarchy into concrete relationships.",
    "image": "Use terrain, costumes and labor to establish period.",
    "editing": "Balance intimate scenes against collective activity.",
    "sound": "Build the world through work sounds and dialogue.",
    "learning": "Study historical literary adaptation through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_wives_1975",
    "title": "Hustruer",
    "originalTitle": "Hustruer",
    "aliases": [
      "Wives"
    ],
    "year": 1975,
    "directors": [
      "Anja Breien"
    ],
    "genres": [
      "Drama",
      "Comedy"
    ],
    "tradition": "Feminist ensemble cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Follow three friends temporarily refusing expected domestic roles.",
    "screenplay": "Use conversation and shifting alliances to reveal social expectations.",
    "image": "Stage group encounters with equal attention to reactions.",
    "editing": "Preserve pauses and conversational turns.",
    "sound": "Let overlapping voices and public ambience carry social friction.",
    "learning": "Study feminist ensemble cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_orions_belt_1985",
    "title": "Orions belte",
    "originalTitle": "Orions belte",
    "aliases": [
      "Orion's Belt"
    ],
    "year": 1985,
    "directors": [
      "Ola Solum",
      "Tristan de Vere Cole"
    ],
    "genres": [
      "Action",
      "Thriller"
    ],
    "tradition": "Norwegian commercial thriller and Arctic location cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Place a civilian crew inside a geopolitical crisis.",
    "screenplay": "Escalate ordinary decisions into political jeopardy.",
    "image": "Use scale, weather and limited visibility to shape suspense.",
    "editing": "Balance the crew's perspective against withheld information.",
    "sound": "Build maritime atmosphere and tension without overexplaining.",
    "learning": "Study norwegian commercial thriller and arctic location cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_pathfinder_1987",
    "title": "Veiviseren",
    "originalTitle": "Ofelaš",
    "aliases": [
      "Pathfinder",
      "Ofelas"
    ],
    "year": 1987,
    "directors": [
      "Nils Gaup"
    ],
    "genres": [
      "Drama",
      "Adventure"
    ],
    "tradition": "Sámi-language Indigenous cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Develop a survival narrative rooted in Sámi storytelling and cultural context.",
    "screenplay": "Ground choices in community, responsibility and oral tradition.",
    "image": "Treat winter landscape and movement as dramatic elements.",
    "editing": "Build tension through changing knowledge and landscape continuity.",
    "sound": "Respect the language, voices and environmental sound.",
    "learning": "Study sámi-language indigenous cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_death_at_oslo_central_1990",
    "title": "Døden på Oslo S",
    "originalTitle": "Døden på Oslo S",
    "aliases": [
      "Death at Oslo Central"
    ],
    "year": 1990,
    "directors": [
      "Eva Isaksen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian urban youth cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Follow young people confronting vulnerability around the city station.",
    "screenplay": "Give young characters agency within social pressures.",
    "image": "Use real urban geography to map relationships.",
    "editing": "Follow shifting alliances without sensationalizing hardship.",
    "sound": "Use street ambience and music to locate youth culture.",
    "learning": "Study norwegian urban youth cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_uno_2004",
    "title": "Uno",
    "originalTitle": "Uno",
    "aliases": [],
    "year": 2004,
    "directors": [
      "Aksel Hennie",
      "John Andreas Andersen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Urban social realism",
    "tone": "Film-specific interpretive study",
    "premise": "Follow a young man caught between loyalty and responsibility.",
    "screenplay": "Make obligations collide through concrete decisions.",
    "image": "Use gyms and streets to shape social space.",
    "editing": "Contrast physical urgency and private reflection.",
    "sound": "Use training sounds and urban ambience.",
    "learning": "Study urban social realism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_out_of_nature_2014",
    "title": "Mot naturen",
    "originalTitle": "Mot naturen",
    "aliases": [
      "Out of Nature"
    ],
    "year": 2014,
    "directors": [
      "Ole Giæver",
      "Marte Vold"
    ],
    "genres": [
      "Drama",
      "Comedy"
    ],
    "tradition": "Subjective contemporary realism",
    "tone": "Film-specific interpretive study",
    "premise": "Contrast a solitary mountain excursion with an unfiltered inner life.",
    "screenplay": "Build friction between thoughts and actions.",
    "image": "Frame the body within ordinary landscape rather than heroic spectacle.",
    "editing": "Use associations between movement and remembered life.",
    "sound": "Balance internal speech with outdoor sound.",
    "learning": "Study subjective contemporary realism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_thelma_2017",
    "title": "Thelma",
    "originalTitle": "Thelma",
    "aliases": [],
    "year": 2017,
    "directors": [
      "Joachim Trier"
    ],
    "genres": [
      "Drama",
      "Thriller",
      "Horror"
    ],
    "tradition": "Psychological supernatural cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Explore a young woman's desire and fear through subjective disruptions.",
    "screenplay": "Withhold the rules of the supernatural as relationships develop.",
    "image": "Use everyday spaces and visual motifs to destabilize perception.",
    "editing": "Control temporal revelation and subjective transitions.",
    "sound": "Contrast quiet intimacy with unsettling sound design.",
    "learning": "Study psychological supernatural cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_what_will_people_say_2017",
    "title": "Hva vil folk si",
    "originalTitle": "Hva vil folk si",
    "aliases": [
      "What Will People Say"
    ],
    "year": 2017,
    "directors": [
      "Iram Haq"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Transnational social realism",
    "tone": "Film-specific interpretive study",
    "premise": "Follow a teenager navigating conflicting family and social expectations.",
    "screenplay": "Develop multiple perspectives without excusing coercion.",
    "image": "Contrast social environments and the protagonist's access to space.",
    "editing": "Maintain her point of view across geographic transitions.",
    "sound": "Use multilingual dialogue and everyday sound respectfully.",
    "learning": "Study transnational social realism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_beware_of_children_2019",
    "title": "Barn",
    "originalTitle": "Barn",
    "aliases": [
      "Beware of Children"
    ],
    "year": 2019,
    "directors": [
      "Dag Johan Haugerud"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Ethical ensemble drama",
    "tone": "Film-specific interpretive study",
    "premise": "Explore how a school community responds to a tragic incident.",
    "screenplay": "Allow competing accounts to reveal ethical uncertainty.",
    "image": "Stage conversations so authority and vulnerability remain visible.",
    "editing": "Distribute information across an ensemble without easy verdicts.",
    "sound": "Preserve pauses, everyday voices and acoustic space.",
    "learning": "Study ethical ensemble drama through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_hope_2019",
    "title": "Håp",
    "originalTitle": "Håp",
    "aliases": [
      "Hope"
    ],
    "year": 2019,
    "directors": [
      "Maria Sødahl"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Intimate autobiographically inspired drama",
    "tone": "Film-specific interpretive study",
    "premise": "Explore how a serious diagnosis changes an established relationship.",
    "screenplay": "Build conflict through practical and emotional demands.",
    "image": "Use intimate framing and ordinary domestic environments.",
    "editing": "Allow performance and silence to determine rhythm.",
    "sound": "Keep voices and room tone exposed.",
    "learning": "Study intimate autobiographically inspired drama through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_the_painter_and_the_thief_2020",
    "title": "Kunstneren og tyven",
    "originalTitle": "Kunstneren og tyven",
    "aliases": [
      "The Painter and the Thief"
    ],
    "year": 2020,
    "directors": [
      "Benjamin Ree"
    ],
    "genres": [
      "Documentary"
    ],
    "tradition": "Observational documentary and ethical authorship",
    "tone": "Film-specific interpretive study",
    "premise": "Explore a changing relationship between an artist and a man who stole her work.",
    "screenplay": "Structure documentary material around changing understandings of both subjects.",
    "image": "Distinguish observation from portraiture and self-presentation.",
    "editing": "Revisit events with additional context without falsifying chronology.",
    "sound": "Use testimony and ambient sound without overstating certainty.",
    "learning": "Study observational documentary and ethical authorship through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_ninjababy_2021",
    "title": "Ninjababy",
    "originalTitle": "Ninjababy",
    "aliases": [],
    "year": 2021,
    "directors": [
      "Yngvild Sve Flikke"
    ],
    "genres": [
      "Comedy",
      "Drama"
    ],
    "tradition": "Hybrid animation and live-action comedy",
    "tone": "Film-specific interpretive study",
    "premise": "Follow an illustrator confronting an unexpected pregnancy.",
    "screenplay": "Use humor to preserve agency and contradiction.",
    "image": "Develop animation as subjective commentary alongside live action.",
    "editing": "Time transitions between drawn and photographed material.",
    "sound": "Coordinate animated voices with naturalistic dialogue.",
    "learning": "Study hybrid animation and live-action comedy through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_the_innocents_2021",
    "title": "De uskyldige",
    "originalTitle": "De uskyldige",
    "aliases": [
      "The Innocents"
    ],
    "year": 2021,
    "directors": [
      "Eskil Vogt"
    ],
    "genres": [
      "Horror",
      "Drama"
    ],
    "tradition": "Child-centered psychological horror",
    "tone": "Film-specific interpretive study",
    "premise": "Explore unsettling changes in children's relationships.",
    "screenplay": "Keep moral decisions grounded in child perspectives.",
    "image": "Use ordinary residential space and child-height viewpoints.",
    "editing": "Build dread through duration and restrained revelation.",
    "sound": "Use everyday sound and selective silence.",
    "learning": "Study child-centered psychological horror through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_gritt_2021",
    "title": "Gritt",
    "originalTitle": "Gritt",
    "aliases": [],
    "year": 2021,
    "directors": [
      "Itonje Søimer Guttormsen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Experimental realism and performance art",
    "tone": "Film-specific interpretive study",
    "premise": "Follow an artist attempting to realize a project amid institutional barriers.",
    "screenplay": "Let contradictory ambitions and material constraints shape scenes.",
    "image": "Explore the boundary between performance and everyday observation.",
    "editing": "Use fragmentation to reflect artistic uncertainty.",
    "sound": "Contrast institutional speech with performance and environmental sound.",
    "learning": "Study experimental realism and performance art through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_let_the_river_flow_2023",
    "title": "Ellos eatnu – La elva leve",
    "originalTitle": "Ellos eatnu – La elva leve",
    "aliases": [
      "Let the River Flow",
      "La elva leve"
    ],
    "year": 2023,
    "directors": [
      "Ole Giæver"
    ],
    "genres": [
      "Drama",
      "History"
    ],
    "tradition": "Sámi historical cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Explore political awakening during the Alta conflict.",
    "screenplay": "Connect personal identity to collective history without flattening differences.",
    "image": "Use landscape, period details and community spaces responsibly.",
    "editing": "Balance personal progression and historical context.",
    "sound": "Respect Sámi language and distinguish reconstructed sound from archive.",
    "learning": "Study sámi historical cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_armand_2024",
    "title": "Armand",
    "originalTitle": "Armand",
    "aliases": [],
    "year": 2024,
    "directors": [
      "Halfdan Ullmann Tøndel"
    ],
    "genres": [
      "Drama",
      "Thriller"
    ],
    "tradition": "Chamber drama and institutional power",
    "tone": "Film-specific interpretive study",
    "premise": "Place adults in a school meeting where conflicting accounts escalate.",
    "screenplay": "Build uncertainty through changing alliances rather than a definitive reconstruction.",
    "image": "Use corridors and rooms as constraints on interaction.",
    "editing": "Control revelation through reactions and scene duration.",
    "sound": "Use voices and acoustics to establish pressure.",
    "learning": "Study chamber drama and institutional power through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_the_ugly_stepsister_2025",
    "title": "Den stygge stesøsteren",
    "originalTitle": "Den stygge stesøsteren",
    "aliases": [
      "The Ugly Stepsister"
    ],
    "year": 2025,
    "directors": [
      "Emilie Blichfeldt"
    ],
    "genres": [
      "Horror",
      "Fantasy"
    ],
    "tradition": "Fairy-tale revision and body horror",
    "tone": "Film-specific interpretive study",
    "premise": "Reframe a familiar fairy tale around the pressure of beauty standards.",
    "screenplay": "Make bodily transformation reveal social demands.",
    "image": "Plan prosthetics, costume and framing as expressive devices.",
    "editing": "Balance fairy-tale rhythm and discomfort.",
    "sound": "Use tactile sound and restraint to support subjective experience.",
    "learning": "Study fairy-tale revision and body horror through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_laila_1929",
    "title": "Laila",
    "originalTitle": "Laila",
    "aliases": [],
    "year": 1929,
    "directors": [
      "George Schnéevoigt"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian silent cinema and representation of Sámi communities",
    "tone": "Film-specific interpretive study",
    "premise": "Study a silent-era melodrama while critically examining its cultural representation.",
    "screenplay": "Use visual action and intertitles to convey conflict.",
    "image": "Examine landscape and the construction of cultural difference.",
    "editing": "Build legible silent-era continuity across spaces.",
    "sound": "Treat any modern accompaniment as a separate interpretive layer.",
    "learning": "Study norwegian silent cinema and representation of sámi communities through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_death_is_a_caress_1949",
    "title": "Døden er et kjærtegn",
    "originalTitle": "Døden er et kjærtegn",
    "aliases": [
      "Death Is a Caress"
    ],
    "year": 1949,
    "directors": [
      "Edith Carlmar"
    ],
    "genres": [
      "Drama",
      "Crime"
    ],
    "tradition": "Norwegian noir and women's filmmaking",
    "tone": "Film-specific interpretive study",
    "premise": "Explore desire and class through a relationship headed toward crisis.",
    "screenplay": "Build moral ambiguity through social and personal choices.",
    "image": "Use domestic and working spaces to express class tension.",
    "editing": "Control revelation and shifts in perspective.",
    "sound": "Use dialogue and silence to expose power.",
    "learning": "Study norwegian noir and women's filmmaking through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_nine_lives_1957",
    "title": "Ni liv",
    "originalTitle": "Ni liv",
    "aliases": [
      "Nine Lives"
    ],
    "year": 1957,
    "directors": [
      "Arne Skouen"
    ],
    "genres": [
      "War",
      "Drama"
    ],
    "tradition": "Norwegian survival cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Follow a wartime fugitive dependent on others for survival.",
    "screenplay": "Build suspense through endurance and collective assistance.",
    "image": "Make terrain and weather dramatically legible.",
    "editing": "Alternate individual endurance with helpers' perspectives.",
    "sound": "Use wind, silence and physical effort.",
    "learning": "Study norwegian survival cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_the_hunt_1959",
    "title": "Jakten",
    "originalTitle": "Jakten",
    "aliases": [
      "The Hunt"
    ],
    "year": 1959,
    "directors": [
      "Erik Løchen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian cinematic modernism",
    "tone": "Film-specific interpretive study",
    "premise": "Explore a triangle through a hunting trip and an unstable narration.",
    "screenplay": "Expose the act of storytelling through direct address and uncertainty.",
    "image": "Contrast mountain landscapes with relational tension.",
    "editing": "Experiment with nonlinear order and competing viewpoints.",
    "sound": "Study the interplay of commentary and jazz.",
    "learning": "Study norwegian cinematic modernism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_hunger_1966",
    "title": "Sult",
    "originalTitle": "Sult",
    "aliases": [
      "Hunger"
    ],
    "year": 1966,
    "directors": [
      "Henning Carlsen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Scandinavian modernist literary adaptation",
    "tone": "Film-specific interpretive study",
    "premise": "Follow an impoverished writer through a city filtered by unstable perception.",
    "screenplay": "Translate interiority into encounters and behavior.",
    "image": "Use urban space and close observation to express isolation.",
    "editing": "Build associations rather than conventional explanatory transitions.",
    "sound": "Let urban voices and silence reflect subjective attention.",
    "learning": "Study scandinavian modernist literary adaptation through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_remonstrance_1972",
    "title": "Motforestilling",
    "originalTitle": "Motforestilling",
    "aliases": [
      "Remonstrance"
    ],
    "year": 1972,
    "directors": [
      "Erik Løchen"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian reflexive and modular cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Explore a film production whose fiction and political reality overlap.",
    "screenplay": "Develop scenes that retain meaning in alternative sequences.",
    "image": "Distinguish and blur the production and fictional spaces.",
    "editing": "Test reordered sequences and compare changes in interpretation.",
    "sound": "Use dialogue and sound bridges to complicate narrative levels.",
    "learning": "Study norwegian reflexive and modular cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_pinchcliffe_grand_prix_1975",
    "title": "Flåklypa Grand Prix",
    "originalTitle": "Flåklypa Grand Prix",
    "aliases": [
      "The Pinchcliffe Grand Prix"
    ],
    "year": 1975,
    "directors": [
      "Ivo Caprino"
    ],
    "genres": [
      "Animation",
      "Comedy"
    ],
    "tradition": "Norwegian stop-motion animation",
    "tone": "Film-specific interpretive study",
    "premise": "Build a miniature world and an escalating race narrative.",
    "screenplay": "Balance ensemble comedy and clear visual stakes.",
    "image": "Plan puppet staging, scale and miniature sets.",
    "editing": "Maintain spatial continuity and comic timing.",
    "sound": "Coordinate voice, effects and music with animated movement.",
    "learning": "Study norwegian stop-motion animation through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_betrayal_1981",
    "title": "Løperjenten",
    "originalTitle": "Løperjenten",
    "aliases": [
      "Betrayal"
    ],
    "year": 1981,
    "directors": [
      "Vibeke Løkkeberg"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Child-centered memory cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Explore childhood experience in a postwar urban community.",
    "screenplay": "Use partial understanding rather than adult exposition.",
    "image": "Frame familiar environments from a child's perspective.",
    "editing": "Use memory and episodic encounters to shape time.",
    "sound": "Distinguish adult speech from what the child understands.",
    "learning": "Study child-centered memory cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_farewell_solidarity_1985",
    "title": "Adjø solidaritet",
    "originalTitle": "Adjø solidaritet",
    "aliases": [
      "Farewell Illusions",
      "Adjø, solidaritet"
    ],
    "year": 1985,
    "directors": [
      "Svend Wam",
      "Petter Vennerød"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian political generation cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Examine a generation's ideals and compromises across time.",
    "screenplay": "Connect personal histories with political contradictions.",
    "image": "Use ensemble staging to contrast social environments.",
    "editing": "Organize memory, present and dreams into a coherent argument.",
    "sound": "Use speech and music to contrast generations.",
    "learning": "Study norwegian political generation cinema through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_x_1986",
    "title": "X",
    "originalTitle": "X",
    "aliases": [],
    "year": 1986,
    "directors": [
      "Oddvar Einarson"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian independent modernism",
    "tone": "Film-specific interpretive study",
    "premise": "Explore a marginal relationship and urban alienation.",
    "screenplay": "Let encounters and withheld motives drive the narrative.",
    "image": "Use city space and observational framing to convey distance.",
    "editing": "Allow ellipses and ambiguity without losing character orientation.",
    "sound": "Use ambient urban texture and restrained dialogue.",
    "learning": "Study norwegian independent modernism through the relationship between form, performance and production decisions."
  },
  {
    "id": "scenario_reprise_2006",
    "title": "Reprise",
    "originalTitle": "Reprise",
    "aliases": [],
    "year": 2006,
    "directors": [
      "Joachim Trier"
    ],
    "genres": [
      "Drama"
    ],
    "tradition": "Norwegian contemporary auteur cinema",
    "tone": "Film-specific interpretive study",
    "premise": "Follow two aspiring writers through divergent imagined and lived futures.",
    "screenplay": "Build counterfactual possibilities around friendship and ambition.",
    "image": "Contrast urban observation with subjective images.",
    "editing": "Use flashforwards, ellipses and montage to change narrative perspective.",
    "sound": "Coordinate voiceover, music and conversational rhythm.",
    "learning": "Study norwegian contemporary auteur cinema through the relationship between form, performance and production decisions."
  }
] as const satisfies readonly ModernCanonExpansionDefinition[];

// Runtime of the edition listed in Filmoteket catalogue records, checked 2026-12-04. Unknown remains zero.
const filmoteketRuntimeMinutes: Readonly<Record<string, number>> = {
  "scenario_fant_1937": 95,
  "scenario_battle_for_heavy_water_1948": 107,
  "scenario_cold_tracks_1962": 90,
  "scenario_an_magritt_1969": 100,
  "scenario_wives_1975": 84,
  "scenario_orions_belt_1985": 89,
  "scenario_pathfinder_1987": 83,
  "scenario_death_at_oslo_central_1990": 99,
  "scenario_out_of_nature_2014": 80,
  "scenario_thelma_2017": 117,
  "scenario_what_will_people_say_2017": 106,
  "scenario_beware_of_children_2019": 157,
  "scenario_hope_2019": 125,
  "scenario_the_painter_and_the_thief_2020": 102,
  "scenario_ninjababy_2021": 103,
  "scenario_the_innocents_2021": 117,
  "scenario_gritt_2021": 118,
  "scenario_let_the_river_flow_2023": 120,
  "scenario_armand_2024": 117,
  "scenario_the_ugly_stepsister_2025": 109
};

// Reference editions from cinema, archive, festival and classification catalogues, checked 2026-12-04.
// Edition length can vary; these values are not universal running times.
const otherRuntimeEvidence: Readonly<Record<string, { readonly minutes: number; readonly url: string }>> = {
  "scenario_laila_1929": {
    "minutes": 165,
    "url": "https://www.bfi.org.uk/film/70fb1c64-7a68-5e41-a73b-cc6e9fe83e25/laila"
  },
  "scenario_death_is_a_caress_1949": {
    "minutes": 88,
    "url": "https://www.cinemateket.no/filmer/doden-er-et-kjaertegn"
  },
  "scenario_nine_lives_1957": {
    "minutes": 99,
    "url": "https://www.cinemateket.no/filmer/ni-liv"
  },
  "scenario_the_hunt_1959": {
    "minutes": 94,
    "url": "https://filmrommet.no/home/jakten"
  },
  "scenario_hunger_1966": {
    "minutes": 110,
    "url": "https://www.cinemateket.no/filmer/sult"
  },
  "scenario_remonstrance_1972": {
    "minutes": 97,
    "url": "https://www.cinemateket.no/filmer/motforestilling"
  },
  "scenario_pinchcliffe_grand_prix_1975": {
    "minutes": 87,
    "url": "https://www.medietilsynet.no/filmdatabasen/8571"
  },
  "scenario_betrayal_1981": {
    "minutes": 110,
    "url": "https://www.cinemateket.no/filmer/loperjenten"
  },
  "scenario_farewell_solidarity_1985": {
    "minutes": 141,
    "url": "https://www.cinemateket.no/filmer/adjo-solidaritet"
  },
  "scenario_x_1986": {
    "minutes": 94,
    "url": "https://www.cinemateket.no/filmer/x"
  },
  "scenario_uno_2004": {
    "minutes": 102,
    "url": "https://www.cinemateket.no/filmer/uno"
  },
  "scenario_reprise_2006": {
    "minutes": 105,
    "url": "https://iffr.com/en/iffr/2007/films/reprise"
  }
};

const IDENTITY_GUARDED_IDS: ReadonlySet<string> = new Set(
  norwegianCanonExpansionDefinitions.map((definition) => definition.id),
);

function normalizeNorwegianCanonTitle(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function directorsOverlap(
  scenario: HistoricalFilmScenario,
  definition: ModernCanonExpansionDefinition,
): boolean {
  const scenarioDirectors = scenario.film.directors.map(normalizeNorwegianCanonTitle);
  return definition.directors
    .map(normalizeNorwegianCanonTitle)
    .some((director) => scenarioDirectors.includes(director));
}

export function scenarioMatchesNorwegianCanonDefinition(
  scenario: HistoricalFilmScenario,
  definition: ModernCanonExpansionDefinition,
): boolean {
  if (scenario.id === definition.id) return true;
  if (scenario.film.year !== definition.year) return false;

  const scenarioTitles = [scenario.film.title, scenario.film.original_title]
    .map(normalizeNorwegianCanonTitle);
  const definitionTitles = [definition.title, definition.originalTitle, ...(definition.aliases ?? [])]
    .map(normalizeNorwegianCanonTitle);
  if (!scenarioTitles.some((title) => definitionTitles.includes(title))) return false;

  if (!IDENTITY_GUARDED_IDS.has(definition.id)) return true;

  const normalizedEnglishTitle = normalizeNorwegianCanonTitle(definition.title);
  const identityTitles = [definition.originalTitle, ...(definition.aliases ?? [])]
    .map(normalizeNorwegianCanonTitle)
    .filter((title) => title && title !== normalizedEnglishTitle);
  const originalTitleMatches = identityTitles.includes(
    normalizeNorwegianCanonTitle(scenario.film.original_title),
  );

  return originalTitleMatches || directorsOverlap(scenario, definition);
}

export function getNorwegianCanonExpansionDefinition(
  scenario: HistoricalFilmScenario,
): ModernCanonExpansionDefinition | undefined {
  return norwegianCanonExpansionDefinitions.find((definition) => (
    scenarioMatchesNorwegianCanonDefinition(scenario, definition)
  ));
}

export function mergeNorwegianCanonExpansion(
  baseScenarios: readonly HistoricalFilmScenario[],
): readonly HistoricalFilmScenario[] {
  const merged = [...baseScenarios];
  let nextPosition = Math.max(0, ...baseScenarios.map((scenario) => scenario.source.position)) + 1;
  for (const definition of norwegianCanonExpansionDefinitions) {
    if (merged.some((scenario) => scenarioMatchesNorwegianCanonDefinition(scenario, definition))) continue;
    merged.push(createNorwegianCanonScenario(definition, nextPosition));
    nextPosition += 1;
  }
  return merged;
}

function createNorwegianCanonScenario(
  definition: ModernCanonExpansionDefinition,
  position: number,
): HistoricalFilmScenario {
  const genreKeys = definition.genres.map(toGenreKey);
  return {
    id: definition.id,
    status: "manual_norwegian_canon_case_needs_source_verification",
    source: {
      list_id: "manual_norwegian_canon_expansion_20261204",
      position,
      imdb_id: `manual_${definition.id.replace(/^scenario_/, "")}`,
      url: `https://www.imdb.com/find/?q=${encodeURIComponent(`${definition.title} ${definition.year}`)}`,
    },
    film: {
      title: definition.title,
      original_title: definition.originalTitle,
      year: definition.year,
      title_type: "Movie",
      runtime_mins: filmoteketRuntimeMinutes[definition.id] ?? otherRuntimeEvidence[definition.id]?.minutes ?? 0,
      directors: definition.directors,
      genres: definition.genres,
      genre_keys: genreKeys,
      imdb_rating: 0,
      user_rating: 0,
    },
    scenario_type: getScenarioType(definition.genres),
    production_challenge: definition.premise,
    required_choices_seed: {
      screenplay: ["film_specific_structure", "historical_and_social_context", "character_pressure"],
      camera: ["film_specific_image_system", "spatial_design", "performance_viewpoint"],
      editing: ["film_specific_editing_method", "duration_and_rhythm", "information_control"],
      sound: ["film_specific_sound_method", "voice_music_and_silence"],
      themes: ["norwegian_cinema", "regional_film_history", "craft_consequence"],
    },
    phases: sharedProductionCasePhases,
    learning_goals_seed: [
      definition.learning,
      `Connect ${definition.tradition.toLowerCase()} to concrete production choices.`,
      "Distinguish provisional film mapping from completed source verification.",
    ],
    manual_enrichment_needed: [
      "source_backed_historical_profile",
      "department_level_craft_sources",
      "verified_camera_editing_and_sound_specifications",
      "norwegian_film_context_review",
    ],
  };
}

function toGenreKey(genre: string): string {
  return genre.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

function getScenarioType(genres: readonly string[]): string {
  if (genres.includes("Documentary")) return "documentary_production";
  if (genres.includes("Animation")) return "animation_production";
  if (genres.some((genre) => ["Horror", "Crime", "Mystery", "Thriller"].includes(genre))) return "crime_thriller_production";
  if (genres.includes("Comedy")) return "comedy_production";
  if (genres.includes("Romance")) return "romance_drama_production";
  return "drama_production";
}

const sharedProductionCasePhases = [
  { id: "development", label: "Development", player_task: "Define the production problem and the film-specific dramatic system." },
  { id: "preproduction", label: "Pre-production", player_task: "Translate the film's formal method into concrete department choices." },
  { id: "production", label: "Production", player_task: "Execute performance, image and sound choices under the case constraints." },
  { id: "postproduction", label: "Post-production", player_task: "Shape rhythm, information and consequence through editing and sound." },
] as const;
