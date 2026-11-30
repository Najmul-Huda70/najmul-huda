import type { Metadata } from "next";
import {
  getSkillItems,
  getEducations,
  getExperiences,
  getCertificates,
} from "@/lib/action";
import ResumeTabs from "@/components/pages/ResumeTabs";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Explore Najmul Huda's technical skills, education, experience, and certifications.",
};

export const dynamic = "force-dynamic";

export default async function ResumePage() {
  const [skills, educations, experiences, certificates] = await Promise.all([
    getSkillItems(),
    getEducations(),
    getExperiences(),
    getCertificates(),
  ]);

  return (
    <section className="py-12 sm:py-16 md:py-20" aria-label="Resume">
      <ResumeTabs
        skills={skills}
        educations={educations}
        experiences={experiences}
        certificates={certificates}
      />
    </section>
  );
}
