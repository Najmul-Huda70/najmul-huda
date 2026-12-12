"use client";

import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

type TagItem = { name: string; count: number };

type CFData = {
  handle: string;
  totalSolved: number;
  rating: number | null;
  maxRating: number | null;
  rank: string | null;
  tags: TagItem[];
};

export type CodeforcesStatsProps = {
  maxWidth?: number;
};

// সাদা বা অতি-হালকা রঙ ছাড়া স্পষ্ট ও প্রাণবন্ত রঙের প্যালেট
const TAG_PALETTE = [
  "#ef4444", // red
  "#ec4899", // pink
  "#c026d3", // fuchsia
  "#8b5cf6", // violet
  "#6366f1", // indigo
  "#3b82f6", // blue
  "#0ea5e9", // sky
  "#06b6d4", // cyan
  "#14b8a6", // teal
  "#10b981", // emerald
  "#22c55e", // green
  "#84cc16", // lime
  "#eab308", // yellow
  "#f59e0b", // amber
  "#f97316", // orange
  "#e11d48", // rose
  "#7c3aed", // deep purple
  "#2563eb", // royal blue
  "#0284c7", // ocean blue
  "#0d9488", // dark teal
  "#16a34a", // forest green
  "#ca8a04", // ochre
  "#ea580c", // burnt orange
  "#db2777", // hot pink
];

export default function CodeforcesStats({
  maxWidth = 780,
}: CodeforcesStatsProps) {
  const [data, setData] = useState<CFData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetch("/api/codeforces", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (typeof json?.totalSolved === "number") {
          setData(json);
        } else {
          setError(true);
        }
      })
      .catch((err: unknown) => {
        if ((err as Error)?.name === "AbortError") return;
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div
          className="mx-auto w-full h-[360px] rounded-xl border animate-pulse"
          style={{
            maxWidth: `${maxWidth}px`,
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
          }}
        />
        <div
          className="mx-auto w-full max-w-[440px] min-h-[185px] rounded-xl border animate-pulse"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
          }}
        />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div
        className="mx-auto w-full rounded-xl border p-6 text-center text-xs"
        style={{
          maxWidth: `${maxWidth}px`,
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          color: "var(--muted)",
        }}
      >
        Could not load Codeforces stats right now.
      </div>
    );
  }

  const profileUrl = `https://codeforces.com/profile/${data.handle}`;
  const chartData = data.tags.map((tag, index) => ({
    ...tag,
    color: TAG_PALETTE[index % TAG_PALETTE.length],
  }));

  return (
    <div className="space-y-6">
      {/* Main Codeforces Donut Card */}
      <div
        className="mx-auto w-full rounded-xl border p-5 sm:p-7 transition-colors"
        style={{
          maxWidth: `${maxWidth}px`,
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          color: "var(--text)",
        }}
      >
        <div className="text-sm sm:text-base font-semibold tracking-tight mb-4 sm:mb-5">
          Tags Solved
        </div>

       <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
  {/* Left: Responsive Donut Chart with Center Total Solved */}
  <div className="relative w-full max-w-[270px] sm:max-w-[300px] md:max-w-none md:w-[56%] h-[250px] sm:h-[290px] shrink-0">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          dataKey="count"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius="56%"
          outerRadius="88%"
          startAngle={90}
          endAngle={-270}
          stroke="var(--card)"
          strokeWidth={1}
          paddingAngle={0}
        >
          {chartData.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
            borderRadius: "8px",
            color: "var(--text)",
            fontSize: "12px",
          }}
          itemStyle={{ color: "var(--text)" }}
          formatter={(value, name) => [`${value}`, `${name}`]}
        />
      </PieChart>
    </ResponsiveContainer>

    {/* Center Total Solved Readout */}
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      <span className="text-2xl sm:text-3xl font-bold tracking-tight leading-none">
        {data.totalSolved}
      </span>
      <span
        className="mt-1.5 text-[11px] sm:text-xs font-medium tracking-normal leading-normal"
        style={{ color: "var(--muted)" }}
      >
        Total Solved
      </span>
    </div>
  </div>

  {/* Right: Color-Coded Tag Legend */}
  <div className="w-full md:w-[44%] max-h-[240px] sm:max-h-[280px] overflow-y-auto pr-1.5 space-y-2">
    {chartData.map((item) => (
      <div
        key={item.name}
        className="flex items-center gap-2.5 text-xs sm:text-[13px] leading-snug"
      >
        <span
          className="h-3 w-3 shrink-0 rounded-[2px] border"
          style={{
            backgroundColor: item.color,
            borderColor: "var(--border)",
          }}
        />
        <span className="truncate">
          {item.name} : <strong className="font-semibold">{item.count}</strong>
        </span>
      </div>
    ))}
  </div>
</div>
      </div>

      {/* Find me on Codeforces Card */}
      <div
        className="mx-auto w-full max-w-[440px] min-h-[185px] flex flex-col items-center justify-center rounded-xl border px-6 py-7 text-center transition-colors"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          color: "var(--text)",
        }}
      >
        <h3 className="text-lg sm:text-xl font-bold tracking-tight">
          Find me on Codeforces
        </h3>
        <p className="mt-2 text-xs sm:text-sm" style={{ color: "var(--muted)" }}>
          Check out my competitive programming submissions and contests on Codeforces.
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
            <rect x="3" y="10" width="4.5" height="11" rx="1" />
            <rect x="9.75" y="4" width="4.5" height="17" rx="1" />
            <rect x="16.5" y="8" width="4.5" height="13" rx="1" />
          </svg>
          <span>Visit My Codeforces</span>
        </a>
      </div>
    </div>
  );
}