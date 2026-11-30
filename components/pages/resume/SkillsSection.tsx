import type { SkillItem } from "@/models/types";
import EmptyState from "@/components/shared/EmptyState";

const DEFAULT_CATEGORY_SUBTITLES: Record<string, string> = {
  frontend: "Modern & responsive interfaces",
  "frontend & state": "UI frameworks, hooks & data caching",
  backend: "Server-side solutions",
  "backend & database": "APIs, ORMs & data persistence",
  tools: "Development tools",
  "performance & tools": "Core Web Vitals, workflow & deployment",
  languages: "Programming expertise",
  language: "Programming expertise",
  others: "Core competencies",
};

export default function SkillsSection({ skills }: { skills: SkillItem[] }) {
  if (!skills || skills.length === 0) {
    return (
      <EmptyState
        badge="[ UPCOMING SKILLS ]"
        title="Upcoming Skill Metrics"
        description="Detailed skill proficiencies and technology stack are currently being updated. Coming soon!"
      />
    );
  }

  const categories: string[] = [];
  const groupedSkills: Record<string, SkillItem[]> = {};

  for (const skill of skills) {
    const cat = skill.category || "Others";
    if (!groupedSkills[cat]) {
      groupedSkills[cat] = [];
      categories.push(cat);
    }
    groupedSkills[cat].push(skill);
  }

  return (
    <div className="py-2">
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm divide-y divide-border">
        {categories.map((cat) => {
          const items = groupedSkills[cat] || [];
          const subtitle =
            items[0]?.subtitle ||
            DEFAULT_CATEGORY_SUBTITLES[cat.toLowerCase()] ||
            "Technical expertise";

          return (
            <div
              key={cat}
              className="p-5 sm:p-6 flex flex-col md:flex-row md:items-start gap-4 md:gap-8 hover:bg-surface2/35 transition-colors duration-150"
            >
              {/* Left Column: Category Info */}
              <div className="md:w-64 shrink-0 min-w-0">
                <h3 className="font-sans text-sm sm:text-base font-bold text-text leading-snug">
                  {cat}
                </h3>
                <p className="text-xs text-text3 font-sans mt-0.5 truncate">
                  {subtitle}
                </p>
              </div>

              {/* Right Column: Skill Pills */}
              <div className="flex-1 flex flex-wrap items-center gap-2 md:pt-0.5">
                {items.map((skill) => (
                  <span
                    key={skill._id || skill.name}
                    className="inline-flex items-center rounded-lg border border-border bg-surface2/70 px-3 py-1.5 font-sans text-xs sm:text-[13px] font-medium text-text2 hover:border-brand/50 hover:bg-brand-surface/15 hover:text-text transition-colors duration-150"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
