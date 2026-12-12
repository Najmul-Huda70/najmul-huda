"use client";

import { useEffect, useState } from "react";
import type { Work } from "@/models/types";
import ProjectCard from "./ProjectCard";

function getCardIntervalMs(index: number, cols: number): number {
  const rowIndex = Math.floor(index / cols); // 0, 1, 2...
  const colIndex = index % cols; // 0, 1, 2...
  const isOddRow = rowIndex % 2 === 1;

  if (cols === 3) {
    // Odd row: c0 -> 3s, c1 -> 5s, c2 -> 7s
    // Even row (reversed): c0 -> 7s, c1 -> 5s, c2 -> 3s
    const oddRowSeconds = [3, 5, 7];
    const evenRowSeconds = [7, 5, 3];
    const seconds = isOddRow
      ? oddRowSeconds[colIndex]
      : evenRowSeconds[colIndex];
    return seconds * 1000;
  }

  if (cols === 2) {
    // 2 columns: c0 -> 3s, c1 -> 5s
    const twoColSeconds = [3, 5];
    return twoColSeconds[colIndex] * 1000;
  }

  // 1 column: even row -> 3s, odd row -> 5s
  return (isOddRow ? 5 : 3) * 1000;
}

function useGridColumns(): number {
  const [cols, setCols] = useState<number>(3);

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth >= 1024) {
        setCols(3); // lg:grid-cols-3
      } else if (window.innerWidth >= 768) {
        setCols(2); // md:grid-cols-2
      } else {
        setCols(1); // grid-cols-1
      }
    };

    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  return cols;
}

export default function ProjectsGrid({ works }: { works: Work[] }) {
  const cols = useGridColumns();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {works.map((work, i) => {
        const intervalMs = getCardIntervalMs(i, cols);
        return (
          <ProjectCard
            key={work._id}
            work={work}
            index={i}
            intervalMs={intervalMs}
          />
        );
      })}
    </div>
  );
}