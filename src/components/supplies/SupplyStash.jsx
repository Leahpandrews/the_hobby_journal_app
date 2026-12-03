import React from "react";
import CategorySection from "./CategorySection";
import { SUPPLY_CATEGORIES, categoryFor } from "./supplyCategories";

export default function SupplyStash({ supplies, onToggle, onDelete, onQuickAdd }) {
  const owned = supplies.filter((s) => s.status === "Have It").length;
  const needed = supplies.length - owned;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5 mb-6">
        <span className="px-3 py-1.5 rounded-full bg-journal-sage/20 text-sm text-journal-charcoal">
          {owned} {owned === 1 ? "supply" : "supplies"} in my stash
        </span>
        <span className="px-3 py-1.5 rounded-full bg-journal-ochre/25 text-sm text-journal-charcoal">
          {needed} still to buy
        </span>
        <span className="font-hand text-lg text-muted-foreground">what you already have, all in one place</span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {SUPPLY_CATEGORIES.map((category) => (
          <CategorySection
            key={category.name}
            category={category}
            supplies={supplies.filter((s) => categoryFor(s.category).name === category.name)}
            onToggle={onToggle}
            onDelete={onDelete}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>
    </div>
  );
}