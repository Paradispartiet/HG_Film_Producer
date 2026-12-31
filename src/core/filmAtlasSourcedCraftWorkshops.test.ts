import { NORWEGIAN_STORYBOARD_ART, getNorwegianStoryboardArt } from "./norwegianCanonStoryboardArt.js";
import { getNorwegianComparisonLab, comparisonLayout, NORWEGIAN_COMPARISON_LABS } from "./norwegianCanonComparisonLab.js";
import { getNorwegianSoundLab, soundLabSamples, soundLabWav, soundLabCueStart, SOUND_LAB_RATE, SOUND_LAB_SECONDS, defaultSoundLabMix, normalizeSoundLabMix, SOUND_LAB_GAINS } from "./norwegianCanonSoundLab.js";
import { getNorwegianEditingLab, ORIGINAL_EDIT, moveEditingShot, editingOrderKey, DEFAULT_EDITING_DURATIONS, changeEditingDuration, editingTimeline, editingTotalDuration, editingShotAtTime } from "./norwegianCanonEditingLab.js";
import { getNorwegianLightLab, lightLabScene } from "./norwegianCanonLightLab.js";
import { getNorwegianCameraLab, cameraLabScene } from "./norwegianCanonCameraLab.js";
import { getNorwegianVisualLab, clampVisualLabFrame, motionPosition, timingState, VISUAL_LAB_FRAME_COUNT, VISUAL_LAB_PLAYBACK_RATES, visualLabAdvance, visualLabFrameDuration } from "./norwegianCanonVisualLab.js";
import { norwegianCanonPracticalExercises, getNorwegianCanonPracticalExercise } from "../ui/data/norwegianCanonPracticalExercises.js";
import { norwegianCanonSourceWorkshops } from "../ui/data/scenarioProductionSourceWorkshopsNorwegianCanon.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { FILMWORK_LANGUAGES } from "./filmWorkLanguage.js";
import {
  SOURCE_BACKED_CASE_WORKSHOPS,
  getSourceBackedCaseWorkshop,
  isBestSupportedWorkshopOption,
} from "../ui/data/scenarioProductionSourceWorkshops.js";

const ids = [
  "scenario_the_celebration_1998",
  "scenario_waltz_with_bashir_2008",
  "scenario_tangerine_2015",
  "scenario_cure_1997",
  "scenario_the_host_2006",
  "scenario_still_life_2006",
  "scenario_platform_2000",
  "scenario_raise_the_red_lantern_1991",
  "scenario_a_city_of_sadness_1989",
  "scenario_vive_l_amour_1994",
  "scenario_peppermint_candy_1999",
  "scenario_all_the_beauty_and_the_bloodshed_2022",
  "scenario_russian_ark_2002",
  "scenario_atanarjuat_the_fast_runner_2001",
  "scenario_blacksmith_scene_1893",
  "scenario_workers_leaving_lumiere_factory_1895",
  "scenario_fire_1901",
  "scenario_life_of_an_american_fireman_1903",
  "scenario_the_great_train_robbery_1903",
  "scenario_rescued_by_rover_1905",
  "scenario_the_corbett_fitzsimmons_fight_1897",
  "scenario_employees_leaving_browns_atlas_works_sheffield_1901",
  "scenario_uncle_josh_at_the_moving_picture_show_1902",
  "scenario_a_trip_to_the_moon_1902",
  "scenario_grandmas_reading_glass_1900",
  "scenario_histoire_d_un_crime_1901",
  "scenario_attack_on_a_china_mission_bluejackets_to_the_rescue_1900",
  "scenario_the_lonely_villa_1909",
  "scenario_the_story_of_the_kelly_gang_1906",
  "scenario_queen_elizabeth_1912",
  "scenario_traffic_in_souls_1913",
  "scenario_fantomas_1913",
  "scenario_cabiria_1914",
  "scenario_afgrunden_1910",
  "scenario_atlantis_1913",
  "scenario_the_general_1926",
  "scenario_the_cheat_1915",
  "scenario_the_gold_rush_1925",
  "scenario_it_1927",
  "scenario_wings_1927",
  "scenario_the_crowd_1928",
  "scenario_the_cabinet_of_dr_caligari_1920",
  "scenario_nosferatu_1922",
  "scenario_the_last_laugh_1924",
  "scenario_metropolis_1927",
  "scenario_pandoras_box_1929",
  "scenario_coeur_fidele_1923",
  "scenario_the_smiling_madame_beudet_1923",
  "scenario_entr_acte_1924",
  "scenario_napoleon_1927",
  "scenario_un_chien_andalou_1929",
  "scenario_the_passion_of_joan_of_arc_1928",
  "scenario_mother_1926",
  "scenario_the_fall_of_the_romanov_dynasty_1927",
  "scenario_battleship_potemkin_1925",
  "scenario_man_with_a_movie_camera_1929",
  "scenario_earth_1930",
  "scenario_october_1928",
  "scenario_mr_west_bolsheviks_1924",
  "scenario_a_page_of_madness_1926",
  "scenario_laborers_love_1922",
  "scenario_a_throw_of_dice_1929",
  "scenario_growth_of_the_soil_1921",
  "scenario_orochi_1925",
  "scenario_the_red_heroine_1929",
  "scenario_haxan_1922",
  "scenario_the_phantom_carriage_1921",
  "scenario_the_jazz_singer_1927",
  "scenario_blackmail_1929",
  "scenario_applause_1929",
  "scenario_the_neighbors_wife_and_mine_1931",
  "scenario_the_broadway_melody_1929",
  "scenario_sous_les_toits_de_paris_1930",
  "scenario_enthusiasm_1930",
  "scenario_the_blue_angel_1930",
  "scenario_m_1931",
  "scenario_city_lights_1931",
  "scenario_the_public_enemy_1931",
  "scenario_dracula_1931",
  "scenario_42nd_street_1933",
  "scenario_scarface_1932",
  "scenario_it_happened_one_night_1934",
  "scenario_top_hat_1935",
  "scenario_gone_with_the_wind_1939",
  "scenario_king_kong_1933",
  "scenario_modern_times_1936",
  "scenario_snow_white_and_the_seven_dwarfs_1937",
  "scenario_the_rules_of_the_game_1939",
  "scenario_stagecoach_1939",
  "scenario_the_wizard_of_oz_1939",
  "scenario_citizen_kane_1941",
  "scenario_casablanca_1942",
  "scenario_rome_open_city_1945",
  "scenario_double_indemnity_1944",
  "scenario_brief_encounter_1945",
  "scenario_the_third_man_1949",
  "scenario_the_maltese_falcon_1941",
  "scenario_bicycle_thieves_1948",
  "scenario_rashomon_1950",
  "scenario_tokyo_story_1953",
  "scenario_seven_samurai_1954",
  "scenario_la_strada_1954",
  "scenario_pather_panchali_1955",
  "scenario_ordet_1955",
  "scenario_the_night_of_the_hunter_1955",
  "scenario_the_seventh_seal_1957",
  "scenario_ashes_and_diamonds_1958",
  "scenario_touch_of_evil_1958",
  "scenario_vertigo_1958",
  "scenario_paisan_1946",
  "scenario_the_red_shoes_1948",
  "scenario_sunset_boulevard_1950",
  "scenario_los_olvidados_1950",
  "scenario_ugetsu_1953",
  "scenario_a_man_escaped_1956",
  "scenario_the_400_blows_1959",
  "scenario_breathless_1960",
  "scenario_hiroshima_mon_amour_1959",
  "scenario_l_avventura_1960",
  "scenario_jules_and_jim_1962",
  "scenario_persona_1966",
  "scenario_8_1_2_1963",
  "scenario_contempt_1963",
  "scenario_the_leopard_1963",
  "scenario_last_year_at_marienbad_1961",
  "scenario_the_umbrellas_of_cherbourg_1964",
  "scenario_dr_strangelove_1964",
  "scenario_daisies_1966",
  "scenario_the_battle_of_algiers_1966",
  "scenario_black_girl_1966",
  "scenario_bonnie_and_clyde_1967",
  "scenario_playtime_1967",
  "scenario_memories_of_underdevelopment_1968",
  "scenario_night_of_the_living_dead_1968",
  "scenario_2001_a_space_odyssey_1968",
  "scenario_the_godfather_1972",
  "scenario_touki_bouki_1973",
  "scenario_aguirre_the_wrath_of_god_1972",
  "scenario_mean_streets_1973",
  "scenario_the_spirit_of_the_beehive_1973",
  "scenario_ali_fear_eats_the_soul_1974",
  "scenario_jaws_1975",
  "scenario_dog_day_afternoon_1975",
  "scenario_taxi_driver_1976",
  "scenario_star_wars_1977",
  "scenario_amarcord_1973",
  "scenario_manila_in_the_claws_of_light_1975",
  "scenario_the_battle_of_chile_part_i_1975",
  "scenario_a_clockwork_orange_1971",
  "scenario_scenes_from_a_marriage_1974",
  "scenario_manhattan_1979",
  "scenario_raging_bull_1980",
  "scenario_raiders_of_the_lost_ark_1981",
  "scenario_blade_runner_1982",
  "scenario_et_the_extra_terrestrial_1982",
  "scenario_aliens_1986",
  "scenario_mephisto_1981",
  "scenario_missing_1982",
  "scenario_the_official_story_1985",
  "scenario_come_and_see_1985",
  "scenario_yellow_earth_1984",
  "scenario_police_story_1985",
  "scenario_my_beautiful_laundrette_1985",
  "scenario_yeelen_1987",
  "scenario_sugar_cane_alley_1983",
  "scenario_the_terminator_1984",
  "scenario_back_to_the_future_1985",
  "scenario_shes_gotta_have_it_1986",
  "scenario_a_better_tomorrow_1986",
  "scenario_robocop_1987",
  "scenario_salaam_bombay_1988",
  "scenario_do_the_right_thing_1989",
  "scenario_brazil_1985",
  "scenario_cinema_paradiso_1988",
  "scenario_goodfellas_1990",
  "scenario_boyz_n_the_hood_1991",
  "scenario_my_own_private_idaho_1991",
  "scenario_hyenas_1992",
  "scenario_the_piano_1993",
  "scenario_hoop_dreams_1994",
  "scenario_sankofa_1993",
  "scenario_pulp_fiction_1994",
  "scenario_chungking_express_1994",
  "scenario_three_colours_red_1994",
  "scenario_bandit_queen_1994",
  "scenario_the_white_balloon_1995",
  "scenario_toy_story_1995",
  "scenario_fire_1996",
  "scenario_eves_bayou_1997",
  "scenario_princess_mononoke_1997",
  "scenario_titanic_1997",
  "scenario_ringu_1998",
  "scenario_the_idiots_1998",
  "scenario_the_matrix_1999",
  "scenario_the_blair_witch_project_1999",
  "scenario_boys_dont_cry_1999",
  "scenario_in_the_mood_for_love_2000",
  "scenario_yi_yi_2000",
  "scenario_crouching_tiger_hidden_dragon_2000",
  "scenario_spirited_away_2001",
  "scenario_amelie_2001",
  "scenario_city_of_god_2002",
  "scenario_oldboy_2003",
  "scenario_dogville_2003",
  "scenario_brokeback_mountain_2005",
  "scenario_cache_2005",
  "scenario_pans_labyrinth_2006",
  "scenario_children_of_men_2006",
  "scenario_the_lives_of_others_2006",
  "scenario_no_country_for_old_men_2007",
  "scenario_there_will_be_blood_2007",
  "scenario_the_white_ribbon_2009",
  "scenario_a_prophet_2009",
  "scenario_avatar_2009",
  "scenario_zodiac_2007",
  "scenario_walle_2008",
  "scenario_slumdog_millionaire_2008",
  "scenario_the_class_2008",
  "scenario_district_9_2009",
  "scenario_alamar_2009",
  "scenario_uncle_boonmee_2010",
  "scenario_the_social_network_2010",
  "scenario_tree_of_life_2011",
  "scenario_a_separation_2011",
  "scenario_pina_2011",
  "scenario_amour_2012",
  "scenario_holy_motors_2012",
  "scenario_gravity_2013",
  "scenario_ida_2013",
  "scenario_boyhood_2014",
  "scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014",
  "scenario_ex_machina_2014",
  "scenario_mad_max_fury_road_2015",
  "scenario_son_of_saul_2015",
  "scenario_victoria_2015",
  "scenario_the_revenant_2015",
  "scenario_moonlight_2016",
  "scenario_i_daniel_blake_2016",
  "scenario_i_am_not_your_negro_2016",
  "scenario_get_out_2017",
  "scenario_dunkirk_2017",
  "scenario_the_florida_project_2017",
  "scenario_roma_2018",
  "scenario_cold_war_2018",
  "scenario_burning_2018",
  "scenario_shoplifters_2018",
  "scenario_spider_man_into_the_spider_verse_2018",
  "scenario_parasite_2019",
  "scenario_the_irishman_2019",
  "scenario_1917_2019",
  "scenario_portrait_of_a_lady_on_fire_2019",
  "scenario_atlantics_2019",
  "scenario_the_lighthouse_2019",
  "scenario_tenet_2020",
  "scenario_nomadland_2020",
  "scenario_soul_2020",
  "scenario_wolfwalkers_2020",
  "scenario_collective_2020",
  "scenario_another_round_2020",
  "scenario_dune_2021",
  "scenario_drive_my_car_2021",
  "scenario_flee_2021",
  "scenario_the_worst_person_in_the_world_2021",
  "scenario_titane_2021",
  "scenario_the_power_of_the_dog_2021",
  "scenario_coda_2021",
  "scenario_memoria_2021",
  "scenario_annette_2021",
  "scenario_aftersun_2022",
  "scenario_everything_everywhere_all_at_once_2022",
  "scenario_the_banshees_of_inisherin_2022",
  "scenario_triangle_of_sadness_2022",
  "scenario_decision_to_leave_2022",
  "scenario_all_quiet_on_the_western_front_2022",
  "scenario_avatar_the_way_of_water_2022",
  "scenario_oppenheimer_2023",
  "scenario_barbie_2023",
  "scenario_anatomy_of_a_fall_2023",
  "scenario_the_zone_of_interest_2023",
  "scenario_poor_things_2023",
  "scenario_killers_of_the_flower_moon_2023",
  "scenario_perfect_days_2023",
  "scenario_fallen_leaves_2023",
  "scenario_the_boy_and_the_heron_2023",
  "scenario_godzilla_minus_one_2023",
  "scenario_spider_man_across_the_spider_verse_2023",
  "scenario_dune_part_two_2024",
  "scenario_flow_2024",
  "scenario_the_substance_2024",
  "scenario_anora_2024",
  "scenario_the_brutalist_2024",
  "scenario_all_we_imagine_as_light_2024",
  "scenario_the_seed_of_the_sacred_fig_2024",
  "scenario_furiosa_a_mad_max_saga_2024",
  "scenario_emilia_perez_2024",
  "scenario_kinds_of_kindness_2024",
  "scenario_grand_tour_2024",
  "scenario_sentimental_value_2025",
  "scenario_sinners_2025",
  "scenario_one_battle_after_another_2025",
  "scenario_it_was_just_an_accident_2025",
  "scenario_sirat_2025",
  "scenario_sound_of_falling_2025",
  "scenario_resurrection_2025",
  "scenario_the_secret_agent_2025",
  "scenario_living_in_bondage_1992",
  "scenario_birds_of_passage_2018",
  "scenario_the_motorcycle_diaries_2004",
  "scenario_the_lunchbox_2013",
  "scenario_capernaum_2018",
  "scenario_where_is_the_friend_s_house_1987",
  "scenario_kitchen_stories_2003",
  "scenario_brothers_2015",
  "scenario_drommer_2024",
  "scenario_four_daughters_2023",
  "scenario_taste_of_cherry_1997",
  "scenario_taxi_2015",
  "scenario_norte_the_end_of_history_2013",
  "scenario_rrr_2022",
  "scenario_boy_from_heaven_2022",
  "scenario_bombon_el_perro_2004",
  "scenario_last_life_in_the_universe_2003",
  "scenario_unknown_pleasures_2002",
  "scenario_shiri_1999",
  "scenario_a_hero_2021",
  "scenario_satantango_1994",
  "scenario_4_months_3_weeks_and_2_days_2007",
  "scenario_land_of_mine_2015",
  "scenario_psychobitch_2019",
  "scenario_homesick_2015",
  "scenario_broker_2022",
  "scenario_compartment_no_6_2021",
  "scenario_the_eight_mountains_2022",
  "scenario_tori_and_lokita_2022",
  "scenario_about_dry_grasses_2023",
  "scenario_holy_spider_2022",
  "scenario_the_pot_au_feu_2023",
  "scenario_aheds_knee_2021",
  "scenario_nitram_2021",
  "scenario_stars_at_noon_2022",
  "scenario_the_little_sister_2025",
  "scenario_young_mothers_2025",
  "scenario_on_the_adamant_2023",
  "scenario_father_mother_sister_brother_2025",
  "scenario_saint_omer_2022",
  "scenario_nope_2022",
  "scenario_top_gun_maverick_2022",
  "scenario_f1_2025",
  "scenario_the_mitchells_vs_the_machines_2021",
  "scenario_guillermo_del_toros_pinocchio_2022",
  "scenario_kpop_demon_hunters_2025",
  "scenario_the_new_world_2005",
  "scenario_anomalisa_2015",
  "scenario_amy_2015",
  "scenario_filmworker_2017",
  "scenario_leviathan_2014",
  "scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014",
  "scenario_the_guilty_2018",
  "scenario_rams_2015",
  "scenario_on_body_and_soul_2017",
  "scenario_loveless_2017",
  "scenario_happy_as_lazzaro_2018",
  "scenario_terrified_2017",
  "scenario_tangerines_2013",
  "scenario_paterson_2016",
  "scenario_before_sunrise_1995",
  "scenario_before_sunset_2004",
  "scenario_clerks_1994",
  "scenario_fargo_1996",
  "scenario_the_big_lebowski_1998",
  "scenario_trainspotting_1996",
  "scenario_being_john_malkovich_1999",
  "scenario_requiem_for_a_dream_2000",
  "scenario_buffalo_66_1998",
  "scenario_down_by_law_1986",
  "scenario_adam_s_apples_2005",
  "scenario_antonia_s_line_1995",
  "scenario_blue_jasmine_2013",
  "scenario_call_me_by_your_name_2017",
  "scenario_clockers_1995",
  "scenario_blindness_2008",
  "scenario_dheepan_2015",
  "scenario_45_years_2015",
  "scenario_crash_2004",
  "scenario_cafe_society_2016",
  "scenario_her_2013",
  "scenario_the_lobster_2015",
  "scenario_room_2015",
  "scenario_mommy_2014",
  "scenario_inside_out_2015",
  "scenario_elephant_2003",
  "scenario_eyes_wide_shut_1999",
  "scenario_good_time_2017",
  "scenario_the_hateful_eight_2015",
  "scenario_nerve_2016",
  "scenario_nightcrawler_2014",
  "scenario_the_pianist_2002",
  "scenario_the_big_sick_2017",
  "scenario_the_game_1997",
  "scenario_the_square_2017",
  "scenario_the_return_2003",
  "scenario_the_straight_story_1999",
  "scenario_noi_the_albino_2003",
  "scenario_rumble_fish_1983",
  "scenario_rush_2013",
  "scenario_gran_torino_2008",
  "scenario_forrest_gump_1994",
  "scenario_leaving_las_vegas_1995",
  "scenario_true_romance_1993",
  "scenario_it_follows_2014",
  "scenario_manchester_by_the_sea_2016",
  "scenario_my_skinny_sister_2015",
  "scenario_the_savages_2007",
  "scenario_virgin_mountain_2015",
  "scenario_a_monster_calls_2016",
  "scenario_mesrine_public_enemy_no_1_2008",
  "scenario_mesrine_killer_instinct_2008",
  "scenario_drifters_2015",
  "scenario_tradgardsgatan_2017",
  "scenario_the_million_dollar_hotel_2000",
  "scenario_the_impossible_2012",
  "scenario_taxidermia_2006",
  "scenario_the_killing_of_a_sacred_deer_2017",
  "scenario_the_house_that_jack_built_2018",
  "scenario_don_t_look_up_2021",
  "scenario_mystery_train_1989",
  "scenario_smoke_1995",
  "scenario_the_man_who_wasn_t_there_2001",
  "scenario_american_splendor_2003",
  "scenario_a_somewhat_gentle_man_2010",
  "scenario_troll_hunter_2010",
  "scenario_hugo_2011",
  "scenario_in_the_house_2012",
  "scenario_moonrise_kingdom_2012",
  "scenario_searching_for_sugar_man_2012",
  "scenario_one_flew_over_the_cuckoo_s_nest_1975",
  "scenario_into_the_wild_2007",
  "scenario_winter_s_bone_2010",
  "scenario_beasts_of_the_southern_wild_2012",
  "scenario_it_s_a_wonderful_life_1946",
  "scenario_the_road_warrior_1981",
  "scenario_the_favourite_2018",
  "scenario_groundhog_day_1993",
  "scenario_the_truman_show_1998",
  "scenario_moon_2009",
  "scenario_midnight_in_paris_2011",
  "scenario_stranger_than_paradise_1984",
  "scenario_paris_texas_1984",
  "scenario_the_bothersome_man_2006",
  "scenario_nebraska_2013",
  "scenario_dogtooth_2009",
  "scenario_the_hunt_2012",
  "scenario_the_measure_of_a_man_2015",
  "scenario_revanche_2008",
  "scenario_the_man_without_a_past_2002",
  "scenario_detachment_2011",
  "scenario_halloween_1978",
  "scenario_once_upon_a_time_in_hollywood_2019",
  "scenario_lost_in_translation_2003",
  "scenario_12_angry_men_1957",
  "scenario_the_machinist_2004",
  "scenario_the_shining_1980",
  "scenario_3_iron_2004",
  "scenario_the_lost_weekend_1945",
  "scenario_leaving_neverland_2019",
  "scenario_close_2022",
  "scenario_sex_lies_and_videotape_1989",
  "scenario_slacker_1990",
  "scenario_daughters_of_the_dust_1991",
  "scenario_metropolitan_1990",
  "scenario_mississippi_masala_1991",
  "scenario_the_match_factory_girl_1990",
  "scenario_songs_from_the_second_floor_2000",
  "scenario_oslo_august_31st_2011",
  "scenario_force_majeure_2014",
  "scenario_the_vanishing_1988",
  "scenario_run_lola_run_1998",
  "scenario_phoenix_2014",
  "scenario_l_atalante_1934",
  "scenario_landscape_in_the_mist_1988",
  "scenario_the_double_life_of_veronique_1991",
  "scenario_tampopo_1985",
  "scenario_after_life_1998",
  "scenario_still_walking_2008",
  "scenario_wheel_of_fortune_and_fantasy_2021",
  "scenario_monster_kore_eda_2023",
  "scenario_evil_does_not_exist_2023",
  "scenario_days_of_being_wild_1990",
  "scenario_millennium_mambo_2001",
  "scenario_goodbye_dragon_inn_2003",
  "scenario_cria_cuervos_1976",
  "scenario_all_about_my_mother_1999",
  "scenario_tabu_2012",
  "scenario_horse_money_2014",
  "scenario_kes_1969",
  "scenario_naked_1993",
  "scenario_hunger_2008",
  "scenario_black_rain_imamura_1989",
  "scenario_cleo_from_5_to_7_1962",
  "scenario_beau_travail_1999",
  "scenario_the_conformist_1970",
  "scenario_closely_watched_trains_1966",
  "scenario_the_firemens_ball_1967",
  "scenario_marketa_lazarova_1967",
  "scenario_the_cremator_1969",
  "scenario_the_marriage_of_maria_braun_1979",
  "scenario_wings_of_desire_1987",
  "scenario_viridiana_1961",
  "scenario_the_gospel_according_to_st_matthew_1964",
  "scenario_au_hasard_balthazar_1966",
  "scenario_before_the_rain_1994",
  "scenario_underground_1995",
  "scenario_no_mans_land_2001",
  "scenario_quo_vadis_aida_2020",
  "scenario_cyclo_1995",
  "scenario_happy_together_1997",
  "scenario_infernal_affairs_2002",
  "scenario_return_to_seoul_2022",
  "scenario_syndromes_and_a_century_2006",
  "scenario_court_2014",
  "scenario_marlina_the_murderer_in_four_acts_2017",
  "scenario_the_disciple_2020",
  "scenario_a_touch_of_sin_2013",
  "scenario_the_assassin_2015",
  "scenario_long_days_journey_into_night_2018",
  "scenario_tropical_malady_2004",
  "scenario_secret_sunshine_2007",
  "scenario_poetry_2010",
  "scenario_happening_2021",
  "scenario_dahomey_2024",
  "scenario_nickel_boys_2024",
  "scenario_taipei_story_1985",
  "scenario_farewell_my_concubine_1993",
  "scenario_synonyms_2019",
  "scenario_alcarras_2022",
  "scenario_toni_erdmann_2016",
  "scenario_secrets_and_lies_1996",
  "scenario_dancer_in_the_dark_2000",
  "scenario_the_sons_room_2001",
  "scenario_winter_sleep_2014",
  "scenario_pelle_the_conqueror_1987",
  "scenario_central_station_1998",
  "scenario_eternity_and_a_day_1998",
  "scenario_head_on_2004",
  "scenario_pieta_2012",
  "scenario_black_coal_thin_ice_2014",
  "scenario_from_afar_2015",
  "scenario_the_room_next_door_2024",
  "scenario_the_milk_of_sorrow_2009",
  "scenario_somewhere_2010",
  "scenario_vera_drake_2004",
  "scenario_the_wrestler_2008",
  "scenario_there_is_no_evil_2020",
  "scenario_woman_at_war_2018",
  "scenario_insomnia_1997",
  "scenario_wendy_and_lucy_2008",
  "scenario_the_rider_2017",
  "scenario_sound_of_metal_2019",
  "scenario_desert_hearts_1985",
  "scenario_paris_is_burning_1990",
  "scenario_safe_1995",
  "scenario_the_watermelon_woman_1996",
  "scenario_blood_simple_1984",
  "scenario_reservoir_dogs_1992",
  "scenario_el_mariachi_1992",
  "scenario_chameleon_street_1990",
  "scenario_gas_food_lodging_1992",
  "scenario_george_washington_2000",
  "scenario_poison_1991",
  "scenario_fish_tank_2009",
  "scenario_pariah_2011",
  "scenario_the_souvenir_2019",
  "scenario_never_rarely_sometimes_always_2020",
  "scenario_blue_is_the_warmest_colour_2013",
  "scenario_bad_luck_banging_or_loony_porn_2021",
  "scenario_oasis_2002",
  "scenario_the_wailing_2016",
  "scenario_man_of_iron_1981",
  "scenario_yol_1982",
  "scenario_when_father_was_away_on_business_1985",
  "scenario_an_elephant_sitting_still_2018",
  "scenario_kagemusha_1980",
  "scenario_barton_fink_1991",
  "scenario_the_ballad_of_narayama_1983",
  "scenario_ghost_world_2001",
  "scenario_columbus_2017",
  "scenario_red_rocket_2021",
  "scenario_gategutter_1949",
  "scenario_fjols_til_fjells_1957",
  "scenario_de_dodes_tjern_1958",
  "scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975",
  "scenario_killer_of_sheep_1977",
  "scenario_psycho_1960",
  "scenario_the_great_beauty_2013",
  "scenario_la_haine_1995",
  "scenario_character_1997",
  "scenario_rosetta_1999",
  "scenario_the_child_2005",
  "scenario_the_brand_new_testament_2015",
  "scenario_in_the_name_of_the_father_1993",
  "scenario_out_of_the_past_1947",
  "scenario_band_of_outsiders_1964",
  "scenario_lawrence_of_arabia_1962",
  "scenario_breakfast_at_tiffany_s_1961",
  "scenario_frankenstein_1931",
  "scenario_the_broken_circle_breakdown_2012",
  "scenario_the_living_end_1992",
  "scenario_the_gleaners_and_i_2000",
  "scenario_star_wars_episode_ii_attack_of_the_clones_2002",
  "scenario_28_days_later_2002",
  "scenario_collateral_2004",
  "scenario_inland_empire_2006",
  "scenario_apocalypto_2006",
  "scenario_eo_2022",
] as const;
const auditedCoreWorkshops = SOURCE_BACKED_CASE_WORKSHOPS.filter(workshop => !norwegianCanonSourceWorkshops.some(candidate => candidate.scenarioId === workshop.scenarioId));
const seeds = JSON.parse(readFileSync("data/film/scenarios/film_scenarios_seed.json", "utf8"));
const panel = readFileSync("src/ui/components/ScenarioProductionBriefPanel.tsx", "utf8");
const sourcePanel = readFileSync("src/ui/components/ScenarioProductionSourceWorkshop.tsx", "utf8");

