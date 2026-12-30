"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ZariScrollThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#7a1f2b] via-[#c69f59] to-[#ebd29d]"
    />
  );
}

