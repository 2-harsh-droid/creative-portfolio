"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Compass, Palette, Code2, Rocket } from "lucide-react";

interface Step {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  const steps: Step[] = [
    {
      num: "01",
      title: "Discovery",
      description: "Diving deep into your product vision, brand target metrics, user flows, and interaction requirements.",
      icon: <Search className="w-8 h-8 text-accent" />,
      tags: ["Creative Audit", "User Persona Research", "Concept Brainstorming"],
    },
    {
      num: "02",
      title: "Strategy",
      description: "Mapping site wireframe nodes, structural animations blueprints, and technology stack choices.",
      icon: <Compass className="w-8 h-8 text-accent-secondary" />,
      tags: ["Site Mapping", "Interaction Design Mapping", "Schema Architecture"],
    },
    {
      num: "03",
      title: "Bespoke Design",
      description: "Defining typography sizing systems, pure dark color values, glass tokens, and responsive layout designs.",
      icon: <Palette className="w-8 h-8 text-accent" />,
      tags: ["High-Fidelity Mockups", "Responsive Figma Designs", "Asset Vector Assets"],
    },
    {
      num: "04",
      title: "Development",
      description: "Writing highly-typed React components, designing WebGL backgrounds, and coordinating GSAP ScrollTriggers.",
      icon: <Code2 className="w-8 h-8 text-accent-secondary" />,
      tags: ["Next.js App Routing", "TypeScript Code", "GSAP 60FPS Optimization"],
    },
    {
      num: "05",
      title: "Audit & Launch",
      description: "Performing performance profiling, asset bundle compressing, SEO meta tags testing, and deployment.",
      icon: <Rocket className="w-8 h-8 text-accent" />,
      tags: ["95+ Lighthouse Audit", "SEO Meta Validating", "Production Deploying"],
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const pin = horizontalRef.current;
      if (!pin) return;

      const scrollWidth = pin.scrollWidth;
      const viewportWidth = window.innerWidth;

      // Enable horizontal scrolling and pinning only on desktop devices (>= 768px)
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          gsap.to(pin, {
            x: () => -(scrollWidth - viewportWidth),
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              pin: true,
              scrub: 1.2,
              start: "top top",
              end: () => `+=${scrollWidth - viewportWidth}`,
              invalidateOnRefresh: true,
            },
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} id="process" className="relative bg-[#090909] overflow-hidden md:h-screen flex flex-col md:justify-center">
      {/* Background ambient light */}
      <div className="absolute top-[20%] left-[40%] w-[500px] h-[500px] bg-accent-secondary/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Title block - Static on desktop */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-16 pt-16 md:pt-0 text-left md:absolute md:top-24 md:left-1/2 md:-translate-x-1/2">
        <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
          04 / PIPELINE
        </span>
        <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter text-white">
          MY WORK PROCESS
        </h2>
      </div>

      {/* Horizontal timeline container */}
      <div
        ref={horizontalRef}
        className="flex flex-col md:flex-row gap-8 md:gap-0 px-6 md:px-0 py-16 md:py-0 w-full md:w-max md:h-full md:items-center relative"
      >
        {steps.map((step, idx) => (
          <div
            key={step.num}
            className="w-full md:w-[450px] shrink-0 md:px-16 flex flex-col items-start text-left relative"
          >
            {/* Horizontal Line connector (Desktop only) */}
            {idx < steps.length - 1 && (
              <div className="hidden md:block absolute top-[52px] left-[calc(100%-80px)] w-[160px] h-[1px] bg-gradient-to-r from-white/10 to-transparent" />
            )}

            {/* Icon Circle */}
            <div className="w-16 h-16 rounded-2xl bg-[#0e0e0e] border border-white/10 flex items-center justify-center relative mb-8">
              <span className="absolute -top-3 -right-3 font-display font-black text-sm text-accent">
                {step.num}
              </span>
              {step.icon}
            </div>

            {/* Phase Content */}
            <h3 className="font-display font-black text-2xl text-white mb-4">
              {step.title}
            </h3>
            <p className="text-xs text-muted leading-relaxed max-w-[320px] mb-6 font-sans">
              {step.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {step.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