test("Exactly 614 existing cases have 1842 original, source-backed decisions", () => {
  assert.deepEqual(auditedCoreWorkshops.map(w => w.scenarioId), ids);
  assert.equal(auditedCoreWorkshops.length, 614);
  assert.equal(auditedCoreWorkshops.reduce((n, w) => n + w.questions.length, 0), 1842);
  for (const workshop of auditedCoreWorkshops) {
    assert.equal(workshop.status, "editorial_learning_exercise_not_case_verified");
    assert.equal(workshop.questions.length, 3);
    assert.ok(workshop.sources.length >= 2);
    if (workshop.scenarioId === "scenario_blacksmith_scene_1893" || workshop.scenarioId === "scenario_workers_leaving_lumiere_factory_1895" || workshop.scenarioId === "scenario_fire_1901" || workshop.scenarioId === "scenario_life_of_an_american_fireman_1903" || workshop.scenarioId === "scenario_the_great_train_robbery_1903") {
      const definition = readFileSync("src/core/chapterOneEarlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSilentFoundationsBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const end = verification.indexOf('\n  },', start);
      const dossier = verification.slice(start, end);
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_corbett_fitzsimmons_fight_1897", "scenario_employees_leaving_browns_atlas_works_sheffield_1901", "scenario_uncle_josh_at_the_moving_picture_show_1902"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterTwoExhibitionExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_the_corbett_fitzsimmons_fight_1897":"src/ui/data/scenarioProductionVerificationCorbettFitzsimmons.ts","scenario_employees_leaving_browns_atlas_works_sheffield_1901":"src/ui/data/scenarioProductionVerificationBrownsAtlasWorks.ts","scenario_uncle_josh_at_the_moving_picture_show_1902":"src/ui/data/scenarioProductionVerificationUncleJosh.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_grandmas_reading_glass_1900", "scenario_histoire_d_un_crime_1901"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterThreeNarrativeExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_grandmas_reading_glass_1900":"src/ui/data/scenarioProductionVerificationGrandmasReadingGlass.ts","scenario_histoire_d_un_crime_1901":"src/ui/data/scenarioProductionVerificationHistoireDUnCrime.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_attack_on_a_china_mission_bluejackets_to_the_rescue_1900", "scenario_the_lonely_villa_1909"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterThreeNarrativeExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_attack_on_a_china_mission_bluejackets_to_the_rescue_1900":"src/ui/data/scenarioProductionVerificationAttackChinaMission.ts","scenario_the_lonely_villa_1909":"src/ui/data/scenarioProductionVerificationLonelyVilla.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_story_of_the_kelly_gang_1906", "scenario_queen_elizabeth_1912", "scenario_traffic_in_souls_1913"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterFourIndustryExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_the_story_of_the_kelly_gang_1906":"src/ui/data/scenarioProductionVerificationStoryOfTheKellyGang.ts","scenario_queen_elizabeth_1912":"src/ui/data/scenarioProductionVerificationQueenElizabeth.ts","scenario_traffic_in_souls_1913":"src/ui/data/scenarioProductionVerificationTrafficInSouls.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_fantomas_1913", "scenario_cabiria_1914"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterFiveInternationalExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_fantomas_1913":"src/ui/data/scenarioProductionVerificationFantomas.ts","scenario_cabiria_1914":"src/ui/data/scenarioProductionVerificationCabiria.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_afgrunden_1910", "scenario_atlantis_1913"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterFiveInternationalExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_afgrunden_1910":"src/ui/data/scenarioProductionVerificationAfgrunden.ts","scenario_atlantis_1913":"src/ui/data/scenarioProductionVerificationAtlantis.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_cheat_1915", "scenario_the_gold_rush_1925"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterSixHollywoodExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_the_cheat_1915":"src/ui/data/scenarioProductionVerificationTheCheat.ts","scenario_the_gold_rush_1925":"src/ui/data/scenarioProductionVerificationGoldRush.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_it_1927", "scenario_wings_1927", "scenario_the_crowd_1928"].includes(workshop.scenarioId)) {
      const definitions = readFileSync("src/core/chapterSixHollywoodExpansion.ts", "utf8");
      assert.ok(definitions.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_it_1927":"src/ui/data/scenarioProductionVerificationIt.ts","scenario_wings_1927":"src/ui/data/scenarioProductionVerificationWings.ts","scenario_the_crowd_1928":"src/ui/data/scenarioProductionVerificationTheCrowd.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (workshop.scenarioId === "scenario_the_general_1926") {
      const definition = readFileSync("src/core/earlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSilentStudioSystemsBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_cabinet_of_dr_caligari_1920", "scenario_nosferatu_1922"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/earlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSilentFoundationsBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (workshop.scenarioId === "scenario_metropolis_1927") {
      const definition = readFileSync("src/core/earlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSilentStudioSystemsBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_last_laugh_1924", "scenario_pandoras_box_1929"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/chapterSevenWeimarExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const dossier = readFileSync(workshop.scenarioId === "scenario_the_last_laugh_1924" ? "src/ui/data/scenarioProductionVerificationTheLastLaugh.ts" : "src/ui/data/scenarioProductionVerificationPandorasBox.ts", "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_coeur_fidele_1923", "scenario_the_smiling_madame_beudet_1923"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/chapterEightFrenchAvantGardeExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_coeur_fidele_1923":"src/ui/data/scenarioProductionVerificationCoeurFidele.ts","scenario_the_smiling_madame_beudet_1923":"src/ui/data/scenarioProductionVerificationSmilingMadameBeudet.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_entr_acte_1924", "scenario_napoleon_1927"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/chapterEightFrenchAvantGardeExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const dossierFiles: Record<string, string> = {"scenario_entr_acte_1924":"src/ui/data/scenarioProductionVerificationEntrActe.ts","scenario_napoleon_1927":"src/ui/data/scenarioProductionVerificationNapoleon.ts"};
      const dossier = readFileSync(dossierFiles[workshop.scenarioId]!, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (workshop.scenarioId === "scenario_un_chien_andalou_1929") {
      const definition = readFileSync("src/core/chapterEightFrenchAvantGardeExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const dossier = readFileSync("src/ui/data/scenarioProductionVerificationUnChienAndalou.ts", "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (workshop.scenarioId === "scenario_the_passion_of_joan_of_arc_1928") {
      const definition = readFileSync("src/core/earlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationLateSilentEarlySoundBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_mother_1926", "scenario_the_fall_of_the_romanov_dynasty_1927"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/chapterNineSovietMontageExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSovietMontageBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_battleship_potemkin_1925", "scenario_man_with_a_movie_camera_1929"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/earlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const file = workshop.scenarioId === "scenario_battleship_potemkin_1925" ? "SilentFoundationsBatch" : "LateSilentEarlySoundBatch";
      const verification = readFileSync(`src/ui/data/scenarioProductionVerification${file}.ts`, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const dossier = verification.slice(start, next >= 0 ? next : verification.indexOf("\n  }\n]", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_earth_1930", "scenario_october_1928", "scenario_mr_west_bolsheviks_1924"].includes(workshop.scenarioId)) {
      const definition = readFileSync("src/core/chapterNineSovietMontageExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSovietMontageBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_a_page_of_madness_1926", "scenario_laborers_love_1922"].includes(workshop.scenarioId)) {
      const page = workshop.scenarioId === "scenario_a_page_of_madness_1926";
      const definition = readFileSync(page ? "src/core/chapterTenSilentCinemasExpansion.ts" : "src/core/chapterTenLaborersLoveExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const dossier = readFileSync(page ? "src/ui/data/scenarioProductionVerificationAPageOfMadness.ts" : "src/ui/data/scenarioProductionVerificationLaborersLove.ts", "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_a_throw_of_dice_1929", "scenario_growth_of_the_soil_1921", "scenario_orochi_1925", "scenario_the_red_heroine_1929", "scenario_haxan_1922", "scenario_the_phantom_carriage_1921"].includes(workshop.scenarioId)) {
      const files: Record<string, [string, string]> = {"scenario_a_throw_of_dice_1929":["src/core/chapterTenAThrowOfDiceExpansion.ts","src/ui/data/scenarioProductionVerificationAThrowOfDice.ts"],"scenario_growth_of_the_soil_1921":["src/core/chapterTenGrowthOfTheSoilExpansion.ts","src/ui/data/scenarioProductionVerificationGrowthOfTheSoil.ts"],"scenario_orochi_1925":["src/core/chapterTenOrochiExpansion.ts","src/ui/data/scenarioProductionVerificationOrochi.ts"],"scenario_the_red_heroine_1929":["src/core/chapterTenRedHeroineExpansion.ts","src/ui/data/scenarioProductionVerificationRedHeroine.ts"],"scenario_haxan_1922":["src/core/chapterTenHaxanExpansion.ts","src/ui/data/scenarioProductionVerificationHaxan.ts"],"scenario_the_phantom_carriage_1921":["src/core/scandinavianEuropeanExpansion.ts","src/ui/data/scenarioProductionVerificationSilentStudioSystemsBatch.ts"]};
      const [definitionFile, verificationFile] = files[workshop.scenarioId]!;
      assert.ok(readFileSync(definitionFile, "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(verificationFile, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const dossier = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_jazz_singer_1927", "scenario_blackmail_1929", "scenario_applause_1929", "scenario_the_neighbors_wife_and_mine_1931", "scenario_the_broadway_melody_1929"].includes(workshop.scenarioId)) {
      const files: Record<string, [string, string]> = {"scenario_the_jazz_singer_1927":["src/core/chapterElevenJazzSingerExpansion.ts","src/ui/data/scenarioProductionVerificationJazzSinger.ts"],"scenario_blackmail_1929":["src/core/chapterElevenBlackmailExpansion.ts","src/ui/data/scenarioProductionVerificationBlackmail.ts"],"scenario_applause_1929":["src/core/chapterElevenApplauseExpansion.ts","src/ui/data/scenarioProductionVerificationApplause.ts"],"scenario_the_neighbors_wife_and_mine_1931":["src/core/chapterElevenNeighborsWifeExpansion.ts","src/ui/data/scenarioProductionVerificationNeighborsWife.ts"],"scenario_the_broadway_melody_1929":["src/core/chapterElevenBroadwayMelodyExpansion.ts","src/ui/data/scenarioProductionVerificationBroadwayMelody.ts"]};
      const [definitionFile, verificationFile] = files[workshop.scenarioId]!;
      assert.ok(readFileSync(definitionFile, "utf8").includes(workshop.scenarioId));
      const dossier = readFileSync(verificationFile, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_sous_les_toits_de_paris_1930", "scenario_enthusiasm_1930", "scenario_the_blue_angel_1930", "scenario_m_1931", "scenario_city_lights_1931"].includes(workshop.scenarioId)) {
      const files: Record<string, [string, string]> = {"scenario_sous_les_toits_de_paris_1930":["src/core/chapterElevenSousLesToitsExpansion.ts","src/ui/data/scenarioProductionVerificationSousLesToits.ts"],"scenario_enthusiasm_1930":["src/core/chapterElevenEnthusiasmExpansion.ts","src/ui/data/scenarioProductionVerificationEnthusiasm.ts"],"scenario_the_blue_angel_1930":["src/core/chapterElevenBlueAngelExpansion.ts","src/ui/data/scenarioProductionVerificationBlueAngel.ts"],"scenario_m_1931":["src/core/earlyCinemaExpansion.ts","src/ui/data/scenarioProductionVerificationLateSilentEarlySoundBatch.ts"],"scenario_city_lights_1931":["src/core/earlyCinemaExpansion.ts","src/ui/data/scenarioProductionVerificationLateSilentEarlySoundBatch.ts"]};
      const [definitionFile, verificationFile] = files[workshop.scenarioId]!;
      assert.ok(readFileSync(definitionFile, "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(verificationFile, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const dossier = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_the_public_enemy_1931", "scenario_dracula_1931", "scenario_42nd_street_1933", "scenario_scarface_1932", "scenario_it_happened_one_night_1934", "scenario_top_hat_1935", "scenario_gone_with_the_wind_1939"].includes(workshop.scenarioId)) {
      const files: Record<string, [string, string]> = {"scenario_the_public_enemy_1931":["src/core/chapterTwelvePublicEnemyExpansion.ts","src/ui/data/scenarioProductionVerificationPublicEnemy.ts"],"scenario_dracula_1931":["src/core/chapterTwelveDraculaExpansion.ts","src/ui/data/scenarioProductionVerificationDracula.ts"],"scenario_42nd_street_1933":["src/core/chapterTwelve42ndStreetExpansion.ts","src/ui/data/scenarioProductionVerification42ndStreet.ts"],"scenario_scarface_1932":["src/core/chapterTwelveScarfaceExpansion.ts","src/ui/data/scenarioProductionVerificationScarface.ts"],"scenario_it_happened_one_night_1934":["src/core/chapterTwelveItHappenedOneNightExpansion.ts","src/ui/data/scenarioProductionVerificationItHappenedOneNight.ts"],"scenario_top_hat_1935":["src/core/chapterTwelveTopHatExpansion.ts","src/ui/data/scenarioProductionVerificationTopHat.ts"],"scenario_gone_with_the_wind_1939":["src/core/chapterTwelveGoneWithTheWindExpansion.ts","src/ui/data/scenarioProductionVerificationGoneWithTheWind.ts"]};
      const [definitionFile, verificationFile] = files[workshop.scenarioId]!;
      assert.ok(readFileSync(definitionFile, "utf8").includes(workshop.scenarioId));
      const dossier = readFileSync(verificationFile, "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (["scenario_king_kong_1933","scenario_modern_times_1936","scenario_snow_white_and_the_seven_dwarfs_1937","scenario_the_rules_of_the_game_1939"].includes(workshop.scenarioId)) {
      assert.ok(readFileSync("src/core/earlyCinemaExpansion.ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerification1930sProductionSystemsBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_stagecoach_1939","scenario_the_wizard_of_oz_1939","scenario_citizen_kane_1941","scenario_casablanca_1942"].includes(workshop.scenarioId)) {
      assert.ok(readFileSync("src/core/earlyCinemaExpansion.ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationClassicalHollywoodBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_rome_open_city_1945","scenario_double_indemnity_1944","scenario_brief_encounter_1945","scenario_the_third_man_1949"].includes(workshop.scenarioId)) {
      assert.ok(readFileSync("src/core/earlyCinemaExpansion.ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerification1940sNoirRealismBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_the_maltese_falcon_1941","scenario_bicycle_thieves_1948","scenario_rashomon_1950","scenario_tokyo_story_1953","scenario_seven_samurai_1954","scenario_la_strada_1954","scenario_pather_panchali_1955","scenario_ordet_1955"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_maltese_falcon_1941":["src/ui/data/scenarioProductionVerificationCrimeNoirTransformationsBatch.ts","earlyCinemaExpansion"],"scenario_bicycle_thieves_1948":["src/ui/data/scenarioProductionVerification.ts","seed"],"scenario_rashomon_1950":["src/ui/data/scenarioProductionVerification1950sAsianPostwarBatch.ts","earlyCinemaExpansion"],"scenario_tokyo_story_1953":["src/ui/data/scenarioProductionVerification1950sAsianPostwarBatch.ts","earlyCinemaExpansion"],"scenario_seven_samurai_1954":["src/ui/data/scenarioProductionVerification1950sAsianPostwarBatch.ts","earlyCinemaExpansion"],"scenario_la_strada_1954":["src/ui/data/scenarioProductionVerification1950sExpressivePostwarBatch.ts","earlyCinemaExpansion"],"scenario_pather_panchali_1955":["src/ui/data/scenarioProductionVerification1950sAsianPostwarBatch.ts","earlyCinemaExpansion"],"scenario_ordet_1955":["src/ui/data/scenarioProductionVerificationPostwarEuropeanModernismBatch.ts","scandinavianEuropeanExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_the_night_of_the_hunter_1955","scenario_the_seventh_seal_1957","scenario_ashes_and_diamonds_1958","scenario_touch_of_evil_1958","scenario_vertigo_1958","scenario_paisan_1946","scenario_the_red_shoes_1948","scenario_sunset_boulevard_1950","scenario_los_olvidados_1950"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_night_of_the_hunter_1955":["src/ui/data/scenarioProductionVerification1950sExpressivePostwarBatch.ts","earlyCinemaExpansion"],"scenario_the_seventh_seal_1957":["src/ui/data/scenarioProductionVerification1950sExpressivePostwarBatch.ts","earlyCinemaExpansion"],"scenario_ashes_and_diamonds_1958":["src/ui/data/scenarioProductionVerificationPostwarEuropeanModernismBatch.ts","easternIberianBritishExpansion"],"scenario_touch_of_evil_1958":["src/ui/data/scenarioProductionVerification1950sExpressivePostwarBatch.ts","earlyCinemaExpansion"],"scenario_vertigo_1958":["src/ui/data/scenarioProductionVerification.ts","seed"],"scenario_paisan_1946":["src/ui/data/scenarioProductionVerificationPaisan.ts","chapterThirteenPaisanExpansion"],"scenario_the_red_shoes_1948":["src/ui/data/scenarioProductionVerificationRedShoes.ts","chapterThirteenRedShoesExpansion"],"scenario_sunset_boulevard_1950":["src/ui/data/scenarioProductionVerificationSunsetBoulevard.ts","chapterThirteenSunsetBoulevardExpansion"],"scenario_los_olvidados_1950":["src/ui/data/scenarioProductionVerificationLosOlvidados.ts","chapterThirteenLosOlvidadosExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_ugetsu_1953","scenario_a_man_escaped_1956","scenario_the_400_blows_1959","scenario_breathless_1960","scenario_hiroshima_mon_amour_1959","scenario_l_avventura_1960","scenario_jules_and_jim_1962","scenario_persona_1966"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_ugetsu_1953":["src/ui/data/scenarioProductionVerificationUgetsu.ts","chapterThirteenUgetsuExpansion"],"scenario_a_man_escaped_1956":["src/ui/data/scenarioProductionVerificationAManEscaped.ts","chapterThirteenAManEscapedExpansion"],"scenario_the_400_blows_1959":["src/ui/data/scenarioProductionVerificationCrossEraBatch.ts","seed"],"scenario_breathless_1960":["src/ui/data/scenarioProductionVerification.ts","seed"],"scenario_hiroshima_mon_amour_1959":["src/ui/data/scenarioProductionVerificationEuropeanModernistProductionBatch.ts","earlyCinemaExpansion"],"scenario_l_avventura_1960":["src/ui/data/scenarioProductionVerificationEuropean1960sSpaceSystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_jules_and_jim_1962":["src/ui/data/scenarioProductionVerificationEarly1960sProductionSystemsBatch.ts","earlyCinemaExpansion"],"scenario_persona_1966":["src/ui/data/scenarioProductionVerificationPostwarEuropeanModernismBatch.ts","earlyCinemaExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_8_1_2_1963","scenario_contempt_1963","scenario_the_leopard_1963","scenario_last_year_at_marienbad_1961","scenario_the_umbrellas_of_cherbourg_1964","scenario_dr_strangelove_1964","scenario_daisies_1966","scenario_the_battle_of_algiers_1966"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_8_1_2_1963":["src/ui/data/scenarioProductionVerificationEuropeanModernistProductionBatch.ts","earlyCinemaExpansion"],"scenario_contempt_1963":["src/ui/data/scenarioProductionVerificationEarly1960sProductionSystemsBatch.ts","earlyCinemaExpansion"],"scenario_the_leopard_1963":["src/ui/data/scenarioProductionVerificationEuropean1960sSpaceSystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_last_year_at_marienbad_1961":["src/ui/data/scenarioProductionVerificationEuropean1960sSpaceSystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_the_umbrellas_of_cherbourg_1964":["src/ui/data/scenarioProductionVerificationEuropeanModernistProductionBatch.ts","earlyCinemaExpansion"],"scenario_dr_strangelove_1964":["src/ui/data/scenarioProductionVerificationEarly1960sProductionSystemsBatch.ts","earlyCinemaExpansion"],"scenario_daisies_1966":["src/ui/data/scenarioProductionVerificationPostwarEuropeanModernismBatch.ts","easternIberianBritishExpansion"],"scenario_the_battle_of_algiers_1966":["src/ui/data/scenarioProductionVerificationEuropeanModernistProductionBatch.ts","earlyCinemaExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_black_girl_1966","scenario_bonnie_and_clyde_1967","scenario_playtime_1967","scenario_memories_of_underdevelopment_1968","scenario_night_of_the_living_dead_1968","scenario_2001_a_space_odyssey_1968","scenario_the_godfather_1972","scenario_touki_bouki_1973"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_black_girl_1966":["src/ui/data/scenarioProductionVerificationBlackGirl.ts","chapterFourteenBlackGirlExpansion"],"scenario_bonnie_and_clyde_1967":["src/ui/data/scenarioProductionVerificationNewHollywoodBlockbusterBatch.ts","earlyCinemaExpansion"],"scenario_playtime_1967":["src/ui/data/scenarioProductionVerificationEuropean1960sSpaceSystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_memories_of_underdevelopment_1968":["src/ui/data/scenarioProductionVerificationMemoriesUnderdevelopment.ts","chapterFourteenMemoriesUnderdevelopmentExpansion"],"scenario_night_of_the_living_dead_1968":["src/ui/data/scenarioProductionVerification1960sScaleIndependentBatch.ts","earlyCinemaExpansion"],"scenario_2001_a_space_odyssey_1968":["src/ui/data/scenarioProductionVerification1960sScaleIndependentBatch.ts","earlyCinemaExpansion"],"scenario_the_godfather_1972":["src/ui/data/scenarioProductionVerificationNewHollywoodBlockbusterBatch.ts","earlyCinemaExpansion"],"scenario_touki_bouki_1973":["src/ui/data/scenarioProductionVerificationToukiBouki.ts","chapterFifteenToukiBoukiExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_aguirre_the_wrath_of_god_1972","scenario_mean_streets_1973","scenario_the_spirit_of_the_beehive_1973","scenario_ali_fear_eats_the_soul_1974","scenario_jaws_1975","scenario_dog_day_afternoon_1975","scenario_taxi_driver_1976","scenario_star_wars_1977"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_aguirre_the_wrath_of_god_1972":["src/ui/data/scenarioProductionVerificationNewGermanCinemaSystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_mean_streets_1973":["src/ui/data/scenarioProductionVerificationNewHollywoodNewYorkBatch.ts","seed"],"scenario_the_spirit_of_the_beehive_1973":["src/ui/data/scenarioProductionVerificationEuropeanPoeticMemorySystemsBatch.ts","easternIberianBritishExpansion"],"scenario_ali_fear_eats_the_soul_1974":["src/ui/data/scenarioProductionVerificationNewGermanCinemaSystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_jaws_1975":["src/ui/data/scenarioProductionVerificationNewHollywoodBlockbusterBatch.ts","earlyCinemaExpansion"],"scenario_dog_day_afternoon_1975":["src/ui/data/scenarioProductionVerificationNewHollywoodNewYorkBatch.ts","seed"],"scenario_taxi_driver_1976":["src/ui/data/scenarioProductionVerificationNewHollywoodNewYorkBatch.ts","seed"],"scenario_star_wars_1977":["src/ui/data/scenarioProductionVerificationNewHollywoodBlockbusterBatch.ts","earlyCinemaExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_amarcord_1973","scenario_manila_in_the_claws_of_light_1975","scenario_the_battle_of_chile_part_i_1975"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_amarcord_1973":["src/ui/data/scenarioProductionVerificationFinal1970sBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_manila_in_the_claws_of_light_1975":["src/ui/data/scenarioProductionVerificationManilaClawsLight.ts","chapterFifteenManilaClawsLightExpansion"],"scenario_the_battle_of_chile_part_i_1975":["src/ui/data/scenarioProductionVerificationBattleChilePartOne.ts","chapterFifteenBattleChilePartOneExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_a_clockwork_orange_1971","scenario_scenes_from_a_marriage_1974","scenario_manhattan_1979","scenario_raging_bull_1980","scenario_raiders_of_the_lost_ark_1981","scenario_blade_runner_1982","scenario_et_the_extra_terrestrial_1982","scenario_aliens_1986"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_a_clockwork_orange_1971":["src/ui/data/scenarioProductionVerificationFinal1970sBatch.ts","seed"],"scenario_scenes_from_a_marriage_1974":["src/ui/data/scenarioProductionVerificationFinal1970sBatch.ts","seed"],"scenario_manhattan_1979":["src/ui/data/scenarioProductionVerificationNewHollywoodNewYorkBatch.ts","seed"],"scenario_raging_bull_1980":["src/ui/data/scenarioProductionVerificationRagingBull.ts","chapterSixteenRagingBullExpansion"],"scenario_raiders_of_the_lost_ark_1981":["src/ui/data/scenarioProductionVerificationRaidersLostArk.ts","chapterSixteenRaidersLostArkExpansion"],"scenario_blade_runner_1982":["src/ui/data/scenarioProductionVerificationBladeRunner.ts","chapterSixteenBladeRunnerExpansion"],"scenario_et_the_extra_terrestrial_1982":["src/ui/data/scenarioProductionVerificationETExtraTerrestrial.ts","chapterSixteenETExtraTerrestrialExpansion"],"scenario_aliens_1986":["src/ui/data/scenarioProductionVerificationAliens.ts","chapterSixteenAliensExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf("\n  },", start);
      const section = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(section.includes(source.url));
    } else if (["scenario_mephisto_1981","scenario_missing_1982","scenario_the_official_story_1985","scenario_come_and_see_1985","scenario_yellow_earth_1984","scenario_police_story_1985","scenario_my_beautiful_laundrette_1985","scenario_yeelen_1987"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_mephisto_1981":["src/ui/data/scenarioProductionVerificationMephisto.ts","chapterSixteenMephistoExpansion"],"scenario_missing_1982":["src/ui/data/scenarioProductionVerificationMissing.ts","chapterSixteenMissingExpansion"],"scenario_the_official_story_1985":["src/ui/data/scenarioProductionVerificationOfficialStory.ts","chapterSixteenOfficialStoryExpansion"],"scenario_come_and_see_1985":["src/ui/data/scenarioProductionVerificationComeAndSee.ts","chapterSixteenComeAndSeeExpansion"],"scenario_yellow_earth_1984":["src/ui/data/scenarioProductionVerificationYellowEarth.ts","chapterSixteenYellowEarthExpansion"],"scenario_police_story_1985":["src/ui/data/scenarioProductionVerificationPoliceStory.ts","chapterSixteenPoliceStoryExpansion"],"scenario_my_beautiful_laundrette_1985":["src/ui/data/scenarioProductionVerificationMyBeautifulLaundrette.ts","chapterSixteenMyBeautifulLaundretteExpansion"],"scenario_yeelen_1987":["src/ui/data/scenarioProductionVerificationYeelen.ts","chapterSixteenYeelenExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_sugar_cane_alley_1983","scenario_the_terminator_1984","scenario_back_to_the_future_1985","scenario_shes_gotta_have_it_1986","scenario_a_better_tomorrow_1986","scenario_robocop_1987","scenario_salaam_bombay_1988","scenario_do_the_right_thing_1989"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_sugar_cane_alley_1983":["src/ui/data/scenarioProductionVerificationSugarCaneAlley.ts","chapterSixteenSugarCaneAlleyExpansion"],"scenario_the_terminator_1984":["src/ui/data/scenarioProductionVerificationTerminator.ts","chapterSixteenTerminatorExpansion"],"scenario_back_to_the_future_1985":["src/ui/data/scenarioProductionVerificationBackToTheFuture.ts","chapterSixteenBackToTheFutureExpansion"],"scenario_shes_gotta_have_it_1986":["src/ui/data/scenarioProductionVerificationShesGottaHaveIt.ts","chapterSixteenShesGottaHaveItExpansion"],"scenario_a_better_tomorrow_1986":["src/ui/data/scenarioProductionVerificationABetterTomorrow.ts","chapterSixteenABetterTomorrowExpansion"],"scenario_robocop_1987":["src/ui/data/scenarioProductionVerificationRoboCop.ts","chapterSixteenRoboCopExpansion"],"scenario_salaam_bombay_1988":["src/ui/data/scenarioProductionVerificationSalaamBombay.ts","chapterSixteenSalaamBombayExpansion"],"scenario_do_the_right_thing_1989":["src/ui/data/scenarioProductionVerificationDoTheRightThing.ts","chapterSixteenDoTheRightThingExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_brazil_1985","scenario_cinema_paradiso_1988","scenario_goodfellas_1990","scenario_boyz_n_the_hood_1991","scenario_my_own_private_idaho_1991","scenario_hyenas_1992","scenario_the_piano_1993","scenario_hoop_dreams_1994"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_brazil_1985":["src/ui/data/scenarioProductionVerificationBrazil.ts","seed"],"scenario_cinema_paradiso_1988":["src/ui/data/scenarioProductionVerificationCinemaParadiso.ts","italyFranceGermanyBeneluxExpansion"],"scenario_goodfellas_1990":["src/ui/data/scenarioProductionVerificationGoodfellas.ts","chapterSeventeenGoodfellasExpansion"],"scenario_boyz_n_the_hood_1991":["src/ui/data/scenarioProductionVerificationBoyzNTheHood.ts","chapterSeventeenBoyzNTheHoodExpansion"],"scenario_my_own_private_idaho_1991":["src/ui/data/scenarioProductionVerificationMyOwnPrivateIdaho.ts","chapterSeventeenMyOwnPrivateIdahoExpansion"],"scenario_hyenas_1992":["src/ui/data/scenarioProductionVerificationHyenas.ts","chapterSeventeenHyenasExpansion"],"scenario_the_piano_1993":["src/ui/data/scenarioProductionVerificationThePiano.ts","chapterSeventeenThePianoExpansion"],"scenario_hoop_dreams_1994":["src/ui/data/scenarioProductionVerificationHoopDreams.ts","chapterSeventeenHoopDreamsExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_sankofa_1993","scenario_pulp_fiction_1994","scenario_chungking_express_1994","scenario_three_colours_red_1994","scenario_bandit_queen_1994","scenario_the_white_balloon_1995","scenario_toy_story_1995","scenario_fire_1996"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_sankofa_1993":["src/ui/data/scenarioProductionVerificationSankofa.ts","chapterSeventeenSankofaExpansion"],"scenario_pulp_fiction_1994":["src/ui/data/scenarioProductionVerificationPulpFiction.ts","chapterSeventeenPulpFictionExpansion"],"scenario_chungking_express_1994":["src/ui/data/scenarioProductionVerificationChungkingExpress.ts","chapterSeventeenChungkingExpressExpansion"],"scenario_three_colours_red_1994":["src/ui/data/scenarioProductionVerificationThreeColoursRed.ts","chapterSeventeenThreeColoursRedExpansion"],"scenario_bandit_queen_1994":["src/ui/data/scenarioProductionVerificationBanditQueen.ts","chapterSeventeenBanditQueenExpansion"],"scenario_the_white_balloon_1995":["src/ui/data/scenarioProductionVerificationTheWhiteBalloon.ts","chapterSeventeenTheWhiteBalloonExpansion"],"scenario_toy_story_1995":["src/ui/data/scenarioProductionVerificationToyStory.ts","chapterSeventeenToyStoryExpansion"],"scenario_fire_1996":["src/ui/data/scenarioProductionVerificationFire.ts","chapterSeventeenFireExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_eves_bayou_1997","scenario_princess_mononoke_1997","scenario_titanic_1997","scenario_ringu_1998","scenario_the_idiots_1998","scenario_the_matrix_1999","scenario_the_blair_witch_project_1999","scenario_boys_dont_cry_1999"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_eves_bayou_1997":["src/ui/data/scenarioProductionVerificationEvesBayou.ts","chapterSeventeenEvesBayouExpansion"],"scenario_princess_mononoke_1997":["src/ui/data/scenarioProductionVerificationPrincessMononoke.ts","chapterSeventeenPrincessMononokeExpansion"],"scenario_titanic_1997":["src/ui/data/scenarioProductionVerificationTitanic.ts","chapterSeventeenTitanicExpansion"],"scenario_ringu_1998":["src/ui/data/scenarioProductionVerificationRingu.ts","chapterSeventeenRinguExpansion"],"scenario_the_idiots_1998":["src/ui/data/scenarioProductionVerificationTheIdiots.ts","chapterSeventeenTheIdiotsExpansion"],"scenario_the_matrix_1999":["src/ui/data/scenarioProductionVerificationTheMatrix.ts","chapterSeventeenTheMatrixExpansion"],"scenario_the_blair_witch_project_1999":["src/ui/data/scenarioProductionVerificationBlairWitchProject.ts","chapterSeventeenBlairWitchProjectExpansion"],"scenario_boys_dont_cry_1999":["src/ui/data/scenarioProductionVerificationBoysDontCry.ts","chapterSeventeenBoysDontCryExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_in_the_mood_for_love_2000","scenario_yi_yi_2000","scenario_crouching_tiger_hidden_dragon_2000","scenario_spirited_away_2001","scenario_amelie_2001","scenario_city_of_god_2002"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_in_the_mood_for_love_2000":["src/ui/data/scenarioProductionVerificationInTheMoodForLove.ts","chapterEighteenInTheMoodForLoveExpansion"],"scenario_yi_yi_2000":["src/ui/data/scenarioProductionVerificationYiYi.ts","chapterEighteenYiYiExpansion"],"scenario_crouching_tiger_hidden_dragon_2000":["src/ui/data/scenarioProductionVerificationCrouchingTigerHiddenDragon.ts","chapterEighteenCrouchingTigerHiddenDragonExpansion"],"scenario_spirited_away_2001":["src/ui/data/scenarioProductionVerificationSpiritedAway.ts","chapterEighteenSpiritedAwayExpansion"],"scenario_amelie_2001":["src/ui/data/scenarioProductionVerificationAmelie.ts","seed"],"scenario_city_of_god_2002":["src/ui/data/scenarioProductionVerificationCityOfGod.ts","chapterEighteenCityOfGodExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_oldboy_2003","scenario_dogville_2003","scenario_brokeback_mountain_2005","scenario_cache_2005","scenario_pans_labyrinth_2006","scenario_children_of_men_2006"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_oldboy_2003":["src/ui/data/scenarioProductionVerificationOldboy.ts","chapterEighteenOldboyExpansion"],"scenario_dogville_2003":["src/ui/data/scenarioProductionVerificationDogville.ts","seed"],"scenario_brokeback_mountain_2005":["src/ui/data/scenarioProductionVerificationBrokebackMountain.ts","chapterEighteenBrokebackMountainExpansion"],"scenario_cache_2005":["src/ui/data/scenarioProductionVerificationCache.ts","chapterEighteenCacheExpansion"],"scenario_pans_labyrinth_2006":["src/ui/data/scenarioProductionVerificationPansLabyrinth.ts","chapterEighteenPansLabyrinthExpansion"],"scenario_children_of_men_2006":["src/ui/data/scenarioProductionVerificationChildrenOfMen.ts","chapterEighteenChildrenOfMenExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_the_lives_of_others_2006","scenario_no_country_for_old_men_2007","scenario_there_will_be_blood_2007","scenario_the_white_ribbon_2009","scenario_a_prophet_2009","scenario_avatar_2009"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_lives_of_others_2006":["src/ui/data/scenarioProductionVerification.ts","seed"],"scenario_no_country_for_old_men_2007":["src/ui/data/scenarioProductionVerificationLandscapeBatch.ts","seed"],"scenario_there_will_be_blood_2007":["src/ui/data/scenarioProductionVerificationThereWillBeBlood.ts","chapterEighteenThereWillBeBloodExpansion"],"scenario_the_white_ribbon_2009":["src/ui/data/scenarioProductionVerificationEuropeanTimeIdentitySystemsBatch.ts","italyFranceGermanyBeneluxExpansion"],"scenario_a_prophet_2009":["src/ui/data/scenarioProductionVerificationNextFour2008_2009Batch.ts","seed"],"scenario_avatar_2009":["src/ui/data/scenarioProductionVerificationAvatar.ts","chapterEighteenAvatarExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_zodiac_2007","scenario_walle_2008","scenario_slumdog_millionaire_2008","scenario_the_class_2008","scenario_district_9_2009","scenario_alamar_2009","scenario_uncle_boonmee_2010","scenario_the_social_network_2010"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_zodiac_2007":["src/ui/data/scenarioProductionVerificationZodiac.ts","chapterEighteenZodiacExpansion"],"scenario_walle_2008":["src/ui/data/scenarioProductionVerificationNextFour2008_2009Batch.ts","seed"],"scenario_slumdog_millionaire_2008":["src/ui/data/scenarioProductionVerificationSlumdogMillionaire.ts","chapterEighteenSlumdogMillionaireExpansion"],"scenario_the_class_2008":["src/ui/data/scenarioProductionVerificationNextFour2008_2009Batch.ts","seed"],"scenario_district_9_2009":["src/ui/data/scenarioProductionVerificationModernBatch.ts","seed"],"scenario_alamar_2009":["src/ui/data/scenarioProductionVerificationNextFour2008_2009Batch.ts","seed"],"scenario_uncle_boonmee_2010":["src/ui/data/scenarioProductionVerificationUncleBoonmee.ts","chapterEighteenUncleBoonmeeExpansion"],"scenario_the_social_network_2010":["src/ui/data/scenarioProductionVerificationTheSocialNetwork.ts","chapterEighteenTheSocialNetworkExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_tree_of_life_2011","scenario_a_separation_2011","scenario_pina_2011","scenario_amour_2012","scenario_holy_motors_2012","scenario_gravity_2013","scenario_ida_2013"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_tree_of_life_2011":["src/ui/data/scenarioProductionVerificationTreeOfLife.ts","chapterEighteenTreeOfLifeExpansion"],"scenario_a_separation_2011":["src/ui/data/scenarioProductionVerificationASeparation.ts","chapterEighteenASeparationExpansion"],"scenario_pina_2011":["src/ui/data/scenarioProductionVerificationPina.ts","chapterEighteenPinaExpansion"],"scenario_amour_2012":["src/ui/data/scenarioProductionVerificationAmour.ts","chapterEighteenAmourExpansion"],"scenario_holy_motors_2012":["src/ui/data/scenarioProductionVerificationHolyMotors.ts","chapterEighteenHolyMotorsExpansion"],"scenario_gravity_2013":["src/ui/data/scenarioProductionVerificationGravity.ts","chapterEighteenGravityExpansion"],"scenario_ida_2013":["src/ui/data/scenarioProductionVerificationIda.ts","chapterEighteenIdaExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_boyhood_2014","scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014","scenario_ex_machina_2014","scenario_mad_max_fury_road_2015","scenario_son_of_saul_2015","scenario_victoria_2015","scenario_the_revenant_2015","scenario_moonlight_2016"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_boyhood_2014":["src/ui/data/scenarioProductionVerificationModernBatch.ts","seed"],"scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014":["src/ui/data/scenarioProductionVerificationModernBatch.ts","seed"],"scenario_ex_machina_2014":["src/ui/data/scenarioProductionVerificationModernBatch.ts","seed"],"scenario_mad_max_fury_road_2015":["src/ui/data/scenarioProductionVerificationMethodBatch.ts","seed"],"scenario_son_of_saul_2015":["src/ui/data/scenarioProductionVerificationSonOfSaul.ts","chapterEighteenSonOfSaulExpansion"],"scenario_victoria_2015":["src/ui/data/scenarioProductionVerificationCrossEraBatch.ts","seed"],"scenario_the_revenant_2015":["src/ui/data/scenarioProductionVerificationTheRevenant.ts","chapterEighteenTheRevenantExpansion"],"scenario_moonlight_2016":["src/ui/data/scenarioProductionVerificationMoonlight.ts","chapterEighteenMoonlightExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_i_daniel_blake_2016","scenario_i_am_not_your_negro_2016","scenario_get_out_2017","scenario_dunkirk_2017","scenario_the_florida_project_2017","scenario_roma_2018","scenario_cold_war_2018","scenario_burning_2018","scenario_shoplifters_2018","scenario_spider_man_into_the_spider_verse_2018"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_i_daniel_blake_2016":["src/ui/data/scenarioProductionVerificationIDanielBlake.ts","seed"],"scenario_i_am_not_your_negro_2016":["src/ui/data/scenarioProductionVerificationIAmNotYourNegro.ts","chapterEighteenIAmNotYourNegroExpansion"],"scenario_get_out_2017":["src/ui/data/scenarioProductionVerificationGetOut.ts","chapterEighteenGetOutExpansion"],"scenario_dunkirk_2017":["src/ui/data/scenarioProductionVerificationDunkirk.ts","chapterEighteenDunkirkExpansion"],"scenario_the_florida_project_2017":["src/ui/data/scenarioProductionVerificationTheFloridaProject.ts","seed"],"scenario_roma_2018":["src/ui/data/scenarioProductionVerificationRoma.ts","chapterEighteenRomaExpansion"],"scenario_cold_war_2018":["src/ui/data/scenarioProductionVerificationColdWar.ts","chapterEighteenColdWarExpansion"],"scenario_burning_2018":["src/ui/data/scenarioProductionVerificationSubjectiveEnclosurePerformanceBatch.ts","modernCanonExpansion"],"scenario_shoplifters_2018":["src/ui/data/scenarioProductionVerificationShoplifters.ts","seed"],"scenario_spider_man_into_the_spider_verse_2018":["src/ui/data/scenarioProductionVerificationSpiderVerse.ts","chapterEighteenSpiderVerseExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_parasite_2019","scenario_the_irishman_2019","scenario_1917_2019","scenario_portrait_of_a_lady_on_fire_2019","scenario_atlantics_2019","scenario_the_lighthouse_2019","scenario_tenet_2020","scenario_nomadland_2020","scenario_soul_2020","scenario_wolfwalkers_2020"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_parasite_2019":["src/ui/data/scenarioProductionVerificationParasite.ts","chapterEighteenParasiteExpansion"],"scenario_the_irishman_2019":["src/ui/data/scenarioProductionVerificationTheIrishman.ts","chapterEighteenTheIrishmanExpansion"],"scenario_1917_2019":["src/ui/data/scenarioProductionVerification1917.ts","chapterEighteen1917Expansion"],"scenario_portrait_of_a_lady_on_fire_2019":["src/ui/data/scenarioProductionVerificationPortraitOfALadyOnFire.ts","italyFranceGermanyBeneluxExpansion"],"scenario_atlantics_2019":["src/ui/data/scenarioProductionVerificationAtlantics.ts","chapterEighteenAtlanticsExpansion"],"scenario_the_lighthouse_2019":["src/ui/data/scenarioProductionVerificationTechnologyBatch.ts","seed"],"scenario_tenet_2020":["src/ui/data/scenarioProductionVerificationTenet.ts","chapterNineteenTenetExpansion"],"scenario_nomadland_2020":["src/ui/data/scenarioProductionVerificationNomadland.ts","chapterNineteenNomadlandExpansion"],"scenario_soul_2020":["src/ui/data/scenarioProductionVerificationSoul.ts","chapterNineteenSoulExpansion"],"scenario_wolfwalkers_2020":["src/ui/data/scenarioProductionVerificationWolfwalkers.ts","chapterNineteenWolfwalkersExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_collective_2020","scenario_another_round_2020","scenario_dune_2021","scenario_drive_my_car_2021","scenario_flee_2021","scenario_the_worst_person_in_the_world_2021","scenario_titane_2021","scenario_the_power_of_the_dog_2021","scenario_coda_2021","scenario_memoria_2021","scenario_annette_2021"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_collective_2020":["src/ui/data/scenarioProductionVerificationCollective.ts","chapterNineteenCollectiveExpansion"],"scenario_another_round_2020":["src/ui/data/scenarioProductionVerificationModernNordicBehaviorSystemsBatch.ts","seed"],"scenario_dune_2021":["src/ui/data/scenarioProductionVerificationDune.ts","chapterNineteenDuneExpansion"],"scenario_drive_my_car_2021":["src/ui/data/scenarioProductionVerificationDriveMyCar.ts","chapterNineteenDriveMyCarExpansion"],"scenario_flee_2021":["src/ui/data/scenarioProductionVerificationFlee.ts","chapterNineteenFleeExpansion"],"scenario_the_worst_person_in_the_world_2021":["src/ui/data/scenarioProductionVerificationModernNordicBehaviorSystemsBatch.ts","scandinavianEuropeanExpansion"],"scenario_titane_2021":["src/ui/data/scenarioProductionVerificationTitane.ts","chapterNineteenTitaneExpansion"],"scenario_the_power_of_the_dog_2021":["src/ui/data/scenarioProductionVerificationThePowerOfTheDog.ts","chapterNineteenThePowerOfTheDogExpansion"],"scenario_coda_2021":["src/ui/data/scenarioProductionVerificationCoda.ts","chapterNineteenCodaExpansion"],"scenario_memoria_2021":["src/ui/data/scenarioProductionVerificationMemoria.ts","chapterNineteenMemoriaExpansion"],"scenario_annette_2021":["src/ui/data/scenarioProductionVerificationAnnette.ts","chapterNineteenAnnetteExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_aftersun_2022","scenario_everything_everywhere_all_at_once_2022","scenario_the_banshees_of_inisherin_2022","scenario_triangle_of_sadness_2022","scenario_decision_to_leave_2022","scenario_all_quiet_on_the_western_front_2022","scenario_avatar_the_way_of_water_2022","scenario_oppenheimer_2023","scenario_barbie_2023"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_aftersun_2022":["src/ui/data/scenarioProductionVerificationContemporaryEuropeanSocialCareSystemsBatch.ts","scandinavianEuropeanExpansion"],"scenario_everything_everywhere_all_at_once_2022":["src/ui/data/scenarioProductionVerificationEverythingEverywhereAllAtOnce.ts","chapterNineteenEverythingEverywhereAllAtOnceExpansion"],"scenario_the_banshees_of_inisherin_2022":["src/ui/data/scenarioProductionVerificationBritishIrishPlaceBodySystemsBatch.ts","easternIberianBritishExpansion"],"scenario_triangle_of_sadness_2022":["src/ui/data/scenarioProductionVerificationContemporaryEuropeanSocialCareSystemsBatch.ts","festivalWinners2010To2024Expansion"],"scenario_decision_to_leave_2022":["src/ui/data/scenarioProductionVerificationDecisionToLeave.ts","chapterNineteenDecisionToLeaveExpansion"],"scenario_all_quiet_on_the_western_front_2022":["src/ui/data/scenarioProductionVerificationAllQuietOnTheWesternFront.ts","chapterNineteenAllQuietOnTheWesternFrontExpansion"],"scenario_avatar_the_way_of_water_2022":["src/ui/data/scenarioProductionVerificationAvatarWayOfWater.ts","chapterNineteenAvatarWayOfWaterExpansion"],"scenario_oppenheimer_2023":["src/ui/data/scenarioProductionVerificationOppenheimer.ts","chapterNineteenOppenheimerExpansion"],"scenario_barbie_2023":["src/ui/data/scenarioProductionVerificationBarbie.ts","chapterNineteenBarbieExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_anatomy_of_a_fall_2023","scenario_the_zone_of_interest_2023","scenario_poor_things_2023","scenario_killers_of_the_flower_moon_2023","scenario_perfect_days_2023","scenario_fallen_leaves_2023","scenario_the_boy_and_the_heron_2023","scenario_godzilla_minus_one_2023","scenario_spider_man_across_the_spider_verse_2023","scenario_dune_part_two_2024","scenario_flow_2024","scenario_the_substance_2024","scenario_anora_2024"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_anatomy_of_a_fall_2023":["src/ui/data/scenarioProductionVerificationAnatomyOfAFall.ts","chapterNineteenAnatomyOfAFallExpansion"],"scenario_the_zone_of_interest_2023":["src/ui/data/scenarioProductionVerificationTheZoneOfInterest.ts","chapterNineteenTheZoneOfInterestExpansion"],"scenario_poor_things_2023":["src/ui/data/scenarioProductionVerificationPoorThings.ts","chapterNineteenPoorThingsExpansion"],"scenario_killers_of_the_flower_moon_2023":["src/ui/data/scenarioProductionVerificationKillersOfTheFlowerMoon.ts","chapterNineteenKillersOfTheFlowerMoonExpansion"],"scenario_perfect_days_2023":["src/ui/data/scenarioProductionVerificationPerfectDays.ts","chapterNineteenPerfectDaysExpansion"],"scenario_fallen_leaves_2023":["src/ui/data/scenarioProductionVerificationFallenLeaves.ts","chapterNineteenFallenLeavesExpansion"],"scenario_the_boy_and_the_heron_2023":["src/ui/data/scenarioProductionVerificationTheBoyAndTheHeron.ts","chapterNineteenTheBoyAndTheHeronExpansion"],"scenario_godzilla_minus_one_2023":["src/ui/data/scenarioProductionVerificationGodzillaMinusOne.ts","chapterNineteenGodzillaMinusOneExpansion"],"scenario_spider_man_across_the_spider_verse_2023":["src/ui/data/scenarioProductionVerificationAcrossTheSpiderVerse.ts","chapterNineteenAcrossTheSpiderVerseExpansion"],"scenario_dune_part_two_2024":["src/ui/data/scenarioProductionVerificationDunePartTwo.ts","chapterNineteenDunePartTwoExpansion"],"scenario_flow_2024":["src/ui/data/scenarioProductionVerificationFlow.ts","chapterNineteenFlowExpansion"],"scenario_the_substance_2024":["src/ui/data/scenarioProductionVerificationTheSubstance.ts","chapterNineteenTheSubstanceExpansion"],"scenario_anora_2024":["src/ui/data/scenarioProductionVerificationAnora.ts","chapterNineteenAnoraExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_the_brutalist_2024","scenario_all_we_imagine_as_light_2024","scenario_the_seed_of_the_sacred_fig_2024","scenario_furiosa_a_mad_max_saga_2024","scenario_emilia_perez_2024","scenario_kinds_of_kindness_2024","scenario_grand_tour_2024","scenario_sentimental_value_2025","scenario_sinners_2025","scenario_one_battle_after_another_2025","scenario_it_was_just_an_accident_2025","scenario_sirat_2025","scenario_sound_of_falling_2025","scenario_resurrection_2025","scenario_the_secret_agent_2025"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_brutalist_2024":["src/ui/data/scenarioProductionVerificationTheBrutalist.ts","chapterNineteenTheBrutalistExpansion"],"scenario_all_we_imagine_as_light_2024":["src/ui/data/scenarioProductionVerificationAllWeImagineAsLight.ts","chapterNineteenAllWeImagineAsLightExpansion"],"scenario_the_seed_of_the_sacred_fig_2024":["src/ui/data/scenarioProductionVerificationTheSeedOfTheSacredFig.ts","chapterNineteenTheSeedOfTheSacredFigExpansion"],"scenario_furiosa_a_mad_max_saga_2024":["src/ui/data/scenarioProductionVerificationFuriosa.ts","chapterNineteenFuriosaExpansion"],"scenario_emilia_perez_2024":["src/ui/data/scenarioProductionVerificationEmiliaPerez.ts","chapterNineteenEmiliaPerezExpansion"],"scenario_kinds_of_kindness_2024":["src/ui/data/scenarioProductionVerificationKindsOfKindness.ts","chapterNineteenKindsOfKindnessExpansion"],"scenario_grand_tour_2024":["src/ui/data/scenarioProductionVerificationGrandTour.ts","chapterNineteenGrandTourExpansion"],"scenario_sentimental_value_2025":["src/ui/data/scenarioProductionVerificationSentimentalValue.ts","chapterNineteenSentimentalValueExpansion"],"scenario_sinners_2025":["src/ui/data/scenarioProductionVerificationSinners.ts","chapterNineteenSinnersExpansion"],"scenario_one_battle_after_another_2025":["src/ui/data/scenarioProductionVerificationOneBattleAfterAnother.ts","chapterNineteenOneBattleAfterAnotherExpansion"],"scenario_it_was_just_an_accident_2025":["src/ui/data/scenarioProductionVerificationItWasJustAnAccident.ts","chapterNineteenItWasJustAnAccidentExpansion"],"scenario_sirat_2025":["src/ui/data/scenarioProductionVerificationSirat.ts","chapterNineteenSiratExpansion"],"scenario_sound_of_falling_2025":["src/ui/data/scenarioProductionVerificationSoundOfFalling.ts","chapterNineteenSoundOfFallingExpansion"],"scenario_resurrection_2025":["src/ui/data/scenarioProductionVerificationResurrection.ts","chapterNineteenResurrectionExpansion"],"scenario_the_secret_agent_2025":["src/ui/data/scenarioProductionVerificationTheSecretAgent.ts","chapterNineteenTheSecretAgentExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_taste_of_cherry_1997","scenario_taxi_2015","scenario_norte_the_end_of_history_2013","scenario_rrr_2022","scenario_boy_from_heaven_2022"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_taste_of_cherry_1997":["src/ui/data/scenarioProductionVerificationTasteOfCherry.ts","seed"],"scenario_taxi_2015":["src/ui/data/scenarioProductionVerificationTaxi.ts","seed"],"scenario_norte_the_end_of_history_2013":["src/ui/data/scenarioProductionVerificationNorte.ts","southSoutheastAsianExpansion"],"scenario_rrr_2022":["src/ui/data/scenarioProductionVerificationRrr.ts","chapterNineteenRrrExpansion"],"scenario_boy_from_heaven_2022":["src/ui/data/scenarioProductionVerificationBoyFromHeaven.ts","chapterNineteenBoyFromHeavenExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_bombon_el_perro_2004","scenario_last_life_in_the_universe_2003","scenario_unknown_pleasures_2002","scenario_shiri_1999","scenario_a_hero_2021"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_bombon_el_perro_2004":["src/ui/data/scenarioProductionVerificationBombonElPerro.ts","seed"],"scenario_last_life_in_the_universe_2003":["src/ui/data/scenarioProductionVerificationLastLifeUniverse.ts","seed"],"scenario_unknown_pleasures_2002":["src/ui/data/scenarioProductionVerificationUnknownPleasures.ts","chapterEighteenUnknownPleasuresExpansion"],"scenario_shiri_1999":["src/ui/data/scenarioProductionVerificationShiri.ts","chapterSeventeenShiriExpansion"],"scenario_a_hero_2021":["src/ui/data/scenarioProductionVerificationAHero.ts","chapterNineteenAHeroExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_satantango_1994","scenario_4_months_3_weeks_and_2_days_2007","scenario_land_of_mine_2015","scenario_psychobitch_2019","scenario_homesick_2015"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_satantango_1994":["src/ui/data/scenarioProductionVerificationSatantango.ts","easternIberianBritishExpansion"],"scenario_4_months_3_weeks_and_2_days_2007":["src/ui/data/scenarioProductionVerificationFourMonths.ts","seed"],"scenario_land_of_mine_2015":["src/ui/data/scenarioProductionVerificationLandOfMine.ts","seed"],"scenario_psychobitch_2019":["src/ui/data/scenarioProductionVerificationPsychobitch.ts","seed"],"scenario_homesick_2015":["src/ui/data/scenarioProductionVerificationHomesick.ts","seed"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_broker_2022","scenario_compartment_no_6_2021","scenario_the_eight_mountains_2022","scenario_tori_and_lokita_2022","scenario_about_dry_grasses_2023"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_broker_2022":["src/ui/data/scenarioProductionVerificationBroker.ts","chapterNineteenBrokerExpansion"],"scenario_compartment_no_6_2021":["src/ui/data/scenarioProductionVerificationCompartmentNo6.ts","chapterNineteenCompartmentNo6Expansion"],"scenario_the_eight_mountains_2022":["src/ui/data/scenarioProductionVerificationTheEightMountains.ts","chapterNineteenTheEightMountainsExpansion"],"scenario_tori_and_lokita_2022":["src/ui/data/scenarioProductionVerificationToriAndLokita.ts","chapterNineteenToriAndLokitaExpansion"],"scenario_about_dry_grasses_2023":["src/ui/data/scenarioProductionVerificationAboutDryGrasses.ts","chapterNineteenAboutDryGrassesExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_holy_spider_2022","scenario_the_pot_au_feu_2023","scenario_aheds_knee_2021","scenario_nitram_2021","scenario_stars_at_noon_2022"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_holy_spider_2022":["src/ui/data/scenarioProductionVerificationHolySpider.ts","chapterNineteenHolySpiderExpansion"],"scenario_the_pot_au_feu_2023":["src/ui/data/scenarioProductionVerificationThePotAuFeu.ts","chapterNineteenThePotAuFeuExpansion"],"scenario_aheds_knee_2021":["src/ui/data/scenarioProductionVerificationAhedsKnee.ts","chapterNineteenAhedsKneeExpansion"],"scenario_nitram_2021":["src/ui/data/scenarioProductionVerificationNitram.ts","chapterNineteenNitramExpansion"],"scenario_stars_at_noon_2022":["src/ui/data/scenarioProductionVerificationStarsAtNoon.ts","chapterNineteenStarsAtNoonExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_the_little_sister_2025","scenario_young_mothers_2025","scenario_on_the_adamant_2023","scenario_father_mother_sister_brother_2025","scenario_saint_omer_2022"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_little_sister_2025":["src/ui/data/scenarioProductionVerificationTheLittleSister.ts","chapterNineteenTheLittleSisterExpansion"],"scenario_young_mothers_2025":["src/ui/data/scenarioProductionVerificationYoungMothers.ts","chapterNineteenYoungMothersExpansion"],"scenario_on_the_adamant_2023":["src/ui/data/scenarioProductionVerificationOnTheAdamant.ts","chapterNineteenOnTheAdamantExpansion"],"scenario_father_mother_sister_brother_2025":["src/ui/data/scenarioProductionVerificationFatherMotherSisterBrother.ts","chapterNineteenFatherMotherSisterBrotherExpansion"],"scenario_saint_omer_2022":["src/ui/data/scenarioProductionVerificationSaintOmer.ts","chapterNineteenSaintOmerExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_nope_2022","scenario_top_gun_maverick_2022","scenario_f1_2025","scenario_the_mitchells_vs_the_machines_2021","scenario_guillermo_del_toros_pinocchio_2022"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_nope_2022":["src/ui/data/scenarioProductionVerificationNope.ts","chapterNineteenNopeExpansion"],"scenario_top_gun_maverick_2022":["src/ui/data/scenarioProductionVerificationTopGunMaverick.ts","chapterNineteenTopGunMaverickExpansion"],"scenario_f1_2025":["src/ui/data/scenarioProductionVerificationF1.ts","chapterNineteenF1Expansion"],"scenario_the_mitchells_vs_the_machines_2021":["src/ui/data/scenarioProductionVerificationMitchellsVsTheMachines.ts","chapterNineteenMitchellsVsTheMachinesExpansion"],"scenario_guillermo_del_toros_pinocchio_2022":["src/ui/data/scenarioProductionVerificationGuillermoDelTorosPinocchio.ts","chapterNineteenGuillermoDelTorosPinocchioExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_kpop_demon_hunters_2025","scenario_the_new_world_2005","scenario_anomalisa_2015","scenario_amy_2015","scenario_filmworker_2017"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_kpop_demon_hunters_2025":["src/ui/data/scenarioProductionVerificationKPopDemonHunters.ts","chapterNineteenKPopDemonHuntersExpansion"],"scenario_the_new_world_2005":["src/ui/data/scenarioProductionVerificationTheNewWorld.ts","chapterEighteenTheNewWorldExpansion"],"scenario_anomalisa_2015":["src/ui/data/scenarioProductionVerificationAnomalisa.ts","seed"],"scenario_amy_2015":["src/ui/data/scenarioProductionVerificationAmy.ts","seed"],"scenario_filmworker_2017":["src/ui/data/scenarioProductionVerificationFilmworker.ts","seed"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_leviathan_2014","scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014","scenario_the_guilty_2018","scenario_rams_2015","scenario_on_body_and_soul_2017"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_leviathan_2014":"src/ui/data/scenarioProductionVerificationLeviathan.ts","scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014":"src/ui/data/scenarioProductionVerificationPigeon.ts","scenario_the_guilty_2018":"src/ui/data/scenarioProductionVerificationTheGuilty.ts","scenario_rams_2015":"src/ui/data/scenarioProductionVerificationRams.ts","scenario_on_body_and_soul_2017":"src/ui/data/scenarioProductionVerificationOnBodyAndSoul.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_loveless_2017","scenario_happy_as_lazzaro_2018","scenario_terrified_2017","scenario_tangerines_2013","scenario_paterson_2016"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_loveless_2017":"src/ui/data/scenarioProductionVerificationLoveless.ts","scenario_happy_as_lazzaro_2018":"src/ui/data/scenarioProductionVerificationHappyAsLazzaro.ts","scenario_terrified_2017":"src/ui/data/scenarioProductionVerificationTerrified.ts","scenario_tangerines_2013":"src/ui/data/scenarioProductionVerificationTangerines.ts","scenario_paterson_2016":"src/ui/data/scenarioProductionVerificationPaterson.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_before_sunrise_1995","scenario_before_sunset_2004","scenario_clerks_1994","scenario_fargo_1996","scenario_the_big_lebowski_1998"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_before_sunrise_1995":"src/ui/data/scenarioProductionVerificationBeforeSunrise.ts","scenario_before_sunset_2004":"src/ui/data/scenarioProductionVerificationBeforeSunset.ts","scenario_clerks_1994":"src/ui/data/scenarioProductionVerificationClerks.ts","scenario_fargo_1996":"src/ui/data/scenarioProductionVerificationFargo.ts","scenario_the_big_lebowski_1998":"src/ui/data/scenarioProductionVerificationBigLebowski.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_the_living_end_1992","scenario_the_gleaners_and_i_2000","scenario_star_wars_episode_ii_attack_of_the_clones_2002","scenario_28_days_later_2002","scenario_collateral_2004","scenario_inland_empire_2006","scenario_apocalypto_2006","scenario_eo_2022"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_the_living_end_1992":"src/ui/data/scenarioProductionVerificationTheLivingEnd.ts","scenario_the_gleaners_and_i_2000":"src/ui/data/scenarioProductionVerificationGleaners.ts","scenario_star_wars_episode_ii_attack_of_the_clones_2002":"src/ui/data/scenarioProductionVerificationAttackOfTheClones.ts","scenario_28_days_later_2002":"src/ui/data/scenarioProductionVerificationTwentyEightDaysLater.ts","scenario_collateral_2004":"src/ui/data/scenarioProductionVerificationCollateral.ts","scenario_inland_empire_2006":"src/ui/data/scenarioProductionVerificationInlandEmpire.ts","scenario_apocalypto_2006":"src/ui/data/scenarioProductionVerificationApocalypto.ts","scenario_eo_2022":"src/ui/data/scenarioProductionVerificationEo.ts"};
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_frankenstein_1931","scenario_the_broken_circle_breakdown_2012"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_frankenstein_1931":["src/ui/data/scenarioProductionVerificationSilentStudioSystemsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_the_broken_circle_breakdown_2012":["src/ui/data/scenarioProductionVerificationNextFour2012Batch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_out_of_the_past_1947","scenario_band_of_outsiders_1964","scenario_lawrence_of_arabia_1962","scenario_breakfast_at_tiffany_s_1961"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_out_of_the_past_1947":["src/ui/data/scenarioProductionVerificationCrimeNoirTransformationsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_band_of_outsiders_1964":["src/ui/data/scenarioProductionVerificationCrimeNoirTransformationsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_lawrence_of_arabia_1962":["src/ui/data/scenarioProductionVerification1960sScaleIndependentBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_breakfast_at_tiffany_s_1961":["src/ui/data/scenarioProductionVerificationEarly1960sProductionSystemsBatch.ts","src/core/earlyCinemaExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_an_elephant_sitting_still_2018","scenario_kagemusha_1980","scenario_barton_fink_1991","scenario_the_ballad_of_narayama_1983","scenario_ghost_world_2001","scenario_columbus_2017","scenario_red_rocket_2021","scenario_gategutter_1949","scenario_fjols_til_fjells_1957","scenario_de_dodes_tjern_1958","scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975","scenario_killer_of_sheep_1977","scenario_psycho_1960","scenario_the_great_beauty_2013","scenario_la_haine_1995","scenario_character_1997","scenario_rosetta_1999","scenario_the_child_2005","scenario_the_brand_new_testament_2015","scenario_in_the_name_of_the_father_1993"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_an_elephant_sitting_still_2018":["src/ui/data/scenarioProductionVerificationSubjectiveEnclosurePerformanceBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_kagemusha_1980":["src/ui/data/scenarioProductionVerificationSubjectiveEnclosurePerformanceBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_barton_fink_1991":["src/ui/data/scenarioProductionVerificationSubjectiveEnclosurePerformanceBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_the_ballad_of_narayama_1983":["src/ui/data/scenarioProductionVerification1980sPoliticalPalmeSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_ghost_world_2001":["src/ui/data/scenarioProductionVerificationPriorityIndieFinalBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_columbus_2017":["src/ui/data/scenarioProductionVerificationPriorityIndieFinalBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_red_rocket_2021":["src/ui/data/scenarioProductionVerificationPriorityIndieFinalBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_gategutter_1949":["src/ui/data/scenarioProductionVerificationNorwegianPostwarGenreSystemsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_fjols_til_fjells_1957":["src/ui/data/scenarioProductionVerificationNorwegianPostwarGenreSystemsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_de_dodes_tjern_1958":["src/ui/data/scenarioProductionVerificationNorwegianPostwarGenreSystemsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975":["src/ui/data/scenarioProductionVerificationEuropeanPoliticalFeministModernismBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_killer_of_sheep_1977":["src/ui/data/scenarioProductionVerificationAmericanIndependentBreakthroughsBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_psycho_1960":["src/ui/data/scenarioProductionVerification1960sScaleIndependentBatch.ts","src/core/earlyCinemaExpansion.ts"],"scenario_the_great_beauty_2013":["src/ui/data/scenarioProductionVerificationGreatBeauty.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_la_haine_1995":["src/ui/data/scenarioProductionVerificationLaHaine.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_character_1997":["src/ui/data/scenarioProductionVerificationCharacter.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_rosetta_1999":["src/ui/data/scenarioProductionVerificationRosetta.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_the_child_2005":["src/ui/data/scenarioProductionVerificationTheChild.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_the_brand_new_testament_2015":["src/ui/data/scenarioProductionVerificationBrandNewTestament.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_in_the_name_of_the_father_1993":["src/ui/data/scenarioProductionVerificationInTheNameFather.ts","src/core/easternIberianBritishExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_blood_simple_1984","scenario_reservoir_dogs_1992","scenario_el_mariachi_1992","scenario_chameleon_street_1990","scenario_gas_food_lodging_1992","scenario_george_washington_2000","scenario_poison_1991","scenario_fish_tank_2009","scenario_pariah_2011","scenario_the_souvenir_2019","scenario_never_rarely_sometimes_always_2020","scenario_blue_is_the_warmest_colour_2013","scenario_bad_luck_banging_or_loony_porn_2021","scenario_oasis_2002","scenario_the_wailing_2016","scenario_man_of_iron_1981","scenario_yol_1982","scenario_when_father_was_away_on_business_1985"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_blood_simple_1984":["src/ui/data/scenarioProductionVerificationAmericanIndependentGenreResourcefulnessBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_reservoir_dogs_1992":["src/ui/data/scenarioProductionVerificationAmericanIndependentGenreResourcefulnessBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_el_mariachi_1992":["src/ui/data/scenarioProductionVerificationAmericanIndependentGenreResourcefulnessBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_chameleon_street_1990":["src/ui/data/scenarioProductionVerificationAmericanRegionalIdentityPlaceBelongingBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_gas_food_lodging_1992":["src/ui/data/scenarioProductionVerificationAmericanRegionalIdentityPlaceBelongingBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_george_washington_2000":["src/ui/data/scenarioProductionVerificationAmericanRegionalIdentityPlaceBelongingBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_poison_1991":["src/ui/data/scenarioProductionVerificationIndependentDesireIdentityAuthorshipBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_fish_tank_2009":["src/ui/data/scenarioProductionVerificationIndependentDesireIdentityAuthorshipBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_pariah_2011":["src/ui/data/scenarioProductionVerificationIndependentDesireIdentityAuthorshipBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_the_souvenir_2019":["src/ui/data/scenarioProductionVerificationIndependentDesireIdentityAuthorshipBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_never_rarely_sometimes_always_2020":["src/ui/data/scenarioProductionVerificationAmericanPrecarityBodyCareBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_blue_is_the_warmest_colour_2013":["src/ui/data/scenarioProductionVerificationFestivalUrbanIntimacySystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_bad_luck_banging_or_loony_porn_2021":["src/ui/data/scenarioProductionVerificationContemporaryDissentRuralSystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_oasis_2002":["src/ui/data/scenarioProductionVerificationSouthKoreanGenreSystemsBatch.ts","src/core/southKoreanCinemaExpansion.ts"],"scenario_the_wailing_2016":["src/ui/data/scenarioProductionVerificationSouthKoreanGenreSystemsBatch.ts","src/core/southKoreanCinemaExpansion.ts"],"scenario_man_of_iron_1981":["src/ui/data/scenarioProductionVerification1980sPoliticalPalmeSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_yol_1982":["src/ui/data/scenarioProductionVerification1980sPoliticalPalmeSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_when_father_was_away_on_business_1985":["src/ui/data/scenarioProductionVerification1980sPoliticalPalmeSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_vera_drake_2004","scenario_the_wrestler_2008","scenario_there_is_no_evil_2020","scenario_woman_at_war_2018","scenario_insomnia_1997","scenario_wendy_and_lucy_2008","scenario_the_rider_2017","scenario_sound_of_metal_2019","scenario_desert_hearts_1985","scenario_paris_is_burning_1990","scenario_safe_1995","scenario_the_watermelon_woman_1996"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_vera_drake_2004":["src/ui/data/scenarioProductionVerificationIntimateFestivalBodyCareSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_the_wrestler_2008":["src/ui/data/scenarioProductionVerificationIntimateFestivalBodyCareSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_there_is_no_evil_2020":["src/ui/data/scenarioProductionVerificationContemporaryDissentRuralSystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_woman_at_war_2018":["src/ui/data/scenarioProductionVerificationModernNordicBehaviorSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_insomnia_1997":["src/ui/data/scenarioProductionVerificationNorwegianPostwarGenreSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_wendy_and_lucy_2008":["src/ui/data/scenarioProductionVerificationAmericanPrecarityBodyCareBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_the_rider_2017":["src/ui/data/scenarioProductionVerificationAmericanPrecarityBodyCareBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_sound_of_metal_2019":["src/ui/data/scenarioProductionVerificationAmericanPrecarityBodyCareBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_desert_hearts_1985":["src/ui/data/scenarioProductionVerificationQueerIndependentBodyCommunityArchiveBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_paris_is_burning_1990":["src/ui/data/scenarioProductionVerificationQueerIndependentBodyCommunityArchiveBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_safe_1995":["src/ui/data/scenarioProductionVerificationQueerIndependentBodyCommunityArchiveBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_the_watermelon_woman_1996":["src/ui/data/scenarioProductionVerificationQueerIndependentBodyCommunityArchiveBatch.ts","src/core/priorityIndieExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_pelle_the_conqueror_1987","scenario_central_station_1998","scenario_eternity_and_a_day_1998","scenario_head_on_2004","scenario_pieta_2012","scenario_black_coal_thin_ice_2014","scenario_from_afar_2015","scenario_the_room_next_door_2024","scenario_the_milk_of_sorrow_2009","scenario_somewhere_2010"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_pelle_the_conqueror_1987":["src/ui/data/scenarioProductionVerificationFestivalJourneyDisplacementSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_central_station_1998":["src/ui/data/scenarioProductionVerificationFestivalJourneyDisplacementSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_eternity_and_a_day_1998":["src/ui/data/scenarioProductionVerificationFestivalJourneyDisplacementSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_head_on_2004":["src/ui/data/scenarioProductionVerificationFestivalJourneyDisplacementSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_pieta_2012":["src/ui/data/scenarioProductionVerificationFestivalUrbanIntimacySystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_black_coal_thin_ice_2014":["src/ui/data/scenarioProductionVerificationFestivalUrbanIntimacySystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_from_afar_2015":["src/ui/data/scenarioProductionVerificationFestivalUrbanIntimacySystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_the_room_next_door_2024":["src/ui/data/scenarioProductionVerificationContemporaryEuropeanSocialCareSystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_the_milk_of_sorrow_2009":["src/ui/data/scenarioProductionVerificationIntimateFestivalBodyCareSystemsBatch.ts","src/core/festivalWinners1981To2009Expansion.ts"],"scenario_somewhere_2010":["src/ui/data/scenarioProductionVerificationIntimateFestivalBodyCareSystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_tropical_malady_2004","scenario_secret_sunshine_2007","scenario_poetry_2010","scenario_happening_2021","scenario_dahomey_2024","scenario_nickel_boys_2024","scenario_taipei_story_1985","scenario_farewell_my_concubine_1993","scenario_synonyms_2019","scenario_alcarras_2022","scenario_toni_erdmann_2016","scenario_secrets_and_lies_1996","scenario_dancer_in_the_dark_2000","scenario_the_sons_room_2001","scenario_winter_sleep_2014"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_tropical_malady_2004":["src/ui/data/scenarioProductionVerificationAsianLandscapeGriefAttentionBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_secret_sunshine_2007":["src/ui/data/scenarioProductionVerificationAsianLandscapeGriefAttentionBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_poetry_2010":["src/ui/data/scenarioProductionVerificationAsianLandscapeGriefAttentionBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_happening_2021":["src/ui/data/scenarioProductionVerificationBodyArchiveRestitutionPerspectiveBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_dahomey_2024":["src/ui/data/scenarioProductionVerificationBodyArchiveRestitutionPerspectiveBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_nickel_boys_2024":["src/ui/data/scenarioProductionVerificationBodyArchiveRestitutionPerspectiveBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_taipei_story_1985":["src/ui/data/scenarioProductionVerificationChineseLanguageModernityMemoryBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_farewell_my_concubine_1993":["src/ui/data/scenarioProductionVerificationChineseLanguageModernityMemoryBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_synonyms_2019":["src/ui/data/scenarioProductionVerificationContemporaryDissentRuralSystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_alcarras_2022":["src/ui/data/scenarioProductionVerificationContemporaryDissentRuralSystemsBatch.ts","src/core/festivalWinners2010To2024Expansion.ts"],"scenario_toni_erdmann_2016":["src/ui/data/scenarioProductionVerificationContemporaryEuropeanSocialCareSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_secrets_and_lies_1996":["src/ui/data/scenarioProductionVerificationFamilyPerformanceGriefPowerBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_dancer_in_the_dark_2000":["src/ui/data/scenarioProductionVerificationFamilyPerformanceGriefPowerBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_the_sons_room_2001":["src/ui/data/scenarioProductionVerificationFamilyPerformanceGriefPowerBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_winter_sleep_2014":["src/ui/data/scenarioProductionVerificationFamilyPerformanceGriefPowerBatch.ts","src/core/modernCanonExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_before_the_rain_1994","scenario_underground_1995","scenario_no_mans_land_2001","scenario_quo_vadis_aida_2020","scenario_cyclo_1995","scenario_happy_together_1997","scenario_infernal_affairs_2002","scenario_return_to_seoul_2022","scenario_syndromes_and_a_century_2006","scenario_court_2014","scenario_marlina_the_murderer_in_four_acts_2017","scenario_the_disciple_2020","scenario_a_touch_of_sin_2013","scenario_the_assassin_2015","scenario_long_days_journey_into_night_2018"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_before_the_rain_1994":["src/ui/data/scenarioProductionVerificationBalkanWarInstitutionSystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_underground_1995":["src/ui/data/scenarioProductionVerificationBalkanWarInstitutionSystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_no_mans_land_2001":["src/ui/data/scenarioProductionVerificationBalkanWarInstitutionSystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_quo_vadis_aida_2020":["src/ui/data/scenarioProductionVerificationBalkanWarInstitutionSystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_cyclo_1995":["src/ui/data/scenarioProductionVerificationAsianTransnationalUrbanIdentityBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_happy_together_1997":["src/ui/data/scenarioProductionVerificationAsianTransnationalUrbanIdentityBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_infernal_affairs_2002":["src/ui/data/scenarioProductionVerificationAsianTransnationalUrbanIdentityBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_return_to_seoul_2022":["src/ui/data/scenarioProductionVerificationAsianTransnationalUrbanIdentityBatch.ts","src/core/southSoutheastAsianExpansion.ts"],"scenario_syndromes_and_a_century_2006":["src/ui/data/scenarioProductionVerificationSouthSoutheastAsianSystemsBatch.ts","src/core/southSoutheastAsianExpansion.ts"],"scenario_court_2014":["src/ui/data/scenarioProductionVerificationSouthSoutheastAsianSystemsBatch.ts","src/core/southSoutheastAsianExpansion.ts"],"scenario_marlina_the_murderer_in_four_acts_2017":["src/ui/data/scenarioProductionVerificationSouthSoutheastAsianSystemsBatch.ts","src/core/southSoutheastAsianExpansion.ts"],"scenario_the_disciple_2020":["src/ui/data/scenarioProductionVerificationSouthSoutheastAsianSystemsBatch.ts","src/core/southSoutheastAsianExpansion.ts"],"scenario_a_touch_of_sin_2013":["src/ui/data/scenarioProductionVerificationChineseLanguageSpaceGenreBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_the_assassin_2015":["src/ui/data/scenarioProductionVerificationChineseLanguageSpaceGenreBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_long_days_journey_into_night_2018":["src/ui/data/scenarioProductionVerificationChineseLanguageSpaceGenreBatch.ts","src/core/eastAsianAuteurExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_the_conformist_1970","scenario_closely_watched_trains_1966","scenario_the_firemens_ball_1967","scenario_marketa_lazarova_1967","scenario_the_cremator_1969","scenario_the_marriage_of_maria_braun_1979","scenario_wings_of_desire_1987","scenario_viridiana_1961","scenario_the_gospel_according_to_st_matthew_1964","scenario_au_hasard_balthazar_1966"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_conformist_1970":["src/ui/data/scenarioProductionVerificationEuropeanPoliticalFeministModernismBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_closely_watched_trains_1966":["src/ui/data/scenarioProductionVerificationCzechoslovakNewWaveBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_the_firemens_ball_1967":["src/ui/data/scenarioProductionVerificationCzechoslovakNewWaveBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_marketa_lazarova_1967":["src/ui/data/scenarioProductionVerificationCzechoslovakNewWaveBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_the_cremator_1969":["src/ui/data/scenarioProductionVerificationCzechoslovakNewWaveBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_the_marriage_of_maria_braun_1979":["src/ui/data/scenarioProductionVerificationNewGermanCinemaSystemsBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_wings_of_desire_1987":["src/ui/data/scenarioProductionVerificationNewGermanCinemaSystemsBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_viridiana_1961":["src/ui/data/scenarioProductionVerificationEuropeanReligiousMoralBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_the_gospel_according_to_st_matthew_1964":["src/ui/data/scenarioProductionVerificationEuropeanReligiousMoralBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_au_hasard_balthazar_1966":["src/ui/data/scenarioProductionVerificationEuropeanReligiousMoralBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_cria_cuervos_1976","scenario_all_about_my_mother_1999","scenario_tabu_2012","scenario_horse_money_2014","scenario_kes_1969","scenario_naked_1993","scenario_hunger_2008","scenario_black_rain_imamura_1989","scenario_cleo_from_5_to_7_1962","scenario_beau_travail_1999"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_cria_cuervos_1976":["src/ui/data/scenarioProductionVerificationIberianPortugueseMemorySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_all_about_my_mother_1999":["src/ui/data/scenarioProductionVerificationIberianPortugueseMemorySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_tabu_2012":["src/ui/data/scenarioProductionVerificationIberianPortugueseMemorySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_horse_money_2014":["src/ui/data/scenarioProductionVerificationIberianPortugueseMemorySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_kes_1969":["src/ui/data/scenarioProductionVerificationBritishIrishPlaceBodySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_naked_1993":["src/ui/data/scenarioProductionVerificationBritishIrishPlaceBodySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_hunger_2008":["src/ui/data/scenarioProductionVerificationBritishIrishPlaceBodySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_black_rain_imamura_1989":["src/ui/data/scenarioProductionVerificationJapaneseEverydayMemoryBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_cleo_from_5_to_7_1962":["src/ui/data/scenarioProductionVerificationEuropeanPoliticalFeministModernismBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_beau_travail_1999":["src/ui/data/scenarioProductionVerificationEuropeanPoliticalFeministModernismBatch.ts","src/core/scandinavianEuropeanExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_the_vanishing_1988","scenario_run_lola_run_1998","scenario_phoenix_2014","scenario_l_atalante_1934","scenario_landscape_in_the_mist_1988","scenario_the_double_life_of_veronique_1991","scenario_tampopo_1985","scenario_after_life_1998","scenario_still_walking_2008","scenario_wheel_of_fortune_and_fantasy_2021","scenario_monster_kore_eda_2023","scenario_evil_does_not_exist_2023","scenario_days_of_being_wild_1990","scenario_millennium_mambo_2001","scenario_goodbye_dragon_inn_2003"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_the_vanishing_1988":["src/ui/data/scenarioProductionVerificationEuropeanTimeIdentitySystemsBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_run_lola_run_1998":["src/ui/data/scenarioProductionVerificationEuropeanTimeIdentitySystemsBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_phoenix_2014":["src/ui/data/scenarioProductionVerificationEuropeanTimeIdentitySystemsBatch.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_l_atalante_1934":["src/ui/data/scenarioProductionVerificationEuropeanPoeticMemorySystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_landscape_in_the_mist_1988":["src/ui/data/scenarioProductionVerificationEuropeanPoeticMemorySystemsBatch.ts","src/core/easternIberianBritishExpansion.ts"],"scenario_the_double_life_of_veronique_1991":["src/ui/data/scenarioProductionVerificationEuropeanPoeticMemorySystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_tampopo_1985":["src/ui/data/scenarioProductionVerificationJapaneseEverydayMemoryBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_after_life_1998":["src/ui/data/scenarioProductionVerificationJapaneseEverydayMemoryBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_still_walking_2008":["src/ui/data/scenarioProductionVerificationJapaneseEverydayMemoryBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_wheel_of_fortune_and_fantasy_2021":["src/ui/data/scenarioProductionVerificationJapaneseAmbiguityDialogueBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_monster_kore_eda_2023":["src/ui/data/scenarioProductionVerificationJapaneseAmbiguityDialogueBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_evil_does_not_exist_2023":["src/ui/data/scenarioProductionVerificationJapaneseAmbiguityDialogueBatch.ts","src/core/japaneseAuteurExpansion.ts"],"scenario_days_of_being_wild_1990":["src/ui/data/scenarioProductionVerificationHongKongTaiwanUrbanTimeBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_millennium_mambo_2001":["src/ui/data/scenarioProductionVerificationHongKongTaiwanUrbanTimeBatch.ts","src/core/eastAsianAuteurExpansion.ts"],"scenario_goodbye_dragon_inn_2003":["src/ui/data/scenarioProductionVerificationHongKongTaiwanUrbanTimeBatch.ts","src/core/eastAsianAuteurExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_close_2022","scenario_sex_lies_and_videotape_1989","scenario_slacker_1990","scenario_daughters_of_the_dust_1991","scenario_metropolitan_1990","scenario_mississippi_masala_1991","scenario_the_match_factory_girl_1990","scenario_songs_from_the_second_floor_2000","scenario_oslo_august_31st_2011","scenario_force_majeure_2014"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_close_2022":["src/ui/data/scenarioProductionVerificationClose.ts","src/core/italyFranceGermanyBeneluxExpansion.ts"],"scenario_sex_lies_and_videotape_1989":["src/ui/data/scenarioProductionVerificationAmericanIndependentBreakthroughsBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_slacker_1990":["src/ui/data/scenarioProductionVerificationAmericanIndependentBreakthroughsBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_daughters_of_the_dust_1991":["src/ui/data/scenarioProductionVerificationAmericanIndependentBreakthroughsBatch.ts","src/core/modernCanonExpansion.ts"],"scenario_metropolitan_1990":["src/ui/data/scenarioProductionVerificationAmericanIndependentGenreResourcefulnessBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_mississippi_masala_1991":["src/ui/data/scenarioProductionVerificationAmericanRegionalIdentityPlaceBelongingBatch.ts","src/core/priorityIndieExpansion.ts"],"scenario_the_match_factory_girl_1990":["src/ui/data/scenarioProductionVerificationNordicMinimalistSocialSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_songs_from_the_second_floor_2000":["src/ui/data/scenarioProductionVerificationNordicMinimalistSocialSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_oslo_august_31st_2011":["src/ui/data/scenarioProductionVerificationNordicMinimalistSocialSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"],"scenario_force_majeure_2014":["src/ui/data/scenarioProductionVerificationModernNordicBehaviorSystemsBatch.ts","src/core/scandinavianEuropeanExpansion.ts"]};
      const [verificationPath, expansionPath] = configs[workshop.scenarioId]!;
      assert.ok(readFileSync(expansionPath, "utf8").includes('id: "' + workshop.scenarioId + '"'));
      const verification = readFileSync(verificationPath, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_the_machinist_2004","scenario_the_shining_1980","scenario_3_iron_2004","scenario_the_lost_weekend_1945","scenario_leaving_neverland_2019"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_the_machinist_2004":"src/ui/data/scenarioProductionVerification.ts","scenario_the_shining_1980":"src/ui/data/scenarioProductionVerification.ts","scenario_3_iron_2004":"src/ui/data/scenarioProductionVerificationSouthKoreanGenreSystemsBatch.ts","scenario_the_lost_weekend_1945":"src/ui/data/scenarioProductionVerificationCrimeNoirTransformationsBatch.ts","scenario_leaving_neverland_2019":"src/ui/data/scenarioProductionVerificationLeavingNeverland.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_dogtooth_2009","scenario_the_hunt_2012","scenario_the_measure_of_a_man_2015","scenario_revanche_2008","scenario_the_man_without_a_past_2002","scenario_detachment_2011","scenario_halloween_1978","scenario_once_upon_a_time_in_hollywood_2019","scenario_lost_in_translation_2003","scenario_12_angry_men_1957"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_dogtooth_2009":"src/ui/data/scenarioProductionVerificationEuropeanPressureBatch.ts","scenario_the_hunt_2012":"src/ui/data/scenarioProductionVerificationEuropeanPressureBatch.ts","scenario_the_measure_of_a_man_2015":"src/ui/data/scenarioProductionVerificationEuropeanPressureBatch.ts","scenario_revanche_2008":"src/ui/data/scenarioProductionVerificationEuropeanPressureBatch.ts","scenario_the_man_without_a_past_2002":"src/ui/data/scenarioProductionVerificationNordicMinimalistSocialSystemsBatch.ts","scenario_detachment_2011":"src/ui/data/scenarioProductionVerificationNextFour2010_2011Batch.ts","scenario_halloween_1978":"src/ui/data/scenarioProductionVerificationTechnologyBatch.ts","scenario_once_upon_a_time_in_hollywood_2019":"src/ui/data/scenarioProductionVerificationOnceUponATimeInHollywood.ts","scenario_lost_in_translation_2003":"src/ui/data/scenarioProductionVerification.ts","scenario_12_angry_men_1957":"src/ui/data/scenarioProductionVerification.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_one_flew_over_the_cuckoo_s_nest_1975","scenario_into_the_wild_2007","scenario_winter_s_bone_2010","scenario_beasts_of_the_southern_wild_2012","scenario_it_s_a_wonderful_life_1946","scenario_the_road_warrior_1981","scenario_the_favourite_2018","scenario_groundhog_day_1993","scenario_the_truman_show_1998","scenario_moon_2009","scenario_midnight_in_paris_2011","scenario_stranger_than_paradise_1984","scenario_paris_texas_1984","scenario_the_bothersome_man_2006","scenario_nebraska_2013"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_one_flew_over_the_cuckoo_s_nest_1975":"src/ui/data/scenarioProductionVerificationMethodBatch.ts","scenario_into_the_wild_2007":"src/ui/data/scenarioProductionVerificationLandscapeBatch.ts","scenario_winter_s_bone_2010":"src/ui/data/scenarioProductionVerificationLandscapeBatch.ts","scenario_beasts_of_the_southern_wild_2012":"src/ui/data/scenarioProductionVerificationLandscapeBatch.ts","scenario_it_s_a_wonderful_life_1946":"src/ui/data/scenarioProductionVerificationCrossEraBatch.ts","scenario_the_road_warrior_1981":"src/ui/data/scenarioProductionVerificationCrossEraBatch.ts","scenario_the_favourite_2018":"src/ui/data/scenarioProductionVerificationTechnologyBatch.ts","scenario_groundhog_day_1993":"src/ui/data/scenarioProductionVerificationConstructedWorldsBatch.ts","scenario_the_truman_show_1998":"src/ui/data/scenarioProductionVerificationConstructedWorldsBatch.ts","scenario_moon_2009":"src/ui/data/scenarioProductionVerificationConstructedWorldsBatch.ts","scenario_midnight_in_paris_2011":"src/ui/data/scenarioProductionVerificationConstructedWorldsBatch.ts","scenario_stranger_than_paradise_1984":"src/ui/data/scenarioProductionVerificationMinimalistRoadBatch.ts","scenario_paris_texas_1984":"src/ui/data/scenarioProductionVerificationMinimalistRoadBatch.ts","scenario_the_bothersome_man_2006":"src/ui/data/scenarioProductionVerificationMinimalistRoadBatch.ts","scenario_nebraska_2013":"src/ui/data/scenarioProductionVerificationMinimalistRoadBatch.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_mystery_train_1989","scenario_smoke_1995","scenario_the_man_who_wasn_t_there_2001","scenario_american_splendor_2003","scenario_a_somewhat_gentle_man_2010","scenario_troll_hunter_2010","scenario_hugo_2011","scenario_in_the_house_2012","scenario_moonrise_kingdom_2012","scenario_searching_for_sugar_man_2012"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_mystery_train_1989":"src/ui/data/scenarioProductionVerificationIndependentStorytellingBatch.ts","scenario_smoke_1995":"src/ui/data/scenarioProductionVerificationIndependentStorytellingBatch.ts","scenario_the_man_who_wasn_t_there_2001":"src/ui/data/scenarioProductionVerificationIndependentStorytellingBatch.ts","scenario_american_splendor_2003":"src/ui/data/scenarioProductionVerificationIndependentStorytellingBatch.ts","scenario_a_somewhat_gentle_man_2010":"src/ui/data/scenarioProductionVerificationNextFour2010_2011Batch.ts","scenario_troll_hunter_2010":"src/ui/data/scenarioProductionVerificationNextFour2010_2011Batch.ts","scenario_hugo_2011":"src/ui/data/scenarioProductionVerificationNextFour2010_2011Batch.ts","scenario_in_the_house_2012":"src/ui/data/scenarioProductionVerificationNextFour2012Batch.ts","scenario_moonrise_kingdom_2012":"src/ui/data/scenarioProductionVerificationNextFour2012Batch.ts","scenario_searching_for_sugar_man_2012":"src/ui/data/scenarioProductionVerificationNextFour2012Batch.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const next = verification.indexOf('scenarioId: "', start + 15);
      const record = verification.slice(start, next < 0 ? undefined : next);
      for (const source of workshop.sources) assert.ok(record.includes(source.url));
    } else if (["scenario_mesrine_public_enemy_no_1_2008","scenario_mesrine_killer_instinct_2008","scenario_drifters_2015","scenario_tradgardsgatan_2017","scenario_the_million_dollar_hotel_2000","scenario_the_impossible_2012","scenario_taxidermia_2006","scenario_the_killing_of_a_sacred_deer_2017","scenario_the_house_that_jack_built_2018","scenario_don_t_look_up_2021"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_mesrine_public_enemy_no_1_2008":"src/ui/data/scenarioProductionVerificationMesrinePublicEnemy.ts","scenario_mesrine_killer_instinct_2008":"src/ui/data/scenarioProductionVerificationMesrineKillerInstinct.ts","scenario_drifters_2015":"src/ui/data/scenarioProductionVerificationDrifters.ts","scenario_tradgardsgatan_2017":"src/ui/data/scenarioProductionVerificationTradgardsgatan.ts","scenario_the_million_dollar_hotel_2000":"src/ui/data/scenarioProductionVerificationMillionDollarHotel.ts","scenario_the_impossible_2012":"src/ui/data/scenarioProductionVerificationTheImpossible.ts","scenario_taxidermia_2006":"src/ui/data/scenarioProductionVerificationTaxidermia.ts","scenario_the_killing_of_a_sacred_deer_2017":"src/ui/data/scenarioProductionVerificationSacredDeer.ts","scenario_the_house_that_jack_built_2018":"src/ui/data/scenarioProductionVerificationTheHouseThatJackBuilt.ts","scenario_don_t_look_up_2021":"src/ui/data/scenarioProductionVerificationDontLookUp.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_gran_torino_2008","scenario_forrest_gump_1994","scenario_leaving_las_vegas_1995","scenario_true_romance_1993","scenario_it_follows_2014","scenario_manchester_by_the_sea_2016","scenario_my_skinny_sister_2015","scenario_the_savages_2007","scenario_virgin_mountain_2015","scenario_a_monster_calls_2016"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_gran_torino_2008":"src/ui/data/scenarioProductionVerificationGranTorino.ts","scenario_forrest_gump_1994":"src/ui/data/scenarioProductionVerificationForrestGump.ts","scenario_leaving_las_vegas_1995":"src/ui/data/scenarioProductionVerificationLeavingLasVegas.ts","scenario_true_romance_1993":"src/ui/data/scenarioProductionVerificationTrueRomance.ts","scenario_it_follows_2014":"src/ui/data/scenarioProductionVerificationItFollows.ts","scenario_manchester_by_the_sea_2016":"src/ui/data/scenarioProductionVerificationManchesterByTheSea.ts","scenario_my_skinny_sister_2015":"src/ui/data/scenarioProductionVerificationMySkinnySister.ts","scenario_the_savages_2007":"src/ui/data/scenarioProductionVerificationTheSavages.ts","scenario_virgin_mountain_2015":"src/ui/data/scenarioProductionVerificationVirginMountain.ts","scenario_a_monster_calls_2016":"src/ui/data/scenarioProductionVerificationMonsterCalls.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_the_return_2003","scenario_the_straight_story_1999","scenario_noi_the_albino_2003","scenario_rumble_fish_1983","scenario_rush_2013"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_the_return_2003":"src/ui/data/scenarioProductionVerificationTheReturn.ts","scenario_the_straight_story_1999":"src/ui/data/scenarioProductionVerificationStraightStory.ts","scenario_noi_the_albino_2003":"src/ui/data/scenarioProductionVerificationNoiAlbino.ts","scenario_rumble_fish_1983":"src/ui/data/scenarioProductionVerificationRumbleFish.ts","scenario_rush_2013":"src/ui/data/scenarioProductionVerificationRush.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_elephant_2003","scenario_eyes_wide_shut_1999","scenario_good_time_2017","scenario_the_hateful_eight_2015","scenario_nerve_2016","scenario_nightcrawler_2014","scenario_the_pianist_2002","scenario_the_big_sick_2017","scenario_the_game_1997","scenario_the_square_2017"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_elephant_2003":"src/ui/data/scenarioProductionVerificationElephant.ts","scenario_eyes_wide_shut_1999":"src/ui/data/scenarioProductionVerificationEyesWideShut.ts","scenario_good_time_2017":"src/ui/data/scenarioProductionVerificationGoodTime.ts","scenario_the_hateful_eight_2015":"src/ui/data/scenarioProductionVerificationHatefulEight.ts","scenario_nerve_2016":"src/ui/data/scenarioProductionVerificationNerve.ts","scenario_nightcrawler_2014":"src/ui/data/scenarioProductionVerificationNightcrawler.ts","scenario_the_pianist_2002":"src/ui/data/scenarioProductionVerificationPianist.ts","scenario_the_big_sick_2017":"src/ui/data/scenarioProductionVerificationTheBigSick.ts","scenario_the_game_1997":"src/ui/data/scenarioProductionVerificationTheGame.ts","scenario_the_square_2017":"src/ui/data/scenarioProductionVerificationTheSquare.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_her_2013","scenario_the_lobster_2015","scenario_room_2015","scenario_mommy_2014","scenario_inside_out_2015"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_her_2013":"src/ui/data/scenarioProductionVerificationHer.ts","scenario_the_lobster_2015":"src/ui/data/scenarioProductionVerificationLobster.ts","scenario_room_2015":"src/ui/data/scenarioProductionVerificationRoom.ts","scenario_mommy_2014":"src/ui/data/scenarioProductionVerificationMommy.ts","scenario_inside_out_2015":"src/ui/data/scenarioProductionVerificationInsideOut.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_blindness_2008","scenario_dheepan_2015","scenario_45_years_2015","scenario_crash_2004","scenario_cafe_society_2016"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_blindness_2008":"src/ui/data/scenarioProductionVerificationBlindness.ts","scenario_dheepan_2015":"src/ui/data/scenarioProductionVerificationDheepan.ts","scenario_45_years_2015":"src/ui/data/scenarioProductionVerification45Years.ts","scenario_crash_2004":"src/ui/data/scenarioProductionVerificationCrash.ts","scenario_cafe_society_2016":"src/ui/data/scenarioProductionVerificationCafeSociety.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_adam_s_apples_2005","scenario_antonia_s_line_1995","scenario_blue_jasmine_2013","scenario_call_me_by_your_name_2017","scenario_clockers_1995"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_adam_s_apples_2005":"src/ui/data/scenarioProductionVerificationAdamsApples.ts","scenario_antonia_s_line_1995":"src/ui/data/scenarioProductionVerificationAntoniasLine.ts","scenario_blue_jasmine_2013":"src/ui/data/scenarioProductionVerificationBlueJasmine.ts","scenario_call_me_by_your_name_2017":"src/ui/data/scenarioProductionVerificationCallMeByYourName.ts","scenario_clockers_1995":"src/ui/data/scenarioProductionVerificationClockers.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_trainspotting_1996","scenario_being_john_malkovich_1999","scenario_requiem_for_a_dream_2000","scenario_buffalo_66_1998","scenario_down_by_law_1986"].includes(workshop.scenarioId)) {
      const configs: Record<string, string> = {"scenario_trainspotting_1996":"src/ui/data/scenarioProductionVerificationTrainspotting.ts","scenario_being_john_malkovich_1999":"src/ui/data/scenarioProductionVerificationBeingJohnMalkovich.ts","scenario_requiem_for_a_dream_2000":"src/ui/data/scenarioProductionVerificationRequiemForADream.ts","scenario_buffalo_66_1998":"src/ui/data/scenarioProductionVerificationBuffalo66.ts","scenario_down_by_law_1986":"src/ui/data/scenarioProductionVerificationDownByLaw.ts"};
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      const verification = readFileSync(configs[workshop.scenarioId]!, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (["scenario_living_in_bondage_1992","scenario_birds_of_passage_2018","scenario_the_motorcycle_diaries_2004","scenario_the_lunchbox_2013","scenario_capernaum_2018","scenario_where_is_the_friend_s_house_1987","scenario_kitchen_stories_2003","scenario_brothers_2015","scenario_drommer_2024","scenario_four_daughters_2023"].includes(workshop.scenarioId)) {
      const configs: Record<string, [string, string]> = {"scenario_living_in_bondage_1992":["src/ui/data/scenarioProductionVerificationLivingInBondage.ts","nollywoodLivingInBondageExpansion"],"scenario_birds_of_passage_2018":["src/ui/data/scenarioProductionVerificationBirdsOfPassage.ts","seed"],"scenario_the_motorcycle_diaries_2004":["src/ui/data/scenarioProductionVerificationMotorcycleDiaries.ts","seed"],"scenario_the_lunchbox_2013":["src/ui/data/scenarioProductionVerificationLunchbox.ts","southSoutheastAsianExpansion"],"scenario_capernaum_2018":["src/ui/data/scenarioProductionVerificationCapernaum.ts","seed"],"scenario_where_is_the_friend_s_house_1987":["src/ui/data/scenarioProductionVerificationWhereFriendsHouse.ts","seed"],"scenario_kitchen_stories_2003":["src/ui/data/scenarioProductionVerificationKitchenStories.ts","seed"],"scenario_brothers_2015":["src/ui/data/scenarioProductionVerificationBrothers.ts","seed"],"scenario_drommer_2024":["src/ui/data/scenarioProductionVerificationDrommer.ts","chapterNineteenDrommerExpansion"],"scenario_four_daughters_2023":["src/ui/data/scenarioProductionVerificationFourDaughters.ts","chapterNineteenFourDaughtersExpansion"]};
      const [path, definition] = configs[workshop.scenarioId]!;
      if (definition === "seed") assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
      else assert.ok(readFileSync("src/core/" + definition + ".ts", "utf8").includes(workshop.scenarioId));
      const verification = readFileSync(path, "utf8");
      assert.ok(verification.includes('scenarioId: "' + workshop.scenarioId + '"'));
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (workshop.scenarioId === "scenario_a_trip_to_the_moon_1902") {
      const definition = readFileSync("src/core/earlyCinemaExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationSilentFoundationsBatch.ts", "utf8");
      const start = verification.indexOf('scenarioId: "' + workshop.scenarioId + '"');
      assert.ok(start >= 0);
      const dossier = verification.slice(start, verification.indexOf("\n  },", start));
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (workshop.scenarioId === "scenario_rescued_by_rover_1905") {
      const definition = readFileSync("src/core/chapterOneRescuedByRoverExpansion.ts", "utf8");
      assert.ok(definition.includes(workshop.scenarioId));
      const dossier = readFileSync("src/ui/data/scenarioProductionVerificationRescuedByRover.ts", "utf8");
      for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
    } else if (workshop.scenarioId === "scenario_atanarjuat_the_fast_runner_2001") {
      const manual = readFileSync("src/core/chapterEighteenAtanarjuatExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_atanarjuat_the_fast_runner_2001"/);
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationAtanarjuat.ts", "utf8");
      assert.match(verification, /status: "verified"/);
      for (const source of workshop.sources) assert.ok(verification.includes(source.url));
    } else if (workshop.scenarioId === "scenario_russian_ark_2002") {
      const manual = readFileSync("src/core/chapterEighteenRussianArkExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_russian_ark_2002"/);
      const verification = readFileSync("src/ui/data/scenarioProductionVerificationRussianArk.ts", "utf8");
      assert.match(verification, /status: "verified"/);
    } else if (workshop.scenarioId === "scenario_all_the_beauty_and_the_bloodshed_2022") {
      const manual = readFileSync("src/core/modernCanonExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_all_the_beauty_and_the_bloodshed_2022", title: "All the Beauty and the Bloodshed"[^\n]*year: 2022/);
    } else if (workshop.scenarioId === "scenario_peppermint_candy_1999") {
      const manual = readFileSync("src/core/southKoreanCinemaExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_peppermint_candy_1999",\s*title: "Peppermint Candy",[\s\S]{0,120}year: 1999/);
    } else if (workshop.scenarioId === "scenario_vive_l_amour_1994") {
      const manual = readFileSync("src/core/eastAsianAuteurExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_vive_l_amour_1994",\s*title: "Vive L\x27Amour",[\s\S]{0,120}year: 1994/);
    } else if (workshop.scenarioId === "scenario_a_city_of_sadness_1989") {
      const manual = readFileSync("src/core/modernCanonExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_a_city_of_sadness_1989", title: "A City of Sadness"[^\n]*year: 1989/);
    } else if (workshop.scenarioId === "scenario_raise_the_red_lantern_1991") {
      const manual = readFileSync("src/core/eastAsianAuteurExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_raise_the_red_lantern_1991",\s*title: "Raise the Red Lantern",[\s\S]{0,100}year: 1991/);
    } else if (workshop.scenarioId === "scenario_platform_2000") {
      const manual = readFileSync("src/core/modernCanonExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_platform_2000", title: "Platform"[^\n]*year: 2000/);
    } else if (workshop.scenarioId === "scenario_still_life_2006") {
      const manual = readFileSync("src/core/modernCanonExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_still_life_2006", title: "Still Life"[^\n]*year: 2006/);
    } else if (workshop.scenarioId === "scenario_the_host_2006") {
      const manual = readFileSync("src/core/southKoreanCinemaExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_the_host_2006",\s*title: "The Host",\s*originalTitle: "Gwoemul",[\s\S]{0,100}year: 2006/);
    } else if (workshop.scenarioId !== "scenario_cure_1997") {
      assert.ok(seeds.scenarios.some((s: {id: string}) => s.id === workshop.scenarioId));
    } else {
      const manual = readFileSync("src/core/modernCanonExpansion.ts", "utf8");
      assert.match(manual, /id: "scenario_cure_1997", title: "Cure"[^\n]*year: 1997/);
    }
    assert.strictEqual(getSourceBackedCaseWorkshop(workshop.scenarioId), workshop);
    assert.equal(new Set(workshop.questions.map(q => q.id)).size, 3);
    assert.equal(new Set(workshop.sources.map(s => s.id)).size, workshop.sources.length);
    const sourcesById = new Map(workshop.sources.map(s => [s.id, s]));
    for (const source of workshop.sources) {
      assert.match(source.url, /^https:\/\//);
      assert.ok(source.publisher.trim().length > 0, `Missing publisher for ${workshop.scenarioId}: ${source.id}`);
      assert.ok(source.title.trim().length > 0, `Missing title for ${workshop.scenarioId}: ${source.id}`);
    }
    for (const question of workshop.questions) {
      assert.equal(question.options.length, 3);
      assert.equal(new Set(question.options.map(o => o.id)).size, 3);
      assert.equal(question.options.filter(o => isBestSupportedWorkshopOption(question, o.id)).length, 1);
      assert.ok(question.sourceIds.length >= 1);
      for (const id of question.sourceIds) assert.ok(sourcesById.has(id), `Unknown citation in ${question.id}: ${id}`);
      for (const language of FILMWORK_LANGUAGES) {
        assert.ok(workshop.introduction[language].trim().length > 20);
        assert.ok(question.prompt[language].trim().length > 20);
        assert.ok(question.explanation[language].trim().length > 45);
        for (const option of question.options) assert.ok(option.label[language].trim().length > 12);
      }
    }
  }
  assert.equal(getSourceBackedCaseWorkshop("scenario_host_2020"), undefined);
  assert.ok(getSourceBackedCaseWorkshop("scenario_tangerines_2013"));
});

test("Festen exercises present the handheld DV workflow without resolving a disputed Sony camera model", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[0]);
  assert.ok(workshop);
  const camera = workshop.questions.find(q => q.id === "festen-camera");
  const sound = workshop.questions.find(q => q.id === "festen-sound");
  const model = workshop.questions.find(q => q.id === "festen-camera-uncertainty");
  assert.ok(camera && sound && model);
  assert.equal(camera.bestSupportedOptionId, "handheld-dv");
  assert.equal(sound.bestSupportedOptionId, "voices-room");
  assert.equal(model.bestSupportedOptionId, "model-uncertain");
  assert.match(model.explanation.en, /PC7/);
  assert.match(model.explanation.en, /PC3/);
  assert.ok(model.sourceIds.includes("criterion-camera"));
  assert.ok(model.sourceIds.includes("bfi-digital"));
});

test("Waltz with Bashir does not mistake animation methods or testimony for historical corroboration", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[1]);
  assert.ok(workshop);
  const animation = workshop.questions.find(q => q.id === "bashir-animation");
  const historical = workshop.questions.find(q => q.id === "bashir-research");
  assert.ok(animation && historical);
  assert.equal(animation.bestSupportedOptionId, "drawn-storyboards");
  assert.equal(historical.bestSupportedOptionId, "separate-evidence");
  assert.match(animation.explanation.en, /not rotoscoped/i);
  assert.match(historical.explanation.en, /independent proof/);
  assert.ok(workshop.sources.some(source => source.url.includes("sonyclassics.com/waltzwithbashir")));
});

test("Tangerine teaches professional image and audio workflow rather than a phone-only myth", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[2]);
  assert.ok(workshop);
  const camera = workshop.questions.find(q => q.id === "tangerine-camera");
  const sound = workshop.questions.find(q => q.id === "tangerine-sound");
  const research = workshop.questions.find(q => q.id === "tangerine-research");
  assert.ok(camera && sound && research);
  assert.equal(camera.bestSupportedOptionId, "iphone-lens");
  assert.equal(sound.bestSupportedOptionId, "pro-sound");
  assert.equal(research.bestSupportedOptionId, "collaborative-research");
  assert.match(camera.explanation.en, /Moondog Labs/);
  assert.match(sound.explanation.en, /professional/);
  assert.ok(workshop.sources.some(s => s.publisher === "Academy Museum of Motion Pictures"));
});

test("The source exercise is visible but isolated from case verification, scoring and saved progress", () => {
  assert.match(panel, /<ScenarioProductionSourceWorkshop scenarioId=\{scenario\.id\} language=\{language\} \/>/);
  assert.match(sourcePanel, /aria-pressed=\{selected === option\.id\}/);
  assert.match(sourcePanel, /<details className="scenario-source-workshop__sources">/);
  assert.match(sourcePanel, /type="button"/);
  assert.doesNotMatch(sourcePanel, /(?:setProductionCaseMissionChoice|setProductionCaseMissionCompletion|writeProductionCaseProgress)/);
  for (const id of ids.slice(0, 3)) {
    const source = seeds.scenarios.find((s: {id: string}) => s.id === id);
    assert.equal(source?.status, "imported_seed_needs_film_specific_design");
  }
});

test("Cure distinguishes firsthand production evidence from analysis and preserves ambiguity", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[3]);
  assert.ok(workshop);
  const [duration, space, ending] = workshop.questions;
  assert.ok(duration && space && ending);
  assert.equal(duration.bestSupportedOptionId, "sustained-performance");
  assert.ok(duration.sourceIds.includes("tiff-qa"));
  assert.equal(space.bestSupportedOptionId, "foreground-background");
  assert.match(space.explanation.en, /critical analysis/);
  assert.ok(space.sourceIds.includes("fujiwara"));
  assert.equal(ending.bestSupportedOptionId, "withhold-explicit-action");
  assert.match(ending.explanation.en, /does not establish one definitive interpretation/);
});

test("The Host links practical water effects, international workflow and performance to distinct evidence", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[4]);
  assert.ok(workshop);
  const [water, pipeline, family] = workshop.questions;
  assert.ok(water && pipeline && family);
  assert.equal(water.bestSupportedOptionId, "practical-splash");
  assert.ok(water.sourceIds.includes("bong-practical"));
  assert.equal(pipeline.bestSupportedOptionId, "shared-pipeline");
  assert.ok(pipeline.sourceIds.includes("kofic"));
  assert.equal(family.bestSupportedOptionId, "grounded-family");
  assert.ok(family.sourceIds.includes("kpbs"));
  assert.equal(getSourceBackedCaseWorkshop("scenario_host_2020"), undefined);
});

test("Still Life distinguishes digital capture, festival format, documentary and imagined events", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[5]);
  assert.ok(workshop);
  const [location, diptych, surreal] = workshop.questions;
  assert.ok(location && diptych && surreal);
  assert.equal(location.bestSupportedOptionId, "responsive-digital");
  assert.match(location.explanation.en, /does not establish the acquisition medium/);
  assert.equal(diptych.bestSupportedOptionId, "observe-transform");
  assert.ok(diptych.sourceIds.includes("photogenie-diptych"));
  assert.equal(surreal.bestSupportedOptionId, "express-dislocation");
  assert.match(surreal.explanation.en, /not evidence/);
});

test("Platform distinguishes camera distance, preserved time and guided improvisation", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[6]);
  assert.ok(workshop);
  const [distance, duration, performance] = workshop.questions;
  assert.ok(distance && duration && performance);
  assert.equal(distance.bestSupportedOptionId, "observational-distance");
  assert.match(distance.explanation.en, /absolute objectivity/);
  assert.equal(duration.bestSupportedOptionId, "preserved-time");
  assert.match(duration.explanation.en, /not a rule/);
  assert.equal(performance.bestSupportedOptionId, "guided-improvisation");
  assert.match(performance.explanation.en, /dialogue was written/);
  assert.ok(performance.sourceIds.includes("senses-jia"));
});

test("Raise the Red Lantern distinguishes visual design from historical authentication", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[7]);
  assert.ok(workshop);
  const [architecture, color, ritual] = workshop.questions;
  assert.ok(architecture && color && ritual);
  assert.equal(architecture.bestSupportedOptionId, "architectural-frame");
  assert.equal(color.bestSupportedOptionId, "selective-red");
  assert.match(color.explanation.en, /not a claim about exact lamp wattage/);
  assert.equal(ritual.bestSupportedOptionId, "constructed-ritual");
  assert.ok(ritual.sourceIds.includes("ritual-study"));
  assert.match(ritual.explanation.en, /inventions for the film/);
});

test("A City of Sadness links depth staging, sync sound and indirect narration to evidence", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[8]);
  assert.ok(workshop);
  const [depth, sound, history] = workshop.questions;
  assert.ok(depth && sound && history);
  assert.equal(depth.bestSupportedOptionId, "sustained-depth");
  assert.ok(depth.sourceIds.includes("ucla-city"));
  assert.equal(sound.bestSupportedOptionId, "sync-location");
  assert.ok(sound.sourceIds.includes("tu-interview"));
  assert.equal(history.bestSupportedOptionId, "family-perspective");
  assert.match(history.explanation.en, /independently sourced historical records/);
});

test("Vive L'Amour distinguishes location adaptation, sustained performance and sparse sound", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[9]);
  assert.ok(workshop);
  const [location, duration, sound] = workshop.questions;
  assert.ok(location && duration && sound);
  assert.equal(location.bestSupportedOptionId, "adapt-to-place");
  assert.ok(location.sourceIds.includes("rabbit-interview"));
  assert.equal(duration.bestSupportedOptionId, "allow-duration");
  assert.match(duration.explanation.en, /without fixing a disputed exact running time/);
  assert.equal(sound.bestSupportedOptionId, "ambient-gestures");
  assert.ok(sound.sourceIds.includes("eye-vive"));
  assert.match(sound.explanation.en, /not a claim about the exact microphone/);
});

test("Peppermint Candy separates reverse shooting, visual transitions and historical verification", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[10]);
  assert.ok(workshop);
  const [shooting, transition, causality] = workshop.questions;
  assert.ok(shooting && transition && causality);
  assert.equal(shooting.bestSupportedOptionId, "reverse-shoot");
  assert.ok(shooting.sourceIds.includes("lee-shooting"));
  assert.equal(transition.bestSupportedOptionId, "repeated-motion");
  assert.match(transition.explanation.en, /not recreating dangerous action/);
  assert.equal(causality.bestSupportedOptionId, "effect-before-cause");
  assert.ok(causality.sourceIds.includes("lee-time"));
  assert.match(causality.explanation.en, /without turning fiction into an archive/);
});

test("All the Beauty and the Bloodshed distinguishes audio interviews, archive integrity and thematic editing", () => {
  const workshop = getSourceBackedCaseWorkshop(ids[11]);
  assert.ok(workshop);
  const [interview, archive, edit] = workshop.questions;
  assert.ok(interview && archive && edit);
  assert.equal(interview.bestSupportedOptionId, "audio-conversation");
  assert.ok(interview.sourceIds.includes("poitras-pov"));
  assert.match(interview.explanation.en, /pause or decline/);
  assert.equal(archive.bestSupportedOptionId, "respect-frame");
  assert.match(archive.explanation.en, /verify permissions and credits separately/);
  assert.equal(edit.bestSupportedOptionId, "interwoven-strands");
  assert.ok(edit.sourceIds.includes("praxis-credits"));
  assert.match(edit.explanation.en, /independent verification/);
});

test("Russian Ark separates capture duration, safe coordination, and post-production", () => {
  const workshop = getSourceBackedCaseWorkshop("scenario_russian_ark_2002");
  assert.ok(workshop);
  const [capture, rehearsal, post] = workshop.questions;
  assert.ok(capture && rehearsal && post);
  assert.equal(capture.bestSupportedOptionId, "disk");
  assert.match(capture.explanation.en, /acquisition separate from exhibition/);
  assert.equal(rehearsal.bestSupportedOptionId, "rehearse");
  assert.match(rehearsal.explanation.en, /consent and breaks/);
  assert.equal(post.bestSupportedOptionId, "finish");
  assert.match(post.explanation.en, /single take does not mean no post-production/);
  const dossier = readFileSync("src/ui/data/scenarioProductionVerificationRussianArk.ts", "utf8");
  for (const source of workshop.sources) assert.ok(dossier.includes(source.url));
});

test("Russian Ark has a dedicated playable brief, not the seed fallback", () => {
  const resolver = readFileSync("src/ui/data/scenarioProductionBriefs.ts", "utf8");
  const ark = readFileSync("src/ui/data/scenarioProductionBriefsRussianArk.ts", "utf8");
  assert.match(resolver, /\?\? getRussianArkProductionBrief\(scenario\)/);
  assert.match(ark, /briefType: "production_case"/);
  assert.match(ark, /verificationStatus: "verified"/);
  assert.match(ark, /definition\.id|item\.id === scenario\.id/);
});

test("Atanarjuat respects community authority and separates capture from exhibition", () => {
  const workshop = getSourceBackedCaseWorkshop("scenario_atanarjuat_the_fast_runner_2001");
  assert.ok(workshop);
  const [oral, crew, format] = workshop.questions;
  assert.ok(oral && crew && format);
  assert.equal(oral.bestSupportedOptionId, "collaborate");
  assert.match(oral.explanation.en, /explicitly authorized/);
  assert.equal(crew.bestSupportedOptionId, "local");
  assert.match(crew.explanation.en, /not universal staffing quotas/);
  assert.equal(format.bestSupportedOptionId, "separate");
  assert.match(format.explanation.en, /Digital Betacam/);
  assert.match(format.explanation.en, /digital-to-film transfer/);
  const resolver = readFileSync("src/ui/data/scenarioProductionBriefs.ts", "utf8");
  const dedicated = readFileSync("src/ui/data/scenarioProductionBriefsAtanarjuat.ts", "utf8");
  assert.match(resolver, /\?\? getAtanarjuatProductionBrief\(scenario\)/);
  assert.match(dedicated, /briefType: "production_case"/);
  assert.match(dedicated, /verificationStatus: "verified"/);
});

test("Early camera workshops distinguish staged performance, fixed framing and actuality versions", () => {
  const blacksmith = getSourceBackedCaseWorkshop("scenario_blacksmith_scene_1893");
  const lumiere = getSourceBackedCaseWorkshop("scenario_workers_leaving_lumiere_factory_1895");
  assert.ok(blacksmith && lumiere);
  assert.deepEqual(blacksmith.questions.map(q => q.bestSupportedOptionId), ["staged", "tableau", "sunlight"]);
  assert.deepEqual(lumiere.questions.map(q => q.bestSupportedOptionId), ["gate", "compare", "system"]);
  assert.match(blacksmith.questions[0]?.explanation.en ?? "", /laboratory employees/);
  assert.match(lumiere.questions[1]?.explanation.en ?? "", /distinct surviving versions/);
});

test("Rescue-film exercises separate narrative space, version provenance and original temporal construction", () => {
  const fire = getSourceBackedCaseWorkshop("scenario_fire_1901");
  const porter = getSourceBackedCaseWorkshop("scenario_life_of_an_american_fireman_1903");
  assert.ok(fire && porter);
  assert.deepEqual(fire.questions.map(q => q.bestSupportedOptionId), ["sequence", "distinguish", "board"]);
  assert.deepEqual(porter.questions.map(q => q.bestSupportedOptionId), ["deposit", "viewpoints", "evidence"]);
  assert.match(porter.questions[0]?.explanation.en ?? "", /copyright paper print/);
  assert.match(porter.questions[1]?.explanation.en ?? "", /replay outside/);
});

 test("Early continuity workshops distinguish historical editing, route clarity and replacement versions", () => {
  const train = getSourceBackedCaseWorkshop("scenario_the_great_train_robbery_1903");
  const rover = getSourceBackedCaseWorkshop("scenario_rescued_by_rover_1905");
  assert.ok(train && rover);
  assert.deepEqual(train.questions.map(q => q.bestSupportedOptionId), ["hybrid", "historical", "context"]);
  assert.deepEqual(rover.questions.map(q => q.bestSupportedOptionId), ["landmarks", "draw", "compare"]);
  assert.match(rover.questions[2]?.explanation.en ?? "", /re-shooting/);
});

test("Exhibition workshops preserve provenance, staged actuality and fictional spectators", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_corbett_fitzsimmons_fight_1897")?.questions.map(q => q.bestSupportedOptionId), ["handoff","system","separate"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_employees_leaving_browns_atlas_works_sheffield_1901")?.questions.map(q => q.bestSupportedOptionId), ["recognize","distinguish","local"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_uncle_josh_at_the_moving_picture_show_1902")?.questions.map(q => q.bestSupportedOptionId), ["space","beats","separate"]);
});

test("Méliès workshop separates studio techniques, original exercises and restoration music", () => {
  const moon = getSourceBackedCaseWorkshop("scenario_a_trip_to_the_moon_1902");
  assert.ok(moon);
  assert.deepEqual(moon.questions.map(q => q.bestSupportedOptionId), ["tableau", "substitution", "provenance"]);
  assert.match(moon.questions[2]?.explanation.en ?? "", /new music by Air/);
});

test("Early narrative workshops distinguish represented gaze, memory and historical context", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_grandmas_reading_glass_1900")?.questions.map(q => q.bestSupportedOptionId), ["look","mask","context"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_histoire_d_un_crime_1901")?.questions.map(q => q.bestSupportedOptionId), ["planes","sequence","system"]);
});

test("Early narrative workshops distinguish reconstruction, representation and parallel narration", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_attack_on_a_china_mission_bluejackets_to_the_rescue_1900")?.questions.map(q => q.bestSupportedOptionId), ["draw","compare","context"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_lonely_villa_1909")?.questions.map(q => q.bestSupportedOptionId), ["parallel","visual","development"]);
});

test("Early industry workshops distinguish feature scale, rights and historical evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_story_of_the_kelly_gang_1906")?.questions.map(q => q.bestSupportedOptionId), ["reels","live","limits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_queen_elizabeth_1912")?.questions.map(q => q.bestSupportedOptionId), ["costume","roles","attribute"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_traffic_in_souls_1913")?.questions.map(q => q.bestSupportedOptionId), ["model","separate","evidence"]);
});

test("International workshops distinguish serial identity, collaborative spectacle and edition history", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_fantomas_1913")?.questions.map(q => q.bestSupportedOptionId), ["memory","credits","version"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cabiria_1914")?.questions.map(q => q.bestSupportedOptionId), ["reveal","collaboration","editions"]);
});

test("Danish silent workshops distinguish performance, adaptation and market versions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_afgrunden_1910")?.questions.map(q => q.bestSupportedOptionId), ["gesture","focus","context"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_atlantis_1913")?.questions.map(q => q.bestSupportedOptionId), ["roles","model","versions"]);
});

test("Source validation accepts the exact short publisher name Pathé", () => {
  const workshop = getSourceBackedCaseWorkshop("scenario_histoire_d_un_crime_1901");
  assert.ok(workshop);
  assert.ok(workshop.sources.some(source => source.publisher === "Pathé" && source.url === "https://www.pathe.com/en/pathe/"));
});

test("The General workshop distinguishes visual comedy, collaborative credits and music cues", () => {
  const general = getSourceBackedCaseWorkshop("scenario_the_general_1926");
  assert.ok(general);
  assert.deepEqual(general.questions.map(q => q.bestSupportedOptionId), ["clear","team","context"]);
});

test("Hollywood workshops distinguish expressive craft, collaboration and edition histories", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_cheat_1915")?.questions.map(q => q.bestSupportedOptionId), ["contrast","team","critical"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_gold_rush_1925")?.questions.map(q => q.bestSupportedOptionId), ["match","roles","distinguish"]);
});

test("Mature silent Hollywood workshops distinguish publicity, collaboration and versions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_it_1927")?.questions.map(q => q.bestSupportedOptionId), ["gesture","system","credit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_wings_1927")?.questions.map(q => q.bestSupportedOptionId), ["map","roles","layers"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_crowd_1928")?.questions.map(q => q.bestSupportedOptionId), ["scale","consent","versions"]);
});

test("Weimar workshops distinguish constructed space, location atmosphere and edition history", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_cabinet_of_dr_caligari_1920")?.questions.map(q => q.bestSupportedOptionId), ["graphic","perspective","layers"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nosferatu_1922")?.questions.map(q => q.bestSupportedOptionId), ["frame","study","version"]);
});

test("Weimar workshops distinguish mobile camera, collaborative design and version evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_last_laugh_1924")?.questions.map(q => q.bestSupportedOptionId), ["motivated","visual","collaboration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_metropolis_1927")?.questions.map(q => q.bestSupportedOptionId), ["scale","roles","provenance"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pandoras_box_1929")?.questions.map(q => q.bestSupportedOptionId), ["gesture","credits","edition"]);
  assert.ok(getSourceBackedCaseWorkshop("scenario_metropolis_1927")?.sources.some(s => s.title === "Metropolis" && s.publisher === "filmportal.de"));
});

test("French Impressionist workshops distinguish perception, agency and source evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_coeur_fidele_1923")?.questions.map(q => q.bestSupportedOptionId), ["rhythm","theory","team"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_smiling_madame_beudet_1923")?.questions.map(q => q.bestSupportedOptionId), ["contrast","agency","records"]);
});

test("French experimental workshops distinguish event cinema, triptych design and archival editions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_entr_acte_1924")?.questions.map(q => q.bestSupportedOptionId), ["rhythm","event","edition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_napoleon_1927")?.questions.map(q => q.bestSupportedOptionId), ["panels","roles","provenance"]);
});

test("French workshops distinguish surreal association, emotional coherence and historical evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_un_chien_andalou_1929")?.questions.map(q => q.bestSupportedOptionId), ["association","roles","context"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_passion_of_joan_of_arc_1928")?.questions.map(q => q.bestSupportedOptionId), ["faces","emotion","distinguish"]);
});

test("Pudovkin and Shub workshops distinguish linkage, archival provenance and edition evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mother_1926")?.questions.map(q => q.bestSupportedOptionId), ["link","roles","copies"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_fall_of_the_romanov_dynasty_1927")?.questions.map(q => q.bestSupportedOptionId), ["provenance","compare","preserve"]);
});

test("Eisenstein and Vertov workshops distinguish contrast, constructed time and documentary evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_battleship_potemkin_1925")?.questions.map(q => q.bestSupportedOptionId), ["contrast","duration","context"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_man_with_a_movie_camera_1929")?.questions.map(q => q.bestSupportedOptionId), ["construct","team","evidence"]);
});

test("Montage and early Asian cinema workshops distinguish interpretation, collaboration and historical provenance", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_earth_1930")?.questions.map(q => q.bestSupportedOptionId), ["lyric","context","chronology"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_october_1928")?.questions.map(q => q.bestSupportedOptionId), ["idea","distinguish","edition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mr_west_bolsheviks_1924")?.questions.map(q => q.bestSupportedOptionId), ["connect","compare","roles"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_page_of_madness_1926")?.questions.map(q => q.bestSupportedOptionId), ["rhythm","roles","version"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_laborers_love_1922")?.questions.map(q => q.bestSupportedOptionId), ["timing","compare","context"]);
});

test("World silent cinema workshops distinguish collaboration, survival and restoration evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_throw_of_dice_1929")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_growth_of_the_soil_1921")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_orochi_1925")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_red_heroine_1929")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_haxan_1922")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_phantom_carriage_1921")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
});

test("Early sound workshops distinguish formats, collaboration, version history and representation", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_jazz_singer_1927")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_blackmail_1929")?.questions.map(q => q.bestSupportedOptionId), ["choice-1","choice-0","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_applause_1929")?.questions.map(q => q.bestSupportedOptionId), ["choice-2","choice-0","choice-1"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_neighbors_wife_and_mine_1931")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-2","choice-1"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_broadway_melody_1929")?.questions.map(q => q.bestSupportedOptionId), ["choice-1","choice-0","choice-2"]);
});

test("Sound cinema workshops distinguish sound perspective, counterpoint, language versions and pantomime", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sous_les_toits_de_paris_1930")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_enthusiasm_1930")?.questions.map(q => q.bestSupportedOptionId), ["choice-1","choice-2","choice-0"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_blue_angel_1930")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_m_1931")?.questions.map(q => q.bestSupportedOptionId), ["choice-1","choice-0","choice-2"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_city_lights_1931")?.questions.map(q => q.bestSupportedOptionId), ["choice-0","choice-1","choice-2"]);
});

test("Studio-system workshops preserve the distinct film cases and question choices", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_public_enemy_1931")?.questions.map(q => q.id), ["publicenemy-studio","publicenemy-voice","publicenemy-code"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dracula_1931")?.questions.map(q => q.id), ["dracula-versions","dracula-sets","dracula-atmosphere"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_42nd_street_1933")?.questions.map(q => q.id), ["42ndstreet-choreography","42ndstreet-playback","42ndstreet-labor"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_scarface_1932")?.questions.map(q => q.id), ["scarface-versions","scarface-regulation","scarface-package"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_it_happened_one_night_1934")?.questions.map(q => q.id), ["ithappenedonenight-stars","ithappenedonenight-dialogue","ithappenedonenight-reception"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_top_hat_1935")?.questions.map(q => q.id), ["tophat-framing","tophat-rehearsal","tophat-credits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_gone_with_the_wind_1939")?.questions.map(q => q.id), ["gonewiththewind-package","gonewiththewind-color","gonewiththewind-representation"]);
});


test("1930s production workshops retain film-specific questions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_king_kong_1933")?.questions.map(q => q.id), ["kingkong-scale","kingkong-score","kingkong-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_modern_times_1936")?.questions.map(q => q.id), ["moderntimes-pantomime","moderntimes-voices","moderntimes-production"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_snow_white_and_the_seven_dwarfs_1937")?.questions.map(q => q.id), ["snowwhiteandthesevendwarfs-personality","snowwhiteandthesevendwarfs-depth","snowwhiteandthesevendwarfs-pipeline"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_rules_of_the_game_1939")?.questions.map(q => q.id), ["therulesofthegame-staging","therulesofthegame-rhythm","therulesofthegame-reconstruction"]);
});


test("Classical Hollywood workshops preserve film-specific craft and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_stagecoach_1939")?.questions.map(q => q.id), ["stagecoach-landscape","stagecoach-continuity","stagecoach-ensemble"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_wizard_of_oz_1939")?.questions.map(q => q.id), ["thewizardofoz-color","thewizardofoz-song","thewizardofoz-departments"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_citizen_kane_1941")?.questions.map(q => q.id), ["citizenkane-depth","citizenkane-testimony","citizenkane-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_casablanca_1942")?.questions.map(q => q.id), ["casablanca-revision","casablanca-studio","casablanca-music"]);
});


test("Postwar and wartime transition workshops preserve film-specific evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rome_open_city_1945")?.questions.map(q => q.id), ["romeopencity-locations","romeopencity-performance","romeopencity-stock"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_double_indemnity_1944")?.questions.map(q => q.id), ["doubleindemnity-confession","doubleindemnity-shadow","doubleindemnity-regulation"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_brief_encounter_1945")?.questions.map(q => q.id), ["briefencounter-memory","briefencounter-station","briefencounter-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_third_man_1949")?.questions.map(q => q.id), ["thethirdman-space","thethirdman-units","thethirdman-score"]);
});


test("Postwar workshops preserve distinct film-specific questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_maltese_falcon_1941")?.questions.map(q => q.id), ["themaltesefalcon-adaptation","themaltesefalcon-rehearsal","themaltesefalcon-lighting"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_bicycle_thieves_1948")?.questions.map(q => q.id), ["bicyclethieves-street","bicyclethieves-casting","bicyclethieves-editing"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rashomon_1950")?.questions.map(q => q.id), ["rashomon-testimony","rashomon-forest","rashomon-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tokyo_story_1953")?.questions.map(q => q.id), ["tokyostory-camera","tokyostory-performance","tokyostory-rhythm"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_seven_samurai_1954")?.questions.map(q => q.id), ["sevensamurai-ensemble","sevensamurai-coverage","sevensamurai-editions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_la_strada_1954")?.questions.map(q => q.id), ["lastrada-gesture","lastrada-road","lastrada-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pather_panchali_1955")?.questions.map(q => q.id), ["patherpanchali-observation","patherpanchali-finance","patherpanchali-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ordet_1955")?.questions.map(q => q.id), ["ordet-duration","ordet-interior","ordet-quiet"]);
});


test("Late 1940s and 1950s workshops preserve distinct questions and production sources", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_night_of_the_hunter_1955")?.questions.map(q => q.id), ["thenightofthehunter-silhouette","thenightofthehunter-viewpoint","thenightofthehunter-credits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_seventh_seal_1957")?.questions.map(q => q.id), ["theseventhseal-tableau","theseventhseal-adapt","theseventhseal-budget"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ashes_and_diamonds_1958")?.questions.map(q => q.id), ["ashesanddiamonds-time","ashesanddiamonds-image","ashesanddiamonds-context"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_touch_of_evil_1958")?.questions.map(q => q.id), ["touchofevil-movement","touchofevil-music","touchofevil-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_vertigo_1958")?.questions.map(q => q.id), ["vertigo-perspective","vertigo-motifs","vertigo-revelation"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_paisan_1946")?.questions.map(q => q.id), ["paisan-episodes","paisan-location","paisan-dubbing"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_red_shoes_1948")?.questions.map(q => q.id), ["theredshoes-color","theredshoes-dance","theredshoes-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sunset_boulevard_1950")?.questions.map(q => q.id), ["sunsetboulevard-memory","sunsetboulevard-space","sunsetboulevard-preview"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_los_olvidados_1950")?.questions.map(q => q.id), ["losolvidados-research","losolvidados-locations","losolvidados-ending"]);
});


test("New Wave and modernist workshops preserve distinct film-specific questions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ugetsu_1953")?.questions.map(q => q.id), ["ugetsu-adapt","ugetsu-movement","ugetsu-edition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_man_escaped_1956")?.questions.map(q => q.id), ["amanescaped-sound","amanescaped-objects","amanescaped-framing"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_400_blows_1959")?.questions.map(q => q.id), ["the400blows-youth","the400blows-street","the400blows-ending"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_breathless_1960")?.questions.map(q => q.id), ["breathless-street","breathless-cuts","breathless-dialogue"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_hiroshima_mon_amour_1959")?.questions.map(q => q.id), ["hiroshimamonamour-memory","hiroshimamonamour-teams","hiroshimamonamour-rhythm"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_l_avventura_1960")?.questions.map(q => q.id), ["lavventura-space","lavventura-finance","lavventura-duration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_jules_and_jim_1962")?.questions.map(q => q.id), ["julesandjim-adapt","julesandjim-movement","julesandjim-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_persona_1966")?.questions.map(q => q.id), ["persona-faces","persona-performance","persona-rupture"]);
});


test("1960s modernist workshops preserve distinct questions and production evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_8_1_2_1963")?.questions.map(q => q.id), ["812-dream","812-design","812-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_contempt_1963")?.questions.map(q => q.id), ["contempt-negotiation","contempt-apartment","contempt-language"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_leopard_1963")?.questions.map(q => q.id), ["theleopard-adapt","theleopard-ball","theleopard-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_last_year_at_marienbad_1961")?.questions.map(q => q.id), ["lastyearatmarienbad-decoupage","lastyearatmarienbad-architecture","lastyearatmarienbad-memory"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_umbrellas_of_cherbourg_1964")?.questions.map(q => q.id), ["theumbrellasofcherbourg-singing","theumbrellasofcherbourg-colour","theumbrellasofcherbourg-restoration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dr_strangelove_1964")?.questions.map(q => q.id), ["drstrangelove-satire","drstrangelove-room","drstrangelove-roles"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_daisies_1966")?.questions.map(q => q.id), ["daisies-collage","daisies-improv","daisies-censor"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_battle_of_algiers_1966")?.questions.map(q => q.id), ["thebattleofalgiers-evidence","thebattleofalgiers-collaboration","thebattleofalgiers-sound"]);
});


test("New Waves and New Hollywood workshops preserve distinct film-specific questions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_black_girl_1966")?.questions.map(q => q.id), ["blackgirl-voice","blackgirl-wardrobe","blackgirl-funding"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_bonnie_and_clyde_1967")?.questions.map(q => q.id), ["bonnieandclyde-development","bonnieandclyde-locations","bonnieandclyde-tone"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_playtime_1967")?.questions.map(q => q.id), ["playtime-frame","playtime-city","playtime-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_memories_of_underdevelopment_1968")?.questions.map(q => q.id), ["memoriesofunderdevelopment-archive","memoriesofunderdevelopment-institution","memoriesofunderdevelopment-preservation"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_night_of_the_living_dead_1968")?.questions.map(q => q.id), ["nightofthelivingdead-collective","nightofthelivingdead-schedule","nightofthelivingdead-media"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_2001_a_space_odyssey_1968")?.questions.map(q => q.id), ["2001aspaceodyssey-development","2001aspaceodyssey-effects","2001aspaceodyssey-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_godfather_1972")?.questions.map(q => q.id), ["thegodfather-casting","thegodfather-palette","thegodfather-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_touki_bouki_1973")?.questions.map(q => q.id), ["toukibouki-montage","toukibouki-infrastructure","toukibouki-credits"]);
});


test("1970s production workshops preserve distinct questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_aguirre_the_wrath_of_god_1972")?.questions.map(q => q.id), ["aguirrethewrathofgod-logistics","aguirrethewrathofgod-landscape","aguirrethewrathofgod-atmosphere"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mean_streets_1973")?.questions.map(q => q.id), ["meanstreets-screenplay","meanstreets-locations","meanstreets-jukebox"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_spirit_of_the_beehive_1973")?.questions.map(q => q.id), ["thespiritofthebeehive-child","thespiritofthebeehive-history","thespiritofthebeehive-silence"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ali_fear_eats_the_soul_1974")?.questions.map(q => q.id), ["alifeareatsthesoul-space","alifeareatsthesoul-schedule","alifeareatsthesoul-melodrama"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_jaws_1975")?.questions.map(q => q.id), ["jaws-marine","jaws-withholding","jaws-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dog_day_afternoon_1975")?.questions.map(q => q.id), ["dogdayafternoon-rehearsal","dogdayafternoon-daylight","dogdayafternoon-media"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_taxi_driver_1976")?.questions.map(q => q.id), ["taxidriver-viewpoint","taxidriver-city","taxidriver-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_star_wars_1977")?.questions.map(q => q.id), ["starwars-design","starwars-pipeline","starwars-soundworld"]);
});


test("International 1970s cinema retains film-specific questions and sources", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_amarcord_1973")?.questions.map(q => q.id), ["amarcord-memory","amarcord-sets","amarcord-history"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_manila_in_the_claws_of_light_1975")?.questions.map(q => q.id), ["manilaintheclawsoflight-city","manilaintheclawsoflight-casting","manilaintheclawsoflight-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_battle_of_chile_part_i_1975")?.questions.map(q => q.id), ["thebattleofchileparti-evidence","thebattleofchileparti-crew","thebattleofchileparti-sound"]);
});


test("Late 1970s and 1980s workshops preserve film-specific questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_clockwork_orange_1971")?.questions.map(q => q.id), ["aclockworkorange-architecture","aclockworkorange-progression","aclockworkorange-counterpoint"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_scenes_from_a_marriage_1974")?.questions.map(q => q.id), ["scenesfromamarriage-format","scenesfromamarriage-intimacy","scenesfromamarriage-editions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_manhattan_1979")?.questions.map(q => q.id), ["manhattan-monochrome","manhattan-widescreen","manhattan-planetarium"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_raging_bull_1980")?.questions.map(q => q.id), ["ragingbull-registers","ragingbull-editing","ragingbull-home_movies"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_raiders_of_the_lost_ark_1981")?.questions.map(q => q.id), ["raidersofthelostark-planning","raidersofthelostark-composite","raidersofthelostark-foley"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_blade_runner_1982")?.questions.map(q => q.id), ["bladerunner-retrofit","bladerunner-light","bladerunner-cuts"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_et_the_extra_terrestrial_1982")?.questions.map(q => q.id), ["ettheextraterrestrial-height","ettheextraterrestrial-character","ettheextraterrestrial-previsualization"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_aliens_1986")?.questions.map(q => q.id), ["aliens-departments","aliens-practical","aliens-sequel"]);
});


test("International 1980s workshops retain film-specific questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mephisto_1981")?.questions.map(q => q.id), ["mephisto-adaptation","mephisto-costume","mephisto-editions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_missing_1982")?.questions.map(q => q.id), ["missing-research","missing-substitution","missing-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_official_story_1985")?.questions.map(q => q.id), ["theofficialstory-testimony","theofficialstory-interior","theofficialstory-preservation"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_come_and_see_1985")?.questions.map(q => q.id), ["comeandsee-literature","comeandsee-viewpoint","comeandsee-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_yellow_earth_1984")?.questions.map(q => q.id), ["yellowearth-landscape","yellowearth-studio","yellowearth-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_police_story_1985")?.questions.map(q => q.id), ["policestory-space","policestory-roles","policestory-continuity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_my_beautiful_laundrette_1985")?.questions.map(q => q.id), ["mybeautifullaundrette-finance","mybeautifullaundrette-location","mybeautifullaundrette-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_yeelen_1987")?.questions.map(q => q.id), ["yeelen-light","yeelen-collaboration","yeelen-representation"]);
});


test("Late 1980s workshops retain film-specific questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sugar_cane_alley_1983")?.questions.map(q => q.id), ["sugarcanealley-palette","sugarcanealley-casting","sugarcanealley-songs"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_terminator_1984")?.questions.map(q => q.id), ["theterminator-night","theterminator-models","theterminator-development"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_back_to_the_future_1985")?.questions.map(q => q.id), ["backtothefuture-recast","backtothefuture-periods","backtothefuture-effects"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_shes_gotta_have_it_1986")?.questions.map(q => q.id), ["shesgottahaveit-budget","shesgottahaveit-color","shesgottahaveit-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_better_tomorrow_1986")?.questions.map(q => q.id), ["abettertomorrow-adaptation","abettertomorrow-rhythm","abettertomorrow-studio"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_robocop_1987")?.questions.map(q => q.id), ["robocop-reveal","robocop-miniature","robocop-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_salaam_bombay_1988")?.questions.map(q => q.id), ["salaambombay-workshop","salaambombay-street","salaambombay-finance"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_do_the_right_thing_1989")?.questions.map(q => q.id), ["dotherightthing-neighborhood","dotherightthing-heat","dotherightthing-song"]);
});


test("International early 1990s workshops retain film-specific questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_brazil_1985")?.questions.map(q => q.id), ["brazil-design","brazil-cuts","brazil-motif"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cinema_paradiso_1988")?.questions.map(q => q.id), ["cinemaparadiso-space","cinemaparadiso-montage","cinemaparadiso-editions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_goodfellas_1990")?.questions.map(q => q.id), ["goodfellas-movement","goodfellas-montage","goodfellas-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_boyz_n_the_hood_1991")?.questions.map(q => q.id), ["boyznthehood-authorship","boyznthehood-neighborhood","boyznthehood-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_my_own_private_idaho_1991")?.questions.map(q => q.id), ["myownprivateidaho-hybrid","myownprivateidaho-performance","myownprivateidaho-ending"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_hyenas_1992")?.questions.map(q => q.id), ["hyenas-adaptation","hyenas-costume","hyenas-schedule"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_piano_1993")?.questions.map(q => q.id), ["thepiano-financing","thepiano-landscape","thepiano-culture"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_hoop_dreams_1994")?.questions.map(q => q.id), ["hoopdreams-longitudinal","hoopdreams-video","hoopdreams-editing"]);
});


test("International mid-1990s workshops retain film-specific questions and evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sankofa_1993")?.questions.map(q => q.id), ["sankofa-distribution","sankofa-location","sankofa-history"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pulp_fiction_1994")?.questions.map(q => q.id), ["pulpfiction-structure","pulpfiction-finance","pulpfiction-color"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_chungking_express_1994")?.questions.map(q => q.id), ["chungkingexpress-revision","chungkingexpress-handoff","chungkingexpress-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_three_colours_red_1994")?.questions.map(q => q.id), ["threecoloursred-trilogy","threecoloursred-interior","threecoloursred-credits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_bandit_queen_1994")?.questions.map(q => q.id), ["banditqueen-adaptation","banditqueen-consent","banditqueen-certification"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_white_balloon_1995")?.questions.map(q => q.id), ["thewhiteballoon-time","thewhiteballoon-performance","thewhiteballoon-credits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_toy_story_1995")?.questions.map(q => q.id), ["toystory-revision","toystory-colorscript","toystory-render"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_fire_1996")?.questions.map(q => q.id), ["fire-language","fire-color","fire-representation"]);
});


test("Late 1990s workshops retain distinct questions and source evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_eves_bayou_1997")?.questions.map(q => q.id), ["evesbayou-memory","evesbayou-collaboration","evesbayou-edition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_princess_mononoke_1997")?.questions.map(q => q.id), ["princessmononoke-hybrid","princessmononoke-revision","princessmononoke-voices"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_titanic_1997")?.questions.map(q => q.id), ["titanic-units","titanic-composite","titanic-wreck"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ringu_1998")?.questions.map(q => q.id), ["ringu-media","ringu-catalogue","ringu-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_idiots_1998")?.questions.map(q => q.id), ["theidiots-constraints","theidiots-evidence","theidiots-festival"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_matrix_1999")?.questions.map(q => q.id), ["thematrix-worlds","thematrix-time","thematrix-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_blair_witch_project_1999")?.questions.map(q => q.id), ["theblairwitchproject-improvisation","theblairwitchproject-selection","theblairwitchproject-promotion"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_boys_dont_cry_1999")?.questions.map(q => q.id), ["boysdontcry-research","boysdontcry-performance","boysdontcry-screenings"]);
});


test("Early 2000s international workshops retain film-specific questions and source evidence", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_in_the_mood_for_love_2000")?.questions.map(q => q.id), ["inthemoodforlove-revision","inthemoodforlove-handoff","inthemoodforlove-motif"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_yi_yi_2000")?.questions.map(q => q.id), ["yiyi-reflection","yiyi-time","yiyi-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_crouching_tiger_hidden_dragon_2000")?.questions.map(q => q.id), ["crouchingtigerhiddendragon-partners","crouchingtigerhiddendragon-movement","crouchingtigerhiddendragon-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_spirited_away_2001")?.questions.map(q => q.id), ["spiritedaway-pipeline","spiritedaway-scope","spiritedaway-color"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_amelie_2001")?.questions.map(q => q.id), ["amelie-locations","amelie-imagination","amelie-mix"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_city_of_god_2002")?.questions.map(q => q.id), ["cityofgod-rehearsal","cityofgod-formats","cityofgod-credits"]);
});


test("2003–2006 workshops retain distinct source-based production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_oldboy_2003")?.questions.map(q => q.id), ["oldboy-master","oldboy-design","oldboy-finish"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dogville_2003")?.questions.map(q => q.id), ["dogville-plan","dogville-overhead","dogville-door"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_brokeback_mountain_2005")?.questions.map(q => q.id), ["brokebackmountain-geography","brokebackmountain-framing","brokebackmountain-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cache_2005")?.questions.map(q => q.id), ["cache-provenance","cache-duration","cache-workflow"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pans_labyrinth_2006")?.questions.map(q => q.id), ["panslabyrinth-shapes","panslabyrinth-creature","panslabyrinth-night"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_children_of_men_2006")?.questions.map(q => q.id), ["childrenofmen-blocking","childrenofmen-joins","childrenofmen-handoff"]);
});


test("2006–2009 workshops retain film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_lives_of_others_2006")?.questions.map(q => q.id), ["livesothers-listening","livesothers-research","livesothers-performance"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_no_country_for_old_men_2007")?.questions.map(q => q.id), ["nocountry-scout","nocountry-quiet","nocountry-behavior"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_there_will_be_blood_2007")?.questions.map(q => q.id), ["therewillbeblood-geography","therewillbeblood-finish","therewillbeblood-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_white_ribbon_2009")?.questions.map(q => q.id), ["whiteribbon-authority","whiteribbon-monochrome","whiteribbon-uncertainty"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_prophet_2009")?.questions.map(q => q.id), ["aprophet-language","aprophet-space","aprophet-coaching"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_avatar_2009")?.questions.map(q => q.id), ["avatar2009-virtual","avatar2009-preview","avatar2009-mix"]);
});


test("Digital convergence workshops retain film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_zodiac_2007")?.questions.map(q => q.id), ["zodiac-pipeline","zodiac-archive","zodiac-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_walle_2008")?.questions.map(q => q.id), ["walle-gesture","walle-palette","walle-voice"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_slumdog_millionaire_2008")?.questions.map(q => q.id), ["slumdog-hybrid","slumdog-training","slumdog-collaboration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_class_2008")?.questions.map(q => q.id), ["theclass-rehearsal","theclass-coverage","theclass-voices"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_district_9_2009")?.questions.map(q => q.id), ["district9-media","district9-integration","district9-improv"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_alamar_2009")?.questions.map(q => q.id), ["alamar-fiction","alamar-place","alamar-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_uncle_boonmee_2010")?.questions.map(q => q.id), ["uncleboonmee-memory","uncleboonmee-night","uncleboonmee-ambience"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_social_network_2010")?.questions.map(q => q.id), ["socialnetwork-metadata","socialnetwork-twins","socialnetwork-dialogue"]);
});


test("2011–2013 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tree_of_life_2011")?.questions.map(q => q.id), ["treeoflife-light","treeoflife-creation","treeoflife-editors"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_separation_2011")?.questions.map(q => q.id), ["aseparation-rehearsal","aseparation-viewpoint","aseparation-information"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pina_2011")?.questions.map(q => q.id), ["pina-depth","pina-live","pina-stereo"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_amour_2012")?.questions.map(q => q.id), ["amour-apartment","amour-continuity","amour-care"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_holy_motors_2012")?.questions.map(q => q.id), ["holymotors-constraints","holymotors-transformation","holymotors-digital"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_gravity_2013")?.questions.map(q => q.id), ["gravity-previs","gravity-lightbox","gravity-soundfield"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ida_2013")?.questions.map(q => q.id), ["ida-monochrome","ida-framing","ida-credits"]);
});


test("2014–2016 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_boyhood_2014")?.questions.map(q => q.id), ["boyhood-calendar","boyhood-script","boyhood-archive"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_birdman_or_the_unexpected_virtue_of_ignorance_2014")?.questions.map(q => q.id), ["birdman-blocking","birdman-joins","birdman-drums"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ex_machina_2014")?.questions.map(q => q.id), ["exmachina-architecture","exmachina-glass","exmachina-ava"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mad_max_fury_road_2015")?.questions.map(q => q.id), ["furyroad-center","furyroad-storyboard","furyroad-engines"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_son_of_saul_2015")?.questions.map(q => q.id), ["sonofsaul-representation","sonofsaul-focus","sonofsaul-offscreen"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_victoria_2015")?.questions.map(q => q.id), ["victoria-route","victoria-improv","victoria-duration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_revenant_2015")?.questions.map(q => q.id), ["revenant-daylight","revenant-composite","revenant-editorial"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_moonlight_2016")?.questions.map(q => q.id), ["moonlight-camera","moonlight-triptych","moonlight-music"]);
});


test("2016–2018 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_i_daniel_blake_2016")?.questions.map(q => q.id), ["danielblake-research","danielblake-casting","danielblake-revelation"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_i_am_not_your_negro_2016")?.questions.map(q => q.id), ["iamnotyournegro-text","iamnotyournegro-rights","iamnotyournegro-layers"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_get_out_2017")?.questions.map(q => q.id), ["getout-look","getout-timing","getout-effects"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dunkirk_2017")?.questions.map(q => q.id), ["dunkirk-time","dunkirk-format","dunkirk-rhythm"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_florida_project_2017")?.questions.map(q => q.id), ["floridaproject-community","floridaproject-viewpoint","floridaproject-hybrid"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_roma_2018")?.questions.map(q => q.id), ["roma-memory","roma-mono","roma-voices"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cold_war_2018")?.questions.map(q => q.id), ["coldwar-ellipsis","coldwar-tests","coldwar-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_burning_2018")?.questions.map(q => q.id), ["burning-adaptation","burning-view","burning-duration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_shoplifters_2018")?.questions.map(q => q.id), ["shoplifters-house","shoplifters-dailyedit","shoplifters-children"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_spider_man_into_the_spider_verse_2018")?.questions.map(q => q.id), ["spiderverse-cadence","spiderverse-graphics","spiderverse-editorial"]);
});


