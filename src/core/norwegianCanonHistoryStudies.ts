import { norwegianCanonExpansionDefinitions, scenarioMatchesNorwegianCanonDefinition } from "./norwegianCanonExpansion.js";
import type { HistoricalFilmScenario } from "./earlyCinemaExpansion.js";

// Comparative reading guides, separate from the canonical chapter audits.
// A retrospective or cross-national comparison does not change chapter chronology.
export const norwegianCanonHistoryPlacements = [
  {
    "scenarioId": "scenario_laila_1929",
    "chapterNumber": 10,
    "note": "Late silent cinema outside the dominant production centres; compare landscape, intertitles and the representation of Sámi communities."
  },
  {
    "scenarioId": "scenario_fant_1937",
    "chapterNumber": 13,
    "note": "Norwegian sound-era literary adaptation as a comparative case in European realism and social hierarchy."
  },
  {
    "scenarioId": "scenario_battle_for_heavy_water_1948",
    "chapterNumber": 15,
    "note": "Postwar retrospective comparison: dramatized wartime resistance and the distinction between reconstruction and evidence."
  },
  {
    "scenarioId": "scenario_death_is_a_caress_1949",
    "chapterNumber": 18,
    "note": "Norwegian comparison with postwar noir and melodrama; examine class, gender and Edith Carlmar's authorship rather than treating the film as Hollywood production."
  },
  {
    "scenarioId": "scenario_nine_lives_1957",
    "chapterNumber": 15,
    "note": "Postwar retrospective comparison: the memory of wartime resistance, endurance and civilian assistance."
  },
  {
    "scenarioId": "scenario_the_hunt_1959",
    "chapterNumber": 19,
    "note": "Norwegian modernism alongside European New Waves: direct address, uncertain narration and competing accounts."
  },
  {
    "scenarioId": "scenario_cold_tracks_1962",
    "chapterNumber": 19,
    "note": "Memory, guilt and nonlinear storytelling in Norwegian postwar modernism."
  },
  {
    "scenarioId": "scenario_hunger_1966",
    "chapterNumber": 19,
    "note": "Scandinavian literary modernism: subjective urban space, performance and adaptation."
  },
  {
    "scenarioId": "scenario_an_magritt_1969",
    "chapterNumber": 25,
    "note": "Compare national literary adaptation and historical production design with European auteur traditions."
  },
  {
    "scenarioId": "scenario_remonstrance_1972",
    "chapterNumber": 22,
    "note": "Modular editing and reflexive political filmmaking challenge the authority of a fixed narrative."
  },
  {
    "scenarioId": "scenario_wives_1975",
    "chapterNumber": 22,
    "note": "Feminist ensemble cinema and the social organization of domestic labor."
  },
  {
    "scenarioId": "scenario_pinchcliffe_grand_prix_1975",
    "chapterNumber": 24,
    "note": "A Norwegian popular-cinema comparison: miniature worlds, puppet animation and event-film appeal; not an example of Hollywood conglomerate production."
  },
  {
    "scenarioId": "scenario_betrayal_1981",
    "chapterNumber": 22,
    "note": "Childhood perspective, memory and gendered family relations in Vibeke Løkkeberg's cinema."
  },
  {
    "scenarioId": "scenario_farewell_solidarity_1985",
    "chapterNumber": 22,
    "note": "Political generation cinema: the gap between radical ideals and later personal and professional compromises."
  },
  {
    "scenarioId": "scenario_orions_belt_1985",
    "chapterNumber": 24,
    "note": "Norwegian genre cinema and Arctic settings as a comparison with late-century commercial action filmmaking."
  },
  {
    "scenarioId": "scenario_x_1986",
    "chapterNumber": 25,
    "note": "Independent Norwegian modernism: urban fragments, marginality and unequal power."
  },
  {
    "scenarioId": "scenario_pathfinder_1987",
    "chapterNumber": 25,
    "note": "Sámi-language filmmaking, oral storytelling and cultural self-representation in an international film context."
  },
  {
    "scenarioId": "scenario_death_at_oslo_central_1990",
    "chapterNumber": 26,
    "note": "Norwegian urban youth cinema at the beginning of the post-Cold War period; place and social vulnerability."
  },
  {
    "scenarioId": "scenario_uno_2004",
    "chapterNumber": 26,
    "note": "Contemporary Norwegian social realism, urban locations and the conflict between family and social loyalties."
  },
  {
    "scenarioId": "scenario_reprise_2006",
    "chapterNumber": 30,
    "note": "Narration, counterfactual futures and montage in contemporary European auteur cinema."
  },
  {
    "scenarioId": "scenario_out_of_nature_2014",
    "chapterNumber": 30,
    "note": "Subjective realism and the contrast between inner monologue and observable action."
  },
  {
    "scenarioId": "scenario_thelma_2017",
    "chapterNumber": 27,
    "note": "Digital image construction, anamorphic photography and the integration of supernatural effects into a naturalistic setting."
  },
  {
    "scenarioId": "scenario_what_will_people_say_2017",
    "chapterNumber": 30,
    "note": "Transnational family drama: multilingual performance, casting and cultural agency."
  },
  {
    "scenarioId": "scenario_beware_of_children_2019",
    "chapterNumber": 30,
    "note": "Ethical ensemble drama and the circulation of conflicting accounts in an institution."
  },
  {
    "scenarioId": "scenario_hope_2019",
    "chapterNumber": 30,
    "note": "Autobiographically inspired drama and the distinction between personal experience and fictional performance."
  },
  {
    "scenarioId": "scenario_the_painter_and_the_thief_2020",
    "chapterNumber": 30,
    "note": "Documentary authorship: shifting perspectives, long-term observation and the ethics of editing."
  },
  {
    "scenarioId": "scenario_ninjababy_2021",
    "chapterNumber": 30,
    "note": "Hybrid live-action and animation: subjective commentary and coordination between editors and animators."
  },
  {
    "scenarioId": "scenario_the_innocents_2021",
    "chapterNumber": 30,
    "note": "Contemporary psychological horror: daylight, childhood perception and everyday residential space."
  },
  {
    "scenarioId": "scenario_gritt_2021",
    "chapterNumber": 30,
    "note": "Experimental production, performance art and the material conditions of artistic work."
  },
  {
    "scenarioId": "scenario_let_the_river_flow_2023",
    "chapterNumber": 30,
    "note": "Contemporary Indigenous historical drama: Sámi identity, language and the retrospective depiction of the Alta conflict."
  },
  {
    "scenarioId": "scenario_armand_2024",
    "chapterNumber": 30,
    "note": "Chamber drama and institutional power: architecture, ensemble performance and escalating uncertainty."
  },
  {
    "scenarioId": "scenario_the_ugly_stepsister_2025",
    "chapterNumber": 30,
    "note": "Contemporary fairy-tale revision and body horror: practical makeup, costume and the critique of beauty standards."
  }
] as const;

export function getNorwegianCanonChapterStudies(chapterNumber: number, scenarios: readonly HistoricalFilmScenario[]) {
  return norwegianCanonHistoryPlacements.filter(placement => placement.chapterNumber === chapterNumber).flatMap(placement => {
    const definition = norwegianCanonExpansionDefinitions.find(item => item.id === placement.scenarioId);
    if (!definition) return [];
    const scenario = scenarios.find(item => scenarioMatchesNorwegianCanonDefinition(item, definition));
    return [{ ...placement, title: definition.title, year: definition.year, scenario }];
  }).sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
}
