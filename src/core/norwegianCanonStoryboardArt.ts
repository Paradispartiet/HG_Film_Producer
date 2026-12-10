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
      "#45332d",
      "#a48671",
      "#e8c8a4",
      "#342720"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 57L160 57V90H0Z",
        "middle": "M7 8H67V45H7Z|M108 8H153V47H108Z|M8 70L55 53H115L153 70V81H8Z",
        "subject": "M18 25a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z|M13 37Q28 30 42 39L52 68H7Z|M73 34a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M68 44H91V62H68Z|M125 31a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M118 42H144L150 64H115Z",
        "line": "M22 24L29 23M31 30L36 28M37 44L62 52M78 39L83 39M127 36H133M60 62H71V69H60Z",
        "detail": "M12 12H61M37 8V44M113 13H148"
      },
      {
        "background": "M0 0H160V90H0Z|M0 57L160 57V90H0Z",
        "middle": "M5 8H55V45H5Z|M109 9H153V47H109Z|M7 75L42 57H119L153 75V82H7Z",
        "subject": "M65 19a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z|M57 37Q79 29 98 39L110 73H49Z|M14 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M8 43H33L39 67H4Z|M130 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M124 43H149L155 67H118Z",
        "line": "M72 18H77M84 18H89M76 28L85 26M59 42L37 57M99 42L123 52M19 36H25M133 36H140",
        "detail": "M10 13H49M115 14H148M50 77H112"
      },
      {
        "background": "M0 0H160V90H0Z|M0 57L160 57V90H0Z",
        "middle": "M7 8H53V45H7Z|M65 8H108V47H65Z|M4 75L43 55H116L155 75V83H4Z",
        "subject": "M124 22a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z|M116 38Q135 30 151 41L158 73H108Z|M20 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M13 43H39L44 67H7Z|M77 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M70 43H96L100 67H65Z",
        "line": "M129 23L134 22M140 22H145M130 31L142 29M119 44L96 52M24 37H29M81 37H87M58 65H70V72H58Z",
        "detail": "M12 13H48M71 13H103M35 77H92"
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
      "#29423e",
      "#819783",
      "#dfc6a0",
      "#172c30"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 55L31 21L60 44L103 9L160 49V90H0Z",
        "middle": "M0 69Q47 48 91 67T160 63V90H0Z|M64 90Q119 72 96 62L89 63Q98 75 44 90Z",
        "subject": "M86 42a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z|M84 48L96 47L101 63L86 66Z",
        "line": "M91 63L83 77M96 64L105 74M86 51L77 60M96 51L104 58M83 48V60",
        "detail": "M5 75L17 65L21 74M129 73L140 63L148 72M27 33L32 27L37 34M96 20L103 15L110 24"
      },
      {
        "background": "M0 0H160V90H0Z|M0 57L160 15V90H0Z",
        "middle": "M5 9H155V81H5Z|M68 16H150V47H96L83 58L85 47H68Z",
        "subject": "M14 79Q9 46 24 27Q37 12 49 23Q60 30 59 46L68 53L56 58L53 68L68 79Z",
        "line": "M28 39Q37 32 48 39M45 44H51M50 60L55 60M77 25H140M77 32H130M77 39H115",
        "detail": "M7 75L32 81M100 64Q123 54 151 61"
      },
      {
        "background": "M0 0H160V90H0Z|M0 51L48 19L77 43L123 16L160 43V90H0Z",
        "middle": "M0 73L38 58L80 68L112 55L160 65V90H0Z|M22 90L59 68L91 67L142 90Z",
        "subject": "M64 56L83 49L91 67L77 72L73 83L47 83L48 75L63 68Z|M110 56L126 55L130 73L118 78L96 76L99 69L109 65Z",
        "line": "M65 58L79 55M64 62L82 59M109 60L124 60M108 64L126 64M51 79H72M101 73H119",
        "detail": "M10 79L18 76L26 81M135 83L144 79L151 84M28 60L35 56"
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
      "#34414a",
      "#879a9e",
      "#dbc4ae",
      "#25323b"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 58L160 58V90H0Z",
        "middle": "M5 9H74V51H5Z|M103 7H153V58H103Z|M12 67L50 53H114L149 67V82H12Z",
        "subject": "M25 24a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z|M17 37H49L60 68H10Z|M118 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M112 43H139L146 64H106Z|M61 60L83 57L89 70L65 73Z",
        "line": "M30 23H35M39 23H43M34 32H42M46 43L68 58M125 36H130M108 11V54M15 20H64",
        "detail": "M72 62L83 61M15 76H146"
      },
      {
        "background": "M0 0H160V90H0Z|M0 58L160 58V90H0Z",
        "middle": "M7 9H54V53H7Z|M76 10H151V52H76Z|M9 69L47 53H115L151 69V82H9Z",
        "subject": "M116 20a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z|M108 36H145L153 69H101Z|M25 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M18 42H46L53 64H12Z|M63 59L88 62L87 72L61 69Z",
        "line": "M121 20H125M132 20H137M122 30L133 29M110 42L87 59M28 36H34M81 14H145M110 10V52",
        "detail": "M65 63L83 65M13 76H148"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M8 8H152V82H8Z|M18 16H142V75H18Z",
        "subject": "M58 19L104 24L98 71L52 66Z|M17 57L49 43L60 61L40 76H17Z|M116 46L143 57V75H116L98 60Z",
        "line": "M64 29L96 33M63 38L91 41M62 47L75 49M76 53L86 59M85 50L94 53",
        "detail": "M23 64L42 54M118 53L132 63M20 17H140"
      }
    ]
  },
  "scenario_hope_2019": {
    "palette": [
      "#423d46",
      "#91818a",
      "#e0c6af",
      "#2c2833"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 59L160 59V90H0Z",
        "middle": "M8 9H64V49H8Z|M113 10H149V53H113Z|M12 76L45 57H118L151 76V85H12Z",
        "subject": "M23 24a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z|M16 40H50L63 73H7Z|M117 34a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M110 45H139L148 69H104Z",
        "line": "M28 23H32M39 23H44M32 33L42 31M48 48L71 58M120 38H130",
        "detail": "M12 14H60M35 10V49M119 15H144M70 78H95"
      },
      {
        "background": "M0 0H160V90H0Z|M0 59L160 59V90H0Z",
        "middle": "M4 9H54V51H4Z|M108 9H156V52H108Z|M9 77L44 58H116L151 77V85H9Z",
        "subject": "M19 31a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M13 42H40L49 69H6Z|M124 31a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M116 43H148L154 69H109Z|M64 64H74V75H64Z|M86 64H96V75H86Z",
        "line": "M23 35H31M128 35H136M35 48L53 62M119 48L103 62M68 75H80M90 75H102",
        "detail": "M8 14H49M112 14H151M53 80H108"
      },
      {
        "background": "M0 0H160V90H0Z|M0 59L160 59V90H0Z",
        "middle": "M9 9H49V52H9Z|M73 8H151V50H73Z|M7 76L43 56H118L151 76V85H7Z",
        "subject": "M120 20a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z|M111 37H149L157 74H102Z|M22 33a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z|M15 44H43L50 68H8Z",
        "line": "M124 20H129M137 20H142M128 31L140 33M111 45L87 57M34 45L61 60M82 13H145",
        "detail": "M13 14H45M102 9V50M54 79H105"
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
      "#29283d",
      "#76798d",
      "#e2bf9a",
      "#222136"
    ],
    "frames": [
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M12 10H148V77H12Z|M20 65H140V70H20Z|M108 15H137V52H108Z",
        "subject": "M40 24L67 17L76 47L49 53Z|M81 27a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M79 37L94 37L103 63H75Z",
        "line": "M83 40L65 36M95 41L106 52M81 64L75 80M97 64L102 80M48 30L64 25M50 37L69 33",
        "detail": "M18 74H142M115 22H131M115 30H131"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M6 12H154V78H6Z|M99 8H142V76H99Z|M104 14H137V70H104Z",
        "subject": "M36 27a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M31 38H52L59 68H24Z|M111 29a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z|M108 37H126L131 66H103Z|M70 50L90 45L92 66L72 70Z",
        "line": "M35 43L61 51M50 42L66 40M110 42L93 53M43 69V83M117 67V83M71 52L89 49",
        "detail": "M8 81H152M139 25V62M18 12V70"
      },
      {
        "background": "M0 0H160V90H0Z|M0 0H160V90H0Z",
        "middle": "M8 10H152L138 78H22Z|M38 16H122V59H38Z|M0 80H160V90H0Z",
        "subject": "M75 22a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M73 33H90L101 65H60Z|M14 74a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z|M127 74a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z",
        "line": "M74 35L44 23M90 35L117 19M74 65L65 79M87 65L99 79M37 11L20 69M123 11L140 69",
        "detail": "M42 60H118M54 10L66 28M110 10L98 28"
      }
    ]
  }
};
export function getNorwegianStoryboardArt(id:string):StoryboardArt|undefined {
 return Object.hasOwn(NORWEGIAN_STORYBOARD_ART,id)?NORWEGIAN_STORYBOARD_ART[id]:undefined;
}
