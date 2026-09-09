import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IDEA_STATUSES, PRIORITIES } from "@/lib/journalHelpers";

const EMPTY = { title: "", description: "", hobby_id: "", inspiration_image: "", link: "", source: "", priority: "Medium", status: "Someday", tags: "" };

export default function IdeaFormDialog({ open, onClose, onSave, idea, hobbies }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (idea) setForm({ ...EMPTY, ...idea, tags: (idea.tags || []).join(", ") });
    else setForm(EMPTY);
  }, [idea, open]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    onSave({ ...form, tags, date_saved: form.date_saved || new Date().toISOString().slice(0, 10) });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{idea ? "Edit Idea" : "New Idea"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Idea title" required value={form.title} onChange={(e) => set("title")(e.target.value)} />
          <Textarea placeholder="Short description or notes" value={form.description} onChange={(e) => set("description")(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Select value={form.hobby_id} onValueChange={set("hobby_id")}>
              <SelectTrigger><SelectValue placeholder="Hobby / Category" /></SelectTrigger>
              <SelectContent>
                {hobbies.map((h) => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={form.priority} onValueChange={set("priority")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Input placeholder="Website or social-media link" value={form.link} onChange={(e) => set("link")(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="Source (e.g. Pinterest)" value={form.source} onChange={(e) => set("source")(e.target.value)} />
            <Select value={form.status} onValueChange={set("status")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {IDEA_STATUSES.filter((s) => s !== "Converted to Project").map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Input placeholder="Inspiration image URL" value={form.inspiration_image} onChange={(e) => set("inspiration_image")(e.target.value)} />
          <Input placeholder="Tags, comma separated" value={form.tags} onChange={(e) => set("tags")(e.target.value)} />
          <Button type="submit" className="w-full bg-journal-sage hover:bg-journal-herb text-white rounded-full">
            Save Idea
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}