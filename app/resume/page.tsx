import type { Metadata } from "next";
import {
  PORTFOLIO_SKILLS,
  PORTFOLIO_EDUCATIONS,
  PORTFOLIO_CERTIFICATES,
} from "@/lib/portfolio-data";
import ResumeTabs from "@/components/pages/resume/ResumeTabs";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Explore Najmul Huda's technical skills, education, and certifications.",
};

export default function ResumePage() {
  return (
    <section className="py-12 sm:py-16 md:py-20" aria-label="Resume">
      <ResumeTabs
        skills={PORTFOLIO_SKILLS}
        educations={PORTFOLIO_EDUCATIONS}
        certificates={PORTFOLIO_CERTIFICATES}
      />
    </section>
  );
}
