import { useState } from "react";
import { Container, PageHeader, Grid } from "@/components/layout/Container";
import { ResourceCard } from "@/components/common/ResourceCard";
import { resourcesData } from "@/data/course";

const categories = ["all", ...Array.from(new Set(resourcesData.map((r) => r.category)))];

export default function ResourcesPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? resourcesData : resourcesData.filter((r) => r.category === filter);

  return (
    <div className="min-h-screen w-full py-12 md:py-16">
      <Container size="xl">
        <PageHeader
          title="Resources & Tools"
          description="Curated documentation, tools, and references to accelerate your backend development journey."
        />

        <div className="flex items-center gap-2 mb-10 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors capitalize ${filter === c ? "bg-primary text-primary-foreground" : "bg-surface-elevated text-muted-foreground hover:text-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <Grid cols={3}>
          {filtered.map((resource) => (
            <ResourceCard key={resource.id} {...resource} />
          ))}
        </Grid>
      </Container>
    </div>
  );
}
