"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layout, Code, Compass, Play, Sparkles, Orbit, Plus } from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bulletPoints: string[];
}

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services: Service[] = [
    {
      id: "ui-ux",
      title: "UI/UX Design",
      description: "Designing bespoke interfaces that prioritize user journey, clean grid geometry, and structural hierarchy.",
      icon: <Layout className="w-6 h-6 text-accent" />,
      bulletPoints: ["User Research & Strategy", "Figma Design Systems", "High-Fidelity Wireframes", "Interactive Prototypes"],
    },
    {
      id: "frontend",
      title: "Frontend Engineering",
      description: "Developing blazing fast Next.js applications and responsive structures with robust TypeScript integrations.",
      icon: <Code className="w-6 h-6 text-accent-secondary" />,
      bulletPoints: ["Next.js App Router Setup", "React Component Audits", "TailwindCSS Styling", "Performance Tuning"],
    },
    {
      id: "motion",
      title: "Motion Design",
      description: "Orchestrating micro-interactions and scroll-driven page flows that guide narrative attention.",
      icon: <Play className="w-6 h-6 text-accent" />,
      bulletPoints: ["GSAP ScrollTrigger timelines", "Framer Motion setups", "Liquid shader canvas effects", "SVG line drawing morphs"],
    },
    {
      id: "brand",
      title: "Brand Identity",
      description: "Forging modern visual logotypes, guidelines, and core color tokens that resonate across platforms.",
      icon: <Compass className="w-6 h-6 text-accent-secondary" />,
      bulletPoints: ["Monogram Logotypes", "Brand Guideline Manuals", "Typography Hierarchy", "Custom Graphics Asset Kits"],
    },
    {
      id: "ai-auto",
      title: "AI Automation",
      description: "Integrating intelligent LLM workflows, custom agent endpoints, and automated pipeline generators.",
      icon: <Orbit className="w-6 h-6 text-accent" />,
      bulletPoints: ["OpenAI API pipelines", "Agent Node workflow wires", "Custom prompt configurations", "JSON schema output parsers"],
    },
    {
      id: "direction",
      title: "Creative Direction",
      description: "Defining digital concepts, layout narratives, and interaction models that establish brand supremacy.",
      icon: <Sparkles className="w-6 h-6 text-accent-secondary" />,
      bulletPoints: ["Digital Concept Mapping", "Awwwards-level Consulting", "Interface Auditing", "Layout Art Direction"],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-36 px-6 md:px-16 bg-[#050505] relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute bottom-[20%] left-[5%] w-[450px] h-[450px] bg-accent-secondary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-end mb-16 md:mb-24 border-b border-white/5 pb-8">
          <div className="flex flex-col text-left gap-2">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              03 / CAPABILITIES
            </span>
            <h2 className="font-display font-black text-4xl md:text-7xl tracking-tighter text-white">
              MY SERVICES
            </h2>
          </div>
          <p className="hidden md:block text-sm text-muted max-w-[320px] text-right">
            Providing modular high-end production capabilities to launch and scale cutting-edge digital experiences.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor="hover"
                className="relative rounded-2xl bg-[#0e0e0e] border border-white/5 p-8 flex flex-col justify-between min-h-[300px] overflow-hidden transition-all duration-300 pointer-events-auto"
              >
                {/* Expand Background Glow Blob */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-0 transition-opacity duration-500 pointer-events-none bg-accent-secondary/20"
                  style={{ opacity: isHovered ? 1 : 0 }}
                />

                {/* Top Row: Icon & Expand Button */}
                <div className="flex justify-between items-start w-full">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <motion.div
                    animate={{ rotate: isHovered ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-muted group-hover:text-white"
                  >
                    <Plus className="w-5 h-5 text-white/40" />
                  </motion.div>
                </div>

                {/* Core Title and Pitch */}
                <div className="flex flex-col gap-3 my-6 text-left">
                  <h3 className="font-display font-bold text-2xl text-white">
                    {service.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>

                {/* Expandable Bullet Points with Motion */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: isHovered ? "auto" : 0,
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden border-t border-white/5 text-left pt-4 w-full"
                >
                  <ul className="flex flex-col gap-2">
                    {service.bulletPoints.map((point, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-center gap-2 text-[11px] text-white/80 font-mono">
                        <span className="w-1 h-1 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
