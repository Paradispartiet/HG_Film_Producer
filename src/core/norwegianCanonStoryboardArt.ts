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
  }
};
export function getNorwegianStoryboardArt(id:string):StoryboardArt|undefined {
 return Object.hasOwn(NORWEGIAN_STORYBOARD_ART,id)?NORWEGIAN_STORYBOARD_ART[id]:undefined;
}
