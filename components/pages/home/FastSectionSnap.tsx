"use client";

import { useEffect, useRef } from "react";

/**
 * FastSectionSnap:
 * When the user is viewing the Hero section and initiates any scroll down (mouse wheel,
 * trackpad, or touch swipe), it instantly glides to the #about section in a crisp,
 * fast flip motion.
 */
export default function FastSectionSnap() {
  const isSnappingRef = useRef(false);

  useEffect(() => {
    const scrollToAbout = () => {
      const aboutEl = document.getElementById("about");
      if (!aboutEl) return;
      isSnappingRef.current = true;

      const navOffset = 60;
      const targetTop =
        aboutEl.getBoundingClientRect().top + window.scrollY - navOffset;

      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });

      setTimeout(() => {
        isSnappingRef.current = false;
      }, 700);
    };

    // Wheel listener: triggers immediately on even small scroll down
    const handleWheel = (e: WheelEvent) => {
      if (isSnappingRef.current) return;

      // When in Hero section (top of the page) and scrolling down
      if (window.scrollY < 160 && e.deltaY > 8) {
        e.preventDefault();
        scrollToAbout();
      }
    };

    // Touch listener for mobile devices
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isSnappingRef.current) return;
      if (window.scrollY < 120) {
        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY - touchEndY;
        // User swiped down (page moves down, diff > 15px)
        if (diff > 15) {
          scrollToAbout();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return null;
}
