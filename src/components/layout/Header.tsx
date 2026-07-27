"use client";

import { useState } from "react";
import Magnetic from "../ui/Magnetic";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-center mix-blend-difference pointer-events-none">
        {/* Logo */}
        <Magnetic>
          <a
            href="#"
            data-cursor="hover"
            className="font-display font-black text-xl tracking-tighter text-white pointer-events-auto select-none"
          >
            AR<span className="text-accent">.</span>
          </a>
        </Magnetic>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 pointer-events-auto">
          {navLinks.map((link) => (
            <Magnetic key={link.name} range={0.25}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                data-cursor="hover"
                className="relative text-xs uppercase tracking-widest text-white/70 hover:text-white font-medium transition-colors duration-250 py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-accent after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            </Magnetic>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden pointer-events-auto">
          <Magnetic>
            <button
              onClick={() => setIsOpen(!isOpen)}
              data-cursor="hover"
              className="flex flex-col gap-1.5 justify-center items-end w-8 h-8 p-1.5 focus:outline-none"
              aria-label="Toggle menu"
            >
              <span
                className={`h-[2px] bg-white transition-all duration-300 rounded-full ${
                  isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"
                }`}
              />
              <span
                className={`h-[2px] bg-white transition-all duration-300 rounded-full ${
                  isOpen ? "w-0 opacity-0" : "w-4"
                }`}
              />
              <span
                className={`h-[2px] bg-white transition-all duration-300 rounded-full ${
                  isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"
                }`}
              />
            </button>
          </Magnetic>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#090909] flex flex-col justify-between p-8 md:p-16"
          >
            {/* Top Empty Header Placeholder */}
            <div className="h-10" />

            {/* Menu Links */}
            <div className="flex flex-col gap-6 text-left my-auto">
              <span className="text-[10px] tracking-widest text-muted uppercase">
                Navigation
              </span>
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 + 0.2, duration: 0.5 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="font-display font-semibold text-4xl hover:text-accent transition-colors block text-white"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer details */}
            <div className="flex justify-between items-end w-full border-t border-white/10 pt-8">
              <div className="flex flex-col text-left gap-1">
                <span className="text-[10px] tracking-widest text-muted uppercase">
                  Say Hello
                </span>
                <a
                  href="mailto:alex@rivers.dev"
                  className="text-xs text-white hover:text-accent transition-colors"
                >
                  alex@rivers.dev
                </a>
              </div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-xs text-white/50 hover:text-white transition-colors"
                >
                  LN
                </a>
                <a
                  href="#"
                  className="text-xs text-white/50 hover:text-white transition-colors"
                >
                  GH
                </a>
                <a
                  href="#"
                  className="text-xs text-white/50 hover:text-white transition-colors"
                >
                  TW
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
