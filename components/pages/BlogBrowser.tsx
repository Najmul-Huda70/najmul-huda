"use client";

import React, { useState, useMemo } from "react";
import type { BlogPost, CategoryItem } from "@/models/types";
import EmptyState from "@/components/shared/EmptyState";
import { useSession } from "@/lib/auth-client";
import { motion, AnimatePresence } from "framer-motion";
import { AdminLinkBtn } from "@/components/ui/ActionBtn";
import { SearchInput } from "@/components/ui/search-input";
import { FilterPills } from "@/components/ui/filter-pills";
import BlogCard from "./BlogCard";

interface BlogBrowserProps {
  posts: BlogPost[];
  categories: CategoryItem[];
}

export default function BlogBrowser({ posts, categories }: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: session } = useSession();
  const isAdmin = session && session?.user;

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "all" ||
        post.category.toLowerCase() === activeCategory.toLowerCase();
      const haystack =
        `${post.title} ${post.excerpt} ${post.tags?.join(" ")} ${post.category}`.toLowerCase();
      const matchesQuery = q === "" || haystack.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, activeCategory]);

  const filterItems = useMemo(() => {
    return [
      { id: "all", label: "All Categories", count: posts.length },
      ...categories.map((c) => ({
        id: c.slug,
        label: c.label,
        count: posts.filter((p) => p.category?.toLowerCase() === c.slug.toLowerCase()).length,
      })),
    ];
  }, [categories, posts]);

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
              placeholder="Search articles, topics..."
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="font-mono text-xs text-muted">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </div>
            {isAdmin && (
              <AdminLinkBtn
                href="/admin/blog/add"
                label="Write Article"
                variant="underline"
              />
            )}
          </div>
        </div>

        {/* Category pills */}
        <FilterPills
          items={filterItems}
          selectedId={activeCategory}
          onSelect={(id) => setActiveCategory(id)}
        />
      </div>

      {/* Blog grid */}
      <AnimatePresence mode="wait">
        {filteredPosts.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <EmptyState
              badge="[ UPCOMING ARTICLES ]"
              title="Upcoming Blog Posts"
              description="No blog posts found matching your criteria. New articles and technical write-ups are coming soon!"
            />
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filteredPosts.map((post, i) => (
              <motion.div
                key={post._id}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
