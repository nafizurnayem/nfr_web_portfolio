"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The headline's second line, cycling through one phrase per discipline so a
 * visitor from any of them sees themselves addressed within a few seconds.
 *
 * Three things this has to get right:
 *
 * 1. **No layout shift.** The phrases wrap to different numbers of lines. Every
 *    phrase is therefore rendered into the same grid cell — inactive ones
 *    hidden — so the container is always as tall as the longest one and nothing
 *    below it moves. Reserving that space is the whole reason for the grid.
 * 2. **One phrase in the accessibility tree.** Inactive phrases are
 *    `aria-hidden`, and the live region is `off` — a headline that announced
 *    itself every five seconds would be hostile to a screen reader.
 * 3. **Stoppable.** WCAG 2.2.2 expects a way to pause auto-updating content.
 *    Rotation pauses on hover and on keyboard focus, stops when the tab is
 *    hidden or the element scrolls away, and never starts at all under
 *    `prefers-reduced-motion`.
 */

/** Time each phrase is held, in ms. */
const INTERVAL_MS = 5000;

/** The shared grid reserves space for the longest phrase at each viewport. */
const PHRASES = [
  "builds vision tools that connect cameras to useful software.",
  "connects embedded devices, cloud services, and mobile apps.",
  "researches battery health and crop disease detection.",
  "builds full-stack web apps from database to interface.",
];

export function RotatingHeadline({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const containerRef = useRef<HTMLSpanElement>(null);
  const onScreen = useRef(true);

  // Don't rotate while off-screen — the visitor is not reading it, and it would
  // otherwise be mid-cycle at some arbitrary phrase when they scroll back.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        onScreen.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible" || !onScreen.current) return;
      setIndex((i) => (i + 1) % PHRASES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused]);

  const active = PHRASES[index];

  return (
    <span
      ref={containerRef}
      className={`grid ${className ?? ""}`}
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {/*
        Height reservation. Every phrase is laid out in the same grid cell, so
        the cell is as tall as the tallest. This copy is invisible and removed
        from the accessibility tree; it exists only to hold the space open.
      */}
      {PHRASES.map((phrase) => (
        <span
          key={`reserve-${phrase}`}
          aria-hidden
          className="invisible col-start-1 row-start-1"
        >
          {phrase}
        </span>
      ))}

      {/* The visible phrase, stacked into the same cell. */}
      <span className="col-start-1 row-start-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={active}
            // `block`, not `inline-block`: the reserve copies below are full-cell
            // width, and an inline-block shrink-to-fit box wraps at a different
            // point, which made the reserved height taller than the phrase
            // actually needed and left a gap under the headline.
            className="text-neural-sheen block"
            initial={prefersReducedMotion ? false : { opacity: 0, y: "0.35em" }}
            animate={{ opacity: 1, y: "0em" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: "-0.35em" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {active}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
