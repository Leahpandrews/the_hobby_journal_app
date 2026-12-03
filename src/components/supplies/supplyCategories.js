import { Wrench, Paintbrush, Shirt, Scissors, BookOpen, Package } from "lucide-react";

export const SUPPLY_CATEGORIES = [
  { name: "Tools", icon: Wrench, tint: "bg-journal-sage/20", text: "text-journal-herb" },
  { name: "Paint & Art Supplies", icon: Paintbrush, tint: "bg-journal-blush/30", text: "text-journal-terracotta" },
  { name: "Fabric & Yarn", icon: Shirt, tint: "bg-journal-blue/25", text: "text-journal-charcoal" },
  { name: "Paper & Craft Supplies", icon: Scissors, tint: "bg-journal-ochre/25", text: "text-journal-charcoal" },
  { name: "Patterns & Books", icon: BookOpen, tint: "bg-journal-herb/15", text: "text-journal-herb" },
  { name: "Miscellaneous", icon: Package, tint: "bg-muted", text: "text-muted-foreground" },
];

export const SUPPLY_STATUSES = ["Have It", "Need to Buy"];

export function categoryFor(name) {
  return SUPPLY_CATEGORIES.find((c) => c.name === name) || SUPPLY_CATEGORIES[5];
}