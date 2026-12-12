"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import type { Activity } from "react-github-calendar";

type YearOption = "last" | number;
type Status = "loading" | "ready" | "error";
type GridConfig = { blockSize: number; blockMargin: number; fontSize: number };
type Payload = { year: YearOption; activities: Activity[]; total: number };

export type GithubGraphProps = {
  startYear?: number;
  profileUrl?: string;
};

const TOTAL_COLS = 53;
const MIN_BLOCK = 5;
const MAX_BLOCK = 14;

const GRID_THEME = {
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
};

const REVEAL_CSS = `
@keyframes gh-reveal {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
.gh-reveal { animation: gh-reveal 450ms ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .gh-reveal { animation: none; }
}

.gh-calendar-wrap,
.gh-calendar-wrap article,
.gh-calendar-wrap .react-activity-calendar {
  width: 100%;
  max-width: 100%;
}
.gh-calendar-wrap svg.react-activity-calendar__calendar {
  max-width: 100%;
  display: block;
}
`;

function buildYearOptions(
  startYear: number
): { value: YearOption; label: string }[] {
  const currentYear = new Date().getFullYear();
  const options: { value: YearOption; label: string }[] = [
    { value: "last", label: "Last year" },
  ];
  for (let y = currentYear; y >= startYear; y--) {
    options.push({ value: y, label: String(y) });
  }
  return options;
}

