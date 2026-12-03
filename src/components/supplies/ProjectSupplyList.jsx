import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Plus, Package } from "lucide-react";
import SupplyRow from "./SupplyRow";
import EmptyState from "@/components/shared/EmptyState";

export default function ProjectSupplyList({ projects, hobbies, supplies, onToggle, onDelete, onAdd }) {
  const projectOptions = projects.map((p) => ({ key: `project:${p.id}`, id: p.id, type: "project", label: p.name, hobby_id: p.hobby_id }));
  const hobbyOptions = hobbies.map((h) => ({ key: `hobby:${h.id}`, id: h.id, type: "hobby", label: h.name }));
  const options = [...projectOptions, ...hobbyOptions];

  const [selectedKey, setSelectedKey] = useState(options[0]?.key || "");
  const [val, setVal] = useState("");

  if (options.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title="No projects or hobbies yet"
        description="Once you add a project or a hobby, its supply checklist lives here."
      />
    );
  }

  const active = options.find((o) => o.key === selectedKey) || options[0];
  const items = supplies.filter((s) =>
    active.type === "project" ? s.project_id === active.id : s.hobby_id === active.id
  );
  const owned = items.filter((s) => s.status === "Have It").length;
  const pct = items.length ? Math.round((owned / items.length) * 100) : 0;
  const hobbyName = active.type === "project" ? hobbies.find((h) => h.id === active.hobby_id)?.name : null;

  const add = () => {
    if (!val.trim()) return;
    onAdd(val.trim(), active.type === "project" ? { project_id: active.id } : { hobby_id: active.id });
    setVal("");
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-5">
        <label className="text-xs uppercase tracking-wide text-muted-foreground">Supply list for</label>
        <Select value={active.key} onValueChange={setSelectedKey}>
          <SelectTrigger className="mt-1.5">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {projectOptions.length > 0 && (
              <SelectGroup>
                <SelectLabel>Projects</SelectLabel>
                {projectOptions.map((o) => (
                  <SelectItem key={o.key} value={o.key}>{o.label}</SelectItem>
                ))}
              </SelectGroup>
            )}
            {hobbyOptions.length > 0 && (
              <SelectGroup>
                <SelectLabel>Hobbies</SelectLabel>
                {hobbyOptions.map((o) => (
                  <SelectItem key={o.key} value={o.key}>{o.label}</SelectItem>
                ))}
              </SelectGroup>
            )}
          </SelectContent>
        </Select>
      </div>

      <div className="paper-card p-5">
        <div className="flex items-end justify-between gap-4 mb-2">
          <div>
            <h3 className="font-heading text-xl text-journal-charcoal">{active.label}</h3>
            <p className="text-sm text-muted-foreground">
              {hobbyName ? `${hobbyName} · ` : ""}
              {items.length === 0 ? "No supplies listed yet" : `${owned} of ${items.length} ready`}
            </p>
          </div>
          <span className="font-hand text-2xl text-journal-sage">{pct}%</span>
        </div>
        <Progress value={pct} className="h-1.5 mb-4" />

        <div className="space-y-0.5 mb-4">
          {items.map((s) => (
            <SupplyRow key={s.id} supply={s} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Add a supply you need..."
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          />
          <button
            type="button"
            onClick={add}
            className="shrink-0 px-3.5 rounded-md bg-journal-sage text-white text-sm font-medium flex items-center gap-1.5 hover:bg-journal-herb transition-colors"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Check an item off when you have it.</p>
      </div>
    </div>
  );
}