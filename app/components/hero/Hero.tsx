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

  // HeroPanelFirst: slides out 0% → 20%
  const panelFirstX = useTransform(scrollYProgress, [0, 0.2], ["0%", "-100%"]);

  // HeroPanel1: slides out 20% → 40%
  const panel1X = useTransform(scrollYProgress, [0.2, 0.4], ["0%", "-100%"]);

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-gray-50">
        {/* Panel 4 - Bottom of stack (always visible) */}
        <div className="absolute inset-0">
          <HeroPanel4 />
        </div>

        {/* Panel 1 */}
        <motion.div style={{ x: panel1X }} className="absolute inset-0 z-30">
          <HeroPanel1 />
        </motion.div>

        {/* HeroPanelFirst - top of stack, slides out first */}
        <motion.div style={{ x: panelFirstX }} className="absolute inset-0 z-40">
          <HeroPanelFirst />
        </motion.div>
      </div>
    </div>
  );
}