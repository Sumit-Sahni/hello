"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function BillboardSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="w-screen min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 py-16 bg-white"
    >
      <div className="mx-auto max-w-xl flex flex-col items-center justify-center text-center gap-6 sm:gap-8">
        {/* Second heading */}
        <motion.h3
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45, ease: easeOutExpo }}
          className="libertinus-sans-regular mt-4 text-2xl sm:text-2xl md:text-3xl font-light leading-snug text-[#003566]"
        >
          MADE FOR THE MOMENTS
          <br />
          WE SHARE
        </motion.h3>

        <motion.span
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: easeOutExpo }}
          className="h-px w-16 bg-black/20 origin-center"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xs sm:text-sm font-light text-black/60 italic leading-2.5 text-shadow-2xs"
        >
          "A belief at the heart of Climather".
        </motion.p>

        {/* Body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="max-w-md flex flex-col gap-3 text-xs sm:text-sm font-light leading-relaxed text-black/60"
        >
        </motion.div>
      </div>
    </section>
  );
}