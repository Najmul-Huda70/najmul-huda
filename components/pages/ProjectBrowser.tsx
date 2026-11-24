"use client";

import { useMemo, useState } from "react";
import type { Work, CategoryItem } from "@/models/types";
import ProjectCard from "@/components/pages/ProjectCard";
import { useSession } from "@/lib/auth-client";
import EmptyState from "@/components/shared/EmptyState";
import { motion, AnimatePresence } from "framer-motion";
import { AdminLinkBtn } from "@/components/ui/ActionBtn";
import { SearchInput } from "@/components/ui/search-input";
import { FilterPills } from "@/components/ui/filter-pills";

interface ProjectBrowserProps {
  works: Work[];
  categories: CategoryItem[];
}

export default function ProjectBrowser({ works, categories }: ProjectBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: session } = useSession();
  const isAdmin = session && session?.user;

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return works.filter((work) => {
      const matchesCategory =
        activeCategory === "all" ||
        work.category?.toLowerCase() === activeCategory.toLowerCase();
      const haystack =
        `${work.title} ${work.short_description} ${work.tags?.join(" ") || ""} ${work.category}`.toLowerCase();
      const matchesQuery = q === "" || haystack.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [works, query, activeCategory]);

  const filterItems = useMemo(() => {
    return [
      { id: "all", label: "All Categories", count: works.length },
      ...categories.map((c) => ({
        id: c.slug,
        label: c.label,
        count: works.filter((w) => w.category?.toLowerCase() === c.slug.toLowerCase()).length,
      })),
    ];
  }, [categories, works]);

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="border-b border-border pb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              placeholder="Search projects..."
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="font-mono text-xs text-muted">
              {filteredWorks.length}{" "}
              {filteredWorks.length === 1 ? "project" : "projects"}
            </div>
            {isAdmin && (
              <AdminLinkBtn
                href="/admin/projects/add"
                label="Add Project"
                variant="underline"
              />
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <FilterPills
          items={filterItems}
          selectedId={activeCategory}
          onSelect={(id) => setActiveCategory(id)}
        />
      </div>

      {/* Project grid */}
      <AnimatePresence mode="wait">
        {filteredWorks.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <EmptyState
              badge="[ UPCOMING PROJECTS ]"
              title="Upcoming Projects"
              description="No projects match your current filter or search query. Upcoming builds and case studies coming soon!"
            />
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filteredWorks.map((work, i) => (
              <motion.div
                key={work._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard work={work} index={i} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
