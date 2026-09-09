import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "@/components/shared/StatusBadge";

export default function ProjectListRow({ project, hobbyName }) {
  return (
    <Link to={`/projects/${project.id}`} className="flex items-center justify-between gap-3 paper-card px-4 py-3 hover:border-journal-sage/50">
      <div className="min-w-0">
        <p className="font-heading text-base text-journal-charcoal truncate">{project.name}</p>
        {hobbyName && <p className="text-xs text-muted-foreground">{hobbyName}</p>}
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        {project.target_finish_date && <span className="text-xs text-muted-foreground hidden sm:inline">Due {project.target_finish_date}</span>}
        <StatusBadge status={project.status} />
      </div>
    </Link>
  );
}