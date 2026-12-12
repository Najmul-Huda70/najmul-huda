"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { IconType } from "react-icons";

export type KeyItem = {
  label: string;
  icon?: IconType;
  w?: number;
  code?: string;
  title?: string;
};

type KeyboardProps = {
  rows: KeyItem[][];
  interactive?: boolean;
  ariaLabel?: string;
  highlightedKeys?: string[];
  onKeySelect?: (skillName: string) => void;
  animateEntrance?: boolean;
  isDismissed?: boolean;
  keyCategoryOrder?: Record<string, number>;
  desktopScale?: number;
  mobileScale?: number;
};

export default function Keyboard({
  rows,
  interactive = true,
  ariaLabel = "Mechanical keyboard",
  highlightedKeys,
  onKeySelect,
  animateEntrance = false,
  isDismissed = false,
  keyCategoryOrder,
  desktopScale = 0.85,
  mobileScale = 1,
}: KeyboardProps) {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [isMobile, setIsMobile] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const isBoardInView = useInView(boardRef, { once: false, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const syncViewport = () => setIsMobile(mediaQuery.matches);

    syncViewport();
    mediaQuery.addEventListener("change", syncViewport);
    return () => mediaQuery.removeEventListener("change", syncViewport);
  }, []);

  const shouldAnimateEntrance =
    !isMobile && animateEntrance && !prefersReducedMotion;
  const effectiveIsDismissed = isMobile ? false : isDismissed;
  const shouldShowKeys = isMobile ? true : isBoardInView && !effectiveIsDismissed;
  const highlightedSet = new Set(highlightedKeys ?? []);
  const activeScale = isMobile ? mobileScale : desktopScale;
  const stageStyle: CSSProperties | undefined =
    activeScale !== 1
      ? {
          transform: `scale(${activeScale})`,
          transformOrigin: "top center",
        }
      : undefined;

  const playKeySound = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const now = ctx.currentTime;

      // Tactile low-mid switch thock
      const bodyOsc = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      bodyOsc.type = "triangle";
      bodyOsc.frequency.setValueAtTime(190, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(65, now + 0.045);

      bodyGain.gain.setValueAtTime(0.14, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      bodyOsc.connect(bodyGain);
      bodyGain.connect(ctx.destination);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.055);

      // Crisp top click transient
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = "sine";
      clickOsc.frequency.setValueAtTime(1250, now);
      clickOsc.frequency.exponentialRampToValueAtTime(380, now + 0.015);

      clickGain.gain.setValueAtTime(0.06, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.02);
    } catch {
      // Ignore audio playback errors in restricted environments
    }
  }, []);

  useEffect(() => {
    if (!interactive) return;

    const getMatchingIds = (event: KeyboardEvent) =>
      rows.flatMap((row, rowIndex) =>
        row.flatMap((key, keyIndex) => {
          const matches = key.code
            ? key.code === event.code
            : key.label.toLowerCase() === event.key.toLowerCase();

          return matches ? [`${rowIndex}-${keyIndex}`] : [];
        }),
      );

    const handleKeyDown = (event: KeyboardEvent) => {
      const ids = getMatchingIds(event);
      if (ids.length === 0) return;

      if (!event.repeat) {
        playKeySound();
      }
      setPressedKeys((current) => new Set([...current, ...ids]));
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const ids = getMatchingIds(event);
      if (ids.length === 0) return;

      setPressedKeys((current) => {
        const next = new Set(current);
        ids.forEach((id) => next.delete(id));
        return next;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [interactive, playKeySound, rows]);

  return (
    <div
      className={`keyboard-scene${isMobile ? " keyboard-scene--mobile-static" : ""}`}
      role="group"
      aria-label={ariaLabel}
    >
      <div className="keyboard-viewport">
        <div className="keyboard-stage" style={stageStyle}>
          <div ref={boardRef} className="keyboard-board">
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="keyboard-row"
              >
                {row.map((key, keyIndex) => {
                  const id = `${rowIndex}-${keyIndex}`;
                  const isPressed = pressedKeys.has(id);
                  const Icon = key.icon;
                  const keyStyle: CSSProperties = { flex: key.w ?? 1 };
                  const skillName = key.title ?? key.label;
                  const isHighlighted = highlightedSet.has(skillName);

                  const slotClassName = `keyboard-key-slot${isHighlighted ? " is-highlighted" : ""}`;
                  const keyButton = (
                    <>
                      <button
                        type="button"
                        aria-label={skillName}
                        aria-pressed={isPressed}
                        className={`keyboard-key${isPressed ? " is-pressed" : ""}`}
                        onClick={
                          interactive && onKeySelect
                            ? () => onKeySelect(skillName)
                            : undefined
                        }
                        onPointerDown={
                          interactive
                            ? (event) => {
                                event.currentTarget.setPointerCapture(
                                  event.pointerId,
                                );
                                playKeySound();
                                setPressedKeys(
                                  (current) => new Set(current).add(id),
                                );
                              }
                            : undefined
                        }
                        onPointerUp={
                          interactive
                            ? () =>
                                setPressedKeys((current) => {
                                  const next = new Set(current);
                                  next.delete(id);
                                  return next;
                                })
                            : undefined
                        }
                        onPointerCancel={
                          interactive
                            ? () =>
                                setPressedKeys((current) => {
                                  const next = new Set(current);
                                  next.delete(id);
                                  return next;
                                })
                            : undefined
                        }
                      >
                        {Icon ? (
                          <Icon
                            aria-hidden="true"
                            className="keyboard-key__icon"
                          />
                        ) : (
                          <span className="keyboard-key__label">{key.label}</span>
                        )}
                      </button>
                      <span className="keyboard-key-tooltip" role="tooltip">
                        {skillName}
                      </span>
                    </>
                  );

                  if (shouldAnimateEntrance) {
                    const flatIndex = rowIndex * 6 + keyIndex;
                    const angle = flatIndex * 2.39996 + (rowIndex % 2) * 0.7;
                    const distance = 150 + ((flatIndex * 53) % 160);
                    const initialX = Math.round(Math.cos(angle) * distance);
                    const initialY = Math.round(Math.sin(angle) * distance);
                    const initialRotate = ((flatIndex * 37) % 80) - 40;
                    const categoryIdx = keyCategoryOrder?.[skillName] ?? 0;
                    const dismissDelay =
                      categoryIdx * 0.85 + ((flatIndex * 3) % 4) * 0.08;

                    return (
                      <div
                        key={id}
                        className="keyboard-key-socket"
                        style={keyStyle}
                      >
                        <span
                          className="keyboard-switch-plate"
                          aria-hidden="true"
                        >
                          <span className="keyboard-switch-housing">
                            <span className="keyboard-switch-stem" />
                          </span>
                        </span>
                        <motion.div
                          className={slotClassName}
                          initial={{
                            opacity: 0,
                            x: initialX,
                            y: initialY,
                            rotate: initialRotate,
                            scale: 0.65,
                          }}
                          animate={
                            shouldShowKeys
                              ? {
                                  opacity: 1,
                                  x: 0,
                                  y: 0,
                                  rotate: 0,
                                  scale: 1,
                                }
                              : effectiveIsDismissed
                                ? {
                                    opacity: 0,
                                    x: Math.round(initialX * 1.15),
                                    y: Math.abs(initialY) + 220,
                                    rotate: Math.round(initialRotate * 1.4),
                                    scale: 0.6,
                                  }
                                : {
                                    opacity: 0,
                                    x: initialX,
                                    y: initialY,
                                    rotate: initialRotate,
                                    scale: 0.65,
                                  }
                          }
                          transition={
                            effectiveIsDismissed
                              ? {
                                  duration: 1.6,
                                  ease: [0.22, 1, 0.36, 1],
                                  delay: dismissDelay,
                                }
                              : {
                                  type: "spring",
                                  stiffness: 75,
                                  damping: 14,
                                  mass: 1.1,
                                  delay: ((flatIndex * 7) % 14) * 0.045,
                                }
                          }
                        >
                          {keyButton}
                        </motion.div>
                      </div>
                    );
                  }

                  return (
                    <div className={slotClassName} key={id} style={keyStyle}>
                      {keyButton}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}