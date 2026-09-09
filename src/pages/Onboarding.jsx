import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Palette, Store, Sparkles, Check } from "lucide-react";

const OPTIONS = [
  { value: "personal", label: "Personal Maker", icon: Palette, desc: "Track hobbies, ideas, and projects just for you." },
  { value: "business", label: "Creative Business", icon: Store, desc: "Manage products, collections, and content too." },
  { value: "both", label: "Both", icon: Sparkles, desc: "The full creative-life companion, personal and business." },
];

export default function Onboarding() {
  const [selected, setSelected] = useState("personal");
  const [saving, setSaving] = useState(false);

  const handleContinue = async () => {
    setSaving(true);
    await base44.auth.updateMe({ creative_mode: selected, onboarding_completed: true });
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="max-w-2xl w-full text-center">
        <p className="font-hand text-2xl text-journal-sage mb-1">Welcome, friend.</p>
        <h1 className="font-heading text-4xl text-journal-charcoal mb-3">The Hobby Journal</h1>
        <p className="text-muted-foreground mb-10">
          A place to dream, try, make, mess up, learn, and keep track of all the things you're creating.
          <br />How would you like to use it?
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {OPTIONS.map(({ value, label, icon: Icon, desc }) => (
            <button
              key={value}
              onClick={() => setSelected(value)}
              className={`relative paper-card p-6 text-left transition-all hover:-translate-y-0.5 ${
                selected === value ? "ring-2 ring-journal-sage border-journal-sage" : ""
              }`}
            >
              {selected === value && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-journal-sage flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              <Icon className="w-6 h-6 text-journal-sage mb-3" />
              <h3 className="font-heading text-lg text-journal-charcoal mb-1">{label}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </button>
          ))}
        </div>
        <Button
          onClick={handleContinue}
          disabled={saving}
          className="bg-journal-sage hover:bg-journal-herb text-white rounded-full px-8 h-11 text-base"
        >
          {saving ? "Setting up your journal..." : "Start My Creative Journal"}
        </Button>
        <p className="text-xs text-muted-foreground mt-4">You can change this anytime in Settings.</p>
      </div>
    </div>
  );
}