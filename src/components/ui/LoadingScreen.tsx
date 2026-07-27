"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Disable scroll while loading
    document.body.style.overflow = "hidden";

    // Simulate progress load
    const startTime = Date.now();
    const duration = 2400; // 2.4s loading duration

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const progressPercent = Math.min(Math.floor((elapsed / duration) * 100), 100);

      setProgress(progressPercent);

      if (progressPercent < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        setTimeout(() => {
          setIsDone(true);
          // Re-enable scroll
          document.body.style.overflow = "";
          setTimeout(onComplete, 800); // Wait for transition animation
        }, 300);
      }
    };

    requestAnimationFrame(updateProgress);

    return () => {
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          exit={{
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] bg-background flex flex-col justify-between p-8 md:p-16 select-none"
        >
          {/* Top Header */}
          <div className="flex justify-between items-center w-full">
            <span className="font-display font-medium text-xs tracking-widest text-muted uppercase">
              ALEX RIVERS © 2026
            </span>
            <span className="font-sans text-xs tracking-widest text-muted uppercase">
              CREATIVE PORTFOLIO
            </span>
          </div>

          {/* Center Monogram Logo */}
          <div className="flex flex-col items-center justify-center flex-grow">
            <div className="relative w-24 h-24 mb-6">
              {/* Abstract glowing paths logo */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full fill-none stroke-current text-white stroke-2"
              >
                <motion.path
                  d="M 20,80 L 50,20 L 80,80 Z"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                />
                <motion.path
                  d="M 35,50 L 65,50"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="50"
                  cy="20"
                  r="4"
                  className="fill-accent stroke-none"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.5, 1] }}
                  transition={{ duration: 0.8, delay: 1.4 }}
                />
              </svg>
              {/* Radial gradient glow */}
              <div className="absolute inset-0 bg-accent-secondary opacity-25 rounded-full blur-xl scale-75 -z-10 animate-pulse" />
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display text-lg tracking-widest uppercase font-semibold text-white/90"
            >
              DESIGN × ARCHITECTURE
            </motion.h1>
          </div>

          {/* Bottom progress metrics */}
          <div className="flex justify-between items-end w-full">
            <div className="flex flex-col max-w-[200px] gap-2 text-left">
              <span className="text-[10px] tracking-widest text-muted uppercase">
                Status
              </span>
              <span className="font-sans text-xs text-white/80">
                Initializing immersive space...
              </span>
            </div>

            <div className="flex flex-col items-end">
              <span className="text-[10px] tracking-widest text-muted uppercase mb-1">
                Progress
              </span>
              <h2 className="font-display text-7xl md:text-9xl font-bold tracking-tighter text-white tabular-nums leading-none flex items-start">
                {progress.toString().padStart(3, "0")}
                <span className="text-xl md:text-3xl font-normal text-accent ml-1">%</span>
              </h2>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
