"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
};

/**
 * Subtle fade-up on scroll. Renders static content for reduced-motion users. `data-reveal` lets globals.css undo the hidden
 * start state for them: it is in the server HTML, and React leaves it in place when the page loads.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag data-reveal className={className}>{children}</Tag>;
  }
  const M = as === "li" ? m.li : m.div;
  return (
    <LazyMotion features={domAnimation} strict>
      <M
        data-reveal
        className={className}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.45, ease: "easeOut", delay }}
      >
        {children}
      </M>
    </LazyMotion>
  );
}
