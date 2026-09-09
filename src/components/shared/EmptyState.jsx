import React from "react";

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 paper-card">
      {Icon && (
        <div className="w-14 h-14 rounded-full bg-journal-sage/15 flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-journal-sage" />
        </div>
      )}
      <h3 className="font-heading text-xl text-journal-charcoal mb-1">{title}</h3>
      {description && <p className="text-muted-foreground max-w-sm mb-5">{description}</p>}
      {action}
    </div>
  );
}