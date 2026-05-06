import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps extends Pick<Project, "slug" | "title" | "description" | "difficulty" | "techStack" | "estimatedBuildTime"> {
  className?: string;
}

const difficultyColors = {
  beginner: "bg-success/10 text-success border-success/20",
  intermediate: "bg-warning/10 text-warning border-warning/20",
  advanced: "bg-danger/10 text-danger border-danger/20",
};

export function ProjectCard({ slug, title, description, difficulty, techStack, estimatedBuildTime, className }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={`/projects/${slug}`}
        className={cn(
          "flex flex-col gap-4 p-6 rounded-xl border border-border bg-surface",
          "hover:border-border-strong hover:shadow-lg transition-all duration-200",
          "group",
          className
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <Badge
            variant="outline"
            className={cn("text-xs capitalize border", difficultyColors[difficulty])}
          >
            {difficulty}
          </Badge>
        </div>

        <p className="text-sm text-foreground/70 leading-relaxed line-clamp-2">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-auto">
          {techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-surface-elevated text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="px-2 py-0.5 rounded-md bg-surface-elevated text-xs text-muted-foreground">
              +{techStack.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">{estimatedBuildTime}</span>
          <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
        </div>
      </Link>
    </motion.div>
  );
}
