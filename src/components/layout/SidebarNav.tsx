import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Check,
  Server,
  Code,
  Terminal,
  Database,
  Shield,
  Layers,
  Cloud,
  TestTube,
  Rocket,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useProgressStore } from "@/store/progress";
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

interface SidebarNavProps {
  mobile?: boolean;
}

export function SidebarNav({ mobile }: SidebarNavProps) {
  const { pathname } = useLocation();
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(
    new Set(["phase-1"])
  );
  const { getPhaseProgress, isLessonComplete } = useProgressStore();

  const togglePhase = (phaseId: string) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseId)) {
        next.delete(phaseId);
      } else {
        next.add(phaseId);
      }
      return next;
    });
  };

  const isActiveLesson = (slug: string) => pathname === `/lesson/${slug}`;
  const isActivePhase = (phaseId: string) => pathname.includes(`/course/${phaseId}`);

  return (
    <div className="flex flex-col h-full">
      {!mobile && (
        <div className="p-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Server className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-sm">Backend Mastery</p>
              <p className="text-xs text-muted-foreground">
                {courseData.totalLessons} lessons
              </p>
            </div>
          </Link>
        </div>
      )}

      <ScrollArea className="flex-1 py-2">
        <div className="px-2 space-y-1">
          {courseData.phases.map((phase) => {
            const Icon = iconMap[phase.icon] ?? Server;
            const isExpanded = expandedPhases.has(phase.id);
            const progress = getPhaseProgress(phase.id);
            const active = isActivePhase(phase.id);

            return (
              <div key={phase.id}>
                <button
                  onClick={() => togglePhase(phase.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors",
                    active
                      ? "bg-surface-elevated text-foreground"
                      : "text-foreground/70 hover:bg-surface-elevated/50 hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium truncate">
                        {phase.title}
                      </span>
                      <ChevronRight
                        className={cn(
                          "w-4 h-4 shrink-0 transition-transform",
                          isExpanded && "rotate-90"
                        )}
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1 bg-surface-elevated rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {progress}%
                      </span>
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-7 pr-2 py-1 space-y-0.5">
                        {phase.lessons.map((lesson) => {
                          const isActive = isActiveLesson(lesson.slug);
                          const complete = isLessonComplete(lesson.id);

                          return (
                            <Link
                              key={lesson.id}
                              to={`/lesson/${lesson.slug}`}
                              className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
                                isActive
                                  ? "bg-primary/10 text-primary font-medium"
                                  : "text-foreground/60 hover:text-foreground hover:bg-surface-elevated/50"
                              )}
                            >
                              {complete ? (
                                <Check className="w-3.5 h-3.5 text-success shrink-0" />
                              ) : (
                                <span className="w-3.5 h-3.5 rounded-full border border-border-strong shrink-0" />
                              )}
                              <span className="truncate">{lesson.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
