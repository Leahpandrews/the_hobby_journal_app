import React from "react";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { getNavItems } from "./navItems";

export default function MobileNav({ open, onClose, mode }) {
  const items = getNavItems(mode);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-72 bg-sidebar px-5 py-6 flex flex-col shadow-xl animate-in slide-in-from-left">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-xl text-journal-charcoal">The Hobby Journal</h1>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/60">
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? "bg-journal-sage/20 text-journal-herb" : "text-journal-charcoal/80 hover:bg-white/60"
                }`
              }
            >
              <Icon className="w-4.5 h-4.5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}