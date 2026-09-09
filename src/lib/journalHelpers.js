export const PROJECT_STATUSES = ["Idea", "Planning", "Supplies Needed", "Ready to Start", "In Progress", "Paused", "Completed", "Abandoned"];
export const HOBBY_STATUSES = ["Want to Try", "Just Started", "Active", "On Pause", "Former Hobby"];
export const IDEA_STATUSES = ["Someday", "Considering", "Ready to Plan", "Converted to Project"];
export const PRIORITIES = ["Low", "Medium", "High"];
export const FINAL_VERDICTS = [
  "New obsession",
  "Would absolutely make again",
  "Glad I tried it",
  "Learned a lot",
  "Not for me",
  "We do not speak of this project",
];

export const statusStyles = {
  Idea: "bg-journal-blue/25 text-journal-charcoal border-journal-blue/40",
  Planning: "bg-journal-ochre/25 text-journal-charcoal border-journal-ochre/40",
  "Supplies Needed": "bg-journal-terracotta/20 text-journal-charcoal border-journal-terracotta/40",
  "Ready to Start": "bg-journal-blush/30 text-journal-charcoal border-journal-blush/50",
  "In Progress": "bg-journal-sage/25 text-journal-charcoal border-journal-sage/50",
  Paused: "bg-muted text-muted-foreground border-border",
  Completed: "bg-journal-herb/20 text-journal-herb border-journal-herb/40",
  Abandoned: "bg-destructive/10 text-destructive border-destructive/30",
  "Want to Try": "bg-journal-blue/25 text-journal-charcoal border-journal-blue/40",
  "Just Started": "bg-journal-ochre/25 text-journal-charcoal border-journal-ochre/40",
  Active: "bg-journal-sage/25 text-journal-charcoal border-journal-sage/50",
  "On Pause": "bg-muted text-muted-foreground border-border",
  "Former Hobby": "bg-journal-blush/25 text-journal-charcoal border-journal-blush/40",
  Someday: "bg-journal-blue/25 text-journal-charcoal border-journal-blue/40",
  Considering: "bg-journal-ochre/25 text-journal-charcoal border-journal-ochre/40",
  "Ready to Plan": "bg-journal-blush/30 text-journal-charcoal border-journal-blush/50",
  "Converted to Project": "bg-journal-herb/20 text-journal-herb border-journal-herb/40",
};

export const priorityStyles = {
  Low: "bg-journal-blue/20 text-journal-charcoal",
  Medium: "bg-journal-ochre/20 text-journal-charcoal",
  High: "bg-journal-terracotta/25 text-journal-charcoal",
};

export const ENCOURAGING_MESSAGES = [
  "Progress, not perfection. Projects, not pressure.",
  "A more creative me is a happier me.",
  "Good supplies, happier days.",
  "Same hobby, different day — and that's more than okay.",
  "Collect moments, not just things.",
  "Good ideas take time.",
  "Small steps, big progress.",
  "Creative spending is self-care.",
];

export function formatMoney(n) {
  const num = Number(n) || 0;
  return `$${num.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

export function timeAgo(dateStr) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
}