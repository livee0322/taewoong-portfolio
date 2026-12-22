export type MediaTone = "ink" | "paper" | "sage" | "stone" | "rose" | "sand";

export type ObjectPosition =
  | "top-left" | "top" | "top-right"
  | "left" | "center" | "right"
  | "bottom-left" | "bottom" | "bottom-right";

export type ProjectSection = {
  label: string;
  title: string;
  body: string;
  items?: string[];
};

export type ProjectMedia = {
  /** Local public path, added when the approved final asset is available. */
  src?: string;
  alt: string;
  ratio: "wide" | "portrait" | "square" | "detail";
  tone: MediaTone;
  caption: string;
  /** object-position bias when the frame crops a taller/wider source than its target ratio. Defaults to center. */
  focus?: ObjectPosition;
};

export type Project = {
  id: string;
  slug: string;
  category: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  type: string;
  roles: string[];
  tools: string[];
  summary: string;
  caseStudy?: { role: string; period: string; contribution: string; problem: string; solution: string; result: string };
  thumbnail: ProjectMedia;
  /** Optional representative image for the one-page portfolio, preserving the detail page's own hero. */
  homeThumbnail?: ProjectMedia;
  detailPageUrl: string;
  externalUrl?: string;
  visible: boolean;
  showOnHome: boolean;
  sortOrder: number;
  intro: string;
  sections: ProjectSection[];
  gallery: ProjectMedia[];
};

export type VisualWork = {
  id: string;
  category: string;
  title: string;
  description?: string;
  year?: string;
  context?: string;
  role?: string;
  tone: MediaTone;
  ratio: "wide" | "portrait" | "square" | "detail";
  src: string;
  alt: string;
  /** object-position bias when the frame crops a taller/wider source than its target ratio. Defaults to center. */
  focus?: ObjectPosition;
};

export type CareerEntry = {
  period: string;
  company: string;
  team: string;
  position: string;
  role: string;
  description: string;
  highlights: string[];
};
