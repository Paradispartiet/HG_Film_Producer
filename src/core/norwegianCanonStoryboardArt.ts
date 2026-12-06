export type StoryboardFrame = {readonly background:string;readonly middle:string;readonly subject:string;readonly line:string;readonly detail:string};
export type StoryboardArt = {readonly palette:readonly [string,string,string,string];readonly frames:readonly [StoryboardFrame,StoryboardFrame,StoryboardFrame]};
export const NORWEGIAN_STORYBOARD_ART:Readonly<Record<string,StoryboardArt>> = {
  "scenario_laila_1929": {
    "palette": [
      "#252626",
      "#92918b",
      "#d5d0be",
      "#0e1010"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 56L30 43L73 57L110 38L160 53V90H0Z",
        "middle": "M0 65L160 61V90H0Z|M13 90L24 36L33 27L43 36L53 90Z|M103 90L112 35L123 27L132 37L146 90Z",
        "subject": "M28 34A7 7 0 1 0 28 20A7 7 0 1 0 28 34Z|M122 34A7 7 0 1 0 122 20A7 7 0 1 0 122 34Z",
        "line": "M38 42L70 55L111 42",
        "detail": "M5 14H155M5 76H155"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M9 9H151V81H9Z",
        "subject": "M12 12H148V78H12Z",
        "line": "M26 25H134M26 30H134M37 47H123M43 53H117M60 64H100",
        "detail": "M17 17L24 17L24 24M143 17H136V24M17 73H24V66M143 73H136V66"
      },
      {
        "background": "M0 0H160V90H0Z|M0 58L57 45L90 57L160 39V90H0Z",
        "middle": "M0 76L160 67V90H0Z|M0 12H47V77H0Z",
        "subject": "M11 23H35V67H11Z|M107 45A6 6 0 1 0 107 33A6 6 0 1 0 107 45Z",
        "line": "M107 45V63L99 79M107 63L119 76",
        "detail": "M46 16V74M0 81H160"
      }
    ]
  },
  "scenario_hunger_1966": {
    "palette": [
      "#292b2c",
      "#747673",
      "#c7c5ba",
      "#17191b"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M87 0H160V90H87Z",
        "middle": "M0 90V53Q31 35 70 65L84 90Z",
        "subject": "M28 51Q10 15 41 7Q65 0 75 30L87 39L76 45L72 58Q49 70 28 51Z",
        "line": "M55 32L67 32M62 49L73 47",
        "detail": "M96 0V90M145 0V90M96 61H145"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M9 66H151V83H9Z|M12 14H148V61H12Z",
        "subject": "M34 64Q15 39 40 30Q65 19 94 26Q132 33 124 56Q111 74 34 64Z",
        "line": "M45 32L53 48M65 28L74 45M86 29L97 46",
        "detail": "M13 14H147V83H13ZM80 14V27"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M12 90Q17 61 79 67Q139 65 148 90Z",
        "subject": "M49 14Q80 -5 112 17L117 53Q105 81 80 82Q50 76 44 51Z",
        "line": "M58 37H71M89 37H102M80 38L75 55H84M67 65Q80 60 93 65",
        "detail": "M46 28Q42 4 77 2Q115 0 117 32M54 72L48 85"
      }
    ]
  },
  "scenario_an_magritt_1969": {
    "palette": [
      "#243f49",
      "#9a8c71",
      "#dbc7a0",
      "#4d3730"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 49L36 18L72 53L107 19L160 49V90H0Z",
        "middle": "M0 60L160 51V90H0Z",
        "subject": "M65 32A8 8 0 1 0 65 16A8 8 0 1 0 65 32Z|M54 35L72 32L84 67L49 67Z|M88 54H116L110 73H94Z",
        "line": "M62 67L52 84M73 67L83 84M72 41L95 53",
        "detail": "M13 77L31 71M122 83L149 74"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 63L160 56V90H0Z",
        "subject": "M43 38H118L105 73H55Z",
        "line": "M54 38Q80 -4 107 38M59 43L63 68M74 42V71M90 42V71M104 43L99 68",
        "detail": "M49 50H112M51 60H109"
      },
      {
        "background": "M0 0H160V90H0Z|M0 52L27 24L55 48L93 7L124 40L160 21V90H0Z",
        "middle": "M0 57L57 47L160 63V90H0Z",
        "subject": "M0 78L69 59L108 62L160 78V90H0Z|M76 67L83 57L90 67Z",
        "line": "M12 90L67 62M104 65L148 90",
        "detail": "M20 50L44 39M96 22L112 37"
      }
    ]
  },
  "scenario_orions_belt_1985": {
    "palette": [
      "#182c3b",
      "#526e7c",
      "#d6c8a6",
      "#142330"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 45Q40 40 80 47T160 45V90H0Z",
        "subject": "M34 57H126L110 76H51Z|M62 31H97V57H62Z|M73 21H85V31H73Z",
        "line": "M79 8V22M72 13H87M0 81Q22 76 42 81T83 81T125 81T160 81",
        "detail": "M69 38H90M15 53L32 51M128 61L151 57"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M12 11H148V79H12Z",
        "subject": "M17 16L55 22L83 13L142 22V74L106 66L74 76L17 67Z",
        "line": "M20 25L42 41L33 55L52 69M115 20L101 37L122 47L109 66M59 31L80 48L96 39",
        "detail": "M30 60L60 52L91 58L130 35"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 39H160V90H0Z",
        "subject": "M76 53H90L86 58H79Z|M82 49H85V53H82Z",
        "line": "M0 62Q20 58 40 62T80 62T120 62T160 62M0 78Q20 74 40 78T80 78T120 78T160 78",
        "detail": "M0 39H160"
      }
    ]
  },
  "scenario_x_1986": {
    "palette": [
      "#252f3d",
      "#687c8c",
      "#d3b99d",
      "#151e28"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 0H46V68H0Z|M114 8H160V70H114Z|M55 17H78V50H55Z",
        "subject": "M0 90L62 48H100L160 90Z|M13 12H34V25H13Z|M125 20H146V34H125Z",
        "line": "M80 50V90M20 0V90M138 0V90",
        "detail": "M10 41H40M118 49H154"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M27 90Q28 64 79 60Q124 61 135 90Z",
        "subject": "M54 9Q92 0 110 32L109 54Q94 75 71 72Q50 60 49 34Z",
        "line": "M63 35H75M88 35L103 31M82 36L78 49H86M73 57H93",
        "detail": "M47 29Q47 2 78 2Q106 1 111 27"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 9H51V71H0Z|M94 0H160V74H94Z",
        "subject": "M0 90L66 55L89 52L160 90Z|M105 17H148V34H105Z|M105 42H148V57H105Z",
        "line": "M4 68H48M94 67H160M75 55L50 90",
        "detail": "M33 0V70M126 0V74"
      }
    ]
  },
  "scenario_pathfinder_1987": {
    "palette": [
      "#233c49",
      "#708d9e",
      "#e1e1d4",
      "#514337"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L40 23L70 48L109 11L160 58V90H0Z",
        "middle": "M0 60L160 59V90H0Z",
        "subject": "M39 24L50 40L43 36L36 42Z|M109 11L128 33L113 28L102 36Z|M0 77L160 65V90H0Z",
        "line": "M5 78L39 71M112 81L148 76",
        "detail": "M0 58H160"
      },
      {
        "background": "M0 0H160V90H0Z|M0 47L33 27L61 53L125 18L160 51V90H0Z",
        "middle": "M0 62H160V90H0Z",
        "subject": "M79 27A7 7 0 1 0 79 13A7 7 0 1 0 79 27Z|M70 29L86 29L96 64L62 64Z",
        "line": "M72 64L65 84M84 64L94 84M87 35L109 47M111 30V84",
        "detail": "M0 74H51M104 74H160"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 55L33 27L68 46L104 15L160 51V90H0Z",
        "subject": "M0 72L160 62V90H0Z|M75 90L91 64L103 90Z",
        "line": "M20 70L52 58L83 67L119 43",
        "detail": "M112 45L119 43L117 51"
      }
    ]
  },
  "scenario_the_innocents_2021": {
    "palette": [
      "#33474d",
      "#8d998b",
      "#d7c9ad",
      "#31413f"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 90L34 51H126L160 90Z",
        "subject": "M48 10H112V48H48Z|M14 54H32V80H14Z",
        "line": "M34 0V51H126V0M80 10V48M48 29H112",
        "detail": "M0 77H160"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 90L34 51H126L160 90Z",
        "subject": "M48 10H112V48H48Z|M14 54H32V80H14Z|M83 66A11 11 0 1 0 83 44A11 11 0 1 0 83 66Z",
        "line": "M34 0V51H126V0M80 10V48M48 29H112M32 58L61 55",
        "detail": "M44 48H58M43 65H58"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 90L34 51H126L160 90Z",
        "subject": "M48 10H112V48H48Z|M14 54H32V80H14Z|M133 82A10 10 0 1 0 133 62A10 10 0 1 0 133 82Z",
        "line": "M34 0V51H126V0M80 10V48M48 29H112",
        "detail": "M0 77H110"
      }
    ]
  },
  "scenario_let_the_river_flow_2023": {
    "palette": [
      "#284650",
      "#729597",
      "#d6c4a0",
      "#413b35"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 48L38 17L67 47L109 9L160 49V90H0Z",
        "middle": "M0 52L160 48V90H0Z",
        "subject": "M89 49L64 59L91 71L44 90H100L120 75L88 60L116 49Z",
        "line": "M11 60L34 56M126 58L151 55M14 79L35 73",
        "detail": "M99 21L111 12L121 24"
      },
      {
        "background": "M0 0H160V90H0Z|M0 53L34 25L73 47L126 19L160 44V90H0Z",
        "middle": "M0 62H160V90H0Z|M41 90Q39 50 80 48Q123 49 128 90Z",
        "subject": "M60 11Q80 1 101 13L103 39Q94 57 80 58Q65 54 57 37Z",
        "line": "M67 29H74M88 29H95M75 45H88",
        "detail": "M52 17Q61 -2 80 1Q103 1 110 22"
      },
      {
        "background": "M0 0H160V90H0Z",
        "middle": "M0 70H160V90H0Z|M15 11H145V43H15Z",
        "subject": "M30 43A8 8 0 1 0 30 27A8 8 0 1 0 30 43Z|M80 40A8 8 0 1 0 80 24A8 8 0 1 0 80 40Z|M130 43A8 8 0 1 0 130 27A8 8 0 1 0 130 43Z|M18 45H42L48 69H12Z|M68 42H92L100 69H60Z|M118 45H142L148 69H112Z",
        "line": "M16 70H144M24 74V90M136 74V90",
        "detail": "M23 16H137"
      }
    ]
  },
  "scenario_battle_for_heavy_water_1948": {
    "palette": [
      "#292b2c",
      "#797a76",
      "#e0ded1",
      "#1d2021"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M8 8H152V82H8Z",
        "middle": "M25 13L133 18L128 77L21 72Z",
        "subject": "M37 22L117 26L114 66L33 62Z",
        "line": "M42 32L109 35M41 41L108 44M40 50L92 53",
        "detail": "M15 9L142 14M16 79L138 84"
      },
      {
        "background": "M0 0H160V90H0Z|M10 10H150V80H10Z",
        "middle": "M14 14H146V76H14Z",
        "subject": "M27 25H133V65H27Z",
        "line": "M36 37H124M36 45H116M36 53H94",
        "detail": "M20 20H140M20 70H140"
      },
      {
        "background": "M0 0H160V90H0Z|M0 44L35 23L73 45L117 18L160 49V90H0Z",
        "middle": "M0 60H160V90H0Z|M33 55H127L110 77H47Z",
        "subject": "M62 40H102V55H62Z|M77 30H86V40H77Z",
        "line": "M81 20V30M0 81Q40 76 80 81T160 81",
        "detail": "M10 65H30M126 63H154"
      }
    ]
  },
  "scenario_the_hunt_1959": {
    "palette": [
      "#282a2b",
      "#737571",
      "#d8d4c9",
      "#16191a"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 55L42 38L160 49V90H0Z",
        "middle": "M0 90Q22 46 65 61L88 90Z|M107 15H150V74H107Z",
        "subject": "M27 32a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z",
        "line": "M40 31H46M56 30H63M49 34L46 42H51M42 49H57",
        "detail": "M108 31H150M128 15V74"
      },
      {
        "background": "M0 0H160V90H0Z|M0 42L160 65V90H0Z",
        "middle": "M72 90Q75 54 118 55L154 90Z|M7 12H52V70H7Z",
        "subject": "M89 29a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z",
        "line": "M99 28H105M116 29H123M111 34L108 42H113M105 48H121",
        "detail": "M20 12V70M42 12V70"
      },
      {
        "background": "M0 0H160V90H0Z|M0 50L80 31L160 50V90H0Z",
        "middle": "M0 90Q40 57 80 61Q122 57 160 90Z",
        "subject": "M56 30a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
        "line": "M64 28H73M88 28H97M80 33V45M71 51H89",
        "detail": "M11 13L45 26M149 13L114 26"
      }
    ]
  },
  "scenario_remonstrance_1972": {
    "palette": [
      "#26333d",
      "#7a8b93",
      "#d4b68f",
      "#1c2328"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 45H160V90H0Z",
        "middle": "M0 60L38 41H122L160 60V90H0Z|M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M57 31a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M54 43Q65 36 76 43L82 67H48Z|M95 44H118V60H95Z",
        "line": "M74 45L95 51M38 0V41M122 0V41",
        "detail": "M12 80H148"
      },
      {
        "background": "M0 0H160V90H0Z|M0 45H160V90H0Z",
        "middle": "M14 0H45V53H14Z|M67 29H120V56H67Z",
        "subject": "M72 34H113V51H72Z|M120 35L145 23V59L120 48Z",
        "line": "M93 56V69M93 69L70 88M93 69L119 88M29 53V82",
        "detail": "M76 39H108M10 10H50"
      },
      {
        "background": "M0 0H160V90H0Z|M4 5H156V85H4Z",
        "middle": "M12 12H148V78H12Z",
        "subject": "M55 30H105V63H55Z|M68 18H92V30H68Z",
        "line": "M23 23H43M23 23V43M137 67H117M137 67V47",
        "detail": "M12 75H148"
      }
    ]
  },
  "scenario_wives_1975": {
    "palette": [
      "#563f39",
      "#987e68",
      "#e2c5a4",
      "#352b2c"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z|M6 9H51V40H6Z",
        "subject": "M38 26a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M35 38Q46 31 57 38L63 62H29Z|M87 13H149V39H87Z",
        "line": "M95 22H141M95 29H133M55 38L74 49",
        "detail": "M9 9H49M17 14V38"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z|M108 7H151V43H108Z",
        "subject": "M106 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M103 40Q114 33 125 40L131 64H97Z|M10 13H75V40H10Z",
        "line": "M18 21H66M18 30H56M103 40L84 48",
        "detail": "M110 10H148M135 10V41"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M71 24a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M68 36Q79 29 90 36L96 60H62Z|M12 8H49V30H12Z|M112 11H149V35H112Z",
        "line": "M19 16H43M119 20H142M67 40L48 52M90 40L111 52",
        "detail": "M2 76H158"
      }
    ]
  },
  "scenario_farewell_solidarity_1985": {
    "palette": [
      "#414b43",
      "#85927c",
      "#d6c5a5",
      "#272f2a"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M13 14H147V48H13Z|M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M24 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M21 40Q32 33 43 40L49 64H15Z|M72 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M69 40Q80 33 91 40L97 64H63Z|M120 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M117 40Q128 33 139 40L145 64H111Z",
        "line": "M12 69H148M17 14H144",
        "detail": "M15 19H145M15 44H145"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M30 25a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M27 37Q38 30 49 37L55 61H21Z|M110 25a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M107 37Q118 30 129 37L135 61H101Z|M65 27H95V45H65Z",
        "line": "M49 38L65 43M106 38L95 43M69 34H91M69 39H89",
        "detail": "M12 74H148"
      },
      {
        "background": "M0 0H160V90H0Z|M5 5H155V85H5Z",
        "middle": "M25 90Q35 57 80 56Q125 57 135 90Z",
        "subject": "M56 30a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
        "line": "M65 27H73M88 27H96M80 32L76 44H83M68 50Q80 55 92 50",
        "detail": "M9 11H40M120 11H151"
      }
    ]
  },
  "scenario_death_at_oslo_central_1990": {
    "palette": [
      "#283d50",
      "#667b8a",
      "#d7c7ae",
      "#1a2734"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M6 9H154V44H6Z|M0 66L160 60V90H0Z|M17 48H82V55H17Z",
        "subject": "M53 33a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M50 45Q61 38 72 45L78 69H44Z|M116 15H145V30H116Z",
        "line": "M12 10V44M49 10V44M93 10V44M23 55V75M77 55V75",
        "detail": "M121 20H140M121 25H135"
      },
      {
        "background": "M0 0H160V90H0Z|M8 8H152V82H8Z",
        "middle": "M10 16H150V74H10Z",
        "subject": "M12 43H148V45H12Z",
        "line": "M20 20V70M50 20V70M80 20V70M110 20V70M140 20V70",
        "detail": "M10 30H150M10 58H150"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M0 12H43V67H0Z|M47 25H91V66H47Z|M98 8H160V69H98Z",
        "subject": "M0 90L57 59H105L160 90Z|M15 20H31V32H15Z|M110 16H144V27H110Z",
        "line": "M80 64V90M2 48H41M99 44H159",
        "detail": "M13 38H32M114 33H144"
      }
    ]
  },
  "scenario_uno_2004": {
    "palette": [
      "#34423e",
      "#7b8a73",
      "#d9b99c",
      "#222c29"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M3 15H47V54H3Z|M113 15H157V54H113Z",
        "subject": "M39 25a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M36 37Q47 30 58 37L64 61H30Z|M105 25a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M102 37Q113 30 124 37L130 61H96Z",
        "line": "M56 42L78 50M104 42L81 50M5 79H155",
        "detail": "M4 19H44M116 19H156"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M0 41L53 29L72 43L65 63L0 79Z|M160 39L107 29L88 43L95 63L160 79Z",
        "subject": "M63 35H96V62H63Z",
        "line": "M69 42H90M69 49H90M57 40L67 47M104 40L94 47",
        "detail": "M9 55L35 47M151 53L126 45"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M25 90Q31 56 80 58Q126 57 143 90Z",
        "subject": "M56 29a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
        "line": "M64 27H74M87 29H98M80 34L75 45H84M69 51L91 54",
        "detail": "M58 9Q80 0 102 12"
      }
    ]
  },
  "scenario_out_of_nature_2014": {
    "palette": [
      "#3a4c43",
      "#82937d",
      "#e0c6a0",
      "#27352d"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M105 9H147V45H105Z|M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M57 29a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M54 41Q65 34 76 41L82 65H48Z|M91 45H109V62H91Z",
        "line": "M75 42L93 48M105 27H147M126 9V45",
        "detail": "M8 78H150"
      },
      {
        "background": "M0 0H160V90H0Z|M5 5H155V85H5Z",
        "middle": "M10 10H150V80H10Z",
        "subject": "M22 49a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z|M68 17H145V49H84L72 60V49H68Z",
        "line": "M78 26H135M78 33H127M78 40H118M35 47H44",
        "detail": "M59 19Q66 10 76 14"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z|M105 9H147V45H105Z",
        "subject": "M68 44H92V64H68Z|M97 39H116V62H97Z",
        "line": "M73 48H87M102 43H111M126 9V45M105 27H147",
        "detail": "M10 76H148"
      }
    ]
  },
  "scenario_what_will_people_say_2017": {
    "palette": [
      "#493c45",
      "#947e87",
      "#e0c1a6",
      "#302731"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M105 7H150V52H105Z",
        "subject": "M37 30a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M34 42Q45 35 56 42L62 66H28Z|M73 9H143V33H91L81 43V33H73Z",
        "line": "M83 17H134M83 25H125M55 44L72 51",
        "detail": "M107 10H148"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M29 90Q34 58 80 57Q124 58 136 90Z",
        "subject": "M56 30a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
        "line": "M64 30L74 27M87 27L98 30M80 34L76 44H83M69 53H91",
        "detail": "M57 12Q80 -1 104 13"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M11 12H51V70H11Z|M108 12H149V70H108Z",
        "subject": "M72 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M69 40Q80 33 91 40L97 64H63Z",
        "line": "M80 64V85M18 42H44M115 42H142",
        "detail": "M5 78H155"
      }
    ]
  },
  "scenario_beware_of_children_2019": {
    "palette": [
      "#354854",
      "#889ba5",
      "#e0d4bb",
      "#24313a"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z|M103 8H148V43H103Z",
        "subject": "M45 27a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M42 39Q53 32 64 39L70 63H36Z|M82 14H142V36H82Z",
        "line": "M89 21H134M89 28H128M53 38L68 52",
        "detail": "M107 11H145"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z|M12 7H56V43H12Z",
        "subject": "M100 27a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M97 39Q108 32 119 39L125 63H91Z|M18 14H77V36H18Z",
        "line": "M25 21H70M25 28H61M108 38L93 52",
        "detail": "M15 10H53"
      },
      {
        "background": "M0 0H160V90H0Z|M8 8H152V82H8Z",
        "middle": "M25 12H135V78H25Z",
        "subject": "M33 19H127V70H33Z",
        "line": "M43 30H118M43 39H118M43 48H90M43 57H72",
        "detail": "M96 48H118M96 57H118"
      }
    ]
  },
  "scenario_hope_2019": {
    "palette": [
      "#465460",
      "#8c9ca4",
      "#e2c6ad",
      "#303d48"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M11 9H51V45H11Z|M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M36 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M33 40Q44 33 55 40L61 64H27Z|M83 15H145V37H83Z",
        "line": "M91 23H137M91 30H126M55 42L74 50",
        "detail": "M14 12H48"
      },
      {
        "background": "M0 0H160V90H0Z|M4 4H156V86H4Z",
        "middle": "M6 6H154V84H6Z",
        "subject": "M51 45a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z",
        "line": "M80 22V45L96 53M80 17V22M80 68V73M52 45H57M103 45H108",
        "detail": "M15 78H145"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M109 9H150V46H109Z|M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z",
        "subject": "M108 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M105 40Q116 33 127 40L133 64H99Z|M15 16H77V38H15Z",
        "line": "M23 24H69M23 31H61M105 42L86 50",
        "detail": "M112 12H147"
      }
    ]
  },
  "scenario_the_painter_and_the_thief_2020": {
    "palette": [
      "#414044",
      "#8a7772",
      "#e1bda0",
      "#302b30"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M28 8H132V79H28Z",
        "subject": "M34 14H126V73H34Z",
        "line": "M40 65L59 26L81 58L103 23L120 64M48 19L115 68",
        "detail": "M30 10H130M30 77H130"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M15 90Q25 56 80 57Q137 57 145 90Z",
        "subject": "M56 30a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z",
        "line": "M65 28L73 31M87 31L96 28M80 34L76 44H83M69 51Q80 58 91 51",
        "detail": "M58 12Q80 1 103 12"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M12 61H148V69H12Z|M19 69H25V87H19Z|M135 69H141V87H135Z|M60 8H100V30H60Z",
        "subject": "M26 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M23 40Q34 33 45 40L51 64H17Z|M118 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M115 40Q126 33 137 40L143 64H109Z",
        "line": "M44 42L70 50M116 42L90 50M65 14H95",
        "detail": "M13 76H147"
      }
    ]
  },
  "scenario_gritt_2021": {
    "palette": [
      "#343d48",
      "#7d8794",
      "#d6b5a0",
      "#252932"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M10 8H68V57H10Z|M14 63H77V72H14Z",
        "subject": "M104 28a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M101 40Q112 33 123 40L129 64H95Z|M22 16H59V48H22Z",
        "line": "M30 25H52M30 32H48M103 41L87 55",
        "detail": "M18 68H73"
      },
      {
        "background": "M0 0H160V90H0Z|M0 60L38 41H122L160 60V90H0Z",
        "middle": "M18 21H59V50H18Z|M105 16H150V52H105Z",
        "subject": "M59 27L82 17V55L59 43Z|M30 35a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z",
        "line": "M39 50V68M39 68L20 86M39 68L59 86M113 26H143M113 35H137",
        "detail": "M107 48H148"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M21 0H139L112 90H48Z",
        "subject": "M72 26a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M69 38Q80 31 91 38L97 62H63Z",
        "line": "M69 39L40 25M91 39L119 23M72 63L58 84M88 63L102 84",
        "detail": "M12 85H148"
      }
    ]
  }
};
export function getNorwegianStoryboardArt(id:string):StoryboardArt|undefined {
 return Object.hasOwn(NORWEGIAN_STORYBOARD_ART,id)?NORWEGIAN_STORYBOARD_ART[id]:undefined;
}
