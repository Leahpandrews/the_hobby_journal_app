import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/shared/PageHeader";
import SupplyStash from "@/components/supplies/SupplyStash";
import ProjectSupplyList from "@/components/supplies/ProjectSupplyList";
import AddSupplyDialog from "@/components/supplies/AddSupplyDialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { Plus } from "lucide-react";

export default function Supplies() {
  const [supplies, setSupplies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const load = async () => {
    const [s, p, h] = await Promise.all([
      base44.entities.Supply.list("-created_date"),
      base44.entities.Project.list("-created_date"),
      base44.entities.Hobby.list(),
    ]);
    setSupplies(s);
    setProjects(p);
    setHobbies(h);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const addSupply = async (data) => {
    const created = await base44.entities.Supply.create(data);
    setSupplies((prev) => [created, ...prev]);
    setDialogOpen(false);
    toast({ title: "Supply added" });
  };

  const quickAdd = async (name, category, extra = {}) => {
    const created = await base44.entities.Supply.create({ name, category, status: "Have It", ...extra });
    setSupplies((prev) => [created, ...prev]);
  };

  const addToProject = async (name, extra) => {
    const created = await base44.entities.Supply.create({ name, category: "Miscellaneous", status: "Need to Buy", ...extra });
    setSupplies((prev) => [created, ...prev]);
  };

  const toggleSupply = async (supply) => {
    const status = supply.status === "Have It" ? "Need to Buy" : "Have It";
    await base44.entities.Supply.update(supply.id, { status });
    setSupplies((prev) => prev.map((s) => (s.id === supply.id ? { ...s, status } : s)));
  };

  const deleteSupply = async (supply) => {
    await base44.entities.Supply.delete(supply.id);
    setSupplies((prev) => prev.filter((s) => s.id !== supply.id));
  };

  const stash = supplies.filter((s) => !s.project_id && !s.hobby_id);
  const linked = supplies.filter((s) => s.project_id || s.hobby_id);

  return (
    <div>
      <PageHeader
        title="Supplies"
        subtitle="Everything you already have, and everything you still need."
        action={
          <Button
            onClick={() => setDialogOpen(true)}
            className="bg-journal-sage hover:bg-journal-herb text-white rounded-full"
          >
            <Plus className="w-4 h-4 mr-1.5" /> Add Supply
          </Button>
        }
      />

      {loading ? (
        <p className="text-muted-foreground">Gathering your supplies...</p>
      ) : (
        <Tabs defaultValue="stash">
          <TabsList className="mb-6 bg-muted/60">
            <TabsTrigger value="stash">My Stash</TabsTrigger>
            <TabsTrigger value="projects">Project Lists</TabsTrigger>
          </TabsList>

          <TabsContent value="stash">
            <SupplyStash
              supplies={stash}
              onToggle={toggleSupply}
              onDelete={deleteSupply}
              onQuickAdd={(name, category) => quickAdd(name, category)}
            />
          </TabsContent>

          <TabsContent value="projects">
            <ProjectSupplyList
              projects={projects}
              hobbies={hobbies}
              supplies={linked}
              onToggle={toggleSupply}
              onDelete={deleteSupply}
              onAdd={addToProject}
            />
          </TabsContent>
        </Tabs>
      )}

      <AddSupplyDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={addSupply}
        projects={projects}
        hobbies={hobbies}
      />
    </div>
  );
}