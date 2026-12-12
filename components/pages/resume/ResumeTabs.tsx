"use client";

import { useState } from "react";
import type {
  SkillItem,
  EducationItem,
  CertificateItem,
} from "@/models/types";
import SkillsSection from "@/components/pages/resume/SkillsSection";
import ScrollTimeline from "@/components/pages/resume/EducationSection";
import CertificatesSection from "@/components/pages/resume/CertificatesSection";
import { WatermarkHeading } from "@/components/ui/watermark-heading";
import { Button } from "@/components/ui/button";
import GithubGraph from "./GithubGraph";
import CodeforcesStats from "./CodeforcesStats";

interface ResumeTabsProps {
  skills: SkillItem[];
  educations: EducationItem[];
  certificates: CertificateItem[];
}

type TabType = "all" | "education" | "skills" | "certificate";

const TABS: { id: TabType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certificate", label: "Certificates" },
];

export default function ResumeTabs({
  skills,
  educations,
  certificates,
}: ResumeTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const showEducation =
    (activeTab === "all" && educations.length > 0) ||
    activeTab === "education";
  const showSkills =
    (activeTab === "all" && skills.length > 0) || activeTab === "skills";
  const showCertificates =
    (activeTab === "all" && certificates.length > 0) ||
    activeTab === "certificate";

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* Filter Tab Buttons */}
      <div className="flex justify-center">
        <div
          role="group"
          aria-label="Filter resume sections"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                variant={isActive ? "brand" : "outline"}
                onClick={() => setActiveTab(tab.id)}
                className={
                  isActive ? "font-semibold" : "border-brand/45 text-text"
                }
              >
                {tab.label}
              </Button>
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
            <ScrollTimeline />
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

        {showCertificates && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <WatermarkHeading
                watermark="ACHIEVEMENTS"
                heading="Certificates"
              />
            </div>
            <CertificatesSection items={certificates} />
          </div>
        )}
        <div className="space-y-8">
          <div className="flex justify-center">
            <WatermarkHeading
              watermark="PROBLEM SOLVING"
              heading="Codeforces"
            />
          </div>
          <CodeforcesStats />
        </div>

        <div className="space-y-8">
          <div className="flex justify-center">
            <WatermarkHeading
              watermark="GITHUB"
              heading="GitHub"
            />
          </div>
          <GithubGraph />
        </div>
      </div>
    </div>
  );
}
