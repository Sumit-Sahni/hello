"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import climather from "../../../assets/water/final2.png";

export default function HeroPanel1() {
  const sectionRef = useRef(null);
  const [hasHovered, setHasHovered] = useState(false);

  // Track scroll progress specifically for this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Falling toward the right side transforms:
  const imageX = useTransform(scrollYProgress, [0, 1], ["0%", "65%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 1, 0.15]);

  return (
    <section ref={sectionRef} className="w-full min-h-screen bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex min-h-screen flex-col-reverse items-center justify-center gap-8 pt-24 pb-12 lg:flex-row lg:gap-12 xl:gap-16 lg:pt-28 lg:pb-16">
          
          {/* Left Side - Image with falling-to-right scroll effect + slow grayscale-to-color */}
          <div className="flex w-full flex-1 items-center justify-center overflow-visible">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              style={{
                x: imageX,
                y: imageY,
                rotate: imageRotate,
                opacity: imageOpacity,
              }}
              className="relative w-full max-w-55 origin-bottom-right will-change-transform sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg"
            >
              <div
                onMouseEnter={() => setHasHovered(true)}
                className="relative overflow-hidden bg-accent-100"
              >
                <div className="flex aspect-3/4 max-h-[45vh] w-full items-center justify-center p-3 sm:max-h-[55vh] sm:p-5 md:max-h-none md:p-6">
                  <div className="relative flex h-full w-full items-center justify-center">
                    <Image
                      src={climather}
                      alt="Climather Drinks"
                      className={`h-full w-full object-contain object-center drop-shadow-2xl transition-[filter] duration-1800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        hasHovered ? "grayscale-0" : "grayscale"
                      }`}
                      priority
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex w-full flex-1 flex-col items-center justify-center gap-6 px-6 text-center sm:gap-7 md:gap-8 lg:items-start lg:text-left"
          >
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[10px] font-light tracking-[0.45em] text-black/60 sm:text-xs"
            >
              FROM THE HOUSE OF CLIMATHER
            </motion.span>

            {/* Divider */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="h-px w-20 origin-center bg-black/20 sm:w-28 lg:origin-left"
            />

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
              className="text-4xl font-light leading-[1.1] text-[#003566] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            >
              <span className="block libertinus-sans-regular">
                <span className="inline-block align-center text-[1.2em] leading-none">
                  C
                </span>
                LIMATHER
              </span>
              <span className="mt-3 block text-base font-light uppercase tracking-[0.45em] text-black/60 sm:mt-4 sm:text-lg md:text-xl">
                Sparkling Water
              </span>
            </motion.h1>

            {/* Divider */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="h-px w-20 origin-center bg-black/20 sm:w-28 lg:origin-left"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="max-w-lg text-sm font-light leading-relaxed text-black/60 sm:text-base md:text-lg"
            >
              A new name in sparkling water, made in India. Clean water, fine
              bubbles, nothing added. Built for the table we care, and the long
              evening.
            </motion.p>

            {/* Details */}
            <div className="flex flex-col items-center gap-2 lg:items-start">
              <p className="text-[10px] font-light uppercase tracking-[0.35em] text-black/50 sm:text-xs">
                Crisp · Clean · 
              </p>
              <p className="max-w-sm text-[9px] uppercase leading-relaxed tracking-[0.2em] text-black/40 sm:text-[10px]">
                Zero sugar · Zero calories · Serve chilled
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}