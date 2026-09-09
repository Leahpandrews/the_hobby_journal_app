import React from "react";
import ProjectCard from "./ProjectCard";
import { PROJECT_STATUSES } from "@/lib/journalHelpers";

export default function ProjectBoard({ projects, hobbyName }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {PROJECT_STATUSES.map((status) => {
        const items = projects.filter((p) => p.status === status);
        if (items.length === 0) return null;
        return (
          <div key={status} className="flex-shrink-0 w-72">
            <h4 className="font-heading text-sm text-journal-charcoal mb-3 px-1">{status} <span className="text-muted-foreground font-body">({items.length})</span></h4>
            <div className="space-y-3">
              {items.map((p) => <ProjectCard key={p.id} project={p} hobbyName={hobbyName(p.hobby_id)} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}