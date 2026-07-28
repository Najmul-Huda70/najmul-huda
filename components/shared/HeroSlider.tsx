"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSlider({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const hasMultiple = images.length > 1;

  const goTo = useCallback(
    (i: number, dir: number) => {
      setDirection(dir);
      setIndex((i + images.length) % images.length);
    },
    [images.length],
  );

  // Keyboard navigation
  useEffect(() => {
    if (!hasMultiple) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goTo(index - 1, -1);
      if (e.key === "ArrowRight") goTo(index + 1, 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, hasMultiple, goTo]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -60) goTo(index + 1, 1);
    else if (info.offset.x > 60) goTo(index - 1, -1);
  }

  return (
<div className="group relative w-full aspect-[21/9] sm:aspect-[2.2/1] overflow-hidden rounded-2xl bg-surface2">      {" "}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={index}
          custom={direction}
          initial={{ x: direction >= 0 ? "100%" : "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction >= 0 ? "-100%" : "100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          drag={hasMultiple ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          className="absolute inset-0"
        >
          {/* Blurred backdrop fill — solves mismatched-ratio letterboxing */}
          <Image
            src={images[index]}
            alt=""
            fill
            unoptimized
            aria-hidden
            className="object-cover scale-125 blur-2xl brightness-[0.45] saturate-150"
          />
          {/* Sharp foreground image, never cropped */}
          <Image
            src={images[index]}
            alt={`${title} — image ${index + 1}`}
            fill
            unoptimized
            priority={index === 0}
            sizes="100vw"
            className="object-contain object-center"
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>
      {hasMultiple && (
        <>
          {/* Slide counter */}
          <span className="absolute top-3 right-3 z-20 text-[11px] font-mono text-white/90 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {index + 1} / {images.length}
          </span>

          {/* Prev / next — always visible on mobile, hover-reveal on desktop */}
          <button
            onClick={() => goTo(index - 1, -1)}
            aria-label="Previous image"
            className="flex absolute left-3 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-9 h-9 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => goTo(index + 1, 1)}
            aria-label="Next image"
            className="flex absolute right-3 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-9 h-9 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > index ? 1 : -1)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-5 bg-accent"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
