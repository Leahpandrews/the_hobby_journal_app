import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2 } from "lucide-react";

export default function SupplyRow({ supply, onToggle, onDelete }) {
  const owned = supply.status === "Have It";
  return (
    <div className="flex items-start gap-2.5 py-1.5 group">
      <Checkbox checked={owned} onCheckedChange={() => onToggle(supply)} className="mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-snug ${owned ? "text-muted-foreground" : "text-journal-charcoal font-medium"}`}>
          {supply.name}
          {supply.quantity && <span className="font-normal text-muted-foreground"> · {supply.quantity}</span>}
        </p>
        {supply.notes && <p className="text-xs text-muted-foreground">{supply.notes}</p>}
      </div>
      <button
        onClick={() => onDelete(supply)}
        aria-label={`Remove ${supply.name}`}
        className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity text-muted-foreground hover:text-destructive mt-0.5"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}