import { SidebarNav } from "./SidebarNav";

interface CourseLayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
  showToc?: boolean;
  tableOfContents?: React.ReactNode;
}

export function CourseLayout({
  children,
  showSidebar = true,
  showToc = false,
  tableOfContents,
}: CourseLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Left Sidebar - Desktop */}
        {showSidebar && (
          <aside className="hidden lg:flex flex-col w-72 h-[calc(100vh-4rem)] sticky top-16 border-r border-border bg-surface/30">
            <SidebarNav />
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="w-full py-10 md:py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-5 md:px-6 lg:px-8">
              {children}
            </div>
          </div>
        </main>

        {/* Right Sidebar - TOC */}
        {showToc && tableOfContents && (
          <aside className="hidden xl:block w-56 h-[calc(100vh-4rem)] sticky top-16 p-5 border-l border-border bg-surface/30 overflow-y-auto">
            {tableOfContents}
          </aside>
        )}
      </div>
    </div>
  );
}

