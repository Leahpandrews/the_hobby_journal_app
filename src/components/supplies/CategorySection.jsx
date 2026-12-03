import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import SupplyRow from "./SupplyRow";

export default function CategorySection({ category, supplies, onToggle, onDelete, onQuickAdd }) {
  const [val, setVal] = useState("");
  const Icon = category.icon;
  const needed = supplies.filter((s) => s.status === "Need to Buy").length;

  const add = () => {
    if (!val.trim()) return;
    onQuickAdd(val.trim(), category.name);
    setVal("");
  };

  return (
    <section className="paper-card p-5 flex flex-col">
      <div className="flex items-center gap-2.5 mb-1">
        <span className={`w-8 h-8 rounded-full flex items-center justify-center ${category.tint}`}>
          <Icon className={`w-4 h-4 ${category.text}`} />
        </span>
        <h3 className="font-heading text-lg text-journal-charcoal flex-1">{category.name}</h3>
        <span className="text-xs text-muted-foreground">{supplies.length}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-3 min-h-[16px]">
        {supplies.length === 0 ? "" : needed > 0 ? `${needed} still to buy` : "All checked off"}
      </p>
      <div className="flex-1 space-y-0.5 mb-3">
        {supplies.length === 0 && <p className="text-sm italic text-muted-foreground py-2">Nothing here yet.</p>}
        {supplies.map((s) => (
          <SupplyRow key={s.id} supply={s} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          placeholder="Add supply..."
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          className="h-8 text-sm"
        />
        <button
          type="button"
          onClick={add}
          aria-label={`Add to ${category.name}`}
          className="shrink-0 w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-journal-sage hover:border-journal-sage transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}