import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import IdeaFormDialog from "@/components/ideas/IdeaFormDialog";
import IdeaCard from "@/components/ideas/IdeaCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Lightbulb } from "lucide-react";
import { IDEA_STATUSES } from "@/lib/journalHelpers";

export default function Ideas() {
  const [ideas, setIdeas] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [filter, setFilter] = useState("All");
  const { toast } = useToast();
  const navigate = useNavigate();

  const load = async () => {
    const [i, h] = await Promise.all([base44.entities.Idea.list("-date_saved"), base44.entities.Hobby.list()]);
    setIdeas(i);
    setHobbies(h);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const hobbyName = (id) => hobbies.find((h) => h.id === id)?.name;

  const handleSave = async (data) => {
    if (editingIdea) await base44.entities.Idea.update(editingIdea.id, data);
    else await base44.entities.Idea.create(data);
    setFormOpen(false);
    setEditingIdea(null);
    toast({ title: "Idea saved" });
    load();
  };

  const handleDelete = async () => {
    await base44.entities.Idea.delete(deleteTarget.id);
    setDeleteTarget(null);
    toast({ title: "Idea removed" });
    load();
  };

  const handleConvert = async (idea) => {
    const project = await base44.entities.Project.create({
      name: idea.title,
      description: idea.description,
      hobby_id: idea.hobby_id,
      cover_image: idea.inspiration_image,
      inspiration_links: idea.link ? [idea.link] : [],
      tags: idea.tags,
      status: "Planning",
      priority: idea.priority,
    });
    await base44.entities.Idea.update(idea.id, { status: "Converted to Project", converted_project_id: project.id });
    toast({ title: "Idea converted to project!" });
    navigate(`/projects/${project.id}`);
  };

  const filtered = filter === "All" ? ideas : ideas.filter((i) => i.status === filter);

  return (
    <div>
      <PageHeader
        title="Idea Inbox"
        subtitle="Big ideas start here."
        action={
          <Button onClick={() => { setEditingIdea(null); setFormOpen(true); }} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">
            <Plus className="w-4 h-4 mr-1.5" /> Add Idea
          </Button>
        }
      />
      <div className="flex gap-2 mb-6 flex-wrap">
        {["All", ...IDEA_STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === s ? "bg-journal-sage text-white border-journal-sage" : "border-border text-muted-foreground hover:border-journal-sage"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {!loading && filtered.length === 0 && (
        <EmptyState
          icon={Lightbulb}
          title="No ideas yet"
          description="Jot down that spark of inspiration before it slips away — you can flesh it out later."
          action={<Button onClick={() => setFormOpen(true)} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">Add your first idea</Button>}
        />
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((idea) => (
          <IdeaCard
            key={idea.id}
            idea={idea}
            hobbyName={hobbyName(idea.hobby_id)}
            onEdit={(i) => { setEditingIdea(i); setFormOpen(true); }}
            onDelete={setDeleteTarget}
            onConvert={handleConvert}
          />
        ))}
      </div>

      <IdeaFormDialog open={formOpen} onClose={() => { setFormOpen(false); setEditingIdea(null); }} onSave={handleSave} idea={editingIdea} hobbies={hobbies} />
      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} title="Delete this idea?" description="This idea will be gone for good." />
    </div>
  );
}