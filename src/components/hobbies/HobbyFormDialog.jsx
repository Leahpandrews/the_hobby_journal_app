import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HOBBY_STATUSES } from "@/lib/journalHelpers";

const EMPTY = { name: "", cover_photo: "", status: "Want to Try", why_tried: "", startup_cost: "", ongoing_spending: "", difficulty_rating: 3, fun_rating: 3, notes: "", verdict: "" };

export default function HobbyFormDialog({ open, onClose, onSave, hobby }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (hobby) setForm({ ...EMPTY, ...hobby });
    else setForm(EMPTY);
  }, [hobby, open]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      startup_cost: Number(form.startup_cost) || 0,
      ongoing_spending: Number(form.ongoing_spending) || 0,
      difficulty_rating: Number(form.difficulty_rating) || 0,
      fun_rating: Number(form.fun_rating) || 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{hobby ? "Edit Hobby" : "New Hobby"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Hobby name" required value={form.name} onChange={(e) => set("name")(e.target.value)} />
          <Input placeholder="Cover photo URL" value={form.cover_photo} onChange={(e) => set("cover_photo")(e.target.value)} />
          <Select value={form.status} onValueChange={set("status")}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {HOBBY_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Textarea placeholder="Why did I try this?" value={form.why_tried} onChange={(e) => set("why_tried")(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input type="number" placeholder="Startup cost ($)" value={form.startup_cost} onChange={(e) => set("startup_cost")(e.target.value)} />
            <Input type="number" placeholder="Ongoing spending ($/mo)" value={form.ongoing_spending} onChange={(e) => set("ongoing_spending")(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground">Difficulty (1-5)</label>
              <Input type="number" min="1" max="5" value={form.difficulty_rating} onChange={(e) => set("difficulty_rating")(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Fun (1-5)</label>
              <Input type="number" min="1" max="5" value={form.fun_rating} onChange={(e) => set("fun_rating")(e.target.value)} />
            </div>
          </div>
          <Textarea placeholder="Notes" value={form.notes} onChange={(e) => set("notes")(e.target.value)} />
          <Input placeholder="Verdict" value={form.verdict} onChange={(e) => set("verdict")(e.target.value)} />
          <Button type="submit" className="w-full bg-journal-sage hover:bg-journal-herb text-white rounded-full">
            Save Hobby
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}