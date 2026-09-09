import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const EMPTY = { date: new Date().toISOString().slice(0, 10), note: "", photos: "", time_spent: "", expense: "", step_completed: "", mood_rating: 3 };

export default function ProgressLogDialog({ open, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      photos: form.photos ? form.photos.split(",").map((p) => p.trim()).filter(Boolean) : [],
      time_spent: Number(form.time_spent) || 0,
      expense: Number(form.expense) || 0,
      mood_rating: Number(form.mood_rating) || 0,
    });
    setForm(EMPTY);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader><DialogTitle className="font-heading text-2xl">Log Progress</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input type="date" value={form.date} onChange={(e) => set("date")(e.target.value)} />
          <Textarea placeholder="What did you work on?" required value={form.note} onChange={(e) => set("note")(e.target.value)} />
          <Input placeholder="Photo URLs, comma separated" value={form.photos} onChange={(e) => set("photos")(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input type="number" placeholder="Time spent (hrs)" value={form.time_spent} onChange={(e) => set("time_spent")(e.target.value)} />
            <Input type="number" placeholder="Expense ($)" value={form.expense} onChange={(e) => set("expense")(e.target.value)} />
          </div>
          <Input placeholder="Step completed" value={form.step_completed} onChange={(e) => set("step_completed")(e.target.value)} />
          <div>
            <label className="text-xs text-muted-foreground">Mood / rating (1-5)</label>
            <Input type="number" min="1" max="5" value={form.mood_rating} onChange={(e) => set("mood_rating")(e.target.value)} />
          </div>
          <Button type="submit" className="w-full bg-journal-sage hover:bg-journal-herb text-white rounded-full">Save Update</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}