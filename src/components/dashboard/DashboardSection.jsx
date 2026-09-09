import React from "react";
import { Link } from "react-router-dom";

export default function DashboardSection({ title, viewAllHref, children }) {
  return (
    <div className="paper-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-lg text-journal-charcoal">{title}</h3>
        {viewAllHref && <Link to={viewAllHref} className="text-xs font-medium text-journal-sage hover:text-journal-herb">View all</Link>}
      </div>
      {children}
    </div>
  );
}