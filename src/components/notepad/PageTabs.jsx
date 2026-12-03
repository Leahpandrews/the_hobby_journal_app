import React from "react";
import { FileText, Plus, X } from "lucide-react";

export default function PageTabs({ pages, activeId, onSelect, onAdd, onDelete }) {
  return (
    <div className="relative z-10 -mb-px flex items-end gap-1.5 overflow-x-auto">
      {pages.map((page) => {
        const active = page.id === activeId;
        return (
          <div
            key={page.id}
            className={`group flex h-10 shrink-0 items-center rounded-t-xl border border-b-0 pl-3 pr-1.5 transition-colors ${
              active
                ? "border-border/70 bg-card text-journal-charcoal"
                : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted"
            }`}
          >
            <button onClick={() => onSelect(page.id)} className="flex max-w-[160px] items-center gap-1.5 text-sm font-medium">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{page.title || "Untitled"}</span>
            </button>
            {pages.length > 1 && (
              <button
                onClick={() => onDelete(page)}
                title="Delete page"
                className="ml-1 rounded-full p-1 opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        );
      })}
      <button
        onClick={onAdd}
        title="Add a page"
        className="flex h-10 w-9 shrink-0 items-center justify-center rounded-t-xl text-journal-sage transition-colors hover:bg-journal-sage/10"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}