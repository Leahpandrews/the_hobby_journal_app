import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import EmptyState from "@/components/shared/EmptyState";
import ProgressLogDialog from "./ProgressLogDialog";
import { Plus, NotebookPen, Clock, DollarSign } from "lucide-react";

export default function ProjectProgressTab({ project, onUpdate }) {
  const [open, setOpen] = useState(false);
  const logs = [...(project.progress_logs || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  const addLog = (entry) => {
    onUpdate({ progress_logs: [...(project.progress_logs || []), entry] });
    setOpen(false);
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={() => setOpen(true)} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">
          <Plus className="w-4 h-4 mr-1.5" /> Log Progress
        </Button>
      </div>
      {logs.length === 0 ? (
        <EmptyState icon={NotebookPen} title="No progress yet" description="Log dated updates as you work — photos, time spent, and what changed." />
      ) : (
        <div className="space-y-4">
          {logs.map((log, i) => (
            <div key={i} className="paper-card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-heading text-base">{log.date}</span>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {log.time_spent > 0 && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {log.time_spent}h</span>}
                  {log.expense > 0 && <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> {log.expense}</span>}
                </div>
              </div>
              {log.note && <p className="text-sm text-journal-charcoal/90 mb-2">{log.note}</p>}
              {log.step_completed && <p className="text-xs text-journal-herb mb-2">✓ {log.step_completed}</p>}
              {log.photos?.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {log.photos.map((p, idx) => <Image key={idx} src={p} className="w-20 h-20 rounded-lg" />)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <ProgressLogDialog open={open} onClose={() => setOpen(false)} onSave={addLog} />
    </div>
  );
}