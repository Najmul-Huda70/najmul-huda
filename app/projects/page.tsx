import type { Metadata } from "next";
import { Zap } from "lucide-react";
import { PORTFOLIO_WORKS } from "@/lib/portfolio-data";
import ProjectCard from "@/components/pages/projects/ProjectCard";
import { WatermarkHeading } from "@/components/ui/watermark-heading";
import EmptyState from "@/components/shared/EmptyState";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A curated collection of full-stack web apps, tools, and problem-solving builds by Najmul Huda.",
};

export default function ProjectsPage() {
  const sorted = [...PORTFOLIO_WORKS].sort(
    (a, b) => (b.year || 0) - (a.year || 0)
  );

  return (
    <section className="py-12 sm:py-16 md:py-20" aria-label="Projects">
      {/* Watermark Header + Short Description */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
        <div className="mb-4">
          <WatermarkHeading
            watermark="PROJECTS"
            heading="All Projects"
            as="h1"
          />
        </div>
        <p className="font-sans text-text2 text-sm sm:text-base leading-relaxed">
          A curated collection of full-stack web apps, tools, and
          problem-solving builds crafted with clean code and modern UI.
        </p>
      </div>

      {/* Projects Grid */}
      {sorted.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Projects will appear here soon."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((work, i) => (
              <ProjectCard key={work._id} work={work} index={i} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-lg border border-brand/30 bg-card px-5 py-2.5 shadow-sm">
              <Zap className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
              <span className="font-sans text-xs sm:text-sm font-medium text-text2">
                More projects coming soon...
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
