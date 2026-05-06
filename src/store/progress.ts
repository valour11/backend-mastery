import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getAllLessons } from "@/data/course";
import type { UserProgress } from "@/types";

interface ProgressState {
  completedLessons: string[];
  currentLesson: string | null;
  streak: number;
  lastActive: string;
  startedAt: string;
  markComplete: (lessonId: string) => void;
  markIncomplete: (lessonId: string) => void;
  setCurrentLesson: (lessonId: string) => void;
  getPhaseProgress: (phaseId: string) => number;
  getTotalProgress: () => number;
  isLessonComplete: (lessonId: string) => boolean;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completedLessons: [],
      currentLesson: null,
      streak: 0,
      lastActive: new Date().toISOString(),
      startedAt: new Date().toISOString(),
      markComplete: (lessonId) => {
        const { completedLessons } = get();
        if (!completedLessons.includes(lessonId)) {
          set({
            completedLessons: [...completedLessons, lessonId],
            lastActive: new Date().toISOString(),
            streak: get().streak + 1,
          });
        }
      },
      markIncomplete: (lessonId) => {
        set({
          completedLessons: get().completedLessons.filter((id) => id !== lessonId),
        });
      },
      setCurrentLesson: (lessonId) => {
        set({ currentLesson: lessonId });
      },
      getPhaseProgress: (phaseId) => {
        const lessons = getAllLessons().filter((l) => l.phaseId === phaseId);
        if (lessons.length === 0) return 0;
        const completed = lessons.filter((l) =>
          get().completedLessons.includes(l.id),
        ).length;
        return Math.round((completed / lessons.length) * 100);
      },
      getTotalProgress: () => {
        const allLessons = getAllLessons();
        if (allLessons.length === 0) return 0;
        const completed = get().completedLessons.length;
        return Math.round((completed / allLessons.length) * 100);
      },
      isLessonComplete: (lessonId) => {
        return get().completedLessons.includes(lessonId);
      },
    }),
    {
      name: "backend-mastery-progress",
    },
  ),
);
