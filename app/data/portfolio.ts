import { textContent } from "../constants";

export interface AssignmentItem {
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
  /** Optional YouTube video ID to embed full-width on the assignment page */
  youtubeId?: string;
  /** Relative bar heights (0.15 to 1) for the audio-style waveform */
  waveform: number[];
  /** Number of leading bars highlighted in orange when active */
  activeBarCount: number;
}

export const ASSIGNMENTS: AssignmentItem[] = [
  {
    id: "youtube-video",
    number: "00",
    title: textContent.video.title,
    category: textContent.video.category,
    year: textContent.video.year,
    color: "#2B2927",
    cardBg: "#1F1D1B",
    accentColor: "#E85322",
    youtubeId: textContent.video.youtubeId,
    summary: textContent.video.summary,
    deliverablesText: textContent.video.deliverablesText,
    deliverables: ["Video Presentation", "Exposition", "Notes"],
    waveform: [
      0.4, 0.6, 0.5, 0.75, 0.85, 0.65, 0.45, 0.7, 0.9, 0.55, 0.4, 0.6, 0.5,
      0.35, 0.65, 0.8, 0.55, 0.4, 0.6, 0.75, 0.5, 0.35, 0.55, 0.7, 0.85, 0.6,
      0.45, 0.6, 0.5, 0.35, 0.65, 0.55, 0.4, 0.7, 0.5, 0.35, 0.55, 0.45, 0.6,
      0.4, 0.3, 0.25,
    ],
    activeBarCount: 11,
  },
  {
    id: "after-hours",
    number: "01",
    title: textContent.assignment1.title,
    category: textContent.assignment1.category,
    year: textContent.assignment1.year,
    color: "#6B2D1B",
    cardBg: "#4E1E11",
    accentColor: "#E87344",
    summary: textContent.assignment1.summary,
    deliverablesText: textContent.assignment1.deliverablesText,
    deliverables: ["Harmonic Series", "Visualization", "Derivations", "TypeScript"],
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
    title: textContent.assignment2.title,
    category: textContent.assignment2.category,
    year: textContent.assignment2.year,
    color: "#1B433B",
    cardBg: "#13302A",
    accentColor: "#63B89E",
    summary: textContent.assignment2.summary,
    deliverablesText: textContent.assignment2.deliverablesText,
    deliverables: ["Stochastic Matrix", "Monte Carlo", "Spectral Gap", "Python"],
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
    title: textContent.assignment3.title,
    category: textContent.assignment3.category,
    year: textContent.assignment3.year,
    color: "#2D264B",
    cardBg: "#211B38",
    accentColor: "#A596E8",
    summary: textContent.assignment3.summary,
    deliverablesText: textContent.assignment3.deliverablesText,
    deliverables: ["SVD", "Spectral Theorem", "Interactive Plot", "Linear Maps"],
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
    title: textContent.assignment4.title,
    category: textContent.assignment4.category,
    year: textContent.assignment4.year,
    color: "#4A4331",
    cardBg: "#363123",
    accentColor: "#D4BD8A",
    summary: textContent.assignment4.summary,
    deliverablesText: textContent.assignment4.deliverablesText,
    deliverables: ["Segmented Sieve", "Asymptotics", "Benchmarks", "Exposition"],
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
    title: textContent.assignment5.title,
    category: textContent.assignment5.category,
    year: textContent.assignment5.year,
    color: "#25323D",
    cardBg: "#1A242D",
    accentColor: "#7EB2D9",
    summary: textContent.assignment5.summary,
    deliverablesText: textContent.assignment5.deliverablesText,
    deliverables: ["RK4 Solver", "Phase Plane", "Stability", "Dynamical Systems"],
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
    title: textContent.assignment6.title,
    category: textContent.assignment6.category,
    year: textContent.assignment6.year,
    color: "#4F212B",
    cardBg: "#39171E",
    accentColor: "#DF7F95",
    summary: textContent.assignment6.summary,
    deliverablesText: textContent.assignment6.deliverablesText,
    deliverables: ["Real Analysis", "Topology", "LaTeX", "Problem Sets"],
    waveform: [
      0.35, 0.45, 0.7, 0.6, 0.9, 0.5, 0.75, 0.85, 0.55, 0.4, 0.65, 0.45, 0.3,
      0.55, 0.75, 0.5, 0.65, 0.8, 0.45, 0.35, 0.6, 0.5, 0.7, 0.85, 0.55, 0.4,
      0.65, 0.5, 0.35, 0.55, 0.75, 0.6, 0.45, 0.65, 0.4, 0.3, 0.5, 0.6, 0.45,
      0.35, 0.25, 0.2,
    ],
    activeBarCount: 10,
  },
  {
    id: "complex-analysis",
    number: "07",
    title: textContent.assignment7.title,
    category: textContent.assignment7.category,
    year: textContent.assignment7.year,
    color: "#3B2E2A",
    cardBg: "#281F1C",
    accentColor: "#D99B78",
    summary: textContent.assignment7.summary,
    deliverablesText: textContent.assignment7.deliverablesText,
    deliverables: ["Conformal Maps", "Contour Integrals", "Residue Calculus"],
    waveform: [
      0.35, 0.55, 0.45, 0.7, 0.85, 0.6, 0.4, 0.75, 0.9, 0.5, 0.35, 0.6, 0.45,
      0.3, 0.65, 0.8, 0.5, 0.35, 0.6, 0.75, 0.45, 0.3, 0.55, 0.7, 0.85, 0.55,
      0.4, 0.6, 0.45, 0.35, 0.65, 0.5, 0.4, 0.7, 0.5, 0.3, 0.55, 0.45, 0.6,
      0.4, 0.3, 0.2,
    ],
    activeBarCount: 12,
  },
];

/** Dropdown menu items for the Assignments navigation button (1 video + 7 assignments) */
export const ASSIGNMENT_DROPDOWN_ITEMS = ASSIGNMENTS;
