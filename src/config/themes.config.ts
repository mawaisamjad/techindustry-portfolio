export type ThemeId =
  | "midnight"
  | "light"
  | "ocean"
  | "emerald"
  | "sunset"
  | "violet"
  | "arctic";

export type ThemeConfig = {
  id: ThemeId;
  label: string;
  description: string;
  swatch: string;
  isLight: boolean;
};

export const themes: ThemeConfig[] = [
  {
    id: "midnight",
    label: "Midnight",
    description: "Dark navy with cyan accent",
    swatch: "#06b6d4",
    isLight: false,
  },
  {
    id: "light",
    label: "Light",
    description: "Clean white with slate text",
    swatch: "#f8fafc",
    isLight: true,
  },
  {
    id: "ocean",
    label: "Ocean",
    description: "Deep blue with sky accent",
    swatch: "#0ea5e9",
    isLight: false,
  },
  {
    id: "emerald",
    label: "Emerald",
    description: "Dark green with emerald accent",
    swatch: "#10b981",
    isLight: false,
  },
  {
    id: "sunset",
    label: "Sunset",
    description: "Warm dark with amber accent",
    swatch: "#f59e0b",
    isLight: false,
  },
  {
    id: "violet",
    label: "Violet",
    description: "Dark purple with violet accent",
    swatch: "#8b5cf6",
    isLight: false,
  },
  {
    id: "arctic",
    label: "Arctic",
    description: "Soft ice-blue light theme",
    swatch: "#e0f2fe",
    isLight: true,
  },
];

export const themeIds = themes.map((t) => t.id);
