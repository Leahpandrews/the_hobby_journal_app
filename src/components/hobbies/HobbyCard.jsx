import React from "react";
import { Image } from "@/components/ui/image";
import StatusBadge from "@/components/shared/StatusBadge";
import { Palette, Heart, Pencil, Trash2 } from "lucide-react";
import { formatMoney } from "@/lib/journalHelpers";

export default function HobbyCard({ hobby, projectCount, onEdit, onDelete }) {
  return (
    <div className="paper-card overflow-hidden flex flex-col">
      {hobby.cover_photo ? (
        <Image src={hobby.cover_photo} className="w-full h-36" />
      ) : (
        <div className="w-full h-36 bg-journal-sage/15 flex items-center justify-center">
          <Palette className="w-8 h-8 text-journal-sage" />
        </div>
      )}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg text-journal-charcoal">{hobby.name}</h3>
          <StatusBadge status={hobby.status} />
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{projectCount} project{projectCount === 1 ? "" : "s"}</span>
          {hobby.fun_rating > 0 && (
            <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-journal-terracotta" /> {hobby.fun_rating}/5</span>
          )}
          {(hobby.startup_cost > 0 || hobby.ongoing_spending > 0) && (
            <span>{formatMoney((hobby.startup_cost || 0) + (hobby.ongoing_spending || 0))} spent</span>
          )}
        </div>
        {hobby.notes && <p className="text-sm text-muted-foreground line-clamp-2">{hobby.notes}</p>}
        <div className="flex gap-1.5 mt-auto pt-2 border-t border-border/70">
          <button onClick={() => onEdit(hobby)} className="p-1.5 rounded-lg hover:bg-muted"><Pencil className="w-4 h-4 text-muted-foreground" /></button>
          <button onClick={() => onDelete(hobby)} className="p-1.5 rounded-lg hover:bg-muted"><Trash2 className="w-4 h-4 text-muted-foreground" /></button>
        </div>
      </div>
    </div>
  );
}