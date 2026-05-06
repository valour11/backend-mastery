import { useState } from "react";
import { motion } from "framer-motion";
import { Container, PageHeader, Grid } from "@/components/layout/Container";
import { ProjectCard } from "@/components/common/ProjectCard";
import { projectsData } from "@/data/course";

const difficulties = ["all", "beginner", "intermediate", "advanced"] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof difficulties)[number]>("all");
  const filtered = filter === "all" ? projectsData : projectsData.filter((p) => p.difficulty === filter);

  return (
    <div className="min-h-screen w-full py-12 md:py-16">
      <Container size="xl">
        <PageHeader
          title="Real-World Projects"
          description="Build production-ready backend systems from scratch. Each project includes architecture guides, API specs, database schemas, and deployment instructions."
        />

        <div className="flex items-center gap-2 mb-10">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors capitalize ${filter === d ? "bg-primary text-primary-foreground" : "bg-surface-elevated text-muted-foreground hover:text-foreground"}`}
            >
              {d}
            </button>
          ))}
        </div>

        <motion.div layout>
          <Grid cols={3}>
            {filtered.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </Grid>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects match this filter.
          </div>
        )}
      </Container>
    </div>
  );
}
