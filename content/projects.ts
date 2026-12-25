// All site content lives here. Edit text, reorder images, or add a project.
// Each project's `rows` are the image rows on its page; the first row is the lead image.

export type Img = { src: string; width: number; height: number; alt: string };
export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  kind: "studio" | "practice";
  meta: [string, string][];
  text: string[];
  /** Image used in grids */
  cover: string;
  /** Images shown under the project on the works page */
  thumbs: string[];
  rows: Img[][];
  /** Show captions under the first row too (off by default) */
  leadCaptions?: boolean;
};

export const slides: Img[] = [
  {"src": "/images/home/01.jpg", "width": 2199, "height": 1172, "alt": "Archipelagic Paradoxes"},
  {"src": "/images/home/02.jpg", "width": 2199, "height": 936, "alt": "Timeless Convergence"},
  {"src": "/images/home/03.jpg", "width": 2199, "height": 1146, "alt": "Urban Commons"},
  {"src": "/images/home/04.jpg", "width": 2199, "height": 936, "alt": "The Agora"},
  {"src": "/images/archipelagic-paradoxes/23.jpg", "width": 3840, "height": 2160, "alt": "Archipelagic Paradoxes, the port"},
  {"src": "/images/charged-interstitials/01.jpg", "width": 1701, "height": 885, "alt": "Charged Interstitials"},
  {"src": "/images/swarm-mobility/09.jpg", "width": 1890, "height": 2198, "alt": "Swarm Mobility"},
];

