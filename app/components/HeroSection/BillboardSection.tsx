'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

// Import your background image
import billboardBg from "../../../assets/water/background.png"; // Update path to your image

export default function BillboardSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="w-screen h-screen relative overflow-hidden flex items-end justify-center px-4 sm:px-6 md:px-8 lg:px-16">
      
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={billboardBg}
          alt="Climather Billboard"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay for readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Subtle Gradient Overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Main Content - Contact Section on Floor */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl mx-auto pb-6 sm:pb-8 md:pb-10 lg:pb-12"
      >
        
        {/* Mail Us Button + Email - Side by Side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* Mail Us Button */}
          <motion.a
            href="mailto:info@climather.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer px-8 sm:px-10 md:px-12 py-3 sm:py-3.5 md:py-4 bg-transparent border border-white/30 text-white/80 font-light tracking-wider text-xs sm:text-sm uppercase rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl"
          >
            Mail Us
          </motion.a>

          {/* Email Address */}
          <motion.a
            href="mailto:info@climather.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer px-8 sm:px-10 md:px-12 py-3 sm:py-3.5 md:py-4 bg-transparent border border-white/30 text-white/80 font-light tracking-wider text-xs sm:text-sm rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl"
          >
            info@climather.com
          </motion.a>
        </motion.div>

        {/* Bottom Brand Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-6 sm:mt-8"
        >
          <p className="text-white/15 text-[8px] sm:text-[10px] tracking-[0.3em] uppercase font-light">
            © 2027 Climather Drinks | Pure Water, Elevated
          </p>
        </motion.div>
      </motion.div>

    </section>
  );
}