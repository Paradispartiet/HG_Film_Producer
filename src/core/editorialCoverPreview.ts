// Original FilmWork vector illustrations, not original film posters.
// This registry does not authorize use of any third-party poster.
export const editorialCoverPreview = [
  { filmId: "scenario_reprise_2006", year: 2006, asset: "reprise_2006", kind: "editorial-illustration" },
  { filmId: "scenario_thelma_2017", year: 2017, asset: "thelma_2017", kind: "editorial-illustration" },
  { filmId: "scenario_the_innocents_2021", year: 2021, asset: "the_innocents_2021", kind: "editorial-illustration" },
  { filmId: "scenario_no_country_for_old_men_2007", year: 2007, asset: "no_country_for_old_men_2007", kind: "editorial-illustration" },
  { filmId: "scenario_the_lives_of_others_2006", year: 2006, asset: "the_lives_of_others_2006", kind: "editorial-illustration" },
  { filmId: "scenario_a_separation_2011", year: 2011, asset: "a_separation_2011", kind: "editorial-illustration" },
  { filmId: "scenario_atlantics_2019", year: 2019, asset: "atlantics_2019", kind: "editorial-illustration" },
  { filmId: "scenario_brokeback_mountain_2005", year: 2005, asset: "brokeback_mountain_2005", kind: "editorial-illustration" },
  { filmId: "scenario_son_of_saul_2015", year: 2015, asset: "son_of_saul_2015", kind: "editorial-illustration" },
  { filmId: "scenario_the_new_world_2005", year: 2005, asset: "the_new_world_2005", kind: "editorial-illustration" },
  { filmId: "scenario_the_social_network_2010", year: 2010, asset: "the_social_network_2010", kind: "editorial-illustration" },
  { filmId: "scenario_there_will_be_blood_2007", year: 2007, asset: "there_will_be_blood_2007", kind: "editorial-illustration" },
  { filmId: "scenario_tree_of_life_2011", year: 2011, asset: "the_tree_of_life_2011", kind: "editorial-illustration" },
  { filmId: "scenario_a_hero_2021", year: 2021, asset: "a_hero_2021", kind: "editorial-illustration" },
  { filmId: "scenario_about_dry_grasses_2023", year: 2023, asset: "about_dry_grasses_2023", kind: "editorial-illustration" },
  { filmId: "scenario_all_we_imagine_as_light_2024", year: 2024, asset: "all_we_imagine_as_light_2024", kind: "editorial-illustration" },
  { filmId: "scenario_anatomy_of_a_fall_2023", year: 2023, asset: "anatomy_of_a_fall_2023", kind: "editorial-illustration" },
  { filmId: "scenario_anora_2024", year: 2024, asset: "anora_2024", kind: "editorial-illustration" },
  { filmId: "scenario_broker_2022", year: 2022, asset: "broker_2022", kind: "editorial-illustration" },
  { filmId: "scenario_drive_my_car_2021", year: 2021, asset: "drive_my_car_2021", kind: "editorial-illustration" },
  { filmId: "scenario_emilia_perez_2024", year: 2024, asset: "emilia_perez_2024", kind: "editorial-illustration" },
  { filmId: "scenario_fallen_leaves_2023", year: 2023, asset: "fallen_leaves_2023", kind: "editorial-illustration" },
  { filmId: "scenario_flee_2021", year: 2021, asset: "flee_2021", kind: "editorial-illustration" },
  { filmId: "scenario_memoria_2021", year: 2021, asset: "memoria_2021", kind: "editorial-illustration" },
  { filmId: "scenario_nomadland_2020", year: 2020, asset: "nomadland_2020", kind: "editorial-illustration" },
] as const;
export type EditorialCoverPreview = (typeof editorialCoverPreview)[number];
export function getEditorialCoverPreview(filmId: string, year: number, candidate: boolean, enabled = false): EditorialCoverPreview | undefined {
  if (!enabled || candidate) return undefined;
  return editorialCoverPreview.find(cover => cover.filmId === filmId && cover.year === year);
}
