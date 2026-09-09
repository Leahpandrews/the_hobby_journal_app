import React from "react";
import { Image } from "@/components/ui/image";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROJECT_STATUSES, PRIORITIES } from "@/lib/journalHelpers";
import { FolderHeart } from "lucide-react";

export default function ProjectOverviewTab({ project, hobbyName, onUpdate }) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {project.cover_image ? (
          <Image src={project.cover_image} className="w-full h-56 rounded-2xl" />
        ) : (
          <div className="w-full h-56 rounded-2xl bg-journal-blue/15 flex items-center justify-center">
            <FolderHeart className="w-10 h-10 text-journal-blue" />
          </div>
        )}
        <div>
          <h4 className="font-heading text-lg mb-2">What am I making?</h4>
          <p className="text-journal-charcoal/90">{project.description || "No description yet."}</p>
        </div>
        {project.inspiration_links?.length > 0 && (
          <div>
            <h4 className="font-heading text-lg mb-2">Inspiration Links</h4>
            <ul className="space-y-1">
              {project.inspiration_links.map((l, i) => (
                <li key={i}><a href={l} target="_blank" rel="noreferrer" className="text-journal-sage hover:text-journal-herb underline text-sm break-all">{l}</a></li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h4 className="font-heading text-lg mb-2">Private Notes</h4>
          <Textarea value={project.private_notes || ""} onChange={(e) => onUpdate({ private_notes: e.target.value })} rows={3} placeholder="For your eyes only..." />
        </div>
      </div>
      <div className="space-y-4">
        <div className="paper-card p-4 space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Hobby</label>
            <p className="text-sm font-medium">{hobbyName || "—"}</p>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Status</label>
            <Select value={project.status} onValueChange={(v) => onUpdate({ status: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {PROJECT_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Priority</label>
            <Select value={project.priority} onValueChange={(v) => onUpdate({ priority: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div><label className="text-xs text-muted-foreground">Started</label><p>{project.start_date || "—"}</p></div>
            <div><label className="text-xs text-muted-foreground">Target</label><p>{project.target_finish_date || "—"}</p></div>
          </div>
        </div>
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t, i) => <span key={i} className="text-xs bg-journal-ochre/20 px-2.5 py-1 rounded-full">{t}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}