import React from "react";
import { Image } from "@/components/ui/image";
import StatusBadge from "@/components/shared/StatusBadge";
import { Lightbulb, ExternalLink, ArrowRightCircle, Pencil, Trash2 } from "lucide-react";

export default function IdeaCard({ idea, hobbyName, onEdit, onDelete, onConvert }) {
  return (
    <div className="paper-card p-4 flex flex-col gap-3">
      {idea.inspiration_image ? (
        <Image src={idea.inspiration_image} className="w-full h-32 rounded-xl" />
      ) : (
        <div className="w-full h-32 rounded-xl bg-journal-blush/20 flex items-center justify-center">
          <Lightbulb className="w-7 h-7 text-journal-blush" />
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-heading text-lg text-journal-charcoal leading-snug">{idea.title}</h3>
        <StatusBadge status={idea.status} />
      </div>
      {idea.description && <p className="text-sm text-muted-foreground line-clamp-2">{idea.description}</p>}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {hobbyName && <span className="px-2 py-0.5 rounded-full bg-journal-sage/15">{hobbyName}</span>}
        {idea.link && (
          <a href={idea.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-journal-sage">
            <ExternalLink className="w-3 h-3" /> Link
          </a>
        )}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border/70">
        <div className="flex gap-1.5">
          <button onClick={() => onEdit(idea)} className="p-1.5 rounded-lg hover:bg-muted"><Pencil className="w-4 h-4 text-muted-foreground" /></button>
          <button onClick={() => onDelete(idea)} className="p-1.5 rounded-lg hover:bg-muted"><Trash2 className="w-4 h-4 text-muted-foreground" /></button>
        </div>
        {idea.status !== "Converted to Project" && (
          <button onClick={() => onConvert(idea)} className="flex items-center gap-1 text-sm font-medium text-journal-sage hover:text-journal-herb">
            Convert to Project <ArrowRightCircle className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}