"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Award, FolderGit2, Star } from "lucide-react";
import Magnetic from "../ui/Magnetic";

// Custom auto-counter component
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = value;
          if (start === end) return;

          const duration = 1500; // 1.5 seconds
          const stepTime = Math.abs(Math.floor(duration / end));

          const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= end) {
              clearInterval(timer);
            }
          }, Math.max(stepTime, 15));
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className="font-display font-black text-5xl md:text-7xl text-white tabular-nums leading-none">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the portrait illustration
  const yParallax = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const skillCategories = [
    {
      title: "Development",
      skills: ["React / Next.js", "TypeScript", "Three.js / WebGL", "Node.js", "GraphQL", "Tailwind CSS"],
    },
    {
      title: "Design & Motion",
      skills: ["GSAP / Motion Design", "UI/UX Architecture", "Figma", "Creative Direction", "3D Modeling"],
    },
  ];

  const timeline = [
    { role: "Senior Creative Developer", company: "Vercel", period: "2024 — Present" },
    { role: "Creative Technologist", company: "Locomotive Agency", period: "2022 — 2024" },
    { role: "UI Engineer & Motion Lead", company: "Independent Craft", period: "2020 — 2022" },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-20 md:py-36 px-6 md:px-16 bg-[#090909] border-y border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-20 md:gap-32">
        {/* Header */}
        <div className="flex justify-between items-end border-b border-white/5 pb-8">
          <div className="flex flex-col text-left gap-2">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              02 / BACKGROUND
            </span>
            <h2 className="font-display font-black text-4xl md:text-7xl tracking-tighter text-white">
              MY STORY
            </h2>
          </div>
          <p className="hidden md:block text-sm text-muted max-w-[320px] text-right">
            Blending aesthetics, geometry, and computer science to create websites that are functional, memorable, and visually jaw-dropping.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: Portrait Parallax */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-3xl overflow-hidden bg-white/5 border border-white/10 glass-card">
              {/* Parallax inner content */}
              <motion.div
                style={{ y: yParallax }}
                className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center select-none"
              >
                {/* Abstract Vector Avatar Monogram */}
                <div className="relative w-40 h-40 mb-8 border border-white/10 rounded-full flex items-center justify-center bg-[#0e0e0e]">
                  <div className="absolute inset-2 rounded-full border border-dashed border-accent/20 animate-spin" style={{ animationDuration: '40s' }} />
                  <span className="font-display font-black text-6xl text-white">AR</span>
                  <div className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-accent-secondary/20 flex items-center justify-center border border-white/10">
                    <Star className="w-4 h-4 text-accent" />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-display font-bold text-xl text-white">Alex Rivers</span>
                  <span className="text-xs text-accent tracking-widest uppercase font-mono">
                    Creative Developer
                  </span>
                </div>

                <div className="mt-8 flex gap-3 flex-wrap justify-center">
                  <span className="text-[10px] tracking-widest text-white/50 border border-white/5 bg-white/5 px-3 py-1 rounded-full font-mono uppercase">
                    NYC / Global
                  </span>
                  <span className="text-[10px] tracking-widest text-white/50 border border-white/5 bg-white/5 px-3 py-1 rounded-full font-mono uppercase">
                    Avail for Hire
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Bio, Counters, Skills, Experience */}
          <div className="lg:col-span-7 flex flex-col gap-12 md:gap-16 text-left">
            {/* Story */}
            <div className="flex flex-col gap-6">
              <h3 className="font-display font-bold text-2xl text-white">
                Designing Experiences, Writing Architecture.
              </h3>
              <p className="text-sm md:text-base text-muted leading-relaxed font-sans">
                For over half a decade, I have focused on design, storytelling, and building interactive client solutions. I believe a great website should feel alive, reacting to mouse, touch, and scrolling events with organic, fluid responsiveness.
              </p>
              <p className="text-sm md:text-base text-muted leading-relaxed font-sans">
                My approach combines design aesthetics with performant code (GSAP, shaders, and core Next.js mechanics). I strive to build interfaces that deliver 95+ Lighthouse scores while loading under 2 seconds.
              </p>
            </div>

            {/* Counters Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
              <div className="flex flex-col gap-1.5 justify-center items-start">
                <Counter value={6} suffix="+" />
                <span className="text-[9px] tracking-widest text-muted uppercase">
                  Years Crafting
                </span>
              </div>
              <div className="flex flex-col gap-1.5 justify-center items-start">
                <Counter value={25} suffix="+" />
                <span className="text-[9px] tracking-widest text-muted uppercase">
                  Happy Clients
                </span>
              </div>
              <div className="flex flex-col gap-1.5 justify-center items-start">
                <Counter value={5} suffix="" />
                <span className="text-[9px] tracking-widest text-muted uppercase">
                  Industry Awards
                </span>
              </div>
            </div>

            {/* Skills */}
            <div className="flex flex-col gap-6 border-t border-white/5 pt-8">
              <h3 className="font-display font-bold text-xl text-white uppercase tracking-widest">
                SKILL MATRIX
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skillCategories.map((cat) => (
                  <div key={cat.title} className="flex flex-col gap-3">
                    <span className="text-[10px] tracking-widest text-accent uppercase font-bold">
                      {cat.title}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono tracking-wider px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-white/20 transition-all text-white/80 hover:text-white cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="flex flex-col gap-6 border-t border-white/5 pt-8">
              <h3 className="font-display font-bold text-xl text-white uppercase tracking-widest">
                TIMELINE
              </h3>
              <div className="flex flex-col gap-4">
                {timeline.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-4 border-b border-white/5 last:border-b-0 hover:bg-white/[0.01] px-2 rounded-xl transition-all"
                  >
                    <div className="flex flex-col text-left">
                      <span className="font-sans text-sm font-semibold text-white">
                        {item.role}
                      </span>
                      <span className="text-xs text-muted font-sans mt-0.5">
                        {item.company}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-white/55 tracking-widest uppercase">
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
