"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function BackgroundParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 5;
    
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    
    // Particles
    const count = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const originalPositions = new Float32Array(count * 3);
    
    for (let i = 0; i < count * 3; i += 3) {
      // Distribute particles randomly in a 3D bubble
      const radius = Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = (Math.random() - 0.5) * 5;
      
      positions[i] = x;
      positions[i+1] = y;
      positions[i+2] = z;
      
      originalPositions[i] = x;
      originalPositions[i+1] = y;
      originalPositions[i+2] = z;
    }
    
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
      color: 0x00F5D4,
      size: 0.03,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    
    // Mouse coordinates tracking
    const mouse = { x: -999, y: -999 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    
    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);
    
    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();
    
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      
      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const array = posAttr.array as Float32Array;
      
      // Map mouse position to approximate 3D world boundary sizes
      const aspect = window.innerWidth / window.innerHeight;
      const vWidth = 5 * Math.tan((60 * Math.PI) / 360) * 2 * aspect;
      const vHeight = 5 * Math.tan((60 * Math.PI) / 360) * 2;
      const targetX = mouse.x * (vWidth / 2);
      const targetY = mouse.y * (vHeight / 2);
      
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        let px = array[i3];
        let py = array[i3 + 1];
        let pz = array[i3 + 2];
        
        // Ambient sine wave floating noise
        px += Math.sin(time * 0.4 + i) * 0.0008;
        py += Math.cos(time * 0.4 + i * 1.5) * 0.0008;
        
        // Repulsion when cursor is close
        const dx = px - targetX;
        const dy = py - targetY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 1.6 && mouse.x !== -999) {
          const force = (1.6 - dist) * 0.025;
          px += (dx / dist) * force;
          py += (dy / dist) * force;
        } else {
          // Slow spring-back to original coordinates
          px += (originalPositions[i3] - px) * 0.015;
          py += (originalPositions[i3 + 1] - py) * 0.015;
        }
        
        array[i3] = px;
        array[i3 + 1] = py;
        array[i3 + 2] = pz;
      }
      
      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };
    
    animate();
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (renderer && renderer.domElement && containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);
  
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none w-full h-full bg-[#050505] overflow-hidden">
      {/* Background glowing blobs */}
      <div 
        className="absolute top-[15%] left-[10%] w-[400px] h-[400px] bg-accent-secondary/10 rounded-full blur-[140px] pointer-events-none" 
        style={{ animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} 
      />
      <div 
        className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-accent/8 rounded-full blur-[160px] pointer-events-none" 
        style={{ animation: 'pulse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} 
      />
      
      {/* WebGL Canvas */}
      <div ref={containerRef} className="w-full h-full opacity-50" />
    </div>
  );
}
