export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  color: string;
  cardBg: string;
  accentColor: string;
  summary: string;
  deliverablesText: string;
  deliverables: string[];
  /** Optional YouTube video ID to embed full-width on the project page */
  youtubeId?: string;
  /** Relative bar heights (0.15 to 1) for the audio-style waveform */
  waveform: number[];
  /** Number of leading bars highlighted in orange when active */
  activeBarCount: number;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "after-hours",
    number: "01",
    title: "After Hours",
    category: "Visual identity",
    year: "2026",
    color: "#6B2D1B",
    cardBg: "#4E1E11",
    accentColor: "#E87344",
    summary:
      "A graphic identity for a late-night listening series. The system uses a high-contrast palette and circular forms borrowed from record grooves.",
    deliverablesText:
      "A poster system, social templates, and a visual toolkit that keeps the series recognizable from one lineup to the next.",
    deliverables: ["Brand Identity", "Print & Menus", "Custom Wordmark", "Signage"],
    waveform: [
      0.35, 0.55, 0.4, 0.75, 0.9, 0.6, 0.95, 0.7, 0.45, 0.8, 0.5, 0.3, 0.65,
      0.4, 0.25, 0.5, 0.7, 0.45, 0.3, 0.6, 0.85, 0.55, 0.4, 0.75, 0.9, 0.65,
      0.45, 0.3, 0.55, 0.7, 0.5, 0.35, 0.6, 0.8, 0.45, 0.3, 0.5, 0.65, 0.4,
      0.25, 0.45, 0.3,
    ],
    activeBarCount: 11,
  },
  {
    id: "common-ground",
    number: "02",
    title: "Common Ground",
    category: "Digital product",
    year: "2026",
    color: "#1B433B",
    cardBg: "#13302A",
    accentColor: "#63B89E",
    summary:
      "End-to-end product design and modular component library for a neighborhood civic-planning platform connecting residents with local studios.",
    deliverablesText:
      "Responsive web application, interactive map workflows, and a documented token-based design system built for civic accessibility.",
    deliverables: ["Product Design", "Design System", "Interactive Prototype", "Web App"],
    waveform: [
      0.25, 0.4, 0.65, 0.5, 0.8, 0.9, 0.55, 0.7, 0.85, 0.6, 0.4, 0.75, 0.5,
      0.35, 0.6, 0.45, 0.7, 0.9, 0.65, 0.4, 0.55, 0.75, 0.5, 0.3, 0.6, 0.85,
      0.7, 0.45, 0.35, 0.55, 0.75, 0.6, 0.4, 0.65, 0.5, 0.3, 0.55, 0.45, 0.7,
      0.4, 0.3, 0.2,
    ],
    activeBarCount: 13,
  },
  {
    id: "soft-signal",
    number: "03",
    title: "Soft Signal",
    category: "Motion design",
    year: "2025",
    color: "#2D264B",
    cardBg: "#211B38",
    accentColor: "#A596E8",
    summary:
      "Kinetic broadcast package and generative audio-reactive title sequences for an independent electronic music festival.",
    deliverablesText:
      "Stage LED motion loops, artist intro bumpers, and real-time shader presets synchronized to live modular synth sets.",
    deliverables: ["Motion System", "Title Sequence", "Stage Visuals", "Social Kit"],
    waveform: [
      0.4, 0.6, 0.75, 0.5, 0.85, 0.65, 0.95, 0.8, 0.55, 0.7, 0.45, 0.3, 0.5,
      0.65, 0.4, 0.75, 0.6, 0.35, 0.55, 0.8, 0.5, 0.45, 0.7, 0.9, 0.6, 0.4,
      0.65, 0.5, 0.35, 0.6, 0.75, 0.55, 0.4, 0.7, 0.85, 0.5, 0.35, 0.55, 0.45,
      0.3, 0.4, 0.25,
    ],
    activeBarCount: 11,
  },
  {
    id: "field-notes",
    number: "04",
    title: "Field Notes",
    category: "Editorial design",
    year: "2025",
    color: "#4A4331",
    cardBg: "#363123",
    accentColor: "#D4BD8A",
    summary:
      "A 160-page monograph and companion digital archive documenting architectural acoustics across twelve public spaces.",
    deliverablesText:
      "Swiss-grid editorial layout, custom acoustic diagramming, and an archival reading index paired with field recordings.",
    deliverables: ["Book Design", "Art Direction", "Digital Archive", "Typography"],
    waveform: [
      0.3, 0.5, 0.65, 0.8, 0.45, 0.9, 0.7, 0.55, 0.4, 0.75, 0.5, 0.35, 0.6,
      0.45, 0.7, 0.85, 0.5, 0.35, 0.6, 0.45, 0.7, 0.55, 0.3, 0.5, 0.75, 0.65,
      0.4, 0.6, 0.85, 0.5, 0.35, 0.55, 0.7, 0.45, 0.3, 0.6, 0.5, 0.4, 0.65,
      0.45, 0.3, 0.25,
    ],
    activeBarCount: 10,
  },
  {
    id: "night-shift",
    number: "05",
    title: "Night Shift",
    category: "Brand system",
    year: "2025",
    color: "#25323D",
    cardBg: "#1A242D",
    accentColor: "#7EB2D9",
    summary:
      "Flexible packaging, web storefront, and visual language for a late-night specialty coffee roaster in Brooklyn.",
    deliverablesText:
      "Color-coded roast sleeves, typographic label hierarchy, and a streamlined subscription storefront.",
    deliverables: ["Packaging", "Brand Guidelines", "E-Commerce", "Art Direction"],
    waveform: [
      0.45, 0.65, 0.5, 0.85, 0.7, 0.4, 0.75, 0.9, 0.6, 0.45, 0.55, 0.35, 0.65,
      0.8, 0.5, 0.4, 0.6, 0.75, 0.55, 0.3, 0.5, 0.7, 0.85, 0.6, 0.45, 0.65,
      0.5, 0.35, 0.6, 0.75, 0.55, 0.4, 0.5, 0.7, 0.45, 0.3, 0.55, 0.4, 0.6,
      0.35, 0.25, 0.2,
    ],
    activeBarCount: 12,
  },
  {
    id: "quiet-form",
    number: "06",
    title: "Quiet Form",
    category: "Interactive audio",
    year: "2024",
    color: "#4F212B",
    cardBg: "#39171E",
    accentColor: "#DF7F95",
    summary:
      "Browser-based spatial sound instrument and minimalist interface created in collaboration with ambient composer Hana Sato.",
    deliverablesText:
      "Tactile Web Audio synthesizer controls, harmonic visualizer, and spatial preset library.",
    deliverables: ["Creative Direction", "UI/UX Design", "Web Audio UI", "Motion"],
    waveform: [
      0.35, 0.45, 0.7, 0.6, 0.9, 0.5, 0.75, 0.85, 0.55, 0.4, 0.65, 0.45, 0.3,
      0.55, 0.75, 0.5, 0.65, 0.8, 0.45, 0.35, 0.6, 0.5, 0.7, 0.85, 0.55, 0.4,
      0.65, 0.5, 0.35, 0.55, 0.75, 0.6, 0.45, 0.65, 0.4, 0.3, 0.5, 0.6, 0.45,
      0.35, 0.25, 0.2,
    ],
    activeBarCount: 10,
  },
  {
    id: "youtube-video",
    number: "07",
    title: "YouTube video",
    category: "Motion & video",
    year: "2026",
    color: "#2B2927",
    cardBg: "#1F1D1B",
    accentColor: "#E85322",
    youtubeId: "x8b5ZPdh81E",
    summary:
      "Featured video showcase highlighting motion studies, visual direction, and audio-reactive pacing.",
    deliverablesText:
      "Full-width YouTube presentation paired with editorial framing and archive navigation.",
    deliverables: ["Video Direction", "Motion Edit", "Sound Design"],
    waveform: [
      0.4, 0.6, 0.5, 0.75, 0.85, 0.65, 0.45, 0.7, 0.9, 0.55, 0.4, 0.6, 0.5,
      0.35, 0.65, 0.8, 0.55, 0.4, 0.6, 0.75, 0.5, 0.35, 0.55, 0.7, 0.85, 0.6,
      0.45, 0.6, 0.5, 0.35, 0.65, 0.55, 0.4, 0.7, 0.5, 0.35, 0.55, 0.45, 0.6,
      0.4, 0.3, 0.25,
    ],
    activeBarCount: 11,
  },
];

/** Dropdown menu items for the Projects navigation button (all 7 projects) */
export const PROJECT_DROPDOWN_ITEMS = PROJECTS;
