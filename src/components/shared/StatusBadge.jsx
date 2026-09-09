import React from "react";
import { statusStyles } from "@/lib/journalHelpers";

export default function StatusBadge({ status, className = "" }) {
  if (!status) return null;
  const style = statusStyles[status] || "bg-muted text-muted-foreground border-border";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${style} ${className}`}
    >
      {status}
    </span>
  );
}