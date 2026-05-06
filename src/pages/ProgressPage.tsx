import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Award, ArrowRight } from "lucide-react";
import { Container, PageHeader } from "@/components/layout/Container";
import { useProgressStore } from "@/store/progress";
import { courseData, getAllLessons } from "@/data/course";

export default function ProgressPage() {
  const { completedLessons, getTotalProgress, getPhaseProgress, streak, startedAt } = useProgressStore();
  const totalProgress = getTotalProgress();
  const allLessons = getAllLessons();
  const completedCount = completedLessons.length;
  const remaining = allLessons.length - completedCount;
  const startDate = new Date(startedAt);
  const daysSinceStart = Math.max(1, Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="min-h-screen w-full py-12 md:py-16">
      <Container size="xl">
        <PageHeader title="Progress" />

        <div className="p-10 md:p-14 rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-elevated mb-12">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="relative w-36 h-36 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" strokeWidth="8" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-primary)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${totalProgress * 3.14} ${314 - totalProgress * 3.14}`} className="transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold">{totalProgress}%</span>
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold mb-3">Keep going!</h2>
              <p className="text-foreground/60 mb-6 text-lg">You&apos;ve completed {completedCount} of {allLessons.length} lessons.</p>
              <div className="flex flex-wrap gap-8 text-base">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" />{completedCount} completed</span>
                <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-muted-foreground" />{remaining} remaining</span>
                <span className="flex items-center gap-2"><Award className="w-5 h-5 text-warning" />{streak} day streak</span>
                <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-muted-foreground" />{daysSinceStart} days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold mb-6">Phase Breakdown</h2>
          {courseData.phases.map((phase) => {
            const progress = getPhaseProgress(phase.id);
            const phaseLessons = allLessons.filter((l) => l.phaseId === phase.id);
            const completed = phaseLessons.filter((l) => completedLessons.includes(l.id)).length;

            return (
              <motion.div key={phase.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="p-6 md:p-8 rounded-2xl border border-border bg-surface">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground">{completed}/{phaseLessons.length} lessons</p>
                  </div>
                  <Link to={`/course/${phase.id}`} className="flex items-center gap-1 text-sm text-primary hover:text-primary-hover">
                    View <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="h-3 bg-surface-elevated rounded-full overflow-hidden">
                  <motion.div className="h-full bg-primary rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.8 }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
