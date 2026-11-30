"use client";

import { useState } from "react";
import type {
  SkillItem,
  EducationItem,
  ExperienceItem,
  CertificateItem,
} from "@/models/types";
import SkillsSection from "@/components/pages/SkillsSection";
import EducationSection from "@/components/pages/EducationSection";
import ExperienceSection from "@/components/pages/ExperienceSection";
import CertificatesSection from "@/components/pages/CertificatesSection";
import { WatermarkHeading } from "@/components/ui/watermark-heading";

interface ResumeTabsProps {
  skills: SkillItem[];
  educations: EducationItem[];
  experiences: ExperienceItem[];
  certificates: CertificateItem[];
}

type TabType = "all" | "education" | "skills" | "experience" | "certificate";

const TABS: { id: TabType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "certificate", label: "Certificates" },
];

export default function ResumeTabs({
  skills,
  educations,
  experiences,
  certificates,
}: ResumeTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const showEducation =
    (activeTab === "all" && educations.length > 0) ||
    activeTab === "education";
  const showSkills =
    (activeTab === "all" && skills.length > 0) || activeTab === "skills";
  const showExperience =
    (activeTab === "all" && experiences.length > 0) ||
    activeTab === "experience";
  const showCertificates =
    (activeTab === "all" && certificates.length > 0) ||
    activeTab === "certificate";

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* Filter Tab Buttons */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Resume sections"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all duration-200 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isActive
                    ? "bg-brand-surface text-black border-brand-surface font-semibold shadow-sm"
                    : "bg-card text-text border-brand/45 hover:bg-surface hover:border-brand"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-16 sm:space-y-20">
        {showEducation && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <WatermarkHeading watermark="EDUCATION" heading="Education" />
            </div>
            <EducationSection items={educations} />
          </div>
        )}

        {showSkills && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <WatermarkHeading watermark="SKILLS" heading="Skills" />
            </div>
            <SkillsSection skills={skills} />
          </div>
        )}

        {showExperience && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <WatermarkHeading watermark="EXPERIENCE" heading="Experience" />
            </div>
            <ExperienceSection items={experiences} />
          </div>
        )}

        {showCertificates && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <WatermarkHeading
                watermark="CERTIFICATES"
                heading="Certificates"
              />
            </div>
            <CertificatesSection items={certificates} />
          </div>
        )}
      </div>
    </div>
  );
}
