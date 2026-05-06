import { Routes, Route } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import LandingPage from "@/pages/LandingPage";
import CoursePage from "@/pages/CoursePage";
import DashboardPage from "@/pages/DashboardPage";
import ProgressPage from "@/pages/ProgressPage";
import ProjectsPage from "@/pages/ProjectsPage";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import LessonPage from "@/pages/LessonPage";
import ResourcesPage from "@/pages/ResourcesPage";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col overflow-x-hidden antialiased">
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/course" element={<CoursePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/lesson/:slug" element={<LessonPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
      </Routes>
    </div>
  );
}
