import React from "react";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import { Sparkles } from "lucide-react";

export default function ComingSoon({ title }) {
  return (
    <div>
      <PageHeader title={title} subtitle="This page of your journal is being written." />
      <EmptyState
        icon={Sparkles}
        title="Coming soon"
        description="This section is part of the Hobby Journal roadmap and will be ready in a future update."
      />
    </div>
  );
}