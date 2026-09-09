import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, X } from "lucide-react";

function TagList({ items, onChange, placeholder }) {
  const [val, setVal] = useState("");
  const add = () => { if (!val.trim()) return; onChange([...(items || []), val.trim()]); setVal(""); };
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {(items || []).map((it, i) => (
          <span key={i} className="flex items-center gap-1 bg-journal-sage/15 text-journal-charcoal text-sm px-2.5 py-1 rounded-full">
            {it}
            <button onClick={() => remove(i)}><X className="w-3 h-3" /></button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <Input placeholder={placeholder} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())} />
        <Button type="button" variant="outline" onClick={add}><Plus className="w-4 h-4" /></Button>
      </div>
    </div>
  );
}

export default function ProjectPlanTab({ project, onUpdate }) {
  const [stepText, setStepText] = useState("");
  const steps = project.steps || [];

  const addStep = () => {
    if (!stepText.trim()) return;
    onUpdate({ steps: [...steps, { text: stepText.trim(), done: false }] });
    setStepText("");
  };
  const toggleStep = (i) => onUpdate({ steps: steps.map((s, idx) => (idx === i ? { ...s, done: !s.done } : s)) });
  const removeStep = (i) => onUpdate({ steps: steps.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <h4 className="font-heading text-lg mb-2">Supplies Already Owned</h4>
          <TagList items={project.materials_owned} onChange={(v) => onUpdate({ materials_owned: v })} placeholder="Add supply..." />
        </div>
        <div>
          <h4 className="font-heading text-lg mb-2">Supplies to Buy</h4>
          <TagList items={project.materials_to_buy} onChange={(v) => onUpdate({ materials_to_buy: v })} placeholder="Add supply..." />
        </div>
      </div>

      <div>
        <h4 className="font-heading text-lg mb-2">Estimated Cost</h4>
        <Input type="number" className="max-w-xs" value={project.estimated_cost || ""} onChange={(e) => onUpdate({ estimated_cost: Number(e.target.value) || 0 })} placeholder="$0.00" />
      </div>

      <div>
        <h4 className="font-heading text-lg mb-3">Steps / Checklist</h4>
        <div className="space-y-2 mb-3">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2 paper-card px-3 py-2">
              <Checkbox checked={s.done} onCheckedChange={() => toggleStep(i)} />
              <span className={`flex-1 text-sm ${s.done ? "line-through text-muted-foreground" : ""}`}>{s.text}</span>
              <button onClick={() => removeStep(i)}><X className="w-4 h-4 text-muted-foreground" /></button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Input placeholder="Add a step or task..." value={stepText} onChange={(e) => setStepText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addStep())} />
          <Button type="button" variant="outline" onClick={addStep}><Plus className="w-4 h-4" /></Button>
        </div>
      </div>

      <div>
        <h4 className="font-heading text-lg mb-2">Additional Notes</h4>
        <Textarea value={project.private_notes || ""} onChange={(e) => onUpdate({ private_notes: e.target.value })} placeholder="Anything else to remember..." rows={3} />
      </div>
    </div>
  );
}