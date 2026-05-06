"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Server,
  Code,
  Terminal,
  Database,
  Shield,
  Layers,
  Cloud,
  TestTube,
  Rocket,
  ChevronRight,
} from "lucide-react";
import { courseData } from "@/data/course";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  server: Server,
  code: Code,
  terminal: Terminal,
  database: Database,
  shield: Shield,
  layers: Layers,
  cloud: Cloud,
  "test-tube": TestTube,
  rocket: Rocket,
};

export function RoadmapTimeline({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* Vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-px bg-border-strong hidden md:block" />

      <div className="space-y-6">
        {courseData.phases.map((phase, index) => {
          const Icon = iconMap[phase.icon] ?? Server;

          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
                <Link
                  to={`/course/${phase.id}`}
                  className="flex items-start gap-4 md:gap-6 group"
              >
                {/* Timeline dot */}
                <div className="shrink-0 w-12 h-12 rounded-full bg-surface-elevated border-2 border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all z-10">
                  <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                {/* Content */}
                <div className="flex-1 p-4 rounded-xl border border-border bg-surface group-hover:border-border-strong group-hover:bg-surface-hover/50 transition-all">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-muted-foreground font-medium">
                        Phase {phase.number}
                      </span>
                      <h3 className="font-semibold text-base text-foreground group-hover:text-primary transition-colors">
                        {phase.title}
                      </h3>
                      <p className="text-sm text-foreground/60 mt-1">
                        {phase.description}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 shrink-0" />
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span>{phase.lessons.length} lessons</span>
                    <span>{phase.estimatedDuration}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
