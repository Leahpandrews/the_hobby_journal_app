export const PAPER_TYPES = ["Blank", "Lined", "Dotted", "Grid"];

export const PAPER_CLASS = {
  Blank: "",
  Lined: "paper-lined",
  Dotted: "paper-dotted",
  Grid: "paper-grid",
};

export const INK_COLORS = [
  { name: "Charcoal", value: "#3a322b" },
  { name: "Sage", value: "#6f7f5c" },
  { name: "Terracotta", value: "#b06a52" },
  { name: "Dusty blue", value: "#6f8ea6" },
  { name: "Ochre", value: "#bd9553" },
];

export const NOTEBOOK_COLORS = [
  { key: "sage", dot: "bg-journal-sage", ring: "ring-journal-sage" },
  { key: "blush", dot: "bg-journal-blush", ring: "ring-journal-blush" },
  { key: "blue", dot: "bg-journal-blue", ring: "ring-journal-blue" },
  { key: "ochre", dot: "bg-journal-ochre", ring: "ring-journal-ochre" },
  { key: "terracotta", dot: "bg-journal-terracotta", ring: "ring-journal-terracotta" },
  { key: "herb", dot: "bg-journal-herb", ring: "ring-journal-herb" },
];

export function notebookColor(key) {
  return NOTEBOOK_COLORS.find((c) => c.key === key) || NOTEBOOK_COLORS[0];
}