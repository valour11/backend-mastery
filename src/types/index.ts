export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  phaseId: string;
  order: number;
  estimatedReadTime: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  contentPath: string;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  estimatedDuration: string;
}

export interface Course {
  title: string;
  description: string;
  phases: Phase[];
  totalLessons: number;
  totalProjects: number;
}

export interface UserProgress {
  completedLessons: string[];
  currentLesson: string | null;
  phaseProgress: Record<string, number>;
  totalProgress: number;
  streak: number;
  lastActive: string;
  startedAt: string;
}

export interface Bookmark {
  lessonId: string;
  title: string;
  phaseId: string;
  bookmarkedAt: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  techStack: string[];
  features: string[];
  apiEndpoints: { method: string; path: string; description: string }[];
  databaseSchema: string;
  architecture: string;
  folderStructure: string;
  deploymentGuide: string;
  scalingConsiderations: string[];
  estimatedBuildTime: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  type: "article" | "video" | "tool" | "documentation" | "course";
  icon: string;
}

export interface CalloutProps {
  type: "info" | "warning" | "danger" | "success" | "tip";
  title?: string;
  children: React.ReactNode;
}

export interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
  terminal?: boolean;
  collapsible?: boolean;
  highlightedLines?: number[];
}
