"use client";

import { useRef } from "react";
import { useScroll, useTransform, useSpring, motion } from "framer-motion";
import HeroPanel1 from "./HeroPanel1";
import HeroPanel4 from "./HeroPanel4";
import HeroPanelFirst from "./HerpPanelFirst";

export default function Hero() {
  const containerRef = useRef(null);

const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start start", "end end"],
});

// Sweet spot: responsive enough to feel user-controlled,
// but damped + moderate stiffness so it still glides smoothly
const smoothProgress = useSpring(scrollYProgress, {
  stiffness: 45,
  damping: 40,
  mass: 0.8,
  restDelta: 0.001,
});

// HeroPanelFirst: 0% → 34%
const panelFirstX = useTransform(smoothProgress, [0, 0.34], ["0%", "-100%"]);
const panelFirstOpacity = useTransform(
  smoothProgress,
  [0, 0.26, 0.34],
  [1, 0.85, 0.6]
);

// HeroPanel1: starts at 0.34 → ends at 0.68
const panel1X = useTransform(smoothProgress, [0.34, 0.68], ["0%", "-100%"]);
const panel1Opacity = useTransform(
  smoothProgress,
  [0.34, 0.58, 0.68],
  [1, 0.85, 0.7]
);

// Panel4 parallax scale as panels peel away
const panel4Scale = useTransform(smoothProgress, [0, 0.68], [1, 1.04]);

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-gray-50">
        {/* Panel 4 - Bottom of stack */}
        <motion.div style={{ scale: panel4Scale }} className="absolute inset-0">
          <HeroPanel4 />
        </motion.div>

        {/* Panel 1 */}
        <motion.div
          style={{ x: panel1X, opacity: panel1Opacity }}
          className="absolute inset-0 z-30 will-change-transform"
        >
          <HeroPanel1 />
        </motion.div>

        {/* HeroPanelFirst - top of stack */}
        <motion.div
          style={{ x: panelFirstX, opacity: panelFirstOpacity }}
          className="absolute inset-0 z-40 will-change-transform"
        >
          <HeroPanelFirst />
        </motion.div>
      </div>
    </div>
  );
}