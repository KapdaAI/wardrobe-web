"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/**
 * Shared motion primitives. The house feel is "subtle iOS": a short drift up,
 * a spring settle, nothing that draws attention to itself. Every component here
 * collapses to a plain fade (or no motion at all) when the visitor has asked for
 * reduced motion — never gate content behind an animation that won't run.
 */

const SPRING = { type: "spring", stiffness: 320, damping: 30, mass: 0.9 } as const;

/** Fade + drift a block into view the first time it's scrolled to. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const still = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: still ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ ...SPRING, delay: still ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

const listVariants: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: SPRING },
};

const stillItemVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1 },
};

/** Wrapper that staggers its <StaggerItem> children as the group scrolls in. */
export function Stagger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={listVariants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const still = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={still ? stillItemVariants : itemVariants}
    >
      {children}
    </motion.div>
  );
}

/**
 * Press-scale wrapper for CTAs — 0.97 on tap, a hair of lift on hover.
 * Renders a span so it can wrap an anchor without nesting interactive elements.
 */
export function Pressable({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const still = useReducedMotion();

  return (
    <motion.span
      className={`inline-flex ${className}`}
      whileTap={still ? undefined : { scale: 0.97 }}
      whileHover={still ? undefined : { scale: 1.015 }}
      transition={SPRING}
    >
      {children}
    </motion.span>
  );
}

/** The hero's own entrance — runs on load rather than on scroll. */
export function HeroReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const still = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: still ? 0 : 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...SPRING, delay: still ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