export default function GithubGraph({
  startYear = 2024,
  profileUrl = "https://github.com/Najmul-Huda70",
}: GithubGraphProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const yearOptions = useMemo(() => buildYearOptions(startYear), [startYear]);

  const [mounted, setMounted] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");
  const [grid, setGrid] = useState<GridConfig>({
    blockSize: 11,
    blockMargin: 3,
    fontSize: 12,
  });

  const [selectedYear, setSelectedYear] = useState<YearOption>("last");
  const [retryKey, setRetryKey] = useState(0);
  const [status, setStatus] = useState<Status>("loading");
  const [payload, setPayload] = useState<Payload | null>(null);

  useEffect(() => {
    setMounted(true);

    const readTheme = () => {
      const attrTheme = document.documentElement.getAttribute("data-theme");
      if (attrTheme === "light" || attrTheme === "dark") {
        setColorScheme(attrTheme);
        return;
      }
      const isDarkClass = document.documentElement.classList.contains("dark");
      setColorScheme(isDarkClass ? "dark" : "light");
    };

    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let frame = 0;
    const measure = () => {
      const width = el.clientWidth;
      if (!width) return;

      const isMobile = width < 640;
      const weekdayGutter = isMobile ? 28 : 38;
      const margin = width < 380 ? 1.5 : isMobile ? 2 : 3.5;
      const usableForBlocks =
        width - weekdayGutter - (TOTAL_COLS - 1) * margin;
      const rawSize = Math.floor(usableForBlocks / TOTAL_COLS);

      setGrid({
        blockSize: Math.max(MIN_BLOCK, Math.min(MAX_BLOCK, rawSize)),
        blockMargin: margin,
        fontSize: isMobile ? 10 : 12,
      });
    };

    measure();

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    ro.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [mounted]);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    fetch(`/api/github?year=${selectedYear}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        setPayload({
          year: selectedYear,
          activities: Array.isArray(json?.activities) ? json.activities : [],
          total: Number(json?.total ?? 0),
        });
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if ((err as Error)?.name === "AbortError") return;
        setStatus("error");
      });

    return () => controller.abort();
  }, [selectedYear, retryKey]);

  if (!mounted) {
    return (
      <div
        className="w-full h-[210px] rounded-xl border animate-pulse"
        style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
      />
    );
  }

  const activities = payload?.activities ?? [];
  const hasData = activities.length > 0;
  const shownYear = payload?.year ?? selectedYear;
  const periodLabel =
    shownYear === "last" ? "in the last year" : `in ${shownYear}`;
  const skeletonHeight = 7 * (grid.blockSize + grid.blockMargin) + 44;

  let body: React.ReactNode;

  if (status === "error") {
    body = (
      <div className="flex flex-col items-center gap-2 py-10 text-center">
        <p className="text-xs" style={{ color: "var(--muted)" }}>
          Could not load contributions.
        </p>
        <button
          type="button"
          onClick={() => setRetryKey((k) => k + 1)}
          className="text-xs font-medium underline underline-offset-4"
          style={{ color: "var(--text)" }}
        >
          Try again
        </button>
      </div>
    );
  } else if (!hasData && status === "loading") {
    body = (
      <div
        className="w-full animate-pulse rounded-lg"
        style={{ height: skeletonHeight, backgroundColor: "var(--surface2)" }}
      />
    );
  } else if (!hasData) {
    body = (
      <p
        className="py-10 text-center text-xs"
        style={{ color: "var(--muted)" }}
      >
        No contributions {periodLabel}.
      </p>
    );
  } else {
    body = (
      <div className="gh-reveal gh-calendar-wrap w-full overflow-x-auto">
        <div
          className="w-full min-w-0"
          style={{
            opacity: status === "loading" ? 0.5 : 1,
            transition: "opacity 200ms ease",
          }}
        >
          <ActivityCalendar
            data={activities}
            colorScheme={colorScheme}
            theme={GRID_THEME}
            blockSize={grid.blockSize}
            blockMargin={grid.blockMargin}
            blockRadius={2}
            fontSize={grid.fontSize}
            showWeekdayLabels
            labels={{
              totalCount: `{{count}} contributions ${periodLabel}`,
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-5">
      {/* Contribution Graph Card */}
      <div
        className="w-full rounded-xl border p-3.5 sm:p-6 transition-colors"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          color: "var(--text)",
        }}
      >
        <style>{REVEAL_CSS}</style>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <div
            ref={containerRef}
            role="region"
            aria-label={`GitHub contribution graph, ${periodLabel}`}
            aria-busy={status === "loading"}
            className="min-w-0 flex-1 overflow-hidden"
          >
            {body}
          </div>

          <aside
            aria-label="Filter contributions by year"
            className="flex flex-row lg:flex-col flex-wrap lg:flex-nowrap gap-1.5 lg:w-28 lg:max-h-[156px] shrink-0"
          >
            {yearOptions.map((o) => {
              const isActive = selectedYear === o.value;
              return (
                <button
                  key={String(o.value)}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedYear(o.value)}
                  className="cursor-pointer rounded-md border px-2.5 sm:px-3 py-1.5 text-left text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: isActive
                      ? "rgb(var(--brand-surface, 184 242 57))"
                      : "transparent",
                    color: isActive ? "#090d04" : "var(--muted)",
                    borderColor: isActive
                      ? "rgb(var(--brand-surface, 184 242 57))"
                      : "transparent",
                    outlineColor: "rgb(var(--brand-surface, 184 242 57))",
                  }}
                >
                  {o.label}
                </button>
              );
            })}
          </aside>
        </div>
      </div>

      {/* Find me on GitHub Div */}
      <div
        className="mx-auto w-full max-w-[440px] min-h-[185px] flex flex-col items-center justify-center rounded-xl border px-5 sm:px-6 py-7 text-center transition-colors"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          color: "var(--text)",
        }}
      >
        <h3 className="text-lg sm:text-xl font-bold tracking-tight">
          Find me on GitHub
        </h3>
        <p className="mt-2 text-xs sm:text-sm" style={{ color: "var(--muted)" }}>
          Check out my repositories and projects on GitHub.
        </p>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "rgb(var(--brand-surface, 184 242 57))",
            color: "#090d04",
          }}
        >
          <svg
            className="w-4 h-4 fill-current shrink-0"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
          <span>Visit My GitHub</span>
        </a>
      </div>
    </div>
  );
}