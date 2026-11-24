import type { Metadata } from "next";
import { getWorks, getCategories } from "@/lib/action";
import ProjectBrowser from "@/components/pages/ProjectBrowser";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Projects — Case Studies",
  description:
    "A growing archive of full-stack apps, tools, and things I've built. Browse by category or search.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const [works, categories] = await Promise.all([
    getWorks(),
    getCategories("work"),
  ]);

  const sorted = [...works].sort((a, b) => (b.year || 0) - (a.year || 0));

  return (
    <section className="py-16">
      <SectionHeader
        badge="[ CASE STUDIES ]"
        title="All Projects."
        subtitle="A growing archive of full-stack apps, tools, and things I've built while learning. Browse by category, or search."
      />
      <ProjectBrowser works={sorted} categories={categories} />
    </section>
  );
}