test("2019–2020 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_parasite_2019")?.questions.map(q => q.id), ["parasite-space","parasite-coverage","parasite-doors"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_irishman_2019")?.questions.map(q => q.id), ["irishman-hybrid","irishman-face","irishman-time"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_1917_2019")?.questions.map(q => q.id), ["film1917-distance","film1917-joins","film1917-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_portrait_of_a_lady_on_fire_2019")?.questions.map(q => q.id), ["portraitfire-portrait","portraitfire-memory","portraitfire-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_atlantics_2019")?.questions.map(q => q.id), ["atlantics-night","atlantics-place","atlantics-poetry"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_lighthouse_2019")?.questions.map(q => q.id), ["lighthouse-frame","lighthouse-tones","lighthouse-set"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tenet_2020")?.questions.map(q => q.id), ["tenet-direction","tenet-formats","tenet-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nomadland_2020")?.questions.map(q => q.id), ["nomadland-people","nomadland-light","nomadland-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_soul_2020")?.questions.map(q => q.id), ["soul-worlds","soul-lighting","soul-jazz"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_wolfwalkers_2020")?.questions.map(q => q.id), ["wolfwalkers-styles","wolfwalkers-wolfvision","wolfwalkers-animatic"]);
});


test("2020–2021 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_collective_2020")?.questions.map(q => q.id), ["collective-access","collective-sound","collective-edit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_another_round_2020")?.questions.map(q => q.id), ["anotherround-ensemble","anotherround-look","anotherround-premise"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dune_2021")?.questions.map(q => q.id), ["dune-bible","dune-finish","dune-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_drive_my_car_2021")?.questions.map(q => q.id), ["drivemycar-reading","drivemycar-interior","drivemycar-takes"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_flee_2021")?.questions.map(q => q.id), ["flee-audio","flee-privacy","flee-handoff"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_worst_person_in_the_world_2021")?.questions.map(q => q.id), ["worstperson-oslo","worstperson-performance","worstperson-freeze"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_titane_2021")?.questions.map(q => q.id), ["titane-color","titane-effects","titane-structure"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_power_of_the_dog_2021")?.questions.map(q => q.id), ["powerofthedog-prep","powerofthedog-ranch","powerofthedog-tension"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_coda_2021")?.questions.map(q => q.id), ["coda-sign","coda-editorial","coda-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_memoria_2021")?.questions.map(q => q.id), ["memoria-duration","memoria-listen","memoria-signature"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_annette_2021")?.questions.map(q => q.id), ["annette-singing","annette-puppet","annette-locations"]);
});


