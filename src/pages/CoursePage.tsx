import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
  Clock,
  BookOpen,
  Users,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { Container, PageHeader } from "@/components/layout/Container";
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

const difficultyColors = {
  beginner: "text-success bg-success/10",
  intermediate: "text-warning bg-warning/10",
  advanced: "text-danger bg-danger/10",
};

export default function CoursePage() {
  const { getPhaseProgress, isLessonComplete, getTotalProgress } = useProgressStore();
  const totalProgress = getTotalProgress();

  return (
    <div className="min-h-screen w-full py-12 md:py-16">
      <Container size="xl">
        <PageHeader
          title={courseData.title}
          description={courseData.description}
        />

        <div className="flex flex-wrap items-center gap-6 mb-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><BookOpen className="w-4 h-4" />{courseData.totalLessons} lessons</span>
          <span className="flex items-center gap-2"><Users className="w-4 h-4" />{courseData.phases.length} phases</span>
          <span className="flex items-center gap-2"><Trophy className="w-4 h-4" />{courseData.totalProjects} projects</span>
        </div>

        <div className="mb-12 max-w-15xl px-4">
          <div className="flex items-center justify-between mb-4 ">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm text-muted-foreground">{totalProgress}%</span>
          </div>
          <ProgressBar value={totalProgress} showLabel />
        </div>

        <div className="space-y-6">
          {courseData.phases.map((phase, index) => {
            const Icon = iconMap[phase.icon] ?? Server;
            const progress = getPhaseProgress(phase.id);
            const completedCount = phase.lessons.filter((l) => isLessonComplete(l.id)).length;

            return (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-border bg-surface overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="text-xs text-muted-foreground font-medium">Phase {phase.number}</span>
                        <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                          {phase.lessons.length} lessons
                        </Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {phase.estimatedDuration}
                        </span>
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold">{phase.title}</h2>
                      <p className="text-sm md:text-base text-foreground/60 mt-1">{phase.description}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">
                        {completedCount}/{phase.lessons.length} completed
                      </span>
                      <span className="text-xs text-muted-foreground">{progress}%</span>
                    </div>
                    <ProgressBar value={progress} />
                  </div>
                </div>

                <div className="border-t border-border divide-y divide-border/50">
                  {phase.lessons.map((lesson) => {
                    const complete = isLessonComplete(lesson.id);

                    return (
                      <Link
                        key={lesson.id}
                        to={`/lesson/${lesson.slug}`}
                        className="flex items-center gap-4 px-6 md:px-8 py-4 hover:bg-surface-hover/50 transition-colors group"
                      >
                        <div className={cn(
                          "w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0",
                          complete ? "border-success bg-success text-primary-foreground" : "border-border-strong"
                        )}>
                          {complete && <span className="w-2.5 h-2.5 rounded-full bg-primary-foreground" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm md:text-base font-medium group-hover:text-primary transition-colors truncate">
                            {lesson.title}
                          </p>
                          <p className="text-xs md:text-sm text-muted-foreground truncate">{lesson.description}</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <Badge className={cn("text-[10px] capitalize", difficultyColors[lesson.difficulty])} variant="outline">
                            {lesson.difficulty}
                          </Badge>
                          <span className="hidden sm:inline text-xs text-muted-foreground">{lesson.estimatedReadTime} min</span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
