// "use client";

// import React, { useRef } from "react";
// import Image from "next/image";
// import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// // Replace with your actual path
// import tornPaperImg from "../../../assets/water/tore.png";

// const ease = [0.22, 1, 0.36, 1] as const;

// export default function TogetherImageSection() {
//   const sectionRef = useRef<HTMLElement>(null);

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end start"],
//   });

//   const smooth = useSpring(scrollYProgress, {
//     stiffness: 120,
//     damping: 30,
//     mass: 0.4,
//   });

//   const imageY = useTransform(smooth, [0, 1], ["0%", "8%"]);
//   const imageScale = useTransform(smooth, [0, 1], [1, 1.06]);

//   // Pop-out: text starts clipped inside the hole, scales up & fades
//   // as you scroll so it appears to break through the paper edge.
//   const textScale = useTransform(smooth, [0, 0.55], [0.72, 1.12]);
//   const textY = useTransform(smooth, [0, 0.55], ["0%", "-6%"]);
//   const textOpacity = useTransform(smooth, [0, 0.12], [0, 1]);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#F7F3EA] py-16 sm:py-20"
//     >
//       {/* Warm cream base */}
//       <div
//         aria-hidden
//         className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#FBF8F1_0%,#F7F3EA_55%,#EFE7D7_100%)]"
//       />

//       {/* Soft warm glow */}
//       <motion.div
//         aria-hidden
//         style={{ y: imageY }}
//         className="absolute -z-10 -right-40 -top-40 h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.12)_0%,transparent_60%)]"
//       />

//       {/* Cool accent */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_80%,rgba(127,209,255,0.14),transparent_40%)]"
//       />

//       {/* Grain */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]"
//       />

//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.25 }}
//         transition={{ duration: 1.1, ease }}
//         className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-8"
//       >
//         <motion.div
//           style={{ y: imageY, scale: imageScale }}
//           className="relative aspect-[5/6] w-full overflow-hidden "
//         >
//           {/* Torn paper background */}
//           <Image
//             src={tornPaperImg}
//             alt="Torn paper opening"
//             fill
//             sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 896px"
//             className="object-cover"
//             priority
//           />

//           {/* Text clipped inside the hole first */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             {/* Inner mask — roughly matches the torn hole; adjust inset if your crop differs */}
//             <div
//               className="relative flex h-[62%] w-[62%] items-center justify-center overflow-hidden rounded-[42%_58%_48%_52%/52%_44%_56%_48%]"
//               style={{
//                 clipPath:
//                   "polygon(26% 8%, 62% 12%, 78% 22%, 86% 42%, 82% 62%, 70% 82%, 48% 90%, 28% 82%, 14% 62%, 12% 38%, 16% 18%)",
//               }}
//             >
//               <motion.span
//                 style={{
//                   scale: textScale,
//                   y: textY,
//                   opacity: textOpacity,
//                 }}
//                 className="block select-none text-center text-[clamp(1.75rem,5.5vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#0A2540]"
//               >
//                 Together,
//                 <br />
//                 <span className="text-[#0A2540]/55">we live like this.</span>
//               </motion.span>
//             </div>
//           </div>

//           {/* Unclipped overlay copy — fades in as the clipped text "breaks out" */}
//           <motion.div
//             aria-hidden
//             style={{
//               scale: textScale,
//               y: textY,
//               opacity: useTransform(smooth, [0.35, 0.6], [0, 1]),
//             }}
//             className="pointer-events-none absolute inset-0 flex items-center justify-center"
//           >
//             <span className="block select-none text-center text-[clamp(1.75rem,5.5vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#0A2540]">
//               Together,
//               <br />
//               <span className="text-[#0A2540]/55">we live like this.</span>
//             </span>
//           </motion.div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }