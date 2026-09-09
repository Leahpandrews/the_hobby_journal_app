import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import StatusBadge from "@/components/shared/StatusBadge";
import { FolderHeart } from "lucide-react";

export default function ProjectCard({ project, hobbyName }) {
  return (
    <Link to={`/projects/${project.id}`} className="paper-card overflow-hidden flex flex-col group hover:-translate-y-0.5 transition-transform">
      {project.cover_image ? (
        <Image src={project.cover_image} className="w-full h-36" />
      ) : (
        <div className="w-full h-36 bg-journal-blue/15 flex items-center justify-center">
          <FolderHeart className="w-8 h-8 text-journal-blue" />
        </div>
      )}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg text-journal-charcoal group-hover:text-journal-herb">{project.name}</h3>
          <StatusBadge status={project.status} />
        </div>
        {hobbyName && <span className="text-xs text-muted-foreground">{hobbyName}</span>}
        {project.description && <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>}
      </div>
    </Link>
  );
}