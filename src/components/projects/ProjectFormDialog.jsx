import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROJECT_STATUSES, PRIORITIES } from "@/lib/journalHelpers";

const EMPTY = { name: "", cover_image: "", hobby_id: "", description: "", status: "Idea", priority: "Medium", start_date: "", target_finish_date: "", tags: "" };

export default function ProjectFormDialog({ open, onClose, onSave, project, hobbies }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (project) setForm({ ...EMPTY, ...project, tags: (project.tags || []).join(", ") });
    else setForm(EMPTY);
  }, [project, open]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    onSave({ ...form, tags });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{project ? "Edit Project" : "Start a Project"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Project name" required value={form.name} onChange={(e) => set("name")(e.target.value)} />
          <Textarea placeholder="What am I making?" value={form.description} onChange={(e) => set("description")(e.target.value)} />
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
          <Select value={form.status} onValueChange={set("status")}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {PROJECT_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground">Start date</label>
              <Input type="date" value={form.start_date} onChange={(e) => set("start_date")(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Target finish</label>
              <Input type="date" value={form.target_finish_date} onChange={(e) => set("target_finish_date")(e.target.value)} />
            </div>
          </div>
          <Input placeholder="Cover image URL" value={form.cover_image} onChange={(e) => set("cover_image")(e.target.value)} />
          <Input placeholder="Tags, comma separated" value={form.tags} onChange={(e) => set("tags")(e.target.value)} />
          <Button type="submit" className="w-full bg-journal-sage hover:bg-journal-herb text-white rounded-full">
            Save Project
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}