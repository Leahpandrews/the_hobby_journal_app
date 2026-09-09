import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/shared/StatusBadge";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import ProjectFormDialog from "@/components/projects/ProjectFormDialog";
import ProjectOverviewTab from "@/components/projects/ProjectOverviewTab";
import ProjectPlanTab from "@/components/projects/ProjectPlanTab";
import ProjectProgressTab from "@/components/projects/ProjectProgressTab";
import ProjectOutcomeTab from "@/components/projects/ProjectOutcomeTab";
import { useToast } from "@/components/ui/use-toast";
import { ChevronLeft, Pencil, Trash2 } from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [project, setProject] = useState(null);
  const [hobbies, setHobbies] = useState([]);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const load = async () => {
    const [p, h] = await Promise.all([base44.entities.Project.get(id), base44.entities.Hobby.list()]);
    setProject(p);
    setHobbies(h);
  };

  useEffect(() => { load(); }, [id]);

  const handleUpdate = async (patch) => {
    setProject((prev) => ({ ...prev, ...patch }));
    await base44.entities.Project.update(id, patch);
  };

  const handleDelete = async () => {
    await base44.entities.Project.delete(id);
    toast({ title: "Project deleted" });
    navigate("/projects");
  };

  if (!project) return <div className="py-16 text-center text-muted-foreground">Loading project...</div>;

  const hobbyName = hobbies.find((h) => h.id === project.hobby_id)?.name;

  return (
    <div>
      <Link to="/projects" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-journal-sage mb-4">
        <ChevronLeft className="w-4 h-4" /> All Projects
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="font-heading text-3xl sm:text-4xl text-journal-charcoal">{project.name}</h1>
            <StatusBadge status={project.status} />
          </div>
          {hobbyName && <p className="text-muted-foreground font-hand text-lg">{hobbyName}</p>}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setEditOpen(true)} className="rounded-full">
            <Pencil className="w-4 h-4 mr-1.5" /> Edit
          </Button>
          <Button variant="outline" onClick={() => setDeleteOpen(true)} className="rounded-full text-destructive hover:text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="mb-6 bg-muted/70">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="plan">The Plan</TabsTrigger>
          <TabsTrigger value="progress">Progress Log</TabsTrigger>
          <TabsTrigger value="outcome">What Happened</TabsTrigger>
        </TabsList>
        <TabsContent value="overview"><ProjectOverviewTab project={project} hobbyName={hobbyName} onUpdate={handleUpdate} /></TabsContent>
        <TabsContent value="plan"><ProjectPlanTab project={project} onUpdate={handleUpdate} /></TabsContent>
        <TabsContent value="progress"><ProjectProgressTab project={project} onUpdate={handleUpdate} /></TabsContent>
        <TabsContent value="outcome"><ProjectOutcomeTab project={project} onUpdate={handleUpdate} /></TabsContent>
      </Tabs>

      <ProjectFormDialog open={editOpen} onClose={() => setEditOpen(false)} onSave={(data) => { handleUpdate(data); setEditOpen(false); toast({ title: "Project updated" }); }} project={project} hobbies={hobbies} />
      <ConfirmDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} onConfirm={handleDelete} title="Delete this project?" description="All progress logs and details will be permanently removed." />
    </div>
  );
}