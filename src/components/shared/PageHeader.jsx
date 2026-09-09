import React from "react";

export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl text-journal-charcoal">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1.5 font-hand text-lg">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}