"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import HeroPanel1 from "./HeroPanel1";
import HeroPanel2 from "./HeroPanel2";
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

  // HeroPanel2: slides out 40% → 60%
  const panel2X = useTransform(scrollYProgress, [0.4, 0.6], ["0%", "-100%"]);

  // HeroPanel3: slides out 60% → 80%

  // HeroPanel4: stationary at the bottom

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-gray-50">
        {/* Panel 4 - Bottom of stack (always visible) */}
        <div className="absolute inset-0">
          <HeroPanel4 />
        </div>

        {/* Panel 2 */}
        <motion.div style={{ x: panel2X }} className="absolute inset-0 z-20">
          <HeroPanel2 />
        </motion.div>

        {/* Panel 1 */}
        <motion.div style={{ x: panel1X }} className="absolute inset-0 z-30">
          <HeroPanel1 />
        </motion.div>

        {/* HeroPanelFirst - top of stack, slides out first */}
        <motion.div style={{ x: panelFirstX }} className="absolute inset-0 z-40">
          <HeroPanelFirst />
        </motion.div>

        {/* Progress indicator - now 5 dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-3">
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full bg-gray-300"
              style={{
                backgroundColor: useTransform(
                  scrollYProgress,
                  [index / 5, (index + 1) / 5],
                  ["#D1D5DB", "#0D9488"],
                ),
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}