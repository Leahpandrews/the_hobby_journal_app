import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NOTEBOOK_COLORS } from "./paperStyles";

export default function NotebookFormDialog({ open, onClose, onSave, notebook, folders, defaultFolder }) {
  const [name, setName] = useState("");
  const [folder, setFolder] = useState("");
  const [color, setColor] = useState("sage");

  useEffect(() => {
    if (!open) return;
    setName(notebook?.name || "");
    setFolder(notebook?.folder || defaultFolder || "Brainstorms");
    setColor(notebook?.color || "sage");
  }, [open, notebook, defaultFolder]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), folder: folder.trim() || "Brainstorms", color });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{notebook ? "Edit Notepad" : "New Notepad"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Notepad name (e.g. Saturday brainstorms)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />

          <div className="space-y-2">
            <Input
              placeholder="Folder (e.g. Brainstorms)"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
            />
            {folders.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {folders.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFolder(f)}
                    className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                      folder === f ? "border-journal-sage bg-journal-sage/15" : "border-border text-muted-foreground hover:border-journal-sage"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wide text-muted-foreground">Spine</span>
            {NOTEBOOK_COLORS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setColor(option.key)}
                className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-card ${option.dot} ${
                  color === option.key ? `ring-2 ${option.ring}` : ""
                }`}
                aria-label={option.key}
              />
            ))}
          </div>

          <Button type="submit" className="w-full rounded-full bg-journal-sage text-white hover:bg-journal-herb">
            {notebook ? "Save changes" : "Create notepad"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}