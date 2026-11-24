import dynamic from "next/dynamic";
import Hero from "@/components/pages/Hero";
import AboutSection from "@/components/pages/AboutSection";
import TopProjects from "@/components/pages/TopProjects";

// Lazy-load below-the-fold sections with ssr: true to reduce initial JS evaluation & optimize INP/TBT
const TopBlog = dynamic(() => import("@/components/pages/TopBlog"));
const StatsSection = dynamic(() => import("@/components/pages/StatsSection"));
const JourneySection = dynamic(() => import("@/components/pages/JourneySection"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <TopProjects />
      <TopBlog />
      <StatsSection />
      <JourneySection />
    </>
  );
}
