import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, BookmarkIcon, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { useProgressStore } from "@/store/progress";
import { useBookmarkStore } from "@/store/bookmarks";
import { getLessonBySlug, getNextLesson, getPrevLesson, getPhaseById } from "@/data/course";
import { CourseLayout } from "@/components/layout/CourseLayout";
import { TableOfContents } from "@/components/layout/TableOfContents";
import { useLessonMDX } from "@/lib/mdx";
import { Callout } from "@/components/common/Callout";
import { CodeBlock } from "@/components/common/CodeBlock";

const mdxComponents = { Callout, CodeBlock };


export default function LessonPage() {
  const { slug } = useParams<{ slug: string }>();
  const lesson = slug ? getLessonBySlug(slug) : undefined;
  const prevLesson = slug ? getPrevLesson(slug) : null;
  const nextLesson = slug ? getNextLesson(slug) : null;
  const phase = lesson ? getPhaseById(lesson.phaseId) : null;
  const { isLessonComplete, markComplete, markIncomplete } = useProgressStore();
  const { isBookmarked, toggleBookmark } = useBookmarkStore();

  const { content: LessonContent, loading, error } = useLessonMDX(slug);

  const complete = lesson ? isLessonComplete(lesson.id) : false;
  const bookmarked = lesson ? isBookmarked(lesson.id) : false;

  return (
    <CourseLayout
      showToc
      showSidebar
      tableOfContents={
        <TableOfContents estimatedReadTime={lesson?.estimatedReadTime} />
      }
    >
      <Breadcrumbs
        items={[
          { label: "Course", href: "/course" },
          { label: phase?.title ?? "", href: `/course/${lesson?.phaseId}` },
          { label: lesson?.title ?? "" },
        ]}
        className="mb-8"
      />

      {lesson && (
        <>
          <div className="flex items-start justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                  Phase {phase?.number}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs capitalize ${
                    lesson.difficulty === "beginner" ? "text-success bg-success/10" :
                    lesson.difficulty === "intermediate" ? "text-warning bg-warning/10" :
                    "text-danger bg-danger/10"
                  }`}
                >
                  {lesson.difficulty}
                </Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {lesson.estimatedReadTime} min
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">{lesson.title}</h1>
              <p className="mt-3 text-foreground/60 text-lg leading-relaxed">{lesson.description}</p>
            </div>
            <button
              onClick={() => lesson && toggleBookmark(lesson.id, lesson.title, lesson.phaseId)}
              className={`p-2 rounded-lg border border-border hover:bg-surface-elevated transition-colors shrink-0 ${bookmarked ? "text-primary" : "text-muted-foreground"}`}
            >
              <BookmarkIcon className="w-5 h-5" />
            </button>
          </div>

          {loading && (
            <div className="space-y-4 animate-pulse">
              <div className="h-4 bg-surface-elevated rounded w-3/4" />
              <div className="h-4 bg-surface-elevated rounded w-full" />
              <div className="h-4 bg-surface-elevated rounded w-5/6" />
              <div className="h-32 bg-surface-elevated rounded w-full" />
              <div className="h-4 bg-surface-elevated rounded w-full" />
              <div className="h-4 bg-surface-elevated rounded w-2/3" />
            </div>
          )}

          {error && (
            <div className="p-5 rounded-xl border border-danger/30 bg-danger/5 text-danger text-sm">
              {error}
            </div>
          )}

          {!loading && !error && LessonContent && (
            <div className="lesson-content">
              <LessonContent components={mdxComponents} />
            </div>
          )}

          {!loading && !error && !LessonContent && (
            <div className="text-center py-24">
              <h1 className="text-2xl font-bold mb-4">Content Coming Soon</h1>
              <p className="text-muted-foreground mb-6">This lesson is being prepared. Check back soon!</p>
              <Button render={(props) => <Link to="/course" {...props} />}>Back to Course</Button>
            </div>
          )}

          <Separator className="my-10" />

          <div className="flex items-center justify-between gap-4">
            {prevLesson ? (
              <Link to={`/lesson/${prevLesson.slug}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-4 h-4" />
                {prevLesson.title}
              </Link>
            ) : <div />}
            {nextLesson && (
              <Link to={`/lesson/${nextLesson.slug}`} className="flex items-center gap-2 text-sm text-primary hover:text-primary-hover transition-colors">
                Next: {nextLesson.title}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </>
      )}

      {!lesson && (
        <div className="text-center py-24">
          <h1 className="text-2xl font-bold mb-4">Lesson not found</h1>
          <p className="text-muted-foreground mb-6">This lesson doesn&apos;t exist yet.</p>
          <Button render={(props) => <Link to="/course" {...props} />}>Back to Course</Button>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-40">
        <Button
          onClick={() => lesson && (complete ? markIncomplete(lesson.id) : markComplete(lesson.id))}
          className={`gap-2 shadow-lg ${complete ? "bg-success hover:bg-success/90" : "bg-primary hover:bg-primary-hover"}`}
        >
          {complete ? <><Check className="w-4 h-4" /> Completed</> : "Mark as Complete"}
        </Button>
      </div>
    </CourseLayout>
  );
}
