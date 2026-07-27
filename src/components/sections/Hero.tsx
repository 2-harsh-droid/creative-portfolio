"use client";

import { motion } from "framer-motion";
import Magnetic from "../ui/Magnetic";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      },
    },
  } as const;

  const maskRevealVariants = {
    initial: { y: "100%", rotate: 3 },
    animate: {
      y: 0,
      rotate: 0,
      transition: {
        duration: 1.1,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  } as const;

  const fadeUpVariants = {
    initial: { opacity: 0, y: 25 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  } as const;

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const workSection = document.querySelector("#work");
    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between p-6 md:p-16 pt-28 md:pt-36 overflow-hidden">
      {/* Background radial soft light overlay */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-accent-secondary/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Main content grid */}
      <div className="max-w-7xl mx-auto w-full my-auto flex flex-col gap-12">
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="flex flex-col text-left select-none"
        >
          {/* Greeting Row */}
          <div className="overflow-hidden h-8 md:h-12 flex items-center mb-1">
            <motion.span
              variants={maskRevealVariants}
              className="font-display font-medium text-sm md:text-lg tracking-widest text-accent uppercase block"
            >
              HELLO — I&apos;M ALEX RIVERS
            </motion.span>
          </div>

          {/* Heading Line 1 */}
          <div className="overflow-hidden py-1 h-16 sm:h-24 md:h-32 flex items-center">
            <motion.h2
              variants={maskRevealVariants}
              className="font-display font-black text-5xl sm:text-7xl md:text-9xl tracking-tighter text-white leading-none"
            >
              CREATIVE
            </motion.h2>
          </div>

          {/* Heading Line 2 */}
          <div className="overflow-hidden py-1 h-16 sm:h-24 md:h-32 flex items-center">
            <motion.h2
              variants={maskRevealVariants}
              className="font-display font-black text-5xl sm:text-7xl md:text-9xl tracking-tighter text-white leading-none"
            >
              DEVELOPER<span className="text-accent">.</span>
            </motion.h2>
          </div>

          {/* Heading Line 3 (Sub-roles) */}
          <div className="overflow-hidden py-1 h-10 sm:h-14 md:h-20 flex items-center mt-3">
            <motion.p
              variants={maskRevealVariants}
              className="font-display font-semibold text-lg sm:text-2xl md:text-4xl tracking-tight text-white/50"
            >
              UI/UX ARCHITECT — MOTION DESIGNER
            </motion.p>
          </div>
        </motion.div>

        {/* Action and description section */}
        <div className="max-w-7xl w-full flex flex-col md:flex-row justify-between items-start gap-8 mt-4">
          <motion.p
            variants={fadeUpVariants}
            initial="initial"
            animate="animate"
            className="text-sm sm:text-base md:text-lg text-muted max-w-[460px] text-left leading-relaxed font-sans"
          >
            Crafting premium dark-themed web environments that blend fine interaction design, micro-motion storytelling, and creative frontend engineering.
          </motion.p>

          <motion.div
            variants={fadeUpVariants}
            initial="initial"
            animate="animate"
            className="flex items-center gap-6"
          >
            {/* View Projects Button */}
            <Magnetic>
              <a
                href="#work"
                onClick={handleScrollDown}
                data-cursor="hover"
                className="px-6 py-4 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-colors duration-300 pointer-events-auto flex items-center gap-2"
              >
                View Projects
                <ArrowDownRight size={14} />
              </a>
            </Magnetic>

            {/* Let's Talk Button */}
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                data-cursor="talk"
                className="px-6 py-4 rounded-full border border-white/20 text-white hover:border-white/55 font-semibold text-xs uppercase tracking-widest transition-colors duration-300 pointer-events-auto"
              >
                Let&apos;s Talk
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator prompt */}
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center mt-8 border-t border-white/10 pt-6">
        <span className="text-[10px] tracking-widest text-muted uppercase">
          LOCATED IN NEW YORK CITY / WORKABLE GLOBALLY
        </span>

        <Magnetic>
          <a
            href="#work"
            onClick={handleScrollDown}
            data-cursor="hover"
            className="flex items-center gap-2 group pointer-events-auto"
          >
            <span className="text-[10px] tracking-widest text-muted group-hover:text-white transition-colors uppercase">
              SCROLL DOWN TO REVEAL
            </span>
            <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-muted group-hover:text-white group-hover:border-white/40 transition-colors animate-bounce">
              ↓
            </div>
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
