import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FINAL_VERDICTS } from "@/lib/journalHelpers";

export default function ProjectOutcomeTab({ project, onUpdate }) {
  return (
    <div className="space-y-6">
      <p className="font-hand text-lg text-journal-sage">What actually happened? The honest truth.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-muted-foreground">Actual finish date</label>
          <Input type="date" value={project.actual_finish_date || ""} onChange={(e) => onUpdate({ actual_finish_date: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">Actual cost</label>
          <Input type="number" value={project.actual_cost || ""} onChange={(e) => onUpdate({ actual_cost: Number(e.target.value) || 0 })} />
        </div>
      </div>
      <div>
        <label className="text-xs text-muted-foreground">What went wrong?</label>
        <Textarea value={project.what_went_wrong || ""} onChange={(e) => onUpdate({ what_went_wrong: e.target.value })} rows={2} />
      </div>
      <div>
        <label className="text-xs text-muted-foreground">What did I change?</label>
        <Textarea value={project.what_changed || ""} onChange={(e) => onUpdate({ what_changed: e.target.value })} rows={2} />
      </div>
      <div>
        <label className="text-xs text-muted-foreground">What worked well?</label>
        <Textarea value={project.what_worked_well || ""} onChange={(e) => onUpdate({ what_worked_well: e.target.value })} rows={2} />
      </div>
      <div>
        <label className="text-xs text-muted-foreground">What did I learn?</label>
        <Textarea value={project.what_learned || ""} onChange={(e) => onUpdate({ what_learned: e.target.value })} rows={2} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-muted-foreground">Would I make it again?</label>
          <Input value={project.would_make_again || ""} onChange={(e) => onUpdate({ would_make_again: e.target.value })} placeholder="Absolutely / Maybe / Never again..." />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">Overall rating (1-5)</label>
          <Input type="number" min="1" max="5" value={project.overall_rating || ""} onChange={(e) => onUpdate({ overall_rating: Number(e.target.value) || 0 })} />
        </div>
      </div>
      <div>
        <label className="text-xs text-muted-foreground">Final verdict</label>
        <Select value={project.final_verdict || ""} onValueChange={(v) => onUpdate({ final_verdict: v })}>
          <SelectTrigger><SelectValue placeholder="Pick a verdict..." /></SelectTrigger>
          <SelectContent>
            {FINAL_VERDICTS.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}