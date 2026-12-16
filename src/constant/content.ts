export const NAV_ITEMS = [
  { label: "Approach", href: "#systems" },
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
] as const;

export const HERO_CONTENT = {
  brand: "Ghéna",
  cta: "Let's Talk ↗",
  ctaHref: "#contact",
  headline: "Brutalist concrete & flora, shaped for passive climate.",
  subtitle:
    "Raw concrete homes shaped to stay cool naturally—cutting monthly electricity bills through wind and living shade.",
  howItCoolsBtn: "How It Cools ↗",
  image: "/images/hero-sketch-transparent.png",
  imageAlt: "Board-formed raw concrete residence with rooftop flora and deep shading overhangs",
} as const;

export const PHILOSOPHY_CONTENT = {
  quote:
    "“Concrete does not have to seal you inside air-conditioned boxes. Shaped with windcatchers, solar chimneys, and dense flora, architecture becomes a quiet climate engine.”",
  image: "/images/philosophy-courtyard.png",
  imageAlt: "Passive brutalist courtyard residence with natural ventilation and lush greenery",
} as const;

export interface PassiveSystemItem {
  id: string;
  index: string;
  eyebrow: string;
  shortTitle: string;
  title: string;
  metric: string;
  description: string;
  svgPath: string;
}

export const PASSIVE_SYSTEMS_HEADER = {
  title: "Form drawn for airflow, shadow & low operational load.",
} as const;

export const PASSIVE_SYSTEMS: readonly PassiveSystemItem[] = [
  {
    id: "windcatcher",
    index: "01",
    eyebrow: "01 — WINDCATCHER TOWER (MALQAF)",
    shortTitle: "Windcatcher Tower (Malqaf)",
    title: "Windcatcher Tower",
    metric: "−80% fan kWh",
    description:
      "Roof shaft captures cleaner, faster high-altitude winds and channels cool air downward through the stairwell without mechanical fans.",
    svgPath: "/svg/system-01.svg",
  },
  {
    id: "solar-chimney",
    index: "02",
    eyebrow: "02 — SOLAR CHIMNEY STACK",
    shortTitle: "Solar Chimney Stack",
    title: "Solar Chimney Stack",
    metric: "−60% cooling load",
    description:
      "Sun-heated thermal flue creates upward buoyancy, exhausting warm indoor air continuously without mechanical fans.",
    svgPath: "/svg/system-02.svg",
  },
  {
    id: "thermal-mass",
    index: "03",
    eyebrow: "03 — EXPOSED THERMAL MASS",
    shortTitle: "Exposed Thermal Mass",
    title: "Exposed Thermal Mass",
    metric: "Peak load buffer",
    description:
      "High-density raw concrete slabs absorb daytime heat gain and stabilize interior temperatures across afternoon peak tariffs.",
    svgPath: "/svg/system-03.svg",
  },
  {
    id: "night-flush",
    index: "04",
    eyebrow: "04 — NIGHT-FLUSH LOUVERS",
    shortTitle: "Night-Flush Louvers",
    title: "Night-Flush Louvers",
    metric: "Zero morning AC",
    description:
      "Operable night vents sweep cool nocturnal air through concrete soffits, resetting the structure's thermal capacity.",
    svgPath: "/svg/system-04.svg",
  },
  {
    id: "green-facade",
    index: "05",
    eyebrow: "05 — GREEN FACADE & CLERESTORIES",
    shortTitle: "Green Facade & Clerestories",
    title: "Green Facade & Clerestories",
    metric: "−42% solar & light",
    description:
      "Planter overhangs shade glass via evapotranspiration while high clerestories bring balanced daylight deep inside.",
    svgPath: "/svg/system-05.svg",
  },
] as const;

export interface SelectedWorkItem {
  id: string;
  meta: string;
  title: string;
  metric: string;
  image: string;
  imageAlt: string;
  staggered: boolean;
}

export const SELECTED_WORKS_HEADER = {
  titleLeading: "Selected",
  titleAccent: "Works",
  subtitle:
    "From microclimate studies to raw concrete construction, every commission is calibrated to cut operational energy.",
} as const;

export const SELECTED_WORKS: readonly SelectedWorkItem[] = [
  {
    id: "casa-verde",
    meta: "Jakarta · 420 m² · Green Facade",
    title: "Casa Verde Terraces",
    metric: "−64% kWh",
    image: "/images/work-01-casa-verde.png",
    imageAlt: "Casa Verde Terraces passive concrete residence with cantilevered green planters",
    staggered: false,
  },
  {
    id: "pavilion-malqaf",
    meta: "Yogyakarta · 680 m² · Windcatcher",
    title: "Pavilion Malqaf",
    metric: "−72% cooling",
    image: "/images/philosophy-courtyard.png",
    imageAlt: "Pavilion Malqaf passive concrete courtyard with windcatcher tower",
    staggered: true,
  },
  {
    id: "terraced-atelier",
    meta: "Madrid · 540 m² · Night Flush",
    title: "Terraced Concrete Atelier",
    metric: "−58% HVAC",
    image: "/images/work-03-terraced-atelier.png",
    imageAlt: "Terraced Concrete Atelier with exposed thermal mass slabs and deep shading",
    staggered: false,
  },
  {
    id: "canopy-brutalist",
    meta: "Bandung · 390 m² · Solar Chimney",
    title: "Canopy Brutalist House",
    metric: "−51% bill",
    image: "/images/work-04-canopy-brutalist.png",
    imageAlt: "Canopy Brutalist House with raw concrete overhang and solar chimney ventilation",
    staggered: true,
  },
] as const;

export const ABOUT_CONTENT = {
  introLead: "I’m Ghéna,",
  introRoleSans: "Independent",
  introRoleSerif: "Climate Architect.",
  bioHeadline:
    "an architect obsessed with concrete that breathes and lowers monthly living costs.",
  bioBody:
    "I started designing passive brutalist homes after seeing how much electricity modern concrete houses waste just to stay cool. Every project I draw begins on tracing paper with wind direction and sun angles—long before any wall is poured.",
  metaLine: "Jakarta, Indonesia  ·  5+ Years Practice  ·  4 Built Residences",
  portrait: "/images/about-ghena-portrait.png",
  portraitAlt: "Ghéna standing beside architectural drawings in a concrete studio with indoor plants",
  portraitCaption: "Ghéna — Jakarta Studio, 2026",
} as const;

export const FOOTER_CONTENT = {
  eyebrow: "COMMISSION & INQUIRIES · 2026",
  headlineTop: "Have a site in mind?\nLet’s build a concrete home",
  headlineAccent: "that cools itself.",
  availability: "AVAILABLE FOR NEW COMMISSIONS · Q2–Q3 2026",
  email: "hello@ghena.studio",
  brand: "GHÉNA",
  role: "Independent Climate Architect\nJakarta, Indonesia",
  indexLinks: [
    { label: "Selected Works", href: "#works" },
    { label: "5 Passive Systems", href: "#systems" },
    { label: "About Ghéna", href: "#about" },
  ],
  channels: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Are.na", href: "https://are.na" },
  ],
  copyright: "© 2026 Ghéna Studio — Passive Brutalist & Biophilic Architecture",
  image: "/images/footer-pavilion-transparent.png",
  imageAlt: "Brutalist concrete courtyard pavilion with vertical solar chimney and cascading ferns",
} as const;