export const projects: Project[] = [
  {
    slug: "charged-interstitials",
    title: "Charged Interstitials",
    subtitle: "Aggregative re-adaptation of urban towers",
    kind: "studio",
    meta: [
      ["Project type", "Competition / Tower"],
      ["Location", "Vancouver, Canada"],
      ["Team", "Co-founder of an architecture group from AA Diploma 6"],
    ],
    text: [
      "This project proposes a radical readaptation of Vancouver’s Bentall Towers, treating them as critical “urban monstrous objects” that expose systemic problems within the downtown high-rise ecosystem. It confronts hostile pedestrian ground conditions and the obsolescence of office space through a Ground Pod connecting streets.",
      "The intervention extends upward into open circulation, reworking typical office layouts into diverse programmatic spaces and layered envelope systems that support an adaptable, connected urban future.",
      "The groundscape is occupied by pod-like structures. Starting as extensions of the demolished floors, they are more modular and gradually deform. At the lower levels they host pedestrian-friendly programmes such as parks and retail; at the mid-levels they act as link bridges and observation balconies; at the top level they become part of the office floors.",
    ],
    cover: "/images/charged-interstitials/01.jpg",
    thumbs: ["/images/charged-interstitials/02.jpg", "/images/charged-interstitials/06.jpg", "/images/charged-interstitials/03.jpg", "/images/charged-interstitials/19.jpg", "/images/charged-interstitials/05.jpg", "/images/charged-interstitials/17.jpg"],
    rows: [
      [
        {"src": "/images/charged-interstitials/01.jpg", "width": 1701, "height": 885, "alt": "Interior of the reworked office floors"},
      ],
      [
        {"src": "/images/charged-interstitials/02.jpg", "width": 1801, "height": 2198, "alt": "Ground pods at street level"},
        {"src": "/images/charged-interstitials/03.jpg", "width": 1801, "height": 2198, "alt": "Open circulation between floors"},
      ],
      [
        {"src": "/images/charged-interstitials/04.jpg", "width": 2600, "height": 1838, "alt": "The Bentall Towers: a reading of the site"},
      ],
      [
        {"src": "/images/charged-interstitials/05.jpg", "width": 1700, "height": 1229, "alt": "Ground pods and plaza"},
        {"src": "/images/charged-interstitials/06.jpg", "width": 1701, "height": 1525, "alt": "Floorplate axonometric"},
      ],
      [
        {"src": "/images/charged-interstitials/07.jpg", "width": 2600, "height": 1838, "alt": "Exploded tower section, with site and floorplate adaptation stages"},
      ],
      [
        {"src": "/images/charged-interstitials/08.jpg", "width": 1527, "height": 1514, "alt": "1. Removal of existing facade"},
        {"src": "/images/charged-interstitials/09.jpg", "width": 1527, "height": 1514, "alt": "2. Keeping the old grid layout and lift core"},
        {"src": "/images/charged-interstitials/10.jpg", "width": 1527, "height": 1514, "alt": "3. Additional floorplate extension"},
      ],
      [
        {"src": "/images/charged-interstitials/11.jpg", "width": 1527, "height": 1514, "alt": "4. Fit facade, shading fins and pods"},
        {"src": "/images/charged-interstitials/12.jpg", "width": 1527, "height": 1514, "alt": "5. Creation of pods for public access"},
        {"src": "/images/charged-interstitials/13.jpg", "width": 1527, "height": 1514, "alt": "6. Smaller pods for refinement"},
      ],
      [
        {"src": "/images/charged-interstitials/14.jpg", "width": 1527, "height": 1514, "alt": "Floorplates 1. Partial demolition of floorplates"},
        {"src": "/images/charged-interstitials/15.jpg", "width": 1527, "height": 1514, "alt": "Floorplates 2. Outward expansion of floor"},
        {"src": "/images/charged-interstitials/16.jpg", "width": 1527, "height": 1251, "alt": "Floorplates 3. Installation of partitions and facade"},
      ],
      [
        {"src": "/images/charged-interstitials/17.jpg", "width": 1310, "height": 1290, "alt": "Ground pods: programmatic configuration"},
        {"src": "/images/charged-interstitials/18.jpg", "width": 1701, "height": 1157, "alt": "Ground pod aggregation"},
      ],
      [
        {"src": "/images/charged-interstitials/19.jpg", "width": 1701, "height": 1505, "alt": "Perspective section"},
        {"src": "/images/charged-interstitials/20.jpg", "width": 1370, "height": 1250, "alt": "Envelope build-up"},
      ],
      [
        {"src": "/images/charged-interstitials/21.jpg", "width": 1518, "height": 1685, "alt": "Park"},
        {"src": "/images/charged-interstitials/22.jpg", "width": 1518, "height": 1685, "alt": "Lettable shops"},
        {"src": "/images/charged-interstitials/23.jpg", "width": 1518, "height": 1685, "alt": "Breakout, nature"},
        {"src": "/images/charged-interstitials/24.jpg", "width": 1518, "height": 1685, "alt": "Open office"},
      ],
    ],
  },
  {
    slug: "swarm-mobility",
    title: "Swarm Mobility",
    subtitle: "Routing interface and reprogramming transit spaces",
    kind: "studio",
    meta: [
      ["Project type", "Infrastructure / AA fifth year, Diploma 6"],
      ["Location", "E39 Highway, Norway"],
    ],
    text: [
      "This project critiques the contemporary logic of the bypass within the Norwegian E39 megaproject, reframing the highway not as a fixed transport corridor but as a negotiated territorial interface. While the E39 aims to create a continuous high-speed route along Norway’s west coast, it risks erasing the slow, experiential pilgrimage through fjords and mountains, replacing diverse modes of movement with a singular logic of optimisation.",
      "The proposal explores the tension between speed and local agency by leveraging the swarm intelligence of autonomous vehicles. Rather than enforcing a single optimised route, the project introduces an elastic, on-demand system where users actively participate in route selection. Infrastructure becomes adaptive, responding to temporal events, environmental conditions, and programmatic attractors.",
      "The counter-proposal to the original submerged floating tunnel is a diverged route with stratified tunnels, catering to different programmatic needs along the journey.",
    ],
    cover: "/images/swarm-mobility/09.jpg",
    thumbs: ["/images/swarm-mobility/04.jpg", "/images/swarm-mobility/01.jpg", "/images/swarm-mobility/05.jpg", "/images/swarm-mobility/11.jpg", "/images/swarm-mobility/10.jpg", "/images/swarm-mobility/12.jpg"],
    rows: [
      [
        {"src": "/images/swarm-mobility/09.jpg", "width": 1890, "height": 2198, "alt": "Three transit territories"},
      ],
      [
        {"src": "/images/swarm-mobility/01.jpg", "width": 1701, "height": 1268, "alt": "Counter design of the submerged floating tunnel"},
      ],
      [
        {"src": "/images/swarm-mobility/02.jpg", "width": 2201, "height": 1193, "alt": "Swarm intelligence vehicles and data-driven urban dial"},
      ],
      [
        {"src": "/images/swarm-mobility/03.jpg", "width": 1701, "height": 801, "alt": "Lidar-scanned transit space, Bergen"},
        {"src": "/images/swarm-mobility/04.jpg", "width": 1701, "height": 801, "alt": "Edge-computed mountain detours"},
        {"src": "/images/swarm-mobility/05.jpg", "width": 1701, "height": 801, "alt": "Data-driven urban dials"},
      ],
      [
        {"src": "/images/swarm-mobility/06.jpg", "width": 2203, "height": 1084, "alt": "Agencies and situations for rerouting"},
      ],
      [
        {"src": "/images/swarm-mobility/07.jpg", "width": 1202, "height": 1700, "alt": "Work city: diffuse route"},
        {"src": "/images/swarm-mobility/08.jpg", "width": 1202, "height": 1700, "alt": "Fun city: no-return route"},
      ],
      [
        {"src": "/images/swarm-mobility/10.jpg", "width": 2201, "height": 1193, "alt": "V2X communication and edge computing servers"},
      ],
      [
        {"src": "/images/swarm-mobility/11.jpg", "width": 1701, "height": 1203, "alt": "Route of efficiency"},
        {"src": "/images/swarm-mobility/12.jpg", "width": 1701, "height": 1203, "alt": "Route of scenic underwater programmes"},
      ],
      [
        {"src": "/images/swarm-mobility/13.jpg", "width": 2200, "height": 619, "alt": "Long section of the submerged floating tunnel"},
      ],
    ],
  },
  {
    slug: "archipelagic-paradoxes",
    title: "Archipelagic Paradoxes",
    subtitle: "Speculative designs of the armature, aperture and apparatus",
    kind: "studio",
    meta: [
      ["Project type", "Speculative design / AA Diploma 22"],
      ["Location", "Azores Archipelago, Portugal"],
    ],
    text: [
      "A caravan is designed to be an occupational apparatus that intrudes into the paradoxical landscape of the Azores archipelago. It unfolds to further occupy the external environment by capturing with its apertures. The staircase, on the contrary, is designed for long-term occupation and support for the growth of a tree.",
      "A port, or a table, is designed to encapsulate the cyclical consumption in nature. It remembers the history of whales being hunted by Azorean sailors.",
      "Seasonal feasts happen on the flensing platform in Porto Pim. Now it is a place of ritual, part table and part jetty, to watch the whales live. People bring their own desires around the table. Discarded bones are constantly flushed back into the sea.",
    ],
    cover: "/images/archipelagic-paradoxes/23.jpg",
    thumbs: ["/images/archipelagic-paradoxes/09.jpg", "/images/archipelagic-paradoxes/01.jpg", "/images/archipelagic-paradoxes/08.jpg", "/images/archipelagic-paradoxes/05.jpg", "/images/archipelagic-paradoxes/12.jpg", "/images/archipelagic-paradoxes/19.jpg"],
    rows: [
      [
        {"src": "/images/archipelagic-paradoxes/23.jpg", "width": 3840, "height": 2160, "alt": "The port, part table and part jetty"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/01.jpg", "width": 2199, "height": 1172, "alt": "The caravan at dusk"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/02.jpg", "width": 1701, "height": 733, "alt": "Caravan plan"},
        {"src": "/images/archipelagic-paradoxes/03.jpg", "width": 1701, "height": 733, "alt": "Caravan section"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/04.jpg", "width": 1700, "height": 980, "alt": "Staircase"},
        {"src": "/images/archipelagic-paradoxes/05.jpg", "width": 1700, "height": 981, "alt": "Staircase in snow"},
        {"src": "/images/archipelagic-paradoxes/06.jpg", "width": 1700, "height": 980, "alt": "Moveable apparatus"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/07.jpg", "width": 2198, "height": 827, "alt": "Three armatures"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/08.jpg", "width": 800, "height": 1699, "alt": "Oxtail and armature of display. Cows are “schooled” in Terceira island for their milk and meat."},
        {"src": "/images/archipelagic-paradoxes/09.jpg", "width": 800, "height": 1699, "alt": "Lamb shank and moveable armature. Sheep are herded in São Miguel island for their wool, meat and milk."},
        {"src": "/images/archipelagic-paradoxes/10.jpg", "width": 800, "height": 1699, "alt": "Duck wings and table. Ducks are farmed on Pico island for their eggs, meat and fur."},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/11.jpg", "width": 1700, "height": 1202, "alt": "Occupational map of Terceira"},
        {"src": "/images/archipelagic-paradoxes/12.jpg", "width": 1700, "height": 1202, "alt": "Occupational map of São Miguel"},
        {"src": "/images/archipelagic-paradoxes/13.jpg", "width": 1700, "height": 1202, "alt": "Occupational map of Pico"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/15.jpg", "width": 1701, "height": 957, "alt": "Film still"},
        {"src": "/images/archipelagic-paradoxes/16.jpg", "width": 1701, "height": 957, "alt": "Film still"},
        {"src": "/images/archipelagic-paradoxes/17.jpg", "width": 1701, "height": 957, "alt": "Film still"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/18.jpg", "width": 1701, "height": 957, "alt": "Film still"},
        {"src": "/images/archipelagic-paradoxes/19.jpg", "width": 1701, "height": 957, "alt": "Film still"},
        {"src": "/images/archipelagic-paradoxes/20.jpg", "width": 1701, "height": 957, "alt": "Film still"},
      ],
      [
        {"src": "/images/archipelagic-paradoxes/21.jpg", "width": 1700, "height": 1202, "alt": "Plan of the proposed port"},
        {"src": "/images/archipelagic-paradoxes/22.jpg", "width": 1701, "height": 578, "alt": "Section of the proposed port"},
      ],
    ],
  },
  {
    slug: "timeless-convergence",
    title: "Timeless Convergence",
    subtitle: "Underbridge sustainable city",
    kind: "studio",
    meta: [
      ["Project type", "Competition / Housing"],
      ["Location", "Tsing Ma Bridge, Hong Kong"],
    ],
    text: [
      "Timeless Convergence proposes a bamboo megastructure beneath Hong Kong’s Tsing Ma Bridge, extending the self-contained community traditions of Danjia fishing villages while celebrating bamboo craftsmanship. Hong Kong is the last megacity to use bamboo scaffolding for skyscraper construction, with highly skilled bamboo scaffolders.",
      "The design incorporates a lightweight bamboo grid, allowing light to permeate the space. Inspired by traditional fishing houses, the city is raised from the sea and supported by vertical bamboo lattices, suspended from the bridge above. It is self-contained, with various modules and programmes arranged around a major ramp, functioning as the “high street.”",
      "The exterior is wrapped in silken fabric, a reference to the protective layers used in urban construction to prevent debris from falling. Here it serves as a permeable membrane, both a protective skin and an aesthetic element.",
    ],
    cover: "/images/timeless-convergence/01.jpg",
    thumbs: ["/images/timeless-convergence/04.jpg", "/images/timeless-convergence/02.jpg", "/images/timeless-convergence/05.jpg", "/images/timeless-convergence/08.jpg", "/images/timeless-convergence/10.jpg", "/images/timeless-convergence/03.jpg"],
    rows: [
      [
        {"src": "/images/timeless-convergence/01.jpg", "width": 2199, "height": 936, "alt": "The city beneath the bridge"},
      ],
      [
        {"src": "/images/timeless-convergence/02.jpg", "width": 2029, "height": 2198, "alt": "The ramp as high street"},
        {"src": "/images/timeless-convergence/03.jpg", "width": 1664, "height": 1701, "alt": "Local specialties production: salt fish and shrimp paste"},
      ],
      [
        {"src": "/images/timeless-convergence/04.jpg", "width": 1701, "height": 801, "alt": "Local specialties production"},
        {"src": "/images/timeless-convergence/05.jpg", "width": 1701, "height": 801, "alt": "Communal living"},
        {"src": "/images/timeless-convergence/06.jpg", "width": 1701, "height": 801, "alt": "Communal living and fish market"},
      ],
      [
        {"src": "/images/timeless-convergence/07.jpg", "width": 2199, "height": 304, "alt": "Long section"},
      ],
      [
        {"src": "/images/timeless-convergence/08.jpg", "width": 1557, "height": 1701, "alt": "Communal living and fish market"},
        {"src": "/images/timeless-convergence/09.jpg", "width": 1699, "height": 1217, "alt": "Local specialties production: saltpan collection"},
      ],
      [
        {"src": "/images/timeless-convergence/10.jpg", "width": 2204, "height": 1192, "alt": "Modular units in the bamboo megastructure"},
      ],
      [
        {"src": "/images/timeless-convergence/11.jpg", "width": 853, "height": 1699, "alt": "Housing unit, ground floor"},
        {"src": "/images/timeless-convergence/12.jpg", "width": 853, "height": 1699, "alt": "Housing unit, first floor"},
      ],
    ],
  },
  {
    slug: "urban-commons",
    title: "Urban Commons",
    subtitle: "Belfastian city centre",
    kind: "studio",
    meta: [
      ["Project type", "Cultural / Public space"],
      ["Location", "Belfast, Northern Ireland"],
      ["School", "Queen’s University Belfast, third year"],
    ],
    text: [
      "City centres near the riverside allow possibilities for various activities and tourism. Yet Belfast, with its history of shipbuilding, was polluted by lead and toxic minerals. Over time the river has been purified and can serve its citizens again.",
      "The project calls for citizens of Belfast to gather around, forming a new “urban common” that truly reflects the culture, the location of the city and its users. The three distinct buildings serve three purposes and hold three references to Belfast’s existing urban commons. Their facades shape a hidden fourth building: the urban commons, the true design of this proposal.",
    ],
    cover: "/images/urban-commons/01.jpg",
    thumbs: ["/images/urban-commons/03.jpg", "/images/urban-commons/08.jpg", "/images/urban-commons/05.jpg", "/images/urban-commons/07.jpg", "/images/urban-commons/09.jpg", "/images/urban-commons/11.jpg"],
    rows: [
      [
        {"src": "/images/urban-commons/01.jpg", "width": 2199, "height": 1146, "alt": "Three facades around one commons"},
      ],
      [
        {"src": "/images/urban-commons/02.jpg", "width": 2199, "height": 936, "alt": "Sectional perspective"},
      ],
      [
        {"src": "/images/urban-commons/03.jpg", "width": 1096, "height": 1701, "alt": "Study model"},
        {"src": "/images/urban-commons/04.jpg", "width": 1701, "height": 1268, "alt": "Spirit of Belfast, axonometric"},
        {"src": "/images/urban-commons/05.jpg", "width": 1096, "height": 1701, "alt": "Study model"},
      ],
      [
        {"src": "/images/urban-commons/06.jpg", "width": 1701, "height": 868, "alt": "Sectional model of the Spirit of Belfast square"},
        {"src": "/images/urban-commons/07.jpg", "width": 1701, "height": 868, "alt": "Section of the Spirit of Belfast square"},
      ],
      [
        {"src": "/images/urban-commons/08.jpg", "width": 975, "height": 1702, "alt": "Brick facade"},
        {"src": "/images/urban-commons/09.jpg", "width": 1007, "height": 1702, "alt": "Metal facade"},
        {"src": "/images/urban-commons/10.jpg", "width": 1135, "height": 1699, "alt": "Limestone facade"},
      ],
      [
        {"src": "/images/urban-commons/11.jpg", "width": 1490, "height": 1702, "alt": "Brick detail"},
        {"src": "/images/urban-commons/12.jpg", "width": 1490, "height": 1702, "alt": "Metal detail"},
        {"src": "/images/urban-commons/13.jpg", "width": 1490, "height": 1702, "alt": "Limestone detail"},
      ],
      [
        {"src": "/images/urban-commons/14.jpg", "width": 2201, "height": 739, "alt": "Section through the facades"},
      ],
      [
        {"src": "/images/urban-commons/15.jpg", "width": 2201, "height": 1591, "alt": "Daylight study with summer and winter sun angles"},
        {"src": "/images/urban-commons/16.jpg", "width": 1536, "height": 2198, "alt": "Exploded axonometric"},
      ],
    ],
  },
  {
    slug: "the-agora",
    title: "The Agora",
    subtitle: "Student union of broadcasting",
    kind: "studio",
    meta: [
      ["Project type", "Adaptive reuse / Education"],
      ["Location", "Belfast, Northern Ireland"],
      ["Award", "Nominated for the RSUA Bronze Medal"],
    ],
    text: [
      "The project proposes an adaptive reuse scheme repurposing the Belfast Telegraph Building into a collaborative student union. “Agora” and “Stoa” are the public and private discussion areas in the ancient Greek and Roman history of public squares.",
      "The free-formed floorplates allow users to hear and be inspired by discussions happening on every level. The “stoa” rooms cling onto the facades to maximise sunlight. As users circulate to the top of the building, their initial thoughts are reinforced by the discussions in the vertical “Agora”, then broadcast throughout the country, as the Telegraph building had done in the past.",
    ],
    cover: "/images/the-agora/01.jpg",
    thumbs: ["/images/the-agora/02.jpg", "/images/the-agora/12.jpg", "/images/the-agora/03.jpg", "/images/the-agora/05.jpg", "/images/the-agora/09.jpg", "/images/the-agora/06.jpg"],
    rows: [
      [
        {"src": "/images/the-agora/01.jpg", "width": 2199, "height": 936, "alt": "Inside the vertical agora"},
      ],
      [
        {"src": "/images/the-agora/02.jpg", "width": 1536, "height": 2198, "alt": "1:100 structural model"},
        {"src": "/images/the-agora/03.jpg", "width": 1666, "height": 1699, "alt": "Structural grid"},
      ],
      [
        {"src": "/images/the-agora/04.jpg", "width": 2199, "height": 804, "alt": "Sectional perspective"},
      ],
      [
        {"src": "/images/the-agora/05.jpg", "width": 1701, "height": 868, "alt": "South section, scale 1:100"},
        {"src": "/images/the-agora/06.jpg", "width": 1701, "height": 868, "alt": "East section, scale 1:100"},
        {"src": "/images/the-agora/07.jpg", "width": 1701, "height": 868, "alt": "South elevation, scale 1:100"},
      ],
      [
        {"src": "/images/the-agora/08.jpg", "width": 2198, "height": 774, "alt": "Stoa boxes slotted into the facade"},
      ],
      [
        {"src": "/images/the-agora/09.jpg", "width": 1700, "height": 1667, "alt": "Structural model with facade"},
        {"src": "/images/the-agora/10.jpg", "width": 1700, "height": 1667, "alt": "Structural model with facade"},
      ],
      [
        {"src": "/images/the-agora/11.jpg", "width": 1701, "height": 868, "alt": "Idea: signal-blocking envelope"},
        {"src": "/images/the-agora/12.jpg", "width": 1494, "height": 1699, "alt": "Signal-transparent materials"},
        {"src": "/images/the-agora/13.jpg", "width": 1487, "height": 1699, "alt": "Understanding the signal tower"},
      ],
      [
        {"src": "/images/the-agora/14.jpg", "width": 1580, "height": 2203, "alt": "Exploded axonometric"},
        {"src": "/images/the-agora/15.jpg", "width": 1580, "height": 2203, "alt": "Construction section"},
      ],
    ],
  },
  {
    slug: "metropolitan-university",
    title: "Metropolitan University",
    subtitle: "Education / Tower",
    kind: "practice",
    leadCaptions: true,
    meta: [
      ["Practice", "AECOM, facade engineering"],
      ["Year", "2025"],
      ["Location", "Hong Kong SAR, China"],
    ],
    text: [
      "A new high-rise campus building for Metropolitan University of Hong Kong. My responsibility includes drawing embeds on plans and sectional details, investigating the interface between glass wall and curtain wall, and proposing building maintenance strategies.",
      "Because the glass wall and curtain wall are different systems, the design proposes two 3 mm movement gaskets between the extruded aluminium mullions, one at the inner layer and one at the outer layer, with insulation in between.",
    ],
    cover: "/images/metropolitan-university/01.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/metropolitan-university/01.jpg", "width": 1852, "height": 2197, "alt": "Campus tower"},
        {"src": "/images/metropolitan-university/02.jpg", "width": 1514, "height": 2079, "alt": "Facade model with maintenance cradle"},
      ],
      [
        {"src": "/images/metropolitan-university/03.jpg", "width": 1701, "height": 1076, "alt": "Glass wall and curtain wall"},
        {"src": "/images/metropolitan-university/04.jpg", "width": 1701, "height": 882, "alt": "Sectional details"},
      ],
      [
        {"src": "/images/metropolitan-university/05.jpg", "width": 1701, "height": 1268, "alt": "Interface in plan"},
        {"src": "/images/metropolitan-university/06.jpg", "width": 1702, "height": 1296, "alt": "Sectional detail"},
        {"src": "/images/metropolitan-university/07.jpg", "width": 1701, "height": 1277, "alt": "Interface build-up"},
      ],
      [
        {"src": "/images/metropolitan-university/08.jpg", "width": 1538, "height": 1699, "alt": "Building maintenance unit coverage"},
        {"src": "/images/metropolitan-university/09.jpg", "width": 1700, "height": 1109, "alt": "Proposed cradle system with monorail"},
        {"src": "/images/metropolitan-university/10.jpg", "width": 1700, "height": 1109, "alt": "Proposed cradle system with monorail"},
      ],
    ],
  },
  {
    slug: "patek-philippe-boutique",
    title: "Patek Philippe Boutique",
    subtitle: "Retail / Luxury",
    kind: "practice",
    meta: [
      ["Practice", "AECOM, facade engineering"],
      ["Year", "2025"],
      ["Location", "Hong Kong SAR, China"],
    ],
    text: [
      "My responsibility includes preparing a Rhino model of the design, then converting a panel into Revit or extracting its vector lines, so that structural engineers can calculate the load in Autodesk Robot Structural Analysis and set the thickness of metal panel needed to prevent bending.",
      "My team spotted the difficulty of cleaning the facade panel, so we proposed the current design, a facade that can be opened up. It improves maintenance access and provides a more structurally efficient and cost-effective solution for the project.",
    ],
    cover: "/images/patek-philippe-boutique/02.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/patek-philippe-boutique/01.jpg", "width": 1701, "height": 1268, "alt": "Shopfront"},
      ],
      [
        {"src": "/images/patek-philippe-boutique/02.jpg", "width": 1852, "height": 2197, "alt": "Entrance"},
        {"src": "/images/patek-philippe-boutique/03.jpg", "width": 800, "height": 1699, "alt": "Kirigami facade panel"},
      ],
      [
        {"src": "/images/patek-philippe-boutique/04.jpg", "width": 1700, "height": 1192, "alt": "Surface curvature analysis"},
        {"src": "/images/patek-philippe-boutique/05.jpg", "width": 1700, "height": 971, "alt": "Repeating panel unit"},
      ],
    ],
  },
  {
    slug: "kellett-bay-south",
    title: "Kellett Bay South",
    subtitle: "Residential / Community",
    kind: "practice",
    leadCaptions: true,
    meta: [
      ["Practice", "AECOM, BIM and structural engineering"],
      ["Year", "2025"],
      ["Location", "Hong Kong SAR, China"],
    ],
    text: [
      "Public housing. My responsibility includes extracting floorplates from the Revit model, colour-coding and converting drawings from Revit to AutoCAD, and preparing teaching material on this workflow for structural engineers.",
    ],
    cover: "/images/kellett-bay-south/01.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/kellett-bay-south/01.jpg", "width": 1852, "height": 2200, "alt": "Public housing towers"},
        {"src": "/images/kellett-bay-south/02.jpg", "width": 1701, "height": 1268, "alt": "Floorplates extracted from the Revit model"},
      ],
    ],
  },
  {
    slug: "salamander-quay-west",
    title: "Salamander Quay West",
    subtitle: "Residential / Reuse",
    kind: "practice",
    meta: [
      ["Practice", "TDO Architecture"],
      ["Year", "2022–2023"],
      ["Location", "London, United Kingdom"],
    ],
    text: [
      "My responsibilities include preparing two adaptive reuse options and two new-build options proposed in the Emerging Design Access Statement for the pre-planning application (RIBA stages 0–2).",
      "The document includes the site’s current and historic research, four sets of floor plans with fitted furnishing, estimated capacity of each proposal, and external and internal floor areas before and after, paired with stylised drawings in AutoCAD and VRay renderings.",
    ],
    cover: "/images/salamander-quay-west/02.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/salamander-quay-west/01.jpg", "width": 1701, "height": 1269, "alt": "Aerial view"},
      ],
      [
        {"src": "/images/salamander-quay-west/02.jpg", "width": 1852, "height": 2197, "alt": "Proposed canal view"},
        {"src": "/images/salamander-quay-west/03.jpg", "width": 1700, "height": 1667, "alt": "Massing axonometric"},
      ],
      [
        {"src": "/images/salamander-quay-west/04.jpg", "width": 1701, "height": 1339, "alt": "Option 1A"},
        {"src": "/images/salamander-quay-west/05.jpg", "width": 1699, "height": 1332, "alt": "Option 1B"},
        {"src": "/images/salamander-quay-west/06.jpg", "width": 1699, "height": 1337, "alt": "Option 2A"},
        {"src": "/images/salamander-quay-west/07.jpg", "width": 1699, "height": 1331, "alt": "Option 2B"},
      ],
      [
        {"src": "/images/salamander-quay-west/08.jpg", "width": 1699, "height": 1361, "alt": "Option 1A, first floor plan"},
        {"src": "/images/salamander-quay-west/09.jpg", "width": 1699, "height": 1361, "alt": "Option 2A, typical floor plan (1–3/F)"},
        {"src": "/images/salamander-quay-west/10.jpg", "width": 1699, "height": 1361, "alt": "Option 2B, typical floor plan (1–3/F)"},
      ],
    ],
  },
  {
    slug: "amr-offices",
    title: "AMR Offices",
    subtitle: "Office / Interiors",
    kind: "practice",
    meta: [
      ["Practice", "TDO Architecture"],
      ["Year", "2022–2023"],
      ["Location", "London, United Kingdom"],
    ],
    text: [
      "An office renovation. My responsibilities include site surveying, client meetings and preparing design documents for the clients. For both the old context and new proposal, I drew a detailed set of floor plans in AutoCAD, modelled in SketchUp and created VRay renderings.",
    ],
    cover: "/images/amr-offices/03.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/amr-offices/01.jpg", "width": 1701, "height": 801, "alt": "Street elevation"},
      ],
      [
        {"src": "/images/amr-offices/02.jpg", "width": 1700, "height": 1667, "alt": "Floor study"},
        {"src": "/images/amr-offices/03.jpg", "width": 1700, "height": 1667, "alt": "Floor study"},
        {"src": "/images/amr-offices/04.jpg", "width": 1700, "height": 1667, "alt": "Floor study"},
      ],
      [
        {"src": "/images/amr-offices/05.jpg", "width": 920, "height": 2197, "alt": "Exploded axonometric"},
        {"src": "/images/amr-offices/06.jpg", "width": 932, "height": 2197, "alt": "Exploded axonometric"},
      ],
    ],
  },
  {
    slug: "harling-house",
    title: "Harling House",
    subtitle: "Renovation",
    kind: "practice",
    leadCaptions: true,
    meta: [
      ["Practice", "TDO Architecture"],
      ["Location", "London, United Kingdom"],
    ],
    text: [
      "Harling House is a renovation project in the centre of Southwark, London. A Sainsbury’s warehouse back in the 60s, the building has a rich history.",
      "The proposal removes existing glazing, installs Juliette balconies, renovates the lift core and builds an additional floor with a rooftop pavilion, developed around feedback from urban planners.",
    ],
    cover: "/images/harling-house/05.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/harling-house/01.jpg", "width": 1701, "height": 1701, "alt": "1. Existing building"},
        {"src": "/images/harling-house/02.jpg", "width": 1701, "height": 1701, "alt": "2. Remove existing glazing"},
        {"src": "/images/harling-house/03.jpg", "width": 1701, "height": 1701, "alt": "3. Install Juliette balconies"},
      ],
      [
        {"src": "/images/harling-house/04.jpg", "width": 1701, "height": 1701, "alt": "4. Renovate lift core"},
        {"src": "/images/harling-house/05.jpg", "width": 1701, "height": 1701, "alt": "5. Build additional floor"},
        {"src": "/images/harling-house/06.jpg", "width": 1701, "height": 1701, "alt": "6. Rooftop pavilion"},
      ],
    ],
  },
  {
    slug: "ulster-folk-museum",
    title: "Ulster Folk Museum",
    subtitle: "Mixed use / Heritage",
    kind: "practice",
    meta: [
      ["Practice", "Todd Architects"],
      ["Year", "2021"],
      ["Location", "Belfast, United Kingdom"],
    ],
    text: [
      "A competition proposal. My responsibilities include preparing a site plan and model with stylised vegetation and context massings in AutoCAD and SketchUp for the team. I also delivered the site research to the team and participated in client meetings.",
    ],
    cover: "/images/ulster-folk-museum/01.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/ulster-folk-museum/01.jpg", "width": 2199, "height": 685, "alt": "Proposal"},
      ],
      [
        {"src": "/images/ulster-folk-museum/02.jpg", "width": 1701, "height": 1335, "alt": "Site axonometric"},
        {"src": "/images/ulster-folk-museum/03.jpg", "width": 1700, "height": 1541, "alt": "Site plan"},
        {"src": "/images/ulster-folk-museum/04.jpg", "width": 1404, "height": 1700, "alt": "Site layers"},
      ],
      [
        {"src": "/images/ulster-folk-museum/05.jpg", "width": 1700, "height": 833, "alt": "Courtyard"},
        {"src": "/images/ulster-folk-museum/06.jpg", "width": 1700, "height": 580, "alt": "Approach"},
      ],
    ],
  },
  {
    slug: "kings-hall-complex",
    title: "King’s Hall Complex",
    subtitle: "Mixed use / Heritage",
    kind: "practice",
    meta: [
      ["Practice", "Todd Architects"],
      ["Year", "2021"],
      ["Location", "Belfast, United Kingdom"],
    ],
    text: [
      "My responsibilities include preparing door schedules of the building proposals and conducting site inspections.",
    ],
    cover: "/images/kings-hall-complex/02.jpg",
    thumbs: [],
    rows: [
      [
        {"src": "/images/kings-hall-complex/01.jpg", "width": 1701, "height": 1268, "alt": "Masterplan"},
      ],
      [
        {"src": "/images/kings-hall-complex/02.jpg", "width": 1852, "height": 2197, "alt": "The King’s Hall"},
        {"src": "/images/kings-hall-complex/03.jpg", "width": 1700, "height": 1667, "alt": "Public square"},
        {"src": "/images/kings-hall-complex/04.jpg", "width": 1700, "height": 1667, "alt": "Street approach"},
      ],
    ],
  },
];

export const studio = projects.filter((p) => p.kind === "studio");
export const practice = projects.filter((p) => p.kind === "practice");

export function findImage(project: Project, src: string): Img {
  const image = project.rows.flat().find((i) => i.src === src);
  if (!image) throw new Error(`${project.slug}: no image ${src}`);
  return image;
}
