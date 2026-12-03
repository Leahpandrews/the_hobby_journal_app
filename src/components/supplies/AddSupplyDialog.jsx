import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUPPLY_CATEGORIES, SUPPLY_STATUSES } from "./supplyCategories";

const EMPTY = { name: "", category: "Tools", status: "Have It", quantity: "", notes: "", owner: "stash" };

export default function AddSupplyDialog({ open, onClose, onSave, projects, hobbies }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (open) setForm(EMPTY);
  }, [open]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = () => {
    if (!form.name.trim()) return;
    const data = {
      name: form.name.trim(),
      category: form.category,
      status: form.status,
      quantity: form.quantity.trim(),
      notes: form.notes.trim(),
    };
    if (form.owner.startsWith("project:")) data.project_id = form.owner.slice(8);
    if (form.owner.startsWith("hobby:")) data.hobby_id = form.owner.slice(6);
    onSave(data);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Add a supply</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Supply</Label>
            <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Watercolor paper pad" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => set("category", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SUPPLY_CATEGORIES.map((c) => (
                    <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SUPPLY_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Belongs to</Label>
            <Select value={form.owner} onValueChange={(v) => set("owner", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="stash">My stash (no project)</SelectItem>
                {projects.length > 0 && (
                  <SelectGroup>
                    <SelectLabel>Projects</SelectLabel>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={`project:${p.id}`}>{p.name}</SelectItem>
                    ))}
                  </SelectGroup>
                )}
                {hobbies.length > 0 && (
                  <SelectGroup>
                    <SelectLabel>Hobbies</SelectLabel>
                    {hobbies.map((h) => (
                      <SelectItem key={h.id} value={`hobby:${h.id}`}>{h.name}</SelectItem>
                    ))}
                  </SelectGroup>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Quantity</Label>
              <Input value={form.quantity} onChange={(e) => set("quantity", e.target.value)} placeholder="e.g. 3 skeins" />
            </div>
            <div>
              <Label>Notes</Label>
              <Input value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Brand, color..." />
            </div>
          </div>
        </div>

        <DialogFooter className="mt-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={submit} className="bg-journal-sage hover:bg-journal-herb text-white">Add supply</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}