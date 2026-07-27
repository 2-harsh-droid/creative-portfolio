"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Sparkles, Cpu, Globe } from "lucide-react";
import Magnetic from "../ui/Magnetic";

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  color: string;
  gradient: string;
  icon: React.ReactNode;
  tags: string[];
  client: string;
  role: string;
  description: string;
  fullStory: string;
  metrics: { value: string; label: string }[];
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "aura-flow",
      title: "Aura Flow",
      category: "Creative Dev / WebGL",
      year: "2026",
      color: "#00F5D4",
      gradient: "from-teal-500/20 via-blue-900/10 to-transparent",
      icon: <Sparkles className="w-5 h-5 text-accent" />,
      tags: ["React Three Fiber", "GLSL Shaders", "GSAP ScrollTrigger", "Next.js"],
      client: "Aura Systems Inc.",
      role: "Lead Creative Technologist",
      description: "An immersive, interactive audio-visual canvas experience using custom fragment shaders reacting in real-time to user ambient microphone feedback.",
      fullStory: "Aura Flow was commissioned to showcase the beauty of generative art inside browser spaces. By utilizing custom WebGL vertex and fragment shaders integrated with the Web Audio API, we designed a fluid simulation that matches microphone pitch and loudness. The result is a highly tactile 3D field that bends, morphs, and glows at 60FPS. We achieved this by optimizing standard GPU rendering pipelines and utilizing custom frame-buffers.",
      metrics: [
        { value: "60 FPS", label: "Render Target" },
        { value: "4.2M", label: "Monthly Interactions" },
        { value: "98/100", label: "Performance Score" },
      ],
    },
    {
      id: "kinetic-engine",
      title: "Kinetic Engine",
      category: "Interaction & Design System",
      year: "2025",
      color: "#6C63FF",
      gradient: "from-indigo-600/20 via-purple-900/10 to-transparent",
      icon: <Cpu className="w-5 h-5 text-accent-secondary" />,
      tags: ["Tailwind CSS", "Design System", "Framer Motion", "TypeScript"],
      client: "Kinetic Labs",
      role: "Lead Interface Architect",
      description: "A state-of-the-art interaction and motion design library that automates layout transitions and micro-animations for high-growth tech platforms.",
      fullStory: "Designed for SaaS giants, Kinetic Engine establishes a motion design system that bridges creative concept with developer execution. We created a declarative utility system enabling designers to configure Bezier curves, delays, and state transformations within HTML datasets. Standardizing these behaviors shaved off 40% of development time for frontend teams and ensured a unified user brand feeling.",
      metrics: [
        { value: "40%", label: "Faster Production" },
        { value: "12KB", label: "Bundle Size (Gzipped)" },
        { value: "15+", label: "Integrated Platforms" },
      ],
    },
    {
      id: "neural-node",
      title: "Neural Node",
      category: "AI SaaS Interface",
      year: "2025",
      color: "#FF9F1C",
      gradient: "from-orange-500/20 via-red-950/10 to-transparent",
      icon: <Globe className="w-5 h-5 text-orange-400" />,
      tags: ["Next.js App Router", "Server Components", "TailwindCSS", "AI Integration"],
      client: "Neural Systems Corp",
      role: "Design Engineer",
      description: "An editorial, high-performance web console visualising large language model pipelines and real-time node outputs.",
      fullStory: "Neural Node challenges the standard dashboards with a cinematic, layout-driven interface inspired by cyberpunk command consoles. We built custom visualizer components using Canvas 2D and SVG paths to map agent networks, token generation speeds, and error rates. The application is highly interactive, utilizing CSS keyframe animations, optimized SVG filters, and low-latency WebSockets.",
      metrics: [
        { value: "300ms", label: "Average Latency" },
        { value: "100%", label: "Responsive Layout" },
        { value: "$2M+", label: "ARR Visualized" },
      ],
    },
  ];

  return (
    <section id="work" className="py-20 md:py-36 px-6 md:px-16 bg-[#050505] relative overflow-hidden">
      {/* Glow Blob */}
      <div className="absolute top-[40%] right-[5%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-end mb-16 md:mb-24 border-b border-white/5 pb-8">
          <div className="flex flex-col text-left gap-2">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              01 / SELECTED WORK
            </span>
            <h2 className="font-display font-black text-4xl md:text-7xl tracking-tighter text-white">
              CRAFTED PROJECTS
            </h2>
          </div>
          <p className="hidden md:block text-sm text-muted max-w-[320px] text-right">
            Curated list of premium digital experiences focusing on motion design, interactive performance, and architectural code.
          </p>
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActiveProject(project)}
              data-cursor="view"
              className="relative rounded-2xl bg-[#0e0e0e] border border-white/5 overflow-hidden flex flex-col justify-between p-8 min-h-[460px] pointer-events-auto cursor-none group"
            >
              {/* Card Hover Border Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:from-white/[0.03] group-hover:to-transparent transition-all duration-300 -z-10" />

              {/* Background gradient subtle glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-20`} />

              {/* Top Row: Icon & Year */}
              <div className="flex justify-between items-center w-full">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {project.icon}
                </div>
                <span className="font-mono text-xs text-muted uppercase tracking-widest">
                  {project.year}
                </span>
              </div>

              {/* Middle Row: Graphic Placeholder & Title */}
              <div className="my-8 flex-grow flex flex-col justify-center items-center">
                {/* Abstract geometric graphic indicating creative design */}
                <div className="w-32 h-32 rounded-full border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-transform duration-500">
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-white/10 animate-spin" style={{ animationDuration: "30s" }} />
                  <div
                    className="w-10 h-10 rounded-full blur-md opacity-30 animate-pulse"
                    style={{ backgroundColor: project.color }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                </div>
              </div>

              {/* Bottom Row: Metadata & Titles */}
              <div className="flex flex-col text-left gap-4 mt-auto">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] tracking-widest text-muted uppercase">
                    {project.category}
                  </span>
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex justify-end overflow-hidden p-0 md:p-6"
          >
            {/* Scrollable Modal Container */}
            <motion.div
              initial={{ x: "100%", borderRadius: "24px 0 0 24px" }}
              animate={{ x: 0, borderRadius: "24px" }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="w-full max-w-4xl bg-[#0c0c0c] border-l border-white/10 overflow-y-auto h-full flex flex-col relative rounded-none md:rounded-3xl"
            >
              {/* Close Bar */}
              <div className="sticky top-0 right-0 w-full z-10 flex justify-end p-6 md:p-8 mix-blend-difference pointer-events-none">
                <Magnetic>
                  <button
                    onClick={() => setActiveProject(null)}
                    data-cursor="hover"
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/10 flex items-center justify-center transition-all duration-300 pointer-events-auto focus:outline-none"
                    aria-label="Close project modal"
                  >
                    <X size={20} />
                  </button>
                </Magnetic>
              </div>

              {/* Case Study Body */}
              <div className="px-6 md:px-16 pb-20 pt-8 flex flex-col gap-12 text-left">
                {/* Hero Header */}
                <div className="flex flex-col gap-4">
                  <span className="font-mono text-xs text-accent uppercase tracking-widest">
                    {activeProject.category} / {activeProject.year}
                  </span>
                  <h1 className="font-display font-black text-5xl md:text-7xl tracking-tighter text-white leading-none">
                    {activeProject.title}
                  </h1>
                </div>

                {/* Banner Gradient visual */}
                <div className={`w-full h-64 md:h-96 rounded-2xl bg-gradient-to-tr ${activeProject.gradient} border border-white/10 relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_100%)]" />
                  {/* Floating abstract glowing wireframe */}
                  <div className="w-48 h-48 rounded-full border border-dashed border-white/20 animate-spin" style={{ animationDuration: '60s' }} />
                  <div className="absolute text-5xl opacity-40 select-none">
                    {activeProject.icon}
                  </div>
                </div>

                {/* Details Meta list */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-white/5">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest text-muted uppercase">Client</span>
                    <span className="text-sm font-semibold text-white">{activeProject.client}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest text-muted uppercase">Role</span>
                    <span className="text-sm font-semibold text-white">{activeProject.role}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest text-muted uppercase">Deliverables</span>
                    <span className="text-sm font-semibold text-white">UX / Creative Dev</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest text-muted uppercase">Date</span>
                    <span className="text-sm font-semibold text-white">{activeProject.year}</span>
                  </div>
                </div>

                {/* Description & Narrative Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-1 flex flex-col gap-4">
                    <h3 className="font-display font-bold text-lg text-white">THE CHALLENGE</h3>
                    <p className="text-xs text-muted leading-relaxed font-sans">{activeProject.description}</p>
                  </div>

                  <div className="md:col-span-2 flex flex-col gap-4">
                    <h3 className="font-display font-bold text-lg text-white">THE STORY & EXECUTION</h3>
                    <p className="text-sm text-white/80 leading-relaxed font-sans">{activeProject.fullStory}</p>
                  </div>
                </div>

                {/* Numerical Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
                  {activeProject.metrics.map((metric) => (
                    <div key={metric.label} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-1.5 justify-center items-center">
                      <span className="font-display font-black text-4xl text-accent tracking-tight leading-none">
                        {metric.value}
                      </span>
                      <span className="text-[9px] tracking-widest text-muted uppercase">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips list */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-display font-bold text-sm text-white uppercase tracking-widest">
                    Tech Stack used
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
