import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import ProjectFormDialog from "@/components/projects/ProjectFormDialog";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectBoard from "@/components/projects/ProjectBoard";
import ProjectListRow from "@/components/projects/ProjectListRow";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, FolderHeart, LayoutGrid, List, Columns3 } from "lucide-react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("cards");
  const [statusFilter, setStatusFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const load = async () => {
    const [p, h] = await Promise.all([base44.entities.Project.list("-created_date"), base44.entities.Hobby.list()]);
    setProjects(p);
    setHobbies(h);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const hobbyName = (id) => hobbies.find((h) => h.id === id)?.name;

  const handleSave = async (data) => {
    const created = await base44.entities.Project.create(data);
    setFormOpen(false);
    toast({ title: "Project started!" });
    navigate(`/projects/${created.id}`);
  };

  const statuses = ["All", ...new Set(projects.map((p) => p.status))];
  const filtered = statusFilter === "All" ? projects : projects.filter((p) => p.status === statusFilter);

  const viewButtons = [
    { key: "cards", icon: LayoutGrid },
    { key: "list", icon: List },
    { key: "board", icon: Columns3 },
  ];

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle="Ideas to finished — progress feels good."
        action={
          <Button onClick={() => setFormOpen(true)} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">
            <Plus className="w-4 h-4 mr-1.5" /> Start a Project
          </Button>
        }
      />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex gap-2 flex-wrap">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                statusFilter === s ? "bg-journal-sage text-white border-journal-sage" : "border-border text-muted-foreground hover:border-journal-sage"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-muted rounded-full p-1">
          {viewButtons.map(({ key, icon: Icon }) => (
            <button key={key} onClick={() => setView(key)} className={`p-1.5 rounded-full ${view === key ? "bg-white shadow-sm" : ""}`}>
              <Icon className="w-4 h-4 text-journal-charcoal" />
            </button>
          ))}
        </div>
      </div>

      {!loading && filtered.length === 0 && (
        <EmptyState
          icon={FolderHeart}
          title="No projects yet"
          description="Start a project from scratch, or convert one of your saved ideas."
          action={<Button onClick={() => setFormOpen(true)} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">Start your first project</Button>}
        />
      )}

      {view === "cards" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} hobbyName={hobbyName(p.hobby_id)} />)}
        </div>
      )}
      {view === "list" && (
        <div className="space-y-2">
          {filtered.map((p) => <ProjectListRow key={p.id} project={p} hobbyName={hobbyName(p.hobby_id)} />)}
        </div>
      )}
      {view === "board" && <ProjectBoard projects={filtered} hobbyName={hobbyName} />}

      <ProjectFormDialog open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} project={null} hobbies={hobbies} />
    </div>
  );
}