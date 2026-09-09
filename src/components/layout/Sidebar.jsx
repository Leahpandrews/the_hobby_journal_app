import React from "react";
import { NavLink } from "react-router-dom";
import { getNavItems } from "./navItems";

export default function Sidebar({ mode }) {
  const items = getNavItems(mode);
  return (
    <aside className="hidden lg:flex flex-col w-64 flex-shrink-0 bg-sidebar border-r border-sidebar-border px-5 py-7">
      <div className="mb-8 px-2">
        <h1 className="font-heading text-2xl text-journal-charcoal leading-tight">The Hobby<br />Journal</h1>
        <p className="font-hand text-lg text-journal-sage mt-1">Dream it. Plan it. Make it happen.</p>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? "bg-journal-sage/20 text-journal-herb"
                  : "text-journal-charcoal/75 hover:bg-white/60 hover:text-journal-charcoal"
              }`
            }
          >
            <Icon className="w-4.5 h-4.5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}