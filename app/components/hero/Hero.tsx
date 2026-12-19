"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import HeroPanel1 from "./HeroPanel1";
import HeroPanel4 from "./HeroPanel4";
import HeroPanelFirst from "./HerpPanelFirst";

export default function Hero() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // NO useSpring — scrollYProgress is used directly.
  // The panels move exactly as the user scrolls, and stop exactly when they stop.

  // HeroPanelFirst: 0% → 34%
  const panelFirstX = useTransform(scrollYProgress, [0, 0.34], ["0%", "-100%"]);
  const panelFirstOpacity = useTransform(
    scrollYProgress,
    [0, 0.26, 0.34],
    [1, 0.85, 0.6]
  );

  // HeroPanel1: 0.34 → 0.68
  const panel1X = useTransform(scrollYProgress, [0.34, 0.68], ["0%", "-100%"]);
  const panel1Opacity = useTransform(
    scrollYProgress,
    [0.34, 0.58, 0.68],
    [1, 0.85, 0.7]
  );

  // Panel4 parallax scale as panels peel away
  const panel4Scale = useTransform(scrollYProgress, [0, 0.68], [1, 1.04]);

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