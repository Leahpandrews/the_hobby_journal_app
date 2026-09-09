import React, { useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import { Menu } from "lucide-react";

export default function AppLayout() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (user && user.onboarding_completed === false) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar mode={user?.creative_mode || "personal"} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} mode={user?.creative_mode || "personal"} />

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-background/90 backdrop-blur border-b border-border">
          <span className="font-heading text-xl text-journal-charcoal">The Hobby Journal</span>
          <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-muted">
            <Menu className="w-5 h-5 text-journal-charcoal" />
          </button>
        </div>
        <main className="flex-1 px-4 sm:px-8 py-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}