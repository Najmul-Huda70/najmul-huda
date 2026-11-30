import type { Metadata } from "next";
import {
  PORTFOLIO_SKILLS,
  PORTFOLIO_EDUCATIONS,
  PORTFOLIO_EXPERIENCES,
  PORTFOLIO_CERTIFICATES,
} from "@/lib/portfolio-data";
import ResumeTabs from "@/components/pages/ResumeTabs";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Explore Najmul Huda's technical skills, education, experience, and certifications.",
};

export default function ResumePage() {
  return (
    <section className="py-12 sm:py-16 md:py-20" aria-label="Resume">
      <ResumeTabs
        skills={PORTFOLIO_SKILLS}
        educations={PORTFOLIO_EDUCATIONS}
        experiences={PORTFOLIO_EXPERIENCES}
        certificates={PORTFOLIO_CERTIFICATES}
      />
    </section>
  );
}