test("2022–2023 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_aftersun_2022")?.questions.map(q => q.id), ["aftersun-archive","aftersun-rehearsal","aftersun-memory"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_everything_everywhere_all_at_once_2022")?.questions.map(q => q.id), ["everything-grammar","everything-effects","everything-transition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_banshees_of_inisherin_2022")?.questions.map(q => q.id), ["banshees-costume","banshees-landscape","banshees-tone"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_triangle_of_sadness_2022")?.questions.map(q => q.id), ["triangle-prep","triangle-composite","triangle-satire"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_decision_to_leave_2022")?.questions.map(q => q.id), ["decision-view","decision-geography","decision-invisible"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_all_quiet_on_the_western_front_2022")?.questions.map(q => q.id), ["allquiet2022-continuity","allquiet2022-frame","allquiet2022-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_avatar_the_way_of_water_2022")?.questions.map(q => q.id), ["avatarwater-capture","avatarwater-geometry","avatarwater-handoff"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_oppenheimer_2023")?.questions.map(q => q.id), ["oppenheimer-format","oppenheimer-workprint","oppenheimer-motif"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_barbie_2023")?.questions.map(q => q.id), ["barbie-scale","barbie-palette","barbie-music"]);
});


test("2023–2024 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_anatomy_of_a_fall_2023")?.questions.map(q => q.id), ["anatomy-coverage","anatomy-archive","anatomy-memory"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_zone_of_interest_2023")?.questions.map(q => q.id), ["zoneinterest-research","zoneinterest-observation","zoneinterest-offscreen"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_poor_things_2023")?.questions.map(q => q.id), ["poorthings-world","poorthings-optics","poorthings-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_killers_of_the_flower_moon_2023")?.questions.map(q => q.id), ["killersflower-consultation","killersflower-look","killersflower-structure"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_perfect_days_2023")?.questions.map(q => q.id), ["perfectdays-routine","perfectdays-light","perfectdays-records"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_fallen_leaves_2023")?.questions.map(q => q.id), ["fallenleaves-take","fallenleaves-rhythm","fallenleaves-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_boy_and_the_heron_2023")?.questions.map(q => q.id), ["boyheron-story","boyheron-motion","boyheron-layers"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_godzilla_minus_one_2023")?.questions.map(q => q.id), ["godzillaminus-workflow","godzillaminus-water","godzillaminus-mix"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_spider_man_across_the_spider_verse_2023")?.questions.map(q => q.id), ["acrossverse-brush","acrossverse-collage","acrossverse-animatic"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dune_part_two_2024")?.questions.map(q => q.id), ["dunetwo-material","dunetwo-finish","dunetwo-sand"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_flow_2024")?.questions.map(q => q.id), ["flow-previz","flow-animals","flow-render"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_substance_2024")?.questions.map(q => q.id), ["substance-design","substance-effects","substance-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_anora_2024")?.questions.map(q => q.id), ["anora-location","anora-languages","anora-dialogue"]);
});


