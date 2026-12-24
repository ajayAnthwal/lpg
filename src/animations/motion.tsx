"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Mirrors reference `.elementor-invisible -> .animated.fadeInUp` behavior
 * with smooth upward reveal once on viewport intersection.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Smooth image entrance using scale + opacity + subtle vertical lift.
 * Avoids `clip-path: inset(0 100% 0 0)` so Chromium's IntersectionObserver
 * always triggers `whileInView` reliably and images never stay clipped invisible.
 */
export function ImageReveal({
  children,
  delay = 0,
  className,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 18 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricProps {
  target: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}

/**
 * Smooth numeric roll-up triggered on viewport entry (used only for verified
 * technical specifications / physical benchmarks, never fabricated company counts).
 */
export function AnimatedMetric({
  target,
  suffix = "",
  prefix = "",
  durationMs = 850,
}: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
