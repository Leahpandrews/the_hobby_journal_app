import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Palette, Store, Sparkles, Check } from "lucide-react";

const OPTIONS = [
  { value: "personal", label: "Personal Maker", icon: Palette },
  { value: "business", label: "Creative Business", icon: Store },
  { value: "both", label: "Both", icon: Sparkles },
];

export default function Settings() {
  const { user, checkUserAuth } = useAuth();
  const [selected, setSelected] = useState(user?.creative_mode || "personal");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const handleSave = async () => {
    setSaving(true);
    await base44.auth.updateMe({ creative_mode: selected });
    await checkUserAuth();
    setSaving(false);
    toast({ title: "Settings saved" });
  };

  return (
    <div>
      <PageHeader title="Settings" subtitle="Make this journal fit you." />
      <div className="paper-card p-6 max-w-2xl">
        <h3 className="font-heading text-xl mb-4">How do you use The Hobby Journal?</h3>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {OPTIONS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setSelected(value)}
              className={`relative p-5 rounded-2xl border text-left transition-all ${
                selected === value ? "border-journal-sage ring-2 ring-journal-sage bg-journal-sage/5" : "border-border"
              }`}
            >
              {selected === value && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-journal-sage flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              <Icon className="w-5 h-5 text-journal-sage mb-2" />
              <p className="font-medium text-sm">{label}</p>
            </button>
          ))}
        </div>
        <Button onClick={handleSave} disabled={saving} className="bg-journal-sage hover:bg-journal-herb text-white rounded-full">
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}