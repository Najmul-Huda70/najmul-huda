"use client";

import { useEffect, useState } from "react";

const ROLES = ["Full Stack Developer", "CSE Student"];

export default function HeroRoleTypewriter() {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const currentText = ROLES[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayedText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, 65);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length - 1));
        }, 35);
      } else {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % ROLES.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, index, isPaused]);

  return (
    <p
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="font-sans text-xl sm:text-2xl font-medium text-muted mb-5 min-h-[2rem] flex items-center select-text w-fit"
      aria-live="polite"
    >
      <span>{displayedText}</span>
      <span
        className="inline-block w-[2px] h-5 sm:h-6 bg-brand align-middle ml-1 animate-pulse"
        aria-hidden="true"
      />
    </p>
  );
}
