"use client";

import React from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const word = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1.6, ease },
  },
};

export default function SparklingWaterHero({
  eyebrow = "Climather™",
  headlineTop = "Sparkling",
  headlineBottom = "Water",
  tagline = "Get your life spark with climather",
}) {
  return (
    <section className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#0A2540] text-white">

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0A2540_0%,#0E3A5C_55%,#12507A_100%)]"
      />

      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2.2, ease }}
        className="absolute -z-10 -right-40 -top-40 h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(80,180,255,0.28)_0%,transparent_60%)]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_75%,rgba(127,209,255,0.12),transparent_35%),radial-gradient(ellipse_at_75%_35%,rgba(80,180,255,0.14),transparent_30%)]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]"
      />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 text-center sm:items-start sm:justify-end sm:px-10 sm:pb-20 sm:text-left">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease, delay: 0.2 }}
          className="mb-5 text-[11px] font-medium uppercase tracking-[0.4em] text-[#7FD1FF] sm:text-xs"
        >
          {tagline}
        </motion.p>

        <motion.h1
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[16ch] text-[clamp(4.5rem,22vw,11rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        >
          {/* Each line gets its own mask with breathing room so glyphs aren't clipped */}
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={word} className="block will-change-transform">
              {headlineTop}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              variants={word}
              className="block text-white/55 will-change-transform"
            >
              {headlineBottom}
            </motion.span>
          </span>
        </motion.h1>
      </main>

      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.8, ease, delay: 0.8 }}
        className="relative z-10 h-px w-full origin-left bg-white/10"
      />
    </section>
  );
}