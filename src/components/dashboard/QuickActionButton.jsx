import React from "react";
import { Link } from "react-router-dom";

export default function QuickActionButton({ icon: Icon, label, to }) {
  return (
    <Link to={to} className="flex flex-col items-center gap-2 paper-card px-4 py-4 hover:-translate-y-0.5 transition-transform text-center">
      <div className="w-10 h-10 rounded-full bg-journal-sage/15 flex items-center justify-center">
        <Icon className="w-5 h-5 text-journal-sage" />
      </div>
      <span className="text-xs font-medium text-journal-charcoal">{label}</span>
    </Link>
  );
}