test("2024–2025 workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_brutalist_2024")?.questions.map(q => q.id), ["brutalist-format","brutalist-architecture","brutalist-acoustics"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_all_we_imagine_as_light_2024")?.questions.map(q => q.id), ["imaginelight-season","imaginelight-texture","imaginelight-rain"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_seed_of_the_sacred_fig_2024")?.questions.map(q => q.id), ["sacredfig-space","sacredfig-light","sacredfig-perspective"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_furiosa_a_mad_max_saga_2024")?.questions.map(q => q.id), ["furiosa-previs","furiosa-handoff","furiosa-mix"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_emilia_perez_2024")?.questions.map(q => q.id), ["emiliaperez-set","emiliaperez-reframe","emiliaperez-musical"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_kinds_of_kindness_2024")?.questions.map(q => q.id), ["kindness-triptych","kindness-stock","kindness-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_grand_tour_2024")?.questions.map(q => q.id), ["grandtour-writing","grandtour-credits","grandtour-studio"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sentimental_value_2025")?.questions.map(q => q.id), ["affeksjon-house","affeksjon-virtual","affeksjon-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sinners_2025")?.questions.map(q => q.id), ["sinners-format","sinners-music","sinners-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_one_battle_after_another_2025")?.questions.map(q => q.id), ["onebattle-format","onebattle-review","onebattle-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_it_was_just_an_accident_2025")?.questions.map(q => q.id), ["justaccident-light","justaccident-coverage","justaccident-edit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sirat_2025")?.questions.map(q => q.id), ["sirat-texture","sirat-design","sirat-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sound_of_falling_2025")?.questions.map(q => q.id), ["soundfalling-memory","soundfalling-structure","soundfalling-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_resurrection_2025")?.questions.map(q => q.id), ["resurrection-chapters","resurrection-movement","resurrection-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_secret_agent_2025")?.questions.map(q => q.id), ["secretagent-city","secretagent-optics","secretagent-archive"]);
});


