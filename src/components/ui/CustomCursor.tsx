"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // If not desktop/pointer: fine, don't mount the cursor
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    setIsVisible(true);

    // Speed-optimized cursor tracking using GSAP quickSetter
    const xCursorSet = gsap.quickSetter(cursor, "x", "px");
    const yCursorSet = gsap.quickSetter(cursor, "y", "px");
    const xRingSet = gsap.quickSetter(ring, "x", "px");
    const yRingSet = gsap.quickSetter(ring, "y", "px");

    const mouse = { x: 0, y: 0 };
    const cursorCoords = { x: 0, y: 0 };
    const ringCoords = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Smooth ticker loop for rendering cursor with easing lag
    const tick = () => {
      // Small dot follows immediately
      cursorCoords.x += (mouse.x - cursorCoords.x) * 0.25;
      cursorCoords.y += (mouse.y - cursorCoords.y) * 0.25;
      xCursorSet(cursorCoords.x);
      yCursorSet(cursorCoords.y);

      // Large ring follows with a slight delay
      ringCoords.x += (mouse.x - ringCoords.x) * 0.12;
      ringCoords.y += (mouse.y - ringCoords.y) * 0.12;
      xRingSet(ringCoords.x);
      yRingSet(ringCoords.y);
    };

    gsap.ticker.add(tick);

    // Event Delegation for hover styles
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Find closest interactive element
      const interactiveEl = target.closest("a, button, [role='button'], [data-cursor]");
      
      if (interactiveEl) {
        const cursorType = interactiveEl.getAttribute("data-cursor");
        
        gsap.to(ring, {
          scale: cursorType ? 3.5 : 2,
          backgroundColor: cursorType ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.1)",
          borderColor: cursorType ? "transparent" : "#ffffff",
          duration: 0.3,
          ease: "power2.out",
        });

        gsap.to(cursor, {
          scale: 0,
          duration: 0.2,
        });

        if (cursorType && cursorType !== "hover") {
          setCursorText(cursorType.toUpperCase());
          gsap.to(textRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.3,
          });
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest("a, button, [role='button'], [data-cursor]");

      if (interactiveEl) {
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "#ffffff",
          duration: 0.3,
          ease: "power2.out",
        });

        gsap.to(cursor, {
          scale: 1,
          duration: 0.2,
        });

        setCursorText("");
        gsap.to(textRef.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.2,
        });
      }
    };

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      gsap.ticker.remove(tick);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Small dot cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 will-change-transform mix-blend-difference"
      />
      {/* Outer ring cursor */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 will-change-transform flex items-center justify-center mix-blend-difference"
      >
        <span
          ref={textRef}
          className="text-[8px] font-display font-black tracking-widest text-background opacity-0 scale-75 select-none"
        >
          {cursorText}
        </span>
      </div>
    </>
  );
}
