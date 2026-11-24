"use client";

import { useEffect, useState } from "react";

const HIGHLIGHTS = [
  "Fast, accessible web apps built end to end",
  "Next.js, TypeScript, and a Node.js backend",
  "Optimizing LCP, INP, and CLS by default",
  "ICPC problem-solver who ships clean code",
  "From idea to live product, end to end",
];

export default function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = HIGHLIGHTS[index];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing phase (left to right)
      if (displayedText.length < currentFullText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
        }, 40); // 40ms per letter typing speed
      } else {
        // Fully typed: wait for 5 seconds before starting next
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 5000);
      }
    } else {
      // Quick erase phase
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentFullText.slice(0, displayedText.length - 2));
        }, 20); // Fast delete
      } else {
        // Move to the next sentence
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % HIGHLIGHTS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, index]);

  return (
    <div
      className="w-full max-w-[500px] h-6 overflow-hidden mb-6 flex items-center justify-center"
      aria-live="polite"
    >
      <p className="text-xs sm:text-[13px] font-mono text-muted tracking-tight select-text flex items-center truncate text-center">
        <span className="text-text/90">
          {displayedText}
          <span className="inline-block w-[1.5px] h-3.5 bg-text ml-0.5 align-middle animate-pulse" />
        </span>
      </p>
    </div>
  );
}
