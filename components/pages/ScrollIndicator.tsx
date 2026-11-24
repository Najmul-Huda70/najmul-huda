"use client";

import React from "react";

export default function ScrollIndicator() {
  const handleScrollClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const aboutEl = document.getElementById("about");
    if (aboutEl) {
      const navOffset = 60;
      const targetTop =
        aboutEl.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollClick}
      className="group flex flex-col items-center gap-1.5 pt-4 text-text/70 hover:text-text transition-colors cursor-pointer bg-transparent border-0 outline-none"
      aria-label="Scroll to next section"
    >
      <span className="text-[10px] font-mono tracking-widest uppercase font-medium">
        Scroll
      </span>
      <div className="w-5 h-8 rounded-full border border-text/30 group-hover:border-text flex items-start justify-center p-1 transition-colors">
        <div className="w-1 h-2 rounded-full bg-text animate-bounce" />
      </div>
    </button>
  );
}
