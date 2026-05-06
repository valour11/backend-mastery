"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, Search, BookOpen } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SidebarNav } from "./SidebarNav";
import { SearchModal } from "@/components/common/SearchModal";

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="flex items-center justify-between h-16 px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger className="md:hidden p-2 rounded-lg hover:bg-surface-elevated transition-colors">
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0 bg-surface border-border">
                <SidebarNav mobile />
              </SheetContent>
            </Sheet>

            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-base hidden sm:inline">
                Backend Mastery
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/course"
              className="px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-surface-elevated transition-colors"
            >
              Course
            </Link>
            <Link
              to="/projects"
              className="px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-surface-elevated transition-colors"
            >
              Projects
            </Link>
            <Link
              to="/resources"
              className="px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-surface-elevated transition-colors"
            >
              Resources
            </Link>
            <Link
              to="/dashboard"
              className="px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-surface-elevated transition-colors"
            >
              Dashboard
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-surface-elevated text-sm text-muted-foreground hover:text-foreground hover:border-border-strong transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 ml-2 px-1.5 py-0.5 rounded bg-surface border border-border text-[10px]">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
