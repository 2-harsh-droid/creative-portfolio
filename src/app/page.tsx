"use client";

import { useState } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import BackgroundParticles from "@/components/ui/BackgroundParticles";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Page Sections
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [loadingFinished, setLoadingFinished] = useState(false);

  return (
    <>
      {/* 1. Fullscreen interactive preloader */}
      <LoadingScreen onComplete={() => setLoadingFinished(true)} />

      {/* 2. Interactive page canvas particle fields */}
      <BackgroundParticles />

      {/* 3. High-performance custom cursor followers */}
      <CustomCursor />

      {/* 4. Navigation Headers */}
      <Header />

      {/* 5. Smooth scroll content wrappers */}
      <SmoothScroll>
        <main className="relative z-10 w-full min-h-screen">
          <Hero />
          <Projects />
          <About />
          <Services />
          <Process />
          <Contact />
        </main>
        {/* 6. Footer section */}
        <Footer />
      </SmoothScroll>
    </>
  );
}
