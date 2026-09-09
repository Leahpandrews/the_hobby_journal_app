import React from "react";

const ACCENTS = {
  sage: { bg: "bg-journal-sage/20", text: "text-journal-sage" },
  blush: { bg: "bg-journal-blush/25", text: "text-journal-terracotta" },
  blue: { bg: "bg-journal-blue/25", text: "text-journal-blue" },
  ochre: { bg: "bg-journal-ochre/25", text: "text-journal-ochre" },
};

export default function StatCard({ icon: Icon, label, value, accent = "sage" }) {
  const a = ACCENTS[accent] || ACCENTS.sage;
  return (
    <div className="paper-card p-4 flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl ${a.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${a.text}`} />
      </div>
      <div>
        <p className="text-xl font-heading text-journal-charcoal leading-none">{value}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      </div>
    </div>
  );
}