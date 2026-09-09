import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import StatCard from "@/components/dashboard/StatCard";
import QuickActionButton from "@/components/dashboard/QuickActionButton";
import DashboardSection from "@/components/dashboard/DashboardSection";
import StatusBadge from "@/components/shared/StatusBadge";
import { Image } from "@/components/ui/image";
import { formatMoney, timeAgo, ENCOURAGING_MESSAGES } from "@/lib/journalHelpers";
import { FolderHeart, Lightbulb, Palette, NotebookPen, ShoppingBag, Camera, CalendarClock, DollarSign, Trophy, Flame } from "lucide-react";

export default function Home() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [ideas, setIdeas] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const message = useMemo(() => ENCOURAGING_MESSAGES[Math.floor(Math.random() * ENCOURAGING_MESSAGES.length)], []);

  useEffect(() => {
    (async () => {
      const [p, i, h] = await Promise.all([
        base44.entities.Project.list("-created_date"),
        base44.entities.Idea.list("-date_saved"),
        base44.entities.Hobby.list(),
      ]);
      setProjects(p);
      setIdeas(i);
      setHobbies(h);
      setLoading(false);
    })();
  }, []);

  const activeProjects = projects.filter((p) => ["Planning", "Supplies Needed", "Ready to Start", "In Progress"].includes(p.status));
  const waitingIdeas = ideas.filter((i) => i.status !== "Converted to Project").slice(0, 4);
  const upcoming = projects.filter((p) => p.target_finish_date).sort((a, b) => a.target_finish_date.localeCompare(b.target_finish_date)).slice(0, 4);
  const recentLogs = projects.flatMap((p) => (p.progress_logs || []).map((l) => ({ ...l, projectName: p.name, projectId: p.id }))).sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 4);
  const suppliesNeeded = [...new Set(projects.flatMap((p) => p.materials_to_buy || []))].slice(0, 6);
  const activeHobby = hobbies.find((h) => h.status === "Active") || hobbies[0];
  const totalSpent = projects.reduce((sum, p) => sum + (p.actual_cost || p.estimated_cost || 0), 0) + hobbies.reduce((sum, h) => sum + (h.startup_cost || 0) + (h.ongoing_spending || 0), 0);
  const completedThisYear = projects.filter((p) => p.status === "Completed" && p.actual_finish_date?.startsWith(String(new Date().getFullYear()))).length;
  const streakDays = new Set(projects.flatMap((p) => (p.progress_logs || []).map((l) => l.date))).size;

  return (
    <div>
      <div className="mb-8">
        <p className="font-hand text-2xl text-journal-sage mb-1">Hello, {user?.full_name?.split(" ")[0] || "creative soul"} 🌿</p>
        <h1 className="font-heading text-3xl sm:text-4xl text-journal-charcoal">Dream it. Plan it. Make it happen.</h1>
        <p className="text-muted-foreground mt-2 italic">"{message}"</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        <QuickActionButton icon={Lightbulb} label="Add an Idea" to="/ideas" />
        <QuickActionButton icon={FolderHeart} label="Start a Project" to="/projects" />
        <QuickActionButton icon={Palette} label="Add a Hobby" to="/hobbies" />
        <QuickActionButton icon={NotebookPen} label="Log Progress" to="/projects" />
        <QuickActionButton icon={ShoppingBag} label="Add a Purchase" to="/supplies" />
        <QuickActionButton icon={Camera} label="Upload a Photo" to="/projects" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <StatCard icon={DollarSign} label="Spent so far" value={formatMoney(totalSpent)} accent="ochre" />
        <StatCard icon={Trophy} label="Completed this year" value={completedThisYear} accent="sage" />
        <StatCard icon={Flame} label="Creative streak" value={`${streakDays} days logged`} accent="blush" />
        <StatCard icon={Palette} label="Current focus" value={activeHobby?.name || "—"} accent="blue" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <DashboardSection title="Active Projects" viewAllHref="/projects">
          {activeProjects.length === 0 ? <p className="text-sm text-muted-foreground">No active projects yet.</p> : (
            <div className="space-y-2">
              {activeProjects.slice(0, 4).map((p) => (
                <Link key={p.id} to={`/projects/${p.id}`} className="flex items-center justify-between gap-2 hover:bg-muted/60 rounded-xl px-2 py-1.5 -mx-2">
                  <span className="text-sm font-medium truncate">{p.name}</span>
                  <StatusBadge status={p.status} />
                </Link>
              ))}
            </div>
          )}
        </DashboardSection>

        <DashboardSection title="Ideas Waiting for Me" viewAllHref="/ideas">
          {waitingIdeas.length === 0 ? <p className="text-sm text-muted-foreground">Your idea inbox is empty.</p> : (
            <div className="space-y-2">
              {waitingIdeas.map((i) => (
                <Link key={i.id} to="/ideas" className="flex items-center justify-between gap-2 hover:bg-muted/60 rounded-xl px-2 py-1.5 -mx-2">
                  <span className="text-sm font-medium truncate">{i.title}</span>
                  <StatusBadge status={i.status} />
                </Link>
              ))}
            </div>
          )}
        </DashboardSection>

        <DashboardSection title="Upcoming Target Dates" viewAllHref="/calendar">
          {upcoming.length === 0 ? <p className="text-sm text-muted-foreground">No upcoming dates yet.</p> : (
            <div className="space-y-2">
              {upcoming.map((p) => (
                <Link key={p.id} to={`/projects/${p.id}`} className="flex items-center justify-between gap-2 hover:bg-muted/60 rounded-xl px-2 py-1.5 -mx-2">
                  <span className="text-sm font-medium truncate flex items-center gap-2"><CalendarClock className="w-3.5 h-3.5 text-journal-ochre" /> {p.name}</span>
                  <span className="text-xs text-muted-foreground">{p.target_finish_date}</span>
                </Link>
              ))}
            </div>
          )}
        </DashboardSection>

        <DashboardSection title="Recent Progress">
          {recentLogs.length === 0 ? <p className="text-sm text-muted-foreground">No progress logged yet.</p> : (
            <div className="space-y-3">
              {recentLogs.map((l, idx) => (
                <Link key={idx} to={`/projects/${l.projectId}`} className="flex gap-3 hover:bg-muted/60 rounded-xl px-2 py-1.5 -mx-2">
                  {l.photos?.[0] ? <Image src={l.photos[0]} className="w-10 h-10 rounded-lg flex-shrink-0" /> : <div className="w-10 h-10 rounded-lg bg-journal-sage/15 flex-shrink-0" />}
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{l.projectName}</p>
                    <p className="text-xs text-muted-foreground truncate">{l.note} · {timeAgo(l.date)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </DashboardSection>

        <DashboardSection title="Supplies I Need to Buy" viewAllHref="/supplies">
          {suppliesNeeded.length === 0 ? <p className="text-sm text-muted-foreground">Nothing on your shopping list right now.</p> : (
            <div className="flex flex-wrap gap-2">
              {suppliesNeeded.map((s, i) => <span key={i} className="text-xs bg-journal-terracotta/15 text-journal-charcoal px-2.5 py-1 rounded-full">{s}</span>)}
            </div>
          )}
        </DashboardSection>

        <DashboardSection title="Current Hobby Focus" viewAllHref="/hobbies">
          {!activeHobby ? <p className="text-sm text-muted-foreground">Add a hobby to see it here.</p> : (
            <div className="flex items-center gap-3">
              {activeHobby.cover_photo ? <Image src={activeHobby.cover_photo} className="w-14 h-14 rounded-xl" /> : <div className="w-14 h-14 rounded-xl bg-journal-sage/15 flex items-center justify-center"><Palette className="w-6 h-6 text-journal-sage" /></div>}
              <div>
                <p className="font-medium">{activeHobby.name}</p>
                <p className="text-xs text-muted-foreground">{projects.filter((p) => p.hobby_id === activeHobby.id).length} projects</p>
              </div>
            </div>
          )}
        </DashboardSection>
      </div>
    </div>
  );
}