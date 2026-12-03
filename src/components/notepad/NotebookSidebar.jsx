import React from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { notebookColor } from "./paperStyles";

export default function NotebookSidebar({
  notebooks,
  pages,
  folders,
  selectedFolder,
  onSelectFolder,
  activeId,
  onSelect,
  onNew,
  onEdit,
  onDelete,
}) {
  const filtered =
    selectedFolder === "All"
      ? notebooks
      : notebooks.filter((n) => ((n.folder || "").trim() || "Unsorted") === selectedFolder);

  const pageCount = (notebookId) => pages.filter((p) => p.notebook_id === notebookId).length;

  return (
    <aside className="paper-card h-fit p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-heading text-lg text-journal-charcoal">Notepads</h2>
        <button
          onClick={onNew}
          title="New notepad"
          className="rounded-full p-1.5 text-journal-sage transition-colors hover:bg-journal-sage/10"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {["All", ...folders].map((f) => (
          <button
            key={f}
            onClick={() => onSelectFolder(f)}
            className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedFolder === f
                ? "border-journal-sage bg-journal-sage text-white"
                : "border-border text-muted-foreground hover:border-journal-sage"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {filtered.map((notebook) => {
          const active = notebook.id === activeId;
          const count = pageCount(notebook.id);
          return (
            <div
              key={notebook.id}
              className={`group flex items-center gap-1 rounded-xl px-2 py-2 transition-colors ${
                active ? "bg-journal-sage/15" : "hover:bg-muted/60"
              }`}
            >
              <button onClick={() => onSelect(notebook.id)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${notebookColor(notebook.color).dot}`} />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-journal-charcoal">{notebook.name}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {notebook.folder || "Unsorted"} · {count} {count === 1 ? "page" : "pages"}
                  </span>
                </span>
              </button>
              <button
                onClick={() => onEdit(notebook)}
                title="Edit notepad"
                className="rounded-full p-1 text-muted-foreground opacity-0 transition-opacity hover:text-journal-charcoal group-hover:opacity-100"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(notebook)}
                title="Delete notepad"
                className="rounded-full p-1 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="px-1 py-3 text-sm text-muted-foreground">No notepads in this folder yet.</p>
        )}
      </div>
    </aside>
  );
}