export type SnapTheme = "graphite" | "parchment" | "midnight";

export const THEMES: Array<{ id: SnapTheme; label: string }> = [
  { id: "graphite", label: "Graphite" },
  { id: "parchment", label: "Parchment" },
  { id: "midnight", label: "Midnight" }
];

export const THEME_STYLES: Record<SnapTheme, { bg: string; surface: string; ink: string; gutter: string }> = {
  graphite: {
    bg: "linear-gradient(135deg, #e7e8e8 0%, #cfd2d2 100%)",
    surface: "#1f2529",
    ink: "#eef2f4",
    gutter: "#9da8af"
  },
  parchment: {
    bg: "linear-gradient(135deg, #f8f2e8 0%, #eadfcf 100%)",
    surface: "#2f2822",
    ink: "#fdf8ee",
    gutter: "#d8b98d"
  },
  midnight: {
    bg: "linear-gradient(140deg, #141924 0%, #25324f 100%)",
    surface: "#0f1219",
    ink: "#e7edf7",
    gutter: "#7b8da8"
  }
};