test("World cinema workshops retain film-specific production decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_living_in_bondage_1992")?.questions.map(q => q.id), ["bondage-format","bondage-distribution","bondage-roles"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_birds_of_passage_2018")?.questions.map(q => q.id), ["birdswayuu-community","birdswayuu-genre","birdswayuu-frame"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_motorcycle_diaries_2004")?.questions.map(q => q.id), ["motorcycle-route","motorcycle-adapt","motorcycle-location"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_lunchbox_2013")?.questions.map(q => q.id), ["lunchbox-object","lunchbox-city","lunchbox-ambience"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_capernaum_2018")?.questions.map(q => q.id), ["capernaum-casting","capernaum-height","capernaum-edit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_where_is_the_friend_s_house_1987")?.questions.map(q => q.id), ["friendhouse-quest","friendhouse-place","friendhouse-restore"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_kitchen_stories_2003")?.questions.map(q => q.id), ["kitchen-history","kitchen-space","kitchen-timing"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_brothers_2015")?.questions.map(q => q.id), ["brothers-consent","brothers-archive","brothers-montage"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_drommer_2024")?.questions.map(q => q.id), ["drommer-trilogy","drommer-voice","drommer-closeup"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_four_daughters_2023")?.questions.map(q => q.id), ["fourdaughters-reenact","fourdaughters-safety","fourdaughters-space"]);
});


