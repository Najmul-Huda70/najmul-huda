import Link from "next/link";
import ProjectCard from "@/components/pages/ProjectCard";
import { getWorks } from "@/lib/action";
import { MoveRight } from "lucide-react";
import TopProjectsSkeleton from "@/components/pages/TopProjectsSkeleton";
import { Suspense } from "react";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";

export default async function TopProjects() {
  const allWorks = await getWorks();
  const works = allWorks
    .filter((w) => w.featured)
    .sort((a, b) => (b.year || 0) - (a.year || 0));
  const hasWorks = works.length > 0;

  return (
    <Suspense fallback={<TopProjectsSkeleton />}>
      <section id="projects" className="py-20">
        <RevealOnScroll>
          <div className="font-mono text-[11px] tracking-[2px] text-muted mb-2 uppercase font-semibold">
            [ CASE STUDIES ]
          </div>
          <div className="flex items-end justify-between gap-4 my-4">
            <h2 className="font-serif italic text-[clamp(38px,6vw,58px)] text-text">
              The projects.
            </h2>
            <Link
              href="/projects"
              className="flex items-center gap-1.5 whitespace-nowrap font-mono text-xs tracking-wider text-muted hover:text-text transition-colors mb-2 group"
            >
              <MoveRight size={14} className="group-hover:translate-x-1 transition-transform" />
              View all
            </Link>
          </div>
          <p className="text-muted text-[15px] max-w-[520px] mb-10 font-sans">
            A selection of the projects I&apos;m proudest of — full-stack apps,
            competitive-programming tools, and open-source work.
          </p>
        </RevealOnScroll>

        {!hasWorks ? (
          <RevealOnScroll delay={0.2}>
            <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-xl text-center px-4 bg-card">
              <p className="font-mono text-[11px] tracking-[1px] text-muted mb-2">
                [ 00 / 00 ]
              </p>
              <h3 className="text-base text-text font-medium font-mono">
                New featured builds coming soon
              </h3>
            </div>
          </RevealOnScroll>
        ) : (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {works.map((work, i) => (
              <StaggerItem key={work._id}>
                <ProjectCard work={work} index={i} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>
    </Suspense>
  );
}
