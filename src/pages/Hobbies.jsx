import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import HobbyFormDialog from "@/components/hobbies/HobbyFormDialog";
import HobbyCard from "@/components/hobbies/HobbyCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Palette } from "lucide-react";

export default function Hobbies() {
  const [hobbies, setHobbies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    const [h, p] = await Promise.all([base44.entities.Hobby.list("-created_date"), base44.entities.Project.list()]);
    setHobbies(h);
    setProjects(p);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const projectCount = (hobbyId) => projects.filter((p) => p.hobby_id === hobbyId).length;

  const handleSave = async (data) => {
    if (editing) await base44.entities.Hobby.update(editing.id, data);
    else await base44.entities.Hobby.create(data);
    setFormOpen(false);
    setEditing(null);
    toast({ title: "Hobby saved" });
    load();
  };

  const handleDelete = async () => {
    await base44.entities.Hobby.delete(deleteTarget.id);
    setDeleteTarget(null);
    toast({ title: "Hobby removed" });
    load();
  };

  return (
    <div>
      <PageHeader
        title="Hobby Tracker"
        subtitle="Same girl. More hobbies. A happier me."
        action={
          <Button onClick={() => { setEditing(null); setFormOpen(true); }} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">
            <Plus className="w-4 h-4 mr-1.5" /> Add Hobby
          </Button>
        }
      />
      {!loading && hobbies.length === 0 && (
        <EmptyState
          icon={Palette}
          title="No hobbies yet"
          description="Add the hobbies you're trying, loving, or dreaming about — everything starts here."
          action={<Button onClick={() => setFormOpen(true)} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">Add your first hobby</Button>}
        />
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hobbies.map((h) => (
          <HobbyCard
            key={h.id}
            hobby={h}
            projectCount={projectCount(h.id)}
            onEdit={(hh) => { setEditing(hh); setFormOpen(true); }}
            onDelete={setDeleteTarget}
          />
        ))}
      </div>
      <HobbyFormDialog open={formOpen} onClose={() => { setFormOpen(false); setEditing(null); }} onSave={handleSave} hobby={editing} />
      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} title="Delete this hobby?" description="This won't delete related projects, but the hobby link will be removed." />
    </div>
  );
}