test("Second world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_taste_of_cherry_1997")?.questions.map(q => q.id), ["cherry-dialogue","cherry-car","cherry-epilogue"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_taxi_2015")?.questions.map(q => q.id), ["taxipanahi-frame","taxipanahi-performance","taxipanahi-credits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_norte_the_end_of_history_2013")?.questions.map(q => q.id), ["norte-adapt","norte-duration","norte-environment"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rrr_2022")?.questions.map(q => q.id), ["rrr-previs","rrr-continuity","rrr-hybrid"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_boy_from_heaven_2022")?.questions.map(q => q.id), ["boyheaven-location","boyheaven-lens","boyheaven-coproduction"]);
});


test("Third world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_bombon_el_perro_2004")?.questions.map(q => q.id), ["bombon-casting","bombon-script","bombon-animal"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_last_life_in_the_universe_2003")?.questions.map(q => q.id), ["lastlife-language","lastlife-space","lastlife-time"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_unknown_pleasures_2002")?.questions.map(q => q.id), ["unknownpleasures-texture","unknownpleasures-schedule","unknownpleasures-transfer"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_shiri_1999")?.questions.map(q => q.id), ["shiri-budget","shiri-revision","shiri-credits"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_hero_2021")?.questions.map(q => q.id), ["ahero-backstory","ahero-rehearsal","ahero-frame"]);
});


test("Fourth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_satantango_1994")?.questions.map(q => q.id), ["satantango-structure","satantango-movement","satantango-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_4_months_3_weeks_and_2_days_2007")?.questions.map(q => q.id), ["fourmonths-period","fourmonths-offscreen","fourmonths-dinner"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_land_of_mine_2015")?.questions.map(q => q.id), ["landmine-history","landmine-daylight","landmine-suspense"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_psychobitch_2019")?.questions.map(q => q.id), ["psychobitch-research","psychobitch-actors","psychobitch-snow"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_homesick_2015")?.questions.map(q => q.id), ["homesick-rewrite","homesick-consent","homesick-visual"]);
});


test("Fifth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_broker_2022")?.questions.map(q => q.id), ["broker-route","broker-rewrite","broker-weather"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_compartment_no_6_2021")?.questions.map(q => q.id), ["compartment-space","compartment-stock","compartment-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_eight_mountains_2022")?.questions.map(q => q.id), ["eightmountains-access","eightmountains-ratio","eightmountains-blocks"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tori_and_lokita_2022")?.questions.map(q => q.id), ["torilokita-casting","torilokita-height","torilokita-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_about_dry_grasses_2023")?.questions.map(q => q.id), ["drygrasses-writing","drygrasses-seasons","drygrasses-cut"]);
});


test("Sixth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_holy_spider_2022")?.questions.map(q => q.id), ["holyspider-location","holyspider-period","holyspider-responsibility"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_pot_au_feu_2023")?.questions.map(q => q.id), ["potaufeu-food","potaufeu-sun","potaufeu-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_aheds_knee_2021")?.questions.map(q => q.id), ["ahedsknee-schedule","ahedsknee-camera","ahedsknee-format"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nitram_2021")?.questions.map(q => q.id), ["nitram-format","nitram-archive","nitram-ethics"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_stars_at_noon_2022")?.questions.map(q => q.id), ["starsnoon-place","starsnoon-humidity","starsnoon-versions"]);
});


test("Seventh world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_little_sister_2025")?.questions.map(q => q.id), ["littlesister-adapt","littlesister-casting","littlesister-coverage"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_young_mothers_2025")?.questions.map(q => q.id), ["youngmothers-portraits","youngmothers-location","youngmothers-movement"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_on_the_adamant_2023")?.questions.map(q => q.id), ["adamant-consent","adamant-crew","adamant-portrait"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_father_mother_sister_brother_2025")?.questions.map(q => q.id), ["fmsb-triptych","fmsb-teams","fmsb-schedule"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_saint_omer_2022")?.questions.map(q => q.id), ["saintomer-language","saintomer-duration","saintomer-silence"]);
});


test("Eighth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nope_2022")?.questions.map(q => q.id), ["nope-night","nope-space","nope-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_top_gun_maverick_2022")?.questions.map(q => q.id), ["topgun-coverage","topgun-dialogue","topgun-edit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_f1_2025")?.questions.map(q => q.id), ["f1-event","f1-identity","f1-mix"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_mitchells_vs_the_machines_2021")?.questions.map(q => q.id), ["mitchells-texture","mitchells-viewpoint","mitchells-performance"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_guillermo_del_toros_pinocchio_2022")?.questions.map(q => q.id), ["pinocchio-puppets","pinocchio-lighting","pinocchio-material"]);
});


test("Ninth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_kpop_demon_hunters_2025")?.questions.map(q => q.id), ["kpop-style","kpop-songs","kpop-edit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_new_world_2005")?.questions.map(q => q.id), ["newworld-design","newworld-light","newworld-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_anomalisa_2015")?.questions.map(q => q.id), ["anomalisa-adapt","anomalisa-miniatures","anomalisa-subjectivity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_amy_2015")?.questions.map(q => q.id), ["amy-archive","amy-voices","amy-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_filmworker_2017")?.questions.map(q => q.id), ["filmworker-credits","filmworker-interviews","filmworker-restoration"]);
});


test("Tenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_leviathan_2014")?.questions.map(q => q.id), ["leviathan-landscape","leviathan-design","leviathan-adapt"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_pigeon_sat_on_a_branch_reflecting_on_existence_2014")?.questions.map(q => q.id), ["pigeon-tableau","pigeon-perspective","pigeon-motifs"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_guilty_2018")?.questions.map(q => q.id), ["theguilty-realtime","theguilty-voice","theguilty-space"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rams_2015")?.questions.map(q => q.id), ["rams-research","rams-animals","rams-rhythm"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_on_body_and_soul_2017")?.questions.map(q => q.id), ["bodyandsoul-dream","bodyandsoul-performance","bodyandsoul-sound"]);
});


test("Eleventh world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_loveless_2017")?.questions.map(q => q.id), ["loveless-apartment","loveless-blocking","loveless-winter"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_happy_as_lazzaro_2018")?.questions.map(q => q.id), ["lazzaro-texture","lazzaro-casting","lazzaro-fable"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_terrified_2017")?.questions.map(q => q.id), ["terrified-street","terrified-focus","terrified-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tangerines_2013")?.questions.map(q => q.id), ["tangerines-chamber","tangerines-location","tangerines-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_paterson_2016")?.questions.map(q => q.id), ["paterson-routine","paterson-poetry","paterson-transit"]);
});


test("Twelfth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_before_sunrise_1995")?.questions.map(q => q.id), ["sunrise-writing","sunrise-city","sunrise-rhythm"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_before_sunset_2004")?.questions.map(q => q.id), ["sunset-clock","sunset-movement","sunset-continuity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_clerks_1994")?.questions.map(q => q.id), ["clerks-budget","clerks-monochrome","clerks-store"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_fargo_1996")?.questions.map(q => q.id), ["fargo-snow","fargo-regional","fargo-fiction"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_big_lebowski_1998")?.questions.map(q => q.id), ["lebowski-dream","lebowski-costume","lebowski-music"]);
});


test("Thirteenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_trainspotting_1996")?.questions.map(q => q.id), ["trainspotting-voice","trainspotting-subjective","trainspotting-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_being_john_malkovich_1999")?.questions.map(q => q.id), ["malkovich-rewrite","malkovich-puppet","malkovich-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_requiem_for_a_dream_2000")?.questions.map(q => q.id), ["requiem-montage","requiem-palette","requiem-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_buffalo_66_1998")?.questions.map(q => q.id), ["buffalo66-reversal","buffalo66-performance","buffalo66-place"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_down_by_law_1986")?.questions.map(q => q.id), ["downbylaw-monochrome","downbylaw-ellipsis","downbylaw-music"]);
});


test("Fourteenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_adam_s_apples_2005")?.questions.map(q => q.id), ["adams-rehearsal","adams-irony","adams-scope"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_antonia_s_line_1995")?.questions.map(q => q.id), ["antonia-cycle","antonia-ageing","antonia-village"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_blue_jasmine_2013")?.questions.map(q => q.id), ["jasmine-memory","jasmine-wardrobe","jasmine-jazz"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_call_me_by_your_name_2017")?.questions.map(q => q.id), ["cmbyn-stock","cmbyn-costume","cmbyn-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_clockers_1995")?.questions.map(q => q.id), ["clockers-adaptation","clockers-location","clockers-stock"]);
});


test("Fifteenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_blindness_2008")?.questions.map(q => q.id), ["blindness-city","blindness-white","blindness-grade"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dheepan_2015")?.questions.map(q => q.id), ["dheepan-dialogue","dheepan-camera","dheepan-genre"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_45_years_2015")?.questions.map(q => q.id), ["45years-viewpoint","45years-longtake","45years-carousel"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_crash_2004")?.questions.map(q => q.id), ["crash-interlock","crash-budget","crash-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cafe_society_2016")?.questions.map(q => q.id), ["cafe-digital","cafe-design","cafe-jazz"]);
});


test("Sixteenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_her_2013")?.questions.map(q => q.id), ["her-design","her-costume","her-voice"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_lobster_2015")?.questions.map(q => q.id), ["lobster-coproduction","lobster-light","lobster-ensemble"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_room_2015")?.questions.map(q => q.id), ["room-viewpoint","room-set","room-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mommy_2014")?.questions.map(q => q.id), ["mommy-square","mommy-script","mommy-song"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_inside_out_2015")?.questions.map(q => q.id), ["insideout-emotions","insideout-camera","insideout-sound"]);
});


test("Seventeenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_elephant_2003")?.questions.map(q => q.id), ["elephant-frame","elephant-dialogue","elephant-ambience"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_eyes_wide_shut_1999")?.questions.map(q => q.id), ["eyes-light","eyes-continuity","eyes-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_good_time_2017")?.questions.map(q => q.id), ["goodtime-light","goodtime-rhythm","goodtime-counterpoint"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_hateful_eight_2015")?.questions.map(q => q.id), ["hateful-format","hateful-costume","hateful-exhibition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nerve_2016")?.questions.map(q => q.id), ["nerve-interface","nerve-post","nerve-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nightcrawler_2014")?.questions.map(q => q.id), ["nightcrawler-format","nightcrawler-rhythm","nightcrawler-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_pianist_2002")?.questions.map(q => q.id), ["pianist-archive","pianist-location","pianist-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_big_sick_2017")?.questions.map(q => q.id), ["bigsick-writing","bigsick-location","bigsick-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_game_1997")?.questions.map(q => q.id), ["game-location","game-viewpoint","game-mix"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_square_2017")?.questions.map(q => q.id), ["square-installation","square-lens","square-edit"]);
});


test("Eighteenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_return_2003")?.questions.map(q => q.id), ["return-information","return-landscape","return-performance"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_straight_story_1999")?.questions.map(q => q.id), ["straight-route","straight-encounters","straight-silence"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_noi_the_albino_2003")?.questions.map(q => q.id), ["noi-weather","noi-casting","noi-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rumble_fish_1983")?.questions.map(q => q.id), ["rumble-monochrome","rumble-rehearsal","rumble-percussion"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rush_2013")?.questions.map(q => q.id), ["rush-duality","rush-design","rush-sound"]);
});


test("Nineteenth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_gran_torino_2008")?.questions.map(q => q.id), ["torino-casting","torino-location","torino-performance"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_forrest_gump_1994")?.questions.map(q => q.id), ["gump-archive","gump-edit","gump-costume"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_leaving_las_vegas_1995")?.questions.map(q => q.id), ["vegas-format","vegas-budget","vegas-jazz"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_true_romance_1993")?.questions.map(q => q.id), ["romance-dialogue","romance-wardrobe","romance-versions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_it_follows_2014")?.questions.map(q => q.id), ["follows-frame","follows-period","follows-synthesis"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_manchester_by_the_sea_2016")?.questions.map(q => q.id), ["manchester-design","manchester-memory","manchester-ambience"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_my_skinny_sister_2015")?.questions.map(q => q.id), ["skinny-viewpoint","skinny-chemistry","skinny-schedule"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_savages_2007")?.questions.map(q => q.id), ["savages-adapt","savages-geography","savages-camera"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_virgin_mountain_2015")?.questions.map(q => q.id), ["virgin-role","virgin-routine","virgin-ending"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_monster_calls_2016")?.questions.map(q => q.id), ["monster-design","monster-animation","monster-sound"]);
});


test("Twentieth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mesrine_public_enemy_no_1_2008")?.questions.map(q => q.id), ["mesrine2-structure","mesrine2-image","mesrine2-tempo"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mesrine_killer_instinct_2008")?.questions.map(q => q.id), ["mesrine1-memoir","mesrine1-schedule","mesrine1-continuity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_drifters_2015")?.questions.map(q => q.id), ["drifters-casting","drifters-research","drifters-camera"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tradgardsgatan_2017")?.questions.map(q => q.id), ["garden-production","garden-memory","garden-light"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_million_dollar_hotel_2000")?.questions.map(q => q.id), ["hotel-light","hotel-montage","hotel-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_impossible_2012")?.questions.map(q => q.id), ["impossible-research","impossible-miniature","impossible-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_taxidermia_2006")?.questions.map(q => q.id), ["taxidermia-triptych","taxidermia-props","taxidermia-texture"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_killing_of_a_sacred_deer_2017")?.questions.map(q => q.id), ["deer-myth","deer-space","deer-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_house_that_jack_built_2018")?.questions.map(q => q.id), ["house-media","house-locations","house-rights"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_don_t_look_up_2021")?.questions.map(q => q.id), ["dontlook-montage","dontlook-formats","dontlook-tone"]);
});


test("Twenty-first world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mystery_train_1989")?.questions.map(q => q.id), ["mysterytrain-time","mysterytrain-place","mysterytrain-color"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_smoke_1995")?.questions.map(q => q.id), ["smoke-adapt","smoke-set","smoke-improv"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_man_who_wasn_t_there_2001")?.questions.map(q => q.id), ["manthere-process","manthere-reference","manthere-tone"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_american_splendor_2003")?.questions.map(q => q.id), ["splendor-identity","splendor-media","splendor-source"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_somewhat_gentle_man_2010")?.questions.map(q => q.id), ["gentleman-writing","gentleman-budget","gentleman-tone"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_troll_hunter_2010")?.questions.map(q => q.id), ["troll-folklore","troll-location","troll-integration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_hugo_2011")?.questions.map(q => q.id), ["hugo-depth","hugo-design","hugo-history"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_in_the_house_2012")?.questions.map(q => q.id), ["house2012-adaptation","house2012-levels","house2012-geography"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_moonrise_kingdom_2012")?.questions.map(q => q.id), ["moonrise-props","moonrise-film","moonrise-composition"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_searching_for_sugar_man_2012")?.questions.map(q => q.id), ["sugarman-evidence","sugarman-reveal","sugarman-rights"]);
});


test("Twenty-second world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_one_flew_over_the_cuckoo_s_nest_1975")?.questions.map(q => q.id), ["one-flew-over-the-cuckoo-s-nest-observation","one-flew-over-the-cuckoo-s-nest-ensemble","one-flew-over-the-cuckoo-s-nest-location"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_into_the_wild_2007")?.questions.map(q => q.id), ["into-the-wild-route","into-the-wild-timeline","into-the-wild-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_winter_s_bone_2010")?.questions.map(q => q.id), ["winter-s-bone-region","winter-s-bone-schedule","winter-s-bone-wardrobe"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_beasts_of_the_southern_wild_2012")?.questions.map(q => q.id), ["beasts-of-the-southern-wild-collective","beasts-of-the-southern-wild-camera","beasts-of-the-southern-wild-edit"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_it_s_a_wonderful_life_1946")?.questions.map(q => q.id), ["it-s-a-wonderful-life-town","it-s-a-wonderful-life-snow","it-s-a-wonderful-life-winter"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_road_warrior_1981")?.questions.map(q => q.id), ["the-road-warrior-visual","the-road-warrior-props","the-road-warrior-safety"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_favourite_2018")?.questions.map(q => q.id), ["the-favourite-light","the-favourite-space","the-favourite-reflect"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_groundhog_day_1993")?.questions.map(q => q.id), ["groundhog-day-loop","groundhog-day-motif","groundhog-day-character"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_truman_show_1998")?.questions.map(q => q.id), ["the-truman-show-town","the-truman-show-brightness","the-truman-show-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_moon_2009")?.questions.map(q => q.id), ["moon-budget","moon-miniatures","moon-dual"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_midnight_in_paris_2011")?.questions.map(q => q.id), ["midnight-in-paris-lenses","midnight-in-paris-palette","midnight-in-paris-redress"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_stranger_than_paradise_1984")?.questions.map(q => q.id), ["stranger-than-paradise-resources","stranger-than-paradise-master","stranger-than-paradise-rhythm"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_paris_texas_1984")?.questions.map(q => q.id), ["paris-texas-scout","paris-texas-light","paris-texas-restoration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_bothersome_man_2006")?.questions.map(q => q.id), ["the-bothersome-man-radio","the-bothersome-man-design","the-bothersome-man-tone"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nebraska_2013")?.questions.map(q => q.id), ["nebraska-tests","nebraska-reference","nebraska-places"]);
});


test("Twenty-third world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dogtooth_2009")?.questions.map(q => q.id), ["dogtooth-budget","dogtooth-language","dogtooth-space"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_hunt_2012")?.questions.map(q => q.id), ["the-hunt-camera","the-hunt-script","the-hunt-reaction"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_measure_of_a_man_2015")?.questions.map(q => q.id), ["the-measure-of-a-man-work","the-measure-of-a-man-take","the-measure-of-a-man-ethics"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_revanche_2008")?.questions.map(q => q.id), ["revanche-rehearsal","revanche-landscape","revanche-pace"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_man_without_a_past_2002")?.questions.map(q => q.id), ["the-man-without-a-past-static","the-man-without-a-past-color","the-man-without-a-past-deadpan"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_detachment_2011")?.questions.map(q => q.id), ["detachment-improv","detachment-camera","detachment-rewrite"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_halloween_1978")?.questions.map(q => q.id), ["halloween-format","halloween-economy","halloween-piano"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_once_upon_a_time_in_hollywood_2019")?.questions.map(q => q.id), ["once-upon-a-time-in-hollywood-locations","once-upon-a-time-in-hollywood-formats","once-upon-a-time-in-hollywood-radio"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_lost_in_translation_2003")?.questions.map(q => q.id), ["lost-in-translation-tokyo","lost-in-translation-scale","lost-in-translation-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_12_angry_men_1957")?.questions.map(q => q.id), ["12-angry-men-rehearsal","12-angry-men-lens","12-angry-men-set"]);
});


test("Twenty-fourth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_machinist_2004")?.questions.map(q => q.id), ["the-machinist-location","the-machinist-rhythm","the-machinist-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_shining_1980")?.questions.map(q => q.id), ["the-shining-design","the-shining-framing","the-shining-continuity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_3_iron_2004")?.questions.map(q => q.id), ["3-iron-gesture","3-iron-objects","3-iron-ellipsis"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_lost_weekend_1945")?.questions.map(q => q.id), ["the-lost-weekend-adaptation","the-lost-weekend-sets","the-lost-weekend-contrast"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_leaving_neverland_2019")?.questions.map(q => q.id), ["leaving-neverland-interview","leaving-neverland-parallel","leaving-neverland-accountability"]);
});


test("Twenty-fifth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_close_2022")?.questions.map(q => q.id), ["close-gesture","close-casting","close-duration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sex_lies_and_videotape_1989")?.questions.map(q => q.id), ["sex-lies-and-videotape-budget","sex-lies-and-videotape-video","sex-lies-and-videotape-daylight"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_slacker_1990")?.questions.map(q => q.id), ["slacker-resources","slacker-handoff","slacker-circulation"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_daughters_of_the_dust_1991")?.questions.map(q => q.id), ["daughters-of-the-dust-community","daughters-of-the-dust-time","daughters-of-the-dust-grade"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_metropolitan_1990")?.questions.map(q => q.id), ["metropolitan-dialogue","metropolitan-schedule","metropolitan-wardrobe"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_mississippi_masala_1991")?.questions.map(q => q.id), ["mississippi-masala-writing","mississippi-masala-location","mississippi-masala-restoration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_match_factory_girl_1990")?.questions.map(q => q.id), ["the-match-factory-girl-work","the-match-factory-girl-staging","the-match-factory-girl-economy"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_songs_from_the_second_floor_2000")?.questions.map(q => q.id), ["songs-from-the-second-floor-tableau","songs-from-the-second-floor-planning","songs-from-the-second-floor-sequence"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_oslo_august_31st_2011")?.questions.map(q => q.id), ["oslo-august-31st-adaptation","oslo-august-31st-voices","oslo-august-31st-day"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_force_majeure_2014")?.questions.map(q => q.id), ["force-majeure-partners","force-majeure-space","force-majeure-comedy"]);
});


test("Twenty-sixth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_vanishing_1988")?.questions.map(q => q.id), ["the-vanishing-route","the-vanishing-reveal","the-vanishing-mono"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_run_lola_run_1998")?.questions.map(q => q.id), ["run-lola-run-loops","run-lola-run-formats","run-lola-run-pulse"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_phoenix_2014")?.questions.map(q => q.id), ["phoenix-identity","phoenix-ruins","phoenix-song"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_l_atalante_1934")?.questions.map(q => q.id), ["l-atalante-barge","l-atalante-lyric","l-atalante-version"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_landscape_in_the_mist_1988")?.questions.map(q => q.id), ["landscape-in-the-mist-longtake","landscape-in-the-mist-journey","landscape-in-the-mist-partners"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_double_life_of_veronique_1991")?.questions.map(q => q.id), ["the-double-life-of-veronique-double","the-double-life-of-veronique-filters","the-double-life-of-veronique-opacity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tampopo_1985")?.questions.map(q => q.id), ["tampopo-food","tampopo-vignettes","tampopo-slurp"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_after_life_1998")?.questions.map(q => q.id), ["after-life-interview","after-life-props","after-life-blend"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_still_walking_2008")?.questions.map(q => q.id), ["still-walking-day","still-walking-table","still-walking-song"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_wheel_of_fortune_and_fantasy_2021")?.questions.map(q => q.id), ["wheel-of-fortune-and-fantasy-triptych","wheel-of-fortune-and-fantasy-reading","wheel-of-fortune-and-fantasy-speech"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_monster_kore_eda_2023")?.questions.map(q => q.id), ["monster-kore-eda-viewpoints","monster-kore-eda-context","monster-kore-eda-school"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_evil_does_not_exist_2023")?.questions.map(q => q.id), ["evil-does-not-exist-water","evil-does-not-exist-labor","evil-does-not-exist-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_days_of_being_wild_1990")?.questions.map(q => q.id), ["days-of-being-wild-ensemble","days-of-being-wild-texture","days-of-being-wild-latin"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_millennium_mambo_2001")?.questions.map(q => q.id), ["millennium-mambo-voice","millennium-mambo-light","millennium-mambo-club"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_goodbye_dragon_inn_2003")?.questions.map(q => q.id), ["goodbye-dragon-inn-location","goodbye-dragon-inn-duration","goodbye-dragon-inn-auditorium"]);
});


test("Twenty-seventh world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cria_cuervos_1976")?.questions.map(q => q.id), ["cria-cuervos-view","cria-cuervos-house","cria-cuervos-traffic"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_all_about_my_mother_1999")?.questions.map(q => q.id), ["all-about-my-mother-solidarity","all-about-my-mother-palette","all-about-my-mother-handoff"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tabu_2012")?.questions.map(q => q.id), ["tabu-gauges","tabu-voices","tabu-rewrite"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_horse_money_2014")?.questions.map(q => q.id), ["horse-money-dialogue","horse-money-crew","horse-money-tempo"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_kes_1969")?.questions.map(q => q.id), ["kes-training","kes-region","kes-dialect"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_naked_1993")?.questions.map(q => q.id), ["naked-rehearsal","naked-bypass","naked-night"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_hunger_2008")?.questions.map(q => q.id), ["hunger-context","hunger-stasis","hunger-atmosphere"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_black_rain_imamura_1989")?.questions.map(q => q.id), ["black-rain-imamura-archive","black-rain-imamura-mono","black-rain-imamura-domestic"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cleo_from_5_to_7_1962")?.questions.map(q => q.id), ["cleo-from-5-to-7-clock","cleo-from-5-to-7-gaze","cleo-from-5-to-7-prologue"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_beau_travail_1999")?.questions.map(q => q.id), ["beau-travail-body","beau-travail-rhythm","beau-travail-landscape"]);
});


test("Twenty-eighth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_conformist_1970")?.questions.map(q => q.id), ["the-conformist-flashback","the-conformist-architecture","the-conformist-shadow"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_closely_watched_trains_1966")?.questions.map(q => q.id), ["closely-watched-trains-adapt","closely-watched-trains-station","closely-watched-trains-tone"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_firemens_ball_1967")?.questions.map(q => q.id), ["the-firemens-ball-casting","the-firemens-ball-hall","the-firemens-ball-failure"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_marketa_lazarova_1967")?.questions.map(q => q.id), ["marketa-lazarova-period","marketa-lazarova-mosaic","marketa-lazarova-voices"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_cremator_1969")?.questions.map(q => q.id), ["the-cremator-subjectivity","the-cremator-grotesque","the-cremator-restore"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_marriage_of_maria_braun_1979")?.questions.map(q => q.id), ["the-marriage-of-maria-braun-radio","the-marriage-of-maria-braun-shoot","the-marriage-of-maria-braun-grade"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_wings_of_desire_1987")?.questions.map(q => q.id), ["wings-of-desire-listen","wings-of-desire-palette","wings-of-desire-city"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_viridiana_1961")?.questions.map(q => q.id), ["viridiana-objects","viridiana-banquet","viridiana-censorship"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_gospel_according_to_st_matthew_1964")?.questions.map(q => q.id), ["the-gospel-according-to-st-matthew-text","the-gospel-according-to-st-matthew-faces","the-gospel-according-to-st-matthew-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_au_hasard_balthazar_1966")?.questions.map(q => q.id), ["au-hasard-balthazar-models","au-hasard-balthazar-ellipse","au-hasard-balthazar-offscreen"]);
});


test("Twenty-ninth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_before_the_rain_1994")?.questions.map(q => q.id), ["before-the-rain-circle","before-the-rain-landscape","before-the-rain-media"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_underground_1995")?.questions.map(q => q.id), ["underground-versions","underground-brass","underground-partners"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_no_mans_land_2001")?.questions.map(q => q.id), ["no-mans-land-tone","no-mans-land-heat","no-mans-land-institutions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_quo_vadis_aida_2020")?.questions.map(q => q.id), ["quo-vadis-aida-records","quo-vadis-aida-rehearsals","quo-vadis-aida-financing"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_cyclo_1995")?.questions.map(q => q.id), ["cyclo-city","cyclo-neon","cyclo-pop"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_happy_together_1997")?.questions.map(q => q.id), ["happy-together-displacement","happy-together-palette","happy-together-relationship"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_infernal_affairs_2002")?.questions.map(q => q.id), ["infernal-affairs-parallel","infernal-affairs-cool","infernal-affairs-symmetry"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_return_to_seoul_2022")?.questions.map(q => q.id), ["return-to-seoul-consult","return-to-seoul-time","return-to-seoul-presence"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_syndromes_and_a_century_2006")?.questions.map(q => q.id), ["syndromes-and-a-century-diptych","syndromes-and-a-century-memory","syndromes-and-a-century-space"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_court_2014")?.questions.map(q => q.id), ["court-research","court-frame","court-sync"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_marlina_the_murderer_in_four_acts_2017")?.questions.map(q => q.id), ["marlina-the-murderer-in-four-acts-place","marlina-the-murderer-in-four-acts-frame","marlina-the-murderer-in-four-acts-acts"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_disciple_2020")?.questions.map(q => q.id), ["the-disciple-music","the-disciple-cast","the-disciple-years"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_a_touch_of_sin_2013")?.questions.map(q => q.id), ["a-touch-of-sin-sources","a-touch-of-sin-regions","a-touch-of-sin-links"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_assassin_2015")?.questions.map(q => q.id), ["the-assassin-ratio","the-assassin-restraint","the-assassin-memory"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_long_days_journey_into_night_2018")?.questions.map(q => q.id), ["long-days-journey-into-night-halves","long-days-journey-into-night-route","long-days-journey-into-night-depth"]);
});


test("Thirtieth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_tropical_malady_2004")?.questions.map(q => q.id), ["tropical-malady-diptych","tropical-malady-night","tropical-malady-forest"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_secret_sunshine_2007")?.questions.map(q => q.id), ["secret-sunshine-grief","secret-sunshine-province","secret-sunshine-mix"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_poetry_2010")?.questions.map(q => q.id), ["poetry-observe","poetry-places","poetry-restraint"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_happening_2021")?.questions.map(q => q.id), ["happening-adapt","happening-frame","happening-duration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dahomey_2024")?.questions.map(q => q.id), ["dahomey-objects","dahomey-voice","dahomey-debate"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_nickel_boys_2024")?.questions.map(q => q.id), ["nickel-boys-gaze","nickel-boys-sets","nickel-boys-rig"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_taipei_story_1985")?.questions.map(q => q.id), ["taipei-story-urban","taipei-story-space","taipei-story-acting"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_farewell_my_concubine_1993")?.questions.map(q => q.id), ["farewell-my-concubine-training","farewell-my-concubine-period","farewell-my-concubine-roles"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_synonyms_2019")?.questions.map(q => q.id), ["synonyms-language","synonyms-body","synonyms-contradiction"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_alcarras_2022")?.questions.map(q => q.id), ["alcarras-casting","alcarras-orchard","alcarras-ensemble"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_toni_erdmann_2016")?.questions.map(q => q.id), ["toni-erdmann-biography","toni-erdmann-look","toni-erdmann-rewrite"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_secrets_and_lies_1996")?.questions.map(q => q.id), ["secrets-and-lies-research","secrets-and-lies-group","secrets-and-lies-reveal"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_dancer_in_the_dark_2000")?.questions.map(q => q.id), ["dancer-in-the-dark-coverage","dancer-in-the-dark-rhythm","dancer-in-the-dark-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_sons_room_2001")?.questions.map(q => q.id), ["the-sons-room-routine","the-sons-room-absence","the-sons-room-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_winter_sleep_2014")?.questions.map(q => q.id), ["winter-sleep-duration","winter-sleep-interior","winter-sleep-partners"]);
});


test("Thirty-first world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pelle_the_conqueror_1987")?.questions.map(q => q.id), ["pelle-the-conqueror-adapt","pelle-the-conqueror-farm","pelle-the-conqueror-pair"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_central_station_1998")?.questions.map(q => q.id), ["central-station-cast","central-station-journey","central-station-soundscape"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_eternity_and_a_day_1998")?.questions.map(q => q.id), ["eternity-and-a-day-time","eternity-and-a-day-border","eternity-and-a-day-landscape"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_head_on_2004")?.questions.map(q => q.id), ["head-on-units","head-on-culture","head-on-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pieta_2012")?.questions.map(q => q.id), ["pieta-industry","pieta-schedule","pieta-theme"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_black_coal_thin_ice_2014")?.questions.map(q => q.id), ["black-coal-thin-ice-neon","black-coal-thin-ice-time","black-coal-thin-ice-budget"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_from_afar_2015")?.questions.map(q => q.id), ["from-afar-depth","from-afar-locations","from-afar-ambiguity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_room_next_door_2024")?.questions.map(q => q.id), ["the-room-next-door-city","the-room-next-door-color","the-room-next-door-read"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_milk_of_sorrow_2009")?.questions.map(q => q.id), ["the-milk-of-sorrow-memory","the-milk-of-sorrow-image","the-milk-of-sorrow-fund"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_somewhere_2010")?.questions.map(q => q.id), ["somewhere-hotel","somewhere-duration","somewhere-solitude"]);
});


test("Thirty-second world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_vera_drake_2004")?.questions.map(q => q.id), ["vera-drake-biography","vera-drake-period","vera-drake-improv"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_wrestler_2008")?.questions.map(q => q.id), ["the-wrestler-format","the-wrestler-performance","the-wrestler-ending"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_there_is_no_evil_2020")?.questions.map(q => q.id), ["there-is-no-evil-anthology","there-is-no-evil-choice","there-is-no-evil-production"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_woman_at_war_2018")?.questions.map(q => q.id), ["woman-at-war-chorus","woman-at-war-parallel","woman-at-war-genre"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_insomnia_1997")?.questions.map(q => q.id), ["insomnia-light","insomnia-place","insomnia-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_wendy_and_lucy_2008")?.questions.map(q => q.id), ["wendy-and-lucy-losses","wendy-and-lucy-place","wendy-and-lucy-restraint"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_rider_2017")?.questions.map(q => q.id), ["the-rider-light","the-rider-animals","the-rider-wind"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_sound_of_metal_2019")?.questions.map(q => q.id), ["sound-of-metal-perspective","sound-of-metal-prepare","sound-of-metal-silence"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_desert_hearts_1985")?.questions.map(q => q.id), ["desert-hearts-adapt","desert-hearts-landscape","desert-hearts-songs"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_paris_is_burning_1990")?.questions.map(q => q.id), ["paris-is-burning-consent","paris-is-burning-interviews","paris-is-burning-archive"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_safe_1995")?.questions.map(q => q.id), ["safe-distance","safe-closure","safe-space"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_watermelon_woman_1996")?.questions.map(q => q.id), ["the-watermelon-woman-archive","the-watermelon-woman-formats","the-watermelon-woman-hybrid"]);
});


test("Thirty-third world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_blood_simple_1984")?.questions.map(q => q.id), ["blood-simple-misread","blood-simple-texas","blood-simple-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_reservoir_dogs_1992")?.questions.map(q => q.id), ["reservoir-dogs-structure","reservoir-dogs-palette","reservoir-dogs-radio"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_el_mariachi_1992")?.questions.map(q => q.id), ["el-mariachi-assets","el-mariachi-schedule","el-mariachi-coverage"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_chameleon_street_1990")?.questions.map(q => q.id), ["chameleon-street-voice","chameleon-street-regional","chameleon-street-episodes"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_gas_food_lodging_1992")?.questions.map(q => q.id), ["gas-food-lodging-perspectives","gas-food-lodging-park","gas-food-lodging-voice"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_george_washington_2000")?.questions.map(q => q.id), ["george-washington-ensemble","george-washington-wide","george-washington-atmosphere"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_poison_1991")?.questions.map(q => q.id), ["poison-genres","poison-formats","poison-intercut"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_fish_tank_2009")?.questions.map(q => q.id), ["fish-tank-cast","fish-tank-frame","fish-tank-routine"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_pariah_2011")?.questions.map(q => q.id), ["pariah-expand","pariah-wardrobe","pariah-club"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_souvenir_2019")?.questions.map(q => q.id), ["the-souvenir-memory","the-souvenir-artist","the-souvenir-rooms"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_never_rarely_sometimes_always_2020")?.questions.map(q => q.id), ["never-rarely-sometimes-always-barriers","never-rarely-sometimes-always-gesture","never-rarely-sometimes-always-support"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_blue_is_the_warmest_colour_2013")?.questions.map(q => q.id), ["blue-is-the-warmest-colour-adapt","blue-is-the-warmest-colour-faces","blue-is-the-warmest-colour-duration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_bad_luck_banging_or_loony_porn_2021")?.questions.map(q => q.id), ["bad-luck-banging-or-loony-porn-street","bad-luck-banging-or-loony-porn-glossary","bad-luck-banging-or-loony-porn-discourse"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_oasis_2002")?.questions.map(q => q.id), ["oasis-performance","oasis-space","oasis-fantasy"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_wailing_2016")?.questions.map(q => q.id), ["the-wailing-weather","the-wailing-ambiguity","the-wailing-design"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_man_of_iron_1981")?.questions.map(q => q.id), ["man-of-iron-archive","man-of-iron-reporter","man-of-iron-restore"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_yol_1982")?.questions.map(q => q.id), ["yol-handoff","yol-journeys","yol-landscape"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_when_father_was_away_on_business_1985")?.questions.map(q => q.id), ["when-father-was-away-on-business-view","when-father-was-away-on-business-period","when-father-was-away-on-business-absence"]);
});


test("Thirty-fourth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_an_elephant_sitting_still_2018")?.questions.map(q => q.id), ["an-elephant-sitting-still-duration","an-elephant-sitting-still-follow","an-elephant-sitting-still-threads"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_kagemusha_1980")?.questions.map(q => q.id), ["kagemusha-paint","kagemusha-double","kagemusha-scale"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_barton_fink_1991")?.questions.map(q => q.id), ["barton-fink-hotel","barton-fink-boards","barton-fink-coverage"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_ballad_of_narayama_1983")?.questions.map(q => q.id), ["the-ballad-of-narayama-adapt","the-ballad-of-narayama-village","the-ballad-of-narayama-continuity"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_ghost_world_2001")?.questions.map(q => q.id), ["ghost-world-adapt","ghost-world-rooms","ghost-world-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_columbus_2017")?.questions.map(q => q.id), ["columbus-space","columbus-obligation","columbus-gesture"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_red_rocket_2021")?.questions.map(q => q.id), ["red-rocket-format","red-rocket-cast","red-rocket-crew"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_gategutter_1949")?.questions.map(q => q.id), ["gategutter-place","gategutter-dialect","gategutter-street"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_fjols_til_fjells_1957")?.questions.map(q => q.id), ["fjols-til-fjells-farce","fjols-til-fjells-hotel","fjols-til-fjells-timing"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_de_dodes_tjern_1958")?.questions.map(q => q.id), ["de-dodes-tjern-forest","de-dodes-tjern-ambiguity","de-dodes-tjern-nature"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975")?.questions.map(q => q.id), ["jeanne-dielman-23-quai-du-commerce-1080-bruxelles-routine","jeanne-dielman-23-quai-du-commerce-1080-bruxelles-fixed","jeanne-dielman-23-quai-du-commerce-1080-bruxelles-domestic"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_killer_of_sheep_1977")?.questions.map(q => q.id), ["killer-of-sheep-weekends","killer-of-sheep-realism","killer-of-sheep-music"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_psycho_1960")?.questions.map(q => q.id), ["psycho-crew","psycho-montage","psycho-score"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_great_beauty_2013")?.questions.map(q => q.id), ["the-great-beauty-episodes","the-great-beauty-light","the-great-beauty-assembly"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_la_haine_1995")?.questions.map(q => q.id), ["la-haine-geography","la-haine-sound","la-haine-community"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_character_1997")?.questions.map(q => q.id), ["character-locations","character-adapt","character-frame"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_rosetta_1999")?.questions.map(q => q.id), ["rosetta-body","rosetta-labour","rosetta-positions"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_child_2005")?.questions.map(q => q.id), ["the-child-observe","the-child-rehearse","the-child-camera"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_brand_new_testament_2015")?.questions.map(q => q.id), ["the-brand-new-testament-symmetry","the-brand-new-testament-palette","the-brand-new-testament-nested"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_in_the_name_of_the_father_1993")?.questions.map(q => q.id), ["in-the-name-of-the-father-history","in-the-name-of-the-father-pair","in-the-name-of-the-father-legal"]);
});


test("Thirty-fifth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_out_of_the_past_1947")?.questions.map(q => q.id), ["out-of-the-past-shadows","out-of-the-past-memory","out-of-the-past-delivery"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_band_of_outsiders_1964")?.questions.map(q => q.id), ["band-of-outsiders-detour","band-of-outsiders-adapt","band-of-outsiders-narration"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_lawrence_of_arabia_1962")?.questions.map(q => q.id), ["lawrence-of-arabia-scale","lawrence-of-arabia-match","lawrence-of-arabia-logistics"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_breakfast_at_tiffany_s_1961")?.questions.map(q => q.id), ["breakfast-at-tiffany-s-adapt","breakfast-at-tiffany-s-city","breakfast-at-tiffany-s-theme"]);
});


test("Thirty-sixth world cinema round preserves film-specific decisions", () => {
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_frankenstein_1931")?.questions.map(q => q.id), ["frankenstein-design","frankenstein-makeup","frankenstein-sound"]);
  assert.deepEqual(getSourceBackedCaseWorkshop("scenario_the_broken_circle_breakdown_2012")?.questions.map(q => q.id), ["the-broken-circle-breakdown-adapt","the-broken-circle-breakdown-memory","the-broken-circle-breakdown-music"]);
});

test("Jeanne Dielman catalog alias resolves the same workshop without double counting", () => {
  const canonical = getSourceBackedCaseWorkshop("scenario_jeanne_dielman_23_quai_du_commerce_1080_bruxelles_1975");
  assert.ok(canonical);
  assert.equal(getSourceBackedCaseWorkshop("scenario_jeanne_dielman_1975"), canonical);
  assert.equal(SOURCE_BACKED_CASE_WORKSHOPS.filter(w => w.scenarioId === canonical.scenarioId).length, 1);
});


test("All 614 audited representation-core cases resolve a unique workshop", () => {
  const baseline = JSON.parse(readFileSync("data/film/film_history_representation_coverage_v1.json", "utf8")) as { scenario_reviews: { scenario_id: string }[] };
  assert.equal(baseline.scenario_reviews.length, 614);
  const workshops = baseline.scenario_reviews.map(row => {
    const workshop = getSourceBackedCaseWorkshop(row.scenario_id);
    assert.ok(workshop, "Missing core workshop: " + row.scenario_id);
    return workshop;
  });
  assert.equal(new Set(workshops).size, 614);
  assert.deepEqual(new Set(workshops), new Set(auditedCoreWorkshops));
});


test("Norwegian canon adds 32 explicitly provisional workshops without changing the 614 audited cases", () => {
  assert.equal(norwegianCanonSourceWorkshops.length, 32);
  assert.equal(SOURCE_BACKED_CASE_WORKSHOPS.length, 646);
  assert.equal(SOURCE_BACKED_CASE_WORKSHOPS.reduce((n,w) => n+w.questions.length,0),1938);
  assert.equal(new Set(SOURCE_BACKED_CASE_WORKSHOPS.map(w => w.scenarioId)).size, 646);
  assert.deepEqual(SOURCE_BACKED_CASE_WORKSHOPS.map(w=>w.scenarioId), [...ids, ...norwegianCanonSourceWorkshops.map(w=>w.scenarioId)]);
  const definitions = readFileSync("src/core/norwegianCanonExpansion.ts", "utf8");
  for (const workshop of norwegianCanonSourceWorkshops) {
    assert.ok(definitions.includes(workshop.scenarioId));
    assert.equal(getSourceBackedCaseWorkshop(workshop.scenarioId), workshop);
    assert.equal(workshop.status, "editorial_learning_exercise_not_case_verified");
    assert.equal(workshop.questions.length, 3);
    assert.equal(new Set(workshop.questions.map(q=>q.id)).size, 3);
    assert.ok(workshop.sources.length >= 2, "Norwegian draft requires two distinct contextual source records");
    assert.equal(new Set(workshop.sources.map(s=>s.url)).size, workshop.sources.length);
    const sourceIds = new Set(workshop.sources.map(s=>s.id));
    assert.equal(sourceIds.size, workshop.sources.length);
    for (const source of workshop.sources) {
      assert.match(source.url,/^https:\/\//);
      assert.ok(source.title.trim() && source.publisher.trim());
    }
    for (const question of workshop.questions) {
      assert.equal(question.options.length, 3);
      assert.equal(new Set(question.options.map(o=>o.id)).size, 3);
      assert.equal(question.options.filter(o=>isBestSupportedWorkshopOption(question,o.id)).length,1);
      assert.ok(question.sourceIds.length > 0);
      for (const id of question.sourceIds) assert.ok(sourceIds.has(id));
      for (const language of FILMWORK_LANGUAGES) {
        assert.ok(workshop.introduction[language].trim().length > 20);
        assert.ok(question.prompt[language].trim().length > 20);
        assert.ok(question.explanation[language].trim().length > 45);
        for (const option of question.options) assert.ok(option.label[language].trim().length > 12);
      }
    }
  }
});


test("Norwegian provisional film exercises have distinct localized alternatives and balanced correct-answer placement", () => {
  const questions = norwegianCanonSourceWorkshops.flatMap(workshop => [...workshop.questions]);
  assert.equal(questions.length, 96);
  assert.deepEqual([0, 1, 2].map(index =>
    questions.filter(question => question.options[index]?.id === question.bestSupportedOptionId).length), [32, 32, 32]);
  for (const language of FILMWORK_LANGUAGES) {
    const alternativeLabels = questions.map(question => {
      const option = question.options.find(candidate => candidate.id === "alternative-b");
      assert.ok(option, question.id + ": missing second alternative");
      return option.label[language].trim();
    });
    assert.equal(new Set(alternativeLabels).size, questions.length, language + ": generic repeated production alternative");
    assert.equal(new Set(questions.map(question => question.prompt[language].trim())).size, questions.length,
      language + ": repeated generic question prompt");
    assert.equal(new Set(questions.map(question => question.explanation[language].trim())).size, questions.length,
      language + ": repeated feedback");
    for (const question of questions) {
      assert.ok(question.prompt[language].trim().endsWith("?"), question.id + ":" + language + ": expected a question");
    }
    for (const question of questions) {
      assert.equal(new Set(question.options.map(option => option.label[language].trim())).size, 3,
        question.id + ":" + language + ": choices must have distinct labels");
    }
  }
});

test("Norwegian workshop answer positions cannot be inferred by elimination across questions", () => {
  const questions = norwegianCanonSourceWorkshops.flatMap(workshop => [...workshop.questions]);
  const permutations = new Set(questions.map(question => question.options.map(option => option.id).join(",")));
  assert.equal(permutations.size, 6, "all six option orders must occur");
  const repeatedPositions = norwegianCanonSourceWorkshops.filter(workshop =>
    new Set(workshop.questions.map(question =>
      question.options.findIndex(option => option.id === question.bestSupportedOptionId))).size < 3
  );
  assert.ok(repeatedPositions.length >= 16, "do not enforce one recommended answer per position within each film");
  for (const position of [0, 1, 2]) {
    assert.ok(norwegianCanonSourceWorkshops.some(workshop => workshop.questions.filter(question =>
      question.options[position]?.id === question.bestSupportedOptionId).length >= 2),
      "each answer position may repeat within a film");
  }
});

test("Every Norwegian alternative has distinct localized choice consequences without changing the recommended answer", () => {
  const questions = norwegianCanonSourceWorkshops.flatMap(workshop => [...workshop.questions]);
  assert.equal(questions.length, 96);
  for (const language of FILMWORK_LANGUAGES) {
    const consequences: string[] = [];
    for (const question of questions) {
      for (const option of question.options) {
        if (option.id === question.bestSupportedOptionId) {
          assert.ok(!("consequence" in option), question.id + ": recommended answer uses the common rationale");
        } else {
          assert.ok("consequence" in option, question.id + ":" + option.id + ": missing consequence");
          const localized = option.consequence[language].trim();
          assert.ok(localized.length >= 35, question.id + ":" + language + ": missing substantive consequence");
          assert.notEqual(localized, option.label[language].trim(), question.id + ": consequence must explain rather than repeat the choice");
          consequences.push(localized);
        }
      }
    }
    assert.equal(consequences.length, 192);
    assert.equal(new Set(consequences).size, 192, language + ": repeated consequence feedback");
  }
});


test("Practical experiments cover every Norwegian workshop in four languages", () => {
  const entries = Object.entries(norwegianCanonPracticalExercises);
  assert.equal(entries.length, 32);
  assert.deepEqual(entries.map(([id]) => id).sort(), norwegianCanonSourceWorkshops.map(w => w.scenarioId).sort());
  for (const [id, exercise] of entries) {
    assert.ok(norwegianCanonSourceWorkshops.some(w => w.scenarioId === id));
    assert.equal(getNorwegianCanonPracticalExercise(id), exercise);
    assert.deepEqual(Object.keys(exercise).sort(), [...FILMWORK_LANGUAGES].sort());
    for (const language of FILMWORK_LANGUAGES) assert.ok(exercise[language].length > 80);
  }
  for (const language of FILMWORK_LANGUAGES) assert.equal(new Set(entries.map(([, e]) => e[language])).size, 32);
  assert.equal(getNorwegianCanonPracticalExercise("scenario_the_celebration_1998"), undefined);
  assert.equal(getNorwegianCanonPracticalExercise("toString"), undefined);
});

test("Norwegian visual lab preserves endpoints, controls frame bounds and separates gesture from reaction", () => {
  assert.equal(VISUAL_LAB_FRAME_COUNT,12);
  assert.equal(getNorwegianVisualLab("scenario_pinchcliffe_grand_prix_1975"), "motion");
  assert.equal(getNorwegianVisualLab("scenario_ninjababy_2021"), "timing");
  assert.equal(norwegianCanonSourceWorkshops.filter(w => getNorwegianVisualLab(w.scenarioId)).length,2);
  assert.equal(getNorwegianVisualLab("toString"),undefined);
  assert.equal(clampVisualLabFrame(-1),0);
  assert.equal(clampVisualLabFrame(12),11);
  assert.equal(clampVisualLabFrame(NaN),0);
  for (const v of ["a","b"] as const) {
    assert.equal(motionPosition(0,v),20);
    assert.equal(motionPosition(11,v),220);
  }
  assert.ok(motionPosition(3,"b") < motionPosition(3,"a"));
  const diffs = (v: "a"|"b") => Array.from({length:11},(_,i)=>motionPosition(i+1,v)-motionPosition(i,v));
  assert.ok(diffs("a").every(d=>Math.abs(d-200/11)<1e-9));
  assert.ok(diffs("b").every((d,i,a)=>i===0||d>a[i-1]!));
  assert.deepEqual(Array.from({length:12},(_,i)=>timingState(i,"a").reaction),Array.from({length:12},(_,i)=>timingState(i,"b").reaction));
  assert.deepEqual(Array.from({length:12},(_,i)=>i).filter(i=>timingState(i,"a").gesture),[3,4]);
  assert.deepEqual(Array.from({length:12},(_,i)=>i).filter(i=>timingState(i,"b").gesture),[8,9]);
});

test("Norwegian camera labs compare isolated framing variables on three films", () => {
 assert.equal(getNorwegianCameraLab("scenario_fant_1937"),"framing");
 assert.equal(getNorwegianCameraLab("scenario_betrayal_1981"),"height");
 assert.equal(getNorwegianCameraLab("scenario_armand_2024"),"distance");
 assert.equal(norwegianCanonSourceWorkshops.filter(w=>getNorwegianCameraLab(w.scenarioId)).length,3);
 assert.equal(getNorwegianCameraLab("toString"),undefined);
 assert.deepEqual(cameraLabScene("framing","a"),{viewBox:"0 0 320 180",occluded:true,horizon:65});
 assert.deepEqual(cameraLabScene("framing","b"),{viewBox:"0 0 320 180",occluded:false,horizon:65});
 assert.equal(cameraLabScene("height","a").horizon,116);
 assert.equal(cameraLabScene("height","b").horizon,65);
 assert.equal(cameraLabScene("height","a").viewBox,cameraLabScene("height","b").viewBox);
 assert.notEqual(cameraLabScene("distance","a").viewBox,cameraLabScene("distance","b").viewBox);
 assert.equal(cameraLabScene("distance","a").horizon,cameraLabScene("distance","b").horizon);
});

test("Norwegian light labs isolate direction and fill in two film workshops", () => {
 assert.equal(getNorwegianLightLab("scenario_death_is_a_caress_1949"),"direction");
 assert.equal(getNorwegianLightLab("scenario_the_ugly_stepsister_2025"),"contrast");
 assert.equal(norwegianCanonSourceWorkshops.filter(w=>getNorwegianLightLab(w.scenarioId)).length,2);
 assert.equal(getNorwegianLightLab("toString"),undefined);
 assert.equal(lightLabScene("direction","a").direction,"front");
 assert.equal(lightLabScene("direction","b").direction,"side");
 assert.equal(lightLabScene("direction","a").shadowOpacity,lightLabScene("direction","b").shadowOpacity);
 assert.equal(lightLabScene("contrast","a").direction,lightLabScene("contrast","b").direction);
 assert.ok(lightLabScene("contrast","a").shadowOpacity<lightLabScene("contrast","b").shadowOpacity);
});

test("Norwegian editing lab preserves shots and permits all six permutations", () => {
 assert.equal(getNorwegianEditingLab("scenario_reprise_2006"),"chronology");
 assert.equal(getNorwegianEditingLab("scenario_cold_tracks_1962"),"suspense");
 assert.equal(norwegianCanonSourceWorkshops.filter(w=>getNorwegianEditingLab(w.scenarioId)).length,2);
 assert.equal(getNorwegianEditingLab("toString"),undefined);
 assert.equal(moveEditingShot(ORIGINAL_EDIT,0,-1),ORIGINAL_EDIT);
 assert.equal(moveEditingShot(ORIGINAL_EDIT,2,1),ORIGINAL_EDIT);
 assert.equal(moveEditingShot(ORIGINAL_EDIT,NaN,1),ORIGINAL_EDIT);
 const seen = new Set<string>();
 const walk = (order: typeof ORIGINAL_EDIT) => {
   const key=editingOrderKey(order);
   if(seen.has(key)) return;
   seen.add(key);
   assert.deepEqual([...order].sort(),["a","b","c"]);
   for(let i=0;i<3;i++) for(const dir of [-1,1] as const) walk(moveEditingShot(order,i,dir));
 };
 walk(ORIGINAL_EDIT);
 assert.deepEqual([...seen].sort(),["abc","acb","bac","bca","cab","cba"]);
 assert.equal(editingOrderKey(ORIGINAL_EDIT),"abc");
});

test("Norwegian sound labs generate bounded deterministic four-second original PCM samples", () => {
 assert.equal(getNorwegianSoundLab("scenario_nine_lives_1957"),"effort");
 assert.equal(getNorwegianSoundLab("scenario_thelma_2017"),"cue");
 assert.equal(norwegianCanonSourceWorkshops.filter(w=>getNorwegianSoundLab(w.scenarioId)).length,2);
 assert.equal(getNorwegianSoundLab("toString"),undefined);
 for(const kind of ["effort","cue"] as const) for(const v of ["a","b"] as const){
   const samples=soundLabSamples(kind,v);
   assert.equal(samples.length,SOUND_LAB_RATE*SOUND_LAB_SECONDS);
   assert.ok(samples.some(n=>n!==0));
   assert.ok(samples.every(n=>Math.abs(n)<=7210));
   assert.deepEqual(samples,soundLabSamples(kind,v));
   const bytes=soundLabWav(kind,v), view=new DataView(bytes.buffer);
   assert.equal(String.fromCharCode(...bytes.slice(0,4)),"RIFF");
   assert.equal(String.fromCharCode(...bytes.slice(8,12)),"WAVE");
   assert.equal(view.getUint32(24,true),SOUND_LAB_RATE);
   assert.equal(view.getUint32(40,true),samples.length*2);
   assert.equal(view.getInt16(44+SOUND_LAB_RATE*2,true),samples[SOUND_LAB_RATE]);
 }
 const cueLength=Math.round(0.8*SOUND_LAB_RATE);
 const cueA=Math.round(soundLabCueStart("a")*SOUND_LAB_RATE),cueB=Math.round(soundLabCueStart("b")*SOUND_LAB_RATE);
 assert.deepEqual(soundLabSamples("cue","a").slice(cueA,cueA+cueLength),soundLabSamples("cue","b").slice(cueB,cueB+cueLength));
 const a=soundLabSamples("effort","a"),b=soundLabSamples("effort","b");
 assert.notDeepEqual(a,b);
 assert.deepEqual(a.slice(0,SOUND_LAB_RATE/2),b.slice(0,SOUND_LAB_RATE/2));
 for(const v of ["a","b"] as const){
   const cue=soundLabSamples("cue",v), onset=Math.round(soundLabCueStart(v)*SOUND_LAB_RATE);
   assert.ok(cue.slice(0,onset).every(n=>n===0));
   assert.ok(cue.slice(onset,onset+SOUND_LAB_RATE).some(n=>n!==0));
 }
});

test("Every Norwegian workshop has exactly one interactive laboratory and all 21 new comparisons change a visible parameter",()=>{
 assert.equal(Object.keys(NORWEGIAN_COMPARISON_LABS).length,21);
 for(const w of norwegianCanonSourceWorkshops){
   const id=w.scenarioId;
   const labs=[getNorwegianVisualLab(id),getNorwegianCameraLab(id),getNorwegianLightLab(id),getNorwegianEditingLab(id),getNorwegianSoundLab(id),getNorwegianComparisonLab(id)];
   assert.equal(labs.filter(Boolean).length,1,id);
 }
 assert.equal(getNorwegianComparisonLab("toString"),undefined);
 for(const [id,lab] of Object.entries(NORWEGIAN_COMPARISON_LABS)){
   assert.ok(norwegianCanonSourceWorkshops.some(w=>w.scenarioId===id));
   assert.notDeepEqual(comparisonLayout(lab.mode,"a"),comparisonLayout(lab.mode,"b"),id);
   for(const lang of FILMWORK_LANGUAGES){
     assert.equal(lab.copy[lang].shots.length,3);
     assert.ok(lab.copy[lang].shots.every(s=>s.trim().length>0));
     assert.ok(lab.copy[lang].reflection.length>40);
   }
 }
 for(const lang of FILMWORK_LANGUAGES)assert.equal(new Set(Object.values(NORWEGIAN_COMPARISON_LABS).map(l=>l.copy[lang].reflection)).size,21);
});

test("All 21 comparison labs have 63 distinct stable frame compositions",()=>{
 const entries=Object.entries(NORWEGIAN_STORYBOARD_ART);
 assert.equal(entries.length,21);
 assert.deepEqual(entries.map(([id])=>id).sort(),Object.keys(NORWEGIAN_COMPARISON_LABS).sort());
 const seen=new Set<string>();
 for(const [id,art] of entries){
   const lab=getNorwegianComparisonLab(id);
   assert.ok(lab,id);
   assert.ok(["hide","order","focus","overlap","mix","pause"].includes(lab.mode));
   assert.equal(getNorwegianStoryboardArt(id),art);
   assert.equal(art.palette.length,4);
   assert.ok(art.palette.every(c=>/^#[0-9a-f]{6}$/i.test(c)));
   assert.equal(art.frames.length,3);
   for(const frame of art.frames){
     for(const path of Object.values(frame))assert.ok(path.length>4 && path.startsWith("M"));
     seen.add(JSON.stringify(frame));
   }
 }
 assert.equal(seen.size,63);
 assert.equal(getNorwegianStoryboardArt("toString"),undefined);
});

test("Editing rhythm follows shot identity, with exact time boundaries and bounded durations",()=>{
 const original=DEFAULT_EDITING_DURATIONS;
 assert.equal(editingTotalDuration(ORIGINAL_EDIT,original),4500);
 const changed=changeEditingDuration(original,"c",1);
 assert.equal(original.c,1500);
 assert.equal(changed.c,2000);
 const order=moveEditingShot(ORIGINAL_EDIT,2,-1);
 assert.equal(editingOrderKey(order),"acb");
 assert.deepEqual(editingTimeline(order,changed),[{shot:"a",start:0,end:1500,duration:1500},{shot:"c",start:1500,end:3500,duration:2000},{shot:"b",start:3500,end:5000,duration:1500}]);
 for(const [time,index] of [[-1,0],[0,0],[1499,0],[1500,1],[3499,1],[3500,2],[5000,2],[6000,2],[NaN,0]] as const)assert.equal(editingShotAtTime(order,changed,time),index);
 let d=changed;for(let i=0;i<20;i++)d=changeEditingDuration(d,"a",-1);
 assert.equal(d.a,500);assert.equal(changeEditingDuration(d,"a",-1),d);
 for(let i=0;i<20;i++)d=changeEditingDuration(d,"c",1);
 assert.equal(d.c,4000);assert.equal(changeEditingDuration(d,"c",1),d);
 assert.equal(original.a,1500);
});

test("Animation playback shows twelve discrete frames at each selected rate and stops or loops correctly",()=>{
 assert.deepEqual(VISUAL_LAB_PLAYBACK_RATES,[2,4,8]);
 for(const rate of VISUAL_LAB_PLAYBACK_RATES){
   let frame=0;const seen=[frame];
   for(let i=0;i<11;i++){const next=visualLabAdvance(frame,false);assert.equal(next.finished,false);frame=next.frame;seen.push(frame);}
   assert.deepEqual(seen,Array.from({length:12},(_,i)=>i));
   assert.deepEqual(visualLabAdvance(frame,false),{frame:11,finished:true});
   assert.deepEqual(visualLabAdvance(frame,true),{frame:0,finished:false});
   assert.equal(visualLabFrameDuration(rate)*12,12000/rate);
 }
});

test("Sound mixer preserves presets, mutes layers, bounds cue timing and encodes actual PCM",()=>{
 const preset=defaultSoundLabMix("a");
 assert.deepEqual(SOUND_LAB_GAINS,[0,25,50,75,100]);
 assert.deepEqual(soundLabSamples("effort","a",{...preset,breath:0}),soundLabSamples("effort","b"));
 assert.ok(soundLabSamples("effort","a",{...preset,steps:0,breath:0}).every(n=>n===0));
 assert.ok(soundLabSamples("cue","a",{...preset,cue:0}).every(n=>n===0));
 const shifted={...preset,cueStartMs:2000};
 const pcm=soundLabSamples("cue","a",shifted);
 assert.ok(pcm.slice(0,32000).every(n=>n===0));
 assert.ok(pcm.slice(32000,44800).some(n=>n!==0));
 assert.ok(pcm.slice(44800).every(n=>n===0));
 const half=soundLabSamples("cue","a",{...shifted,cue:50});
 for(let i=0;i<pcm.length;i++)assert.ok(Math.abs((half[i]??0)*2-(pcm[i]??0))<=1);
 const bytes=soundLabWav("cue","a",shifted), view=new DataView(bytes.buffer);
 for(let i=0;i<pcm.length;i++)assert.equal(view.getInt16(44+i*2,true),pcm[i]);
 assert.deepEqual(normalizeSoundLabMix({steps:-20,breath:Infinity,cue:200,cueStartMs:5000}),{steps:0,breath:0,cue:100,cueStartMs:3200});
});
