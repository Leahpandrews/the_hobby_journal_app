import { Home, Lightbulb, NotebookPen, FolderHeart, Palette, Package, Sparkles, GraduationCap, CalendarDays, BookHeart, Store, Settings } from "lucide-react";

export function getNavItems(mode) {
  const base = [
    { to: "/", label: "Home", icon: Home },
    { to: "/ideas", label: "Ideas", icon: Lightbulb },
    { to: "/notepad", label: "Notepad", icon: NotebookPen },
    { to: "/projects", label: "Projects", icon: FolderHeart },
    { to: "/hobbies", label: "Hobbies", icon: Palette },
    { to: "/supplies", label: "Supplies", icon: Package },
    { to: "/inspiration", label: "Inspiration", icon: Sparkles },
    { to: "/skills", label: "Skills", icon: GraduationCap },
    { to: "/calendar", label: "Calendar", icon: CalendarDays },
    { to: "/reflections", label: "Reflections", icon: BookHeart },
  ];
  if (mode === "business" || mode === "both") {
    base.push({ to: "/business", label: "Creative Business", icon: Store });
  }
  base.push({ to: "/settings", label: "Settings", icon: Settings });
  return base;
}