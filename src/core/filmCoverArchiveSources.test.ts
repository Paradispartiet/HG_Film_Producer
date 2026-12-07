import test from "node:test";
import assert from "node:assert/strict";
import { filmCoverArchiveSources, getFilmCoverArchiveSource } from "./filmCoverArchiveSources.js";
import { getFilmCover } from "./filmCoverRegistry.js";

test("external archival poster records preserve exact film IDs without duplicating cover records", () => {
  assert.equal(filmCoverArchiveSources.length, 342);
  assert.equal(new Set(filmCoverArchiveSources.map(source => source.filmId)).size, 342);
  for (const source of filmCoverArchiveSources) {
    assert.equal(getFilmCoverArchiveSource(source.filmId), source);
    assert.equal(getFilmCover(source.filmId), undefined);
    assert.equal(new URL(source.url).protocol, "https:");
    assert.ok(source.provider && source.edition && source.credit && source.evidence);
    assert.ok(["restricted", "unverified"].includes(source.rights));
    assert.equal("imageUrl" in source, false);
  }
  assert.equal(getFilmCoverArchiveSource("scenario_m_1951"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_black_girl_2024"), undefined);
});

test("protected archive material is never classified as cleared", () => {
  assert.equal(getFilmCoverArchiveSource("scenario_m_1931")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_the_firemens_ball_1967")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_brief_encounter_1945")?.edition, "1956 German rerelease, Begegnung");
});

test("new archive records distinguish editions and restricted reuse", () => {
  assert.equal(getFilmCoverArchiveSource("scenario_de_dodes_tjern_1958")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_gategutter_1949")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_l_atalante_1934")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_the_seventh_seal_1957")?.edition, "1968 Swedish rerelease; A05860");
  assert.equal(getFilmCoverArchiveSource("scenario_sous_les_toits_de_paris_1930")?.edition, "2022 theatrical rerelease poster");
  assert.equal(getFilmCoverArchiveSource("scenario_de_dodes_tjern_2019"), undefined);
});

test("FilmCover 4.2 preserves new source IDs and prevents variant inheritance", () => {
  for (const id of ["scenario_in_the_mood_for_love_2000","scenario_yi_yi_2000","scenario_happy_together_1997","scenario_days_of_being_wild_1990","scenario_cleo_from_5_to_7_1962","scenario_pather_panchali_1955","scenario_still_life_2006","scenario_chungking_express_1994","scenario_cure_1997","scenario_daisies_1966","scenario_the_umbrellas_of_cherbourg_1964","scenario_the_400_blows_1959","scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975","scenario_breathless_1960"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, "unverified");
    assert.equal("imageUrl" in source, false);
  }
  assert.equal(getFilmCoverArchiveSource("scenario_in_the_mood_for_love_2001"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_breathless_1983"), undefined);
  assert.ok(getFilmCoverArchiveSource("scenario_cleo_from_5_to_7_1962")?.edition.includes("1963"));
});

test("historical poster research does not unlock image display or attach to remakes", () => {
  assert.equal(getFilmCoverArchiveSource("scenario_man_with_a_movie_camera_1929")?.edition, "1929 lithograph; object 693.2018");
  assert.equal(getFilmCoverArchiveSource("scenario_nosferatu_2024"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_nosferatu_1979"), undefined);
  for (const id of ["scenario_man_with_a_movie_camera_1929","scenario_nosferatu_1922","scenario_a_page_of_madness_1926","scenario_persona_1966","scenario_8_1_2_1963"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
});

test("museum photographs with noncommercial terms and protected artwork remain source only", () => {
  for (const id of ["scenario_2001_a_space_odyssey_1968", "scenario_jules_and_jim_1962", "scenario_hiroshima_mon_amour_1959"]) {
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "restricted");
    assert.equal(getFilmCover(id), undefined);
  }
  assert.ok(getFilmCoverArchiveSource("scenario_2001_a_space_odyssey_1968")?.evidence.includes("CC BY-NC-SA 4.0"));
  assert.equal(getFilmCoverArchiveSource("scenario_2010_the_year_we_make_contact_1984"), undefined);
});

test("FilmCover 4.6 distributor records remain separate from images and related films", () => {
  for (const id of ["scenario_three_colours_red_1994","scenario_come_and_see_1985","scenario_police_story_1985","scenario_all_we_imagine_as_light_2024","scenario_eo_2022","scenario_the_eight_mountains_2022","scenario_evil_does_not_exist_2023","scenario_wings_of_desire_1987"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.provider, "Janus Films");
    assert.equal(source.rights, "unverified");
    assert.equal(getFilmCover(id), undefined);
  }
  assert.equal(getFilmCoverArchiveSource("scenario_police_story_2_1988"), undefined);
  assert.ok(getFilmCoverArchiveSource("scenario_three_colours_red_1994")?.evidence.includes("film-specific poster"));
});

test("FilmCover 4.7 original editions and reproductions remain source-only", () => {
  for (const id of ["scenario_drive_my_car_2021","scenario_the_piano_1993","scenario_the_matrix_1999","scenario_pulp_fiction_1994","scenario_blade_runner_1982","scenario_star_wars_1977","scenario_et_the_extra_terrestrial_1982","scenario_back_to_the_future_1985","scenario_the_godfather_1972"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.ok(getFilmCoverArchiveSource("scenario_the_piano_1993")?.edition.includes("2018 reproduction"));
  assert.ok(getFilmCoverArchiveSource("scenario_pulp_fiction_1994")?.edition.includes("final"));
  assert.equal(getFilmCoverArchiveSource("scenario_blade_runner_2049_2017"), undefined);
});

test("FilmCover 4.8 separates artist portfolios, later editions and distributor artwork", () => {
  for (const id of ["scenario_the_gleaners_and_i_2000","scenario_memories_of_underdevelopment_1968","scenario_perfect_days_2023","scenario_the_white_balloon_1995","scenario_the_double_life_of_veronique_1991","scenario_taste_of_cherry_1997","scenario_ida_2013","scenario_amour_2012","scenario_a_separation_2011","scenario_oldboy_2003"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.ok(getFilmCoverArchiveSource("scenario_memories_of_underdevelopment_1968")?.edition.includes("1999"));
  assert.ok(getFilmCoverArchiveSource("scenario_perfect_days_2023")?.evidence.includes("2827 x 4000"));
  assert.equal(getFilmCoverArchiveSource("scenario_oldboy_2013"), undefined);
});

test("FilmCover 4.9 preserves poster source editions and does not grant embedding rights", () => {
  for (const id of ["scenario_paris_texas_1984","scenario_beau_travail_1999","scenario_inland_empire_2006","scenario_mississippi_masala_1991","scenario_infernal_affairs_2002","scenario_about_dry_grasses_2023","scenario_fallen_leaves_2023","scenario_the_zone_of_interest_2023"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  for (const id of ["scenario_fallen_leaves_2023", "scenario_the_zone_of_interest_2023"]) {
    assert.ok(getFilmCoverArchiveSource(id)?.evidence.includes("2828 x 4000"));
  }
  assert.ok(getFilmCoverArchiveSource("scenario_the_zone_of_interest_2023")?.edition.includes("2025"));
  assert.equal(getFilmCoverArchiveSource("scenario_infernal_affairs_2_2003"), undefined);
});

test("FilmCover 5.0 distinguishes the Spanish original, reissue and festival artwork", () => {
  assert.equal(getFilmCoverArchiveSource("scenario_the_spirit_of_the_beehive_1973")?.edition, "1973 Spanish B1, item 59104");
  assert.equal(getFilmCoverArchiveSource("scenario_tampopo_1985")?.credit, "Ping Zhu");
  assert.equal(getFilmCoverArchiveSource("scenario_reservoir_dogs_1992")?.credit, "Marc Zaref");
  assert.equal(getFilmCoverArchiveSource("scenario_tampopo_2016"), undefined);
});

test("FilmCover 5.1 records actual poster catalogue variants without granting image rights", () => {
  for (const id of ["scenario_entr_acte_1924","scenario_tree_of_life_2011","scenario_the_power_of_the_dog_2021","scenario_the_seed_of_the_sacred_fig_2024","scenario_the_white_ribbon_2009"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.equal(getFilmCoverArchiveSource("scenario_tree_of_life_2011")?.credit, "Proof");
  assert.ok(getFilmCoverArchiveSource("scenario_the_power_of_the_dog_2021")?.evidence.includes("1500 x 2222"));
});

test("FilmCover 5.2 distinguishes advance posters, later national editions and high-resolution source metadata", () => {
  for (const id of ["scenario_the_match_factory_girl_1990","scenario_the_irishman_2019","scenario_my_own_private_idaho_1991","scenario_the_living_end_1992","scenario_hoop_dreams_1994","scenario_sugar_cane_alley_1983","scenario_unknown_pleasures_2002","scenario_raging_bull_1980","scenario_do_the_right_thing_1989","scenario_the_terminator_1984"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.ok(getFilmCoverArchiveSource("scenario_sugar_cane_alley_1983")?.edition.includes("1984"));
  assert.ok(getFilmCoverArchiveSource("scenario_raging_bull_1980")?.edition.includes("advance"));
  assert.ok(getFilmCoverArchiveSource("scenario_do_the_right_thing_1989")?.evidence.includes("2030 x 3000"));
  assert.equal(getFilmCoverArchiveSource("scenario_terminator_2_judgment_day_1991"), undefined);
});

test("FilmCover 5.3 records portrait variants and international release dates without image permission", () => {
  for (const id of ["scenario_parasite_2019","scenario_moonlight_2016","scenario_children_of_men_2006","scenario_pans_labyrinth_2006","scenario_spirited_away_2001","scenario_get_out_2017","scenario_the_social_network_2010","scenario_there_will_be_blood_2007"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.ok(getFilmCoverArchiveSource("scenario_moonlight_2016")?.evidence.includes("2072 x 3000"));
  assert.ok(getFilmCoverArchiveSource("scenario_spirited_away_2001")?.edition.includes("2002"));
  assert.equal(getFilmCoverArchiveSource("scenario_spirited_away_2002"), undefined);
});

test("FilmCover 5.4 distinguishes Dune editions and later high-resolution poster variants", () => {
  for (const id of ["scenario_oppenheimer_2023","scenario_dune_part_two_2024","scenario_anora_2024","scenario_the_brutalist_2024","scenario_dune_2021","scenario_poor_things_2023","scenario_everything_everywhere_all_at_once_2022","scenario_barbie_2023"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.notEqual(getFilmCoverArchiveSource("scenario_dune_2021")?.url, getFilmCoverArchiveSource("scenario_dune_part_two_2024")?.url);
  assert.ok(getFilmCoverArchiveSource("scenario_the_brutalist_2024")?.evidence.includes("2025 x 3000"));
  assert.equal(getFilmCoverArchiveSource("scenario_dune_1984"), undefined);
});

test("FilmCover 5.5 reaches 200 sources with separate film identities and no new embedding permission", () => {
  for (const id of ["scenario_flow_2024","scenario_anatomy_of_a_fall_2023","scenario_decision_to_leave_2022","scenario_killers_of_the_flower_moon_2023","scenario_the_boy_and_the_heron_2023","scenario_furiosa_a_mad_max_saga_2024","scenario_godzilla_minus_one_2023","scenario_flee_2021","scenario_guillermo_del_toros_pinocchio_2022","scenario_all_quiet_on_the_western_front_2022","scenario_the_substance_2024","scenario_aftersun_2022","scenario_avatar_the_way_of_water_2022","scenario_top_gun_maverick_2022","scenario_spider_man_across_the_spider_verse_2023"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.ok(getFilmCoverArchiveSource("scenario_godzilla_minus_one_2023")?.edition.includes("award winner"));
  assert.ok(getFilmCoverArchiveSource("scenario_top_gun_maverick_2022")?.edition.includes("2019"));
  assert.equal(getFilmCoverArchiveSource("scenario_top_gun_1986"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_all_quiet_on_the_western_front_1930"), undefined);
});

test("FilmCover 5.6 retains distinct titles and original film release identities", () => {
  for (const id of ["scenario_zodiac_2007","scenario_gravity_2013","scenario_roma_2018","scenario_avatar_2009","scenario_brokeback_mountain_2005","scenario_the_revenant_2015","scenario_dunkirk_2017","scenario_1917_2019"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.notEqual(getFilmCoverArchiveSource("scenario_avatar_2009")?.url, getFilmCoverArchiveSource("scenario_avatar_the_way_of_water_2022")?.url);
  assert.equal(getFilmCoverArchiveSource("scenario_the_zodiac_2006"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_the_revenant_2012"), undefined);
  assert.ok(getFilmCoverArchiveSource("scenario_roma_2018")?.evidence.includes("1500 x 2222"));
});

test("FilmCover 5.7 preserves canonical film years and improves Roma source resolution", () => {
  for (const id of ["scenario_nope_2022","scenario_nomadland_2020","scenario_cold_war_2018","scenario_son_of_saul_2015","scenario_the_new_world_2005","scenario_crouching_tiger_hidden_dragon_2000","scenario_28_days_later_2002","scenario_slumdog_millionaire_2008","scenario_the_blair_witch_project_1999","scenario_goodfellas_1990"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.equal(getFilmCoverArchiveSource("scenario_nomadland_2021"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_28_days_later_2003"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_roma_2018")?.credit, "Concept Arts");
});

test("FilmCover 5.8 preserves international release years and selected illustrator credits", () => {
  for (const id of ["scenario_city_of_god_2002","scenario_amelie_2001","scenario_lost_in_translation_2003","scenario_the_lives_of_others_2006","scenario_princess_mononoke_1997","scenario_toy_story_1995","scenario_titanic_1997","scenario_aliens_1986","scenario_raiders_of_the_lost_ark_1981","scenario_robocop_1987"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.equal(getFilmCoverArchiveSource("scenario_city_of_god_2003"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_the_lives_of_others_2007"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_raiders_of_the_lost_ark_1981")?.credit, "Illustration: Richard Amsel");
});

test("FilmCover 5.9 preserves explicit archive restrictions and international release years", () => {
  for (const id of ["scenario_holy_motors_2012","scenario_cache_2005","scenario_russian_ark_2002","scenario_uncle_boonmee_2010","scenario_pina_2011","scenario_i_am_not_your_negro_2016","scenario_atlantics_2019","scenario_collateral_2004","scenario_apocalypto_2006","scenario_atanarjuat_the_fast_runner_2001"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.ok(getFilmCoverArchiveSource(id));
  }
  assert.equal(getFilmCoverArchiveSource("scenario_russian_ark_2002")?.rights, "restricted");
  assert.equal(getFilmCoverArchiveSource("scenario_i_am_not_your_negro_2017"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_atanarjuat_the_fast_runner_2002"), undefined);
  assert.ok(getFilmCoverArchiveSource("scenario_pina_2011")?.evidence.includes("2120 x 3000"));
});

test("FilmCover 6.0 preserves archive copyright, catalogue provenance and film identity", () => {
  for (const id of ["scenario_boyz_n_the_hood_1991","scenario_boys_dont_cry_1999","scenario_eves_bayou_1997","scenario_ringu_1998","scenario_bandit_queen_1994","scenario_my_beautiful_laundrette_1985","scenario_shes_gotta_have_it_1986","scenario_salaam_bombay_1988","scenario_missing_1982","scenario_the_official_story_1985","scenario_a_better_tomorrow_1986","scenario_star_wars_episode_ii_attack_of_the_clones_2002"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.ok(getFilmCoverArchiveSource(id));
  }
  assert.equal(getFilmCoverArchiveSource("scenario_bandit_queen_1994")?.rights, "restricted");
  assert.ok(getFilmCoverArchiveSource("scenario_a_better_tomorrow_1986")?.edition.includes("Korean"));
  assert.ok(getFilmCoverArchiveSource("scenario_my_beautiful_laundrette_1985")?.edition.includes("Italian"));
  assert.equal(getFilmCoverArchiveSource("scenario_shes_gotta_have_it_2017"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_missing_2023"), undefined);
});

test("FilmCover 6.1 distinguishes national editions, landscape posters and distributor press materials", () => {
  for (const id of ["scenario_mephisto_1981","scenario_yellow_earth_1984","scenario_yeelen_1987","scenario_fire_1996","scenario_sankofa_1993","scenario_shiri_1999","scenario_the_idiots_1998","scenario_hyenas_1992"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.equal(getFilmCoverArchiveSource("scenario_yellow_earth_1984")?.credit, "Wiesław Wałkuski");
  assert.ok(getFilmCoverArchiveSource("scenario_yeelen_1987")?.evidence.includes("landscape"));
  assert.equal(getFilmCoverArchiveSource("scenario_shiri_2002"), undefined);
  assert.ok(getFilmCoverArchiveSource("scenario_hyenas_1992")?.evidence.includes("Hi-Res Poster"));
});

test("FilmCover 6.2 preserves exact poster variant credits and portrait source provenance", () => {
  for (const id of ["scenario_taxi_driver_1976","scenario_one_flew_over_the_cuckoo_s_nest_1975","scenario_the_shining_1980","scenario_dog_day_afternoon_1975","scenario_a_clockwork_orange_1971","scenario_mean_streets_1973","scenario_brazil_1985","scenario_fargo_1996","scenario_the_big_lebowski_1998","scenario_manhattan_1979"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.equal(getFilmCoverArchiveSource("scenario_the_shining_1980")?.credit, "Illustration: Saul Bass");
  assert.equal(getFilmCoverArchiveSource("scenario_taxi_driver_1976")?.credit, "Illustration: Guy Peellaert");
  assert.ok(getFilmCoverArchiveSource("scenario_yeelen_1987")?.edition.includes("portrait"));
  assert.ok(getFilmCoverArchiveSource("scenario_yeelen_1987")?.evidence.includes("34 x 50 cm"));
});

test("FilmCover 6.3 preserves canonical identities and specific poster variants", () => {
  for (const id of ["scenario_no_country_for_old_men_2007","scenario_the_truman_show_1998","scenario_trainspotting_1996","scenario_her_2013","scenario_ex_machina_2014","scenario_moonrise_kingdom_2012","scenario_the_pianist_2002","scenario_before_sunrise_1995","scenario_before_sunset_2004","scenario_the_florida_project_2017","scenario_the_lobster_2015","scenario_paterson_2016","scenario_the_favourite_2018","scenario_shoplifters_2018","scenario_another_round_2020","scenario_the_hunt_2012"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.equal(getFilmCoverArchiveSource("scenario_ex_machina_2015"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_the_hunt_2020"), undefined);
  assert.equal(getFilmCoverArchiveSource("scenario_shoplifters_of_the_world_2021"), undefined);
  assert.ok(getFilmCoverArchiveSource("scenario_trainspotting_1996")?.evidence.includes("2025 x 3000"));
  assert.equal(getFilmCoverArchiveSource("scenario_paterson_2016")?.credit, "Designer not identified");
});

test("FilmCover 6.4 reaches 300 unique sources without granting image reuse rights", () => {
  for (const id of ["scenario_the_machinist_2004","scenario_a_prophet_2009","scenario_district_9_2009","scenario_moon_2009","scenario_waltz_with_bashir_2008","scenario_into_the_wild_2007","scenario_winter_s_bone_2010","scenario_midnight_in_paris_2011","scenario_forrest_gump_1994","scenario_groundhog_day_1993","scenario_requiem_for_a_dream_2000","scenario_being_john_malkovich_1999","scenario_boyhood_2014","scenario_mad_max_fury_road_2015","scenario_anomalisa_2015","scenario_the_lighthouse_2019"]) {
    assert.equal(getFilmCover(id), undefined);
    assert.equal(getFilmCoverArchiveSource(id)?.rights, "unverified");
  }
  assert.ok(getFilmCoverArchiveSource("scenario_boyhood_2014")?.evidence.includes("2077 x 3000"));
  assert.ok(getFilmCoverArchiveSource("scenario_the_lighthouse_2019")?.evidence.includes("2025 x 3000"));
  assert.ok(getFilmCoverArchiveSource("scenario_anomalisa_2015")?.evidence.includes("dimensions not supplied"));
  assert.ok(getFilmCoverArchiveSource("scenario_winter_s_bone_2010")?.evidence.includes("dimensions not supplied"));
});

test("FilmCover 6.5 preserves canonical film IDs and link-only rights", () => {
  for (const id of ["scenario_3_iron_2004","scenario_true_romance_1993","scenario_beasts_of_the_southern_wild_2012","scenario_leaving_las_vegas_1995","scenario_gran_torino_2008","scenario_the_bothersome_man_2006","scenario_buffalo_66_1998","scenario_dogville_2003","scenario_down_by_law_1986","scenario_american_splendor_2003","scenario_mystery_train_1989","scenario_dheepan_2015","scenario_crash_2004","scenario_stranger_than_paradise_1984","scenario_the_man_who_wasn_t_there_2001","scenario_searching_for_sugar_man_2012"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, "unverified");
    assert.equal(getFilmCover(id), undefined);
    assert.equal("imageUrl" in source, false);
  }
  assert.ok(getFilmCoverArchiveSource("scenario_3_iron_2004")?.evidence.includes("Catalogue lists 2005"));
  assert.ok(getFilmCoverArchiveSource("scenario_dogville_2003")?.evidence.includes("Catalogue lists 2004"));
  assert.ok(getFilmCoverArchiveSource("scenario_crash_2004")?.evidence.includes("Paul Haggis"));
  assert.notEqual(getFilmCoverArchiveSource("scenario_crash_1996")?.url, getFilmCoverArchiveSource("scenario_crash_2004")?.url);
});

test("FilmCover 6.6 preserves exact poster variants and link-only rights", () => {
  for (const id of ["scenario_smoke_1995","scenario_the_celebration_1998","scenario_the_return_2003","scenario_the_straight_story_1999","scenario_troll_hunter_2010","scenario_hugo_2011","scenario_the_motorcycle_diaries_2004","scenario_clockers_1995","scenario_rumble_fish_1983","scenario_in_the_house_2012","scenario_alamar_2009","scenario_the_impossible_2012","scenario_rush_2013","scenario_blue_jasmine_2013","scenario_walle_2008","scenario_land_of_mine_2015","scenario_45_years_2015"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, "unverified");
    assert.equal(getFilmCover(id), undefined);
    assert.equal("imageUrl" in source, false);
  }
  assert.ok(getFilmCoverArchiveSource("scenario_hugo_2011")?.evidence.includes("2250 x 3000"));
  assert.equal(getFilmCoverArchiveSource("scenario_rumble_fish_1983")?.credit, "John Solie (illustration)");
  assert.ok(getFilmCoverArchiveSource("scenario_alamar_2009")?.evidence.includes("To the Sea"));
  assert.ok(getFilmCoverArchiveSource("scenario_smoke_1995")?.evidence.includes("dimensions not supplied"));
});

test("FilmCover 6.7 reaches 350 source records without granting image rights", () => {
  for (const id of ["scenario_nightcrawler_2014","scenario_nebraska_2013","scenario_detachment_2011","scenario_it_follows_2014","scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014","scenario_inside_out_2015","scenario_the_game_1997","scenario_mommy_2014","scenario_leviathan_2014","scenario_the_hateful_eight_2015","scenario_dogtooth_2009","scenario_amy_2015","scenario_nerve_2016","scenario_cafe_society_2016","scenario_i_daniel_blake_2016","scenario_the_class_2008","scenario_victoria_2015"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, "unverified");
    assert.equal(getFilmCover(id), undefined);
    assert.equal("imageUrl" in source, false);
  }
  assert.ok(getFilmCoverArchiveSource("scenario_detachment_2011")?.evidence.includes("Catalogue lists 2012"));
  assert.ok(getFilmCoverArchiveSource("scenario_it_follows_2014")?.evidence.includes("Catalogue lists 2015"));
  assert.ok(getFilmCoverArchiveSource("scenario_leviathan_2014")?.evidence.includes("not the 2013 documentary"));
  assert.ok(getFilmCoverArchiveSource("scenario_i_daniel_blake_2016")?.credit.includes("Akiko Stehrenberger"));
});

test("FilmCover 6.8 records distinct poster editions without image reuse permission", () => {
  for (const id of ["scenario_room_2015","scenario_manchester_by_the_sea_2016","scenario_the_big_sick_2017","scenario_good_time_2017","scenario_clerks_1994","scenario_a_monster_calls_2016","scenario_the_square_2017","scenario_the_savages_2007","scenario_eyes_wide_shut_1999","scenario_call_me_by_your_name_2017","scenario_capernaum_2018","scenario_elephant_2003","scenario_halloween_1978","scenario_the_guilty_2018","scenario_birds_of_passage_2018","scenario_tangerine_2015","scenario_the_killing_of_a_sacred_deer_2017","scenario_4_months_3_weeks_and_2_days_2007","scenario_once_upon_a_time_in_hollywood_2019","scenario_revanche_2008"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, "unverified");
    assert.equal(getFilmCover(id), undefined);
    assert.equal("imageUrl" in source, false);
  }
  assert.ok(getFilmCoverArchiveSource("scenario_elephant_2003")?.evidence.includes("dimensions not supplied"));
  assert.ok(getFilmCoverArchiveSource("scenario_tangerine_2015")?.evidence.includes("not Tangerines"));
  assert.equal(getFilmCoverArchiveSource("scenario_the_savages_2007")?.credit, "Chris Ware (illustration)");
  assert.ok(getFilmCoverArchiveSource("scenario_the_killing_of_a_sacred_deer_2017")?.url.endsWith("_ver2.html"));
});

test("FilmCover 6.9 documents 30 additional sources without image reuse clearance", () => {
  for (const id of ["scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014","scenario_tangerines_2013","scenario_rams_2015","scenario_psychobitch_2019","scenario_blindness_2008","scenario_the_house_that_jack_built_2018","scenario_don_t_look_up_2021","scenario_happy_as_lazzaro_2018","scenario_taxi_2015","scenario_on_body_and_soul_2017","scenario_filmworker_2017","scenario_the_man_without_a_past_2002","scenario_the_road_warrior_1981","scenario_mesrine_killer_instinct_2008","scenario_mesrine_public_enemy_no_1_2008","scenario_antonia_s_line_1995","scenario_kitchen_stories_2003","scenario_last_life_in_the_universe_2003","scenario_bombon_el_perro_2004","scenario_noi_the_albino_2003","scenario_a_somewhat_gentle_man_2010","scenario_my_skinny_sister_2015","scenario_adam_s_apples_2005","scenario_taxidermia_2006","scenario_drifters_2015","scenario_the_measure_of_a_man_2015","scenario_virgin_mountain_2015","scenario_scenes_from_a_marriage_1974","scenario_terrified_2017","scenario_brothers_2015"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, id === "scenario_last_life_in_the_universe_2003" ? "restricted" : "unverified");
    assert.equal(getFilmCover(id), undefined);
    assert.equal("imageUrl" in source, false);
  }
  assert.notEqual(getFilmCoverArchiveSource("scenario_mesrine_killer_instinct_2008")?.url, getFilmCoverArchiveSource("scenario_mesrine_public_enemy_no_1_2008")?.url);
  assert.ok(getFilmCoverArchiveSource("scenario_filmworker_2017")?.evidence.includes("2018"));
  assert.ok(getFilmCoverArchiveSource("scenario_scenes_from_a_marriage_1974")?.evidence.includes("163-minute"));
});

test("FilmCover 7.0 covers final seed films and expansion titles without granting image rights", () => {
  for (const id of ["scenario_homesick_2015","scenario_tradgardsgatan_2017","scenario_the_million_dollar_hotel_2000","scenario_loveless_2017","scenario_leaving_neverland_2019","scenario_where_is_the_friend_s_house_1987","scenario_sex_lies_and_videotape_1989","scenario_slacker_1990","scenario_barton_fink_1991","scenario_dancer_in_the_dark_2000","scenario_triangle_of_sadness_2022","scenario_toni_erdmann_2016","scenario_the_worst_person_in_the_world_2021","scenario_force_majeure_2014","scenario_paris_is_burning_1990","scenario_somewhere_2010"]) {
    const source = getFilmCoverArchiveSource(id);
    assert.ok(source);
    assert.equal(source.rights, id === "scenario_the_million_dollar_hotel_2000" ? "restricted" : "unverified");
    assert.equal(getFilmCover(id), undefined);
    assert.equal("imageUrl" in source, false);
  }
  assert.ok(getFilmCoverArchiveSource("scenario_leaving_neverland_2019")?.evidence.includes("trademark"));
  assert.ok(getFilmCoverArchiveSource("scenario_slacker_1990")?.evidence.includes("1991"));
  assert.ok(getFilmCoverArchiveSource("scenario_paris_is_burning_1990")?.evidence.includes("1991"));
});
