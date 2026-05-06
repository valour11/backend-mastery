import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Bookmark } from "@/types";

interface BookmarkState {
  bookmarks: Bookmark[];
  toggleBookmark: (lessonId: string, title: string, phaseId: string) => void;
  isBookmarked: (lessonId: string) => boolean;
  getBookmarks: () => Bookmark[];
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      toggleBookmark: (lessonId, title, phaseId) => {
        const { bookmarks } = get();
        const exists = bookmarks.find((b) => b.lessonId === lessonId);
        if (exists) {
          set({ bookmarks: bookmarks.filter((b) => b.lessonId !== lessonId) });
        } else {
          set({
            bookmarks: [
              ...bookmarks,
              { lessonId, title, phaseId, bookmarkedAt: new Date().toISOString() },
            ],
          });
        }
      },
      isBookmarked: (lessonId) => {
        return get().bookmarks.some((b) => b.lessonId === lessonId);
      },
      getBookmarks: () => {
        return get().bookmarks;
      },
    }),
    {
      name: "backend-mastery-bookmarks",
    },
  ),
);
