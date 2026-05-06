import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle2, TrendingUp, Clock, ArrowRight } from "lucide-react";
import { Container, PageHeader } from "@/components/layout/Container";
import { ProgressBar } from "@/components/common/ProgressBar";
import { useProgressStore } from "@/store/progress";
import { useBookmarkStore } from "@/store/bookmarks";
import { courseData, getAllLessons } from "@/data/course";

export default function DashboardPage() {
  const { getTotalProgress, completedLessons, streak } = useProgressStore();
  const { bookmarks } = useBookmarkStore();
  const totalProgress = getTotalProgress();
  const totalLessons = getAllLessons().length;
  const recentLessons = getAllLessons().slice(0, 5);

  return (
    <div className="min-h-screen w-full py-12 md:py-16">
      <Container size="xl">
        <PageHeader title="Dashboard" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-border bg-surface">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp className="w-5 h-5 text-primary" /></div>
            </div>
            <p className="text-3xl font-bold">{totalProgress}%</p>
            <p className="text-sm text-muted-foreground mt-1">Overall Progress</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="p-6 rounded-2xl border border-border bg-surface">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center"><CheckCircle2 className="w-5 h-5 text-success" /></div>
            </div>
            <p className="text-3xl font-bold">{completedLessons.length}/{totalLessons}</p>
            <p className="text-sm text-muted-foreground mt-1">Lessons Completed</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl border border-border bg-surface">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-warning/10 flex items-center justify-center"><Clock className="w-5 h-5 text-warning" /></div>
            </div>
            <p className="text-3xl font-bold">{streak}</p>
            <p className="text-sm text-muted-foreground mt-1">Day Streak</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="p-6 rounded-2xl border border-border bg-surface">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen className="w-5 h-5 text-accent" /></div>
            </div>
            <p className="text-3xl font-bold">{bookmarks.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Bookmarked</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="p-8 rounded-2xl border border-border bg-surface">
            <h2 className="font-semibold text-xl mb-6">Phase Progress</h2>
            <div className="space-y-5">
              {courseData.phases.map((phase) => {
                const phaseLessons = getAllLessons().filter((l) => l.phaseId === phase.id);
                const completed = phaseLessons.filter((l) => completedLessons.includes(l.id)).length;
                const pct = phaseLessons.length > 0 ? Math.round((completed / phaseLessons.length) * 100) : 0;
                return (
                  <div key={phase.id}>
                    <div className="flex items-center justify-between mb-2">
                      <Link to={`/course/${phase.id}`} className="text-sm font-medium hover:text-primary transition-colors">{phase.title}</Link>
                      <span className="text-xs text-muted-foreground">{pct}%</span>
                    </div>
                    <ProgressBar value={pct} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-border bg-surface">
            <h2 className="font-semibold text-xl mb-6">Continue Learning</h2>
            <div className="space-y-2">
              {recentLessons.map((lesson) => (
                <Link key={lesson.id} to={`/lesson/${lesson.slug}`} className="flex items-center gap-3 p-4 rounded-xl hover:bg-surface-hover transition-colors group">
                  <div className={`w-2.5 h-2.5 rounded-full ${completedLessons.includes(lesson.id) ? "bg-success" : "bg-muted-foreground"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base font-medium group-hover:text-primary transition-colors truncate">{lesson.title}</p>
                    <p className="text-xs text-muted-foreground">{lesson.estimatedReadTime} min</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
