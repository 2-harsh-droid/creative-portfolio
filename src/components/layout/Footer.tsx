"use client";

import Magnetic from "../ui/Magnetic";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "GitHub", href: "https://github.com" },
    { name: "Twitter", href: "https://twitter.com" },
    { name: "Read.cv", href: "https://read.cv" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#090909] border-t border-white/5 py-12 md:py-20 px-6 md:px-16 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent-secondary/5 rounded-t-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
        {/* Animated Horizontal Line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Mid Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col text-left gap-2">
            <span className="font-display font-black text-2xl tracking-tighter text-white">
              AR<span className="text-accent">.</span>
            </span>
            <p className="text-xs text-muted max-w-[280px]">
              Crafting bespoke premium digital products and experiences at the intersection of design and technology.
            </p>
          </div>

          {/* Socials */}
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {socialLinks.map((social) => (
              <Magnetic key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-250 py-1"
                >
                  {social.name}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-8 md:pt-12 text-[10px] tracking-widest text-muted uppercase">
          <p>© {new Date().getFullYear()} Alex Rivers. All rights reserved.</p>

          <div className="flex items-center gap-8">
            <a
              href="#"
              data-cursor="hover"
              className="hover:text-white transition-colors duration-250"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              data-cursor="hover"
              className="hover:text-white transition-colors duration-250"
            >
              Terms of Use
            </a>

            {/* Back to Top */}
            <Magnetic>
              <button
                onClick={scrollToTop}
                data-cursor="hover"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-background transition-all duration-300 focus:outline-none"
                aria-label="Scroll to top"
              >
                <ArrowUp size={16} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
