"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import climather from "../../../assets/water/magnific_premium-slim-aluminium-beverage-can_dtRlZSbXSL-Photoroom.png";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: "easeOut" },
  }),
};

const values = [
  {
    title: "Made for connection",
    text: "Climather is made for the conversations, laughter, and quiet pauses that bring people closer.",
  },
  {
    title: "Made with care",
    text: "From the first idea to the final can, every detail is shaped with intention and respect for the people who enjoy it.",
  },
  {
    title: "Made to be shared",
    text: "A good drink becomes better when it is part of a moment. Climather is created to be opened, passed around, and remembered.",
  },
];

const journey = [
  {
    year: "2024",
    title: "A simple thought",
    text: "Climather began with a question. What if a drink could bring people closer to the moments that make life feel good?",
  },
  {
    year: "2025",
    title: "Learning what matters",
    text: "We listened, tasted, adjusted, and learned what makes a drink feel worth sharing.",
  },
  {
    year: "2026",
    title: "Shaping Climather",
    text: "The recipes, the can, and the feeling behind Climather slowly came together with care and intention.",
  },
  {
    year: "2027",
    title: "Together, we begin",
    text: "Climather enters the world, made for the moments people share and the everyday life they live together.",
  },
];

export default function WhoWeAre() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f6f3ec] text-[#111]">
      {/* Subtle paper texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(#00000018 0.5px, transparent 0.5px)",
          backgroundSize: "5px 5px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-12 md:py-32">
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-10 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-black" />
          <p className="text-[11px] font-medium uppercase tracking-[0.45em] text-black">
            Who We Are
          </p>
        </motion.div>

        {/* Headline */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={1}
          className="max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Made for the moments
          <br />
          <span className="italic">we live together.</span>
        </motion.h2>

        {/* Intro */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={2}
          className="mt-8 max-w-2xl text-[17px] leading-[1.8] text-[#2a2a2a] md:text-lg"
        >
          Climather began in 2024 with a simple thought. What if a drink could
          bring people closer to the moments that make life feel good?
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={2.2}
          className="mt-6 max-w-2xl text-[17px] leading-[1.8] text-[#2a2a2a] md:text-lg"
        >
          We spent the years that followed listening, tasting, learning, and
          shaping something worth sharing. In 2027, Climather enters the world
          with one hope. To become part of the conversations, celebrations,
          quiet pauses, and everyday moments we live together.
        </motion.p>

        {/* Image + story */}
        <div className="mt-20 grid grid-cols-1 items-center gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          {/* Product visual */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={3}
            className="relative mx-auto w-full max-w-[340px]"
          >
            <div className="relative rotate-[-2deg] bg-[#fbf9f4] p-5 shadow-[0_25px_50px_-25px_rgba(0,0,0,0.45)] ring-1 ring-black/15">
              <div className="relative overflow-hidden bg-white">
                <Image
                  src={climather}
                  alt="Climather premium slim aluminium beverage can"
                  className="h-auto w-full"
                  priority
                />
              </div>

              <p className="mt-4 text-center text-[11px] uppercase tracking-[0.3em] text-black/60">
                Climather · Made for moments shared
              </p>
            </div>

            {/* Tape corners */}
            <div className="absolute -left-2 -top-2 h-8 w-8 rotate-[-20deg] bg-black/10" />
            <div className="absolute -right-2 -bottom-2 h-8 w-8 rotate-[15deg] bg-black/10" />
          </motion.div>

          {/* Story */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={4}
          >
            <h3
              className="font-serif text-3xl leading-tight md:text-4xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Something good,
              <br />
              made to be shared.
            </h3>

            <p className="mt-6 text-[16px] leading-[1.8] text-[#333]">
              Climather is a beverage brand built around the everyday moments
              that often go unnoticed. A quiet morning. A conversation that runs
              longer than expected. A small win. A long day finally coming to an
              end.
            </p>

            <p className="mt-5 text-[16px] leading-[1.8] text-[#333]">
              We make drinks for those moments. Drinks that feel refreshing,
              familiar, and considered. Drinks made to be enjoyed, shared, and
              remembered.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-black" />
              <p className="text-xs uppercase tracking-[0.3em] text-black/60">
                Climather · Since 2024
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="mt-24 grid grid-cols-1 gap-8 border-t border-black/15 pt-14 md:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={5 + i}
            >
              <h4
                className="font-serif text-xl text-black"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {value.title}
              </h4>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3a3a3a]">
                {value.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Journey */}
        <div className="mt-24 border-t border-black/15 pt-16">
          <motion.h3
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-2xl font-serif text-3xl leading-tight md:text-4xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            From a thought to your hands.
          </motion.h3>

          <div className="mt-12 space-y-10">
            {journey.map((item, i) => (
              <motion.div
                key={item.year}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={6 + i}
                className="grid grid-cols-[90px_1fr] gap-6 border-b border-black/15 pb-8 last:border-none"
              >
                <span
                  className="font-serif text-2xl text-black"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.year}
                </span>

                <div>
                  <h4 className="mb-2 font-serif text-xl text-black">
                    {item.title}
                  </h4>
                  <p className="max-w-xl text-[15px] leading-relaxed text-[#3a3a3a]">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing message */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={10}
          className="mt-24 border-t border-black/20 pt-14"
        >
          <p
            className="max-w-3xl font-serif text-xl italic leading-relaxed text-[#1a1a1a] md:text-2xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            “Climather is made for the moments we share. The laughter, the
            conversations, the quiet pauses, and the everyday life we live
            together.”
          </p>

          <div className="mt-8 flex items-center gap-4">
            <span className="h-px w-12 bg-black" />
            <div>
             
              <p className="text-xs uppercase tracking-[0.3em] text-black/60">
                Climather
              </p>
               <p
                className="font-serif text-xs text-black"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Together We Live
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer line */}
      <div className="relative mx-auto max-w-6xl px-6 pb-16 md:px-12">
        <div className="h-px w-full bg-black/25" />
        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.4em] text-black/50">
          Climather · A thought since 2024 · A drink for 2027
        </p>
      </div>
    </section>
  );
}
