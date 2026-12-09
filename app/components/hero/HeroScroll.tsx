// 'use client';

// import { useScroll, useTransform, motion } from 'framer-motion';
// import { useRef, type ReactNode } from 'react';

// type HeroScrollProps = {
//   children: ReactNode;
// };

// export default function HeroScroll({ children }: HeroScrollProps) {
//   const containerRef = useRef(null);
  
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ['start start', 'end start']
//   });

//   // Horizontal movement: hero slides left as you scroll
//   const x = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']);

//   return (
//     <div ref={containerRef} className="relative h-[200vh]">
//       <motion.div
//         style={{ x }}
//         className="sticky top-0 h-screen overflow-hidden"
//       >
//         {children}
//       </motion.div>
//     </div>
//   );
// }