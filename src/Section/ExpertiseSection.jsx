import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: "RESIDENTIAL ARCHITECTURE",
    stats: "48+ HOUSES",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "INTERIOR ARCHITECTURE",
    stats: "62+ INTERIORS",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "HERITAGE RENOVATION",
    stats: "38+ LISTED",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "HOSPITALITY INTERIORS",
    stats: "AVG. 14 MONTHS",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop",
  },
];

const ExpertiseSection = () => {
  const sectionRef = useRef(null);
  const floatingImageRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // 1. Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  // 2. GSAP Entrance Animation
  useGSAP(() => {
    gsap.fromTo(
      '.expertise-row',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: sectionRef });

  // 3. Smooth Floating Image Mouse Tracking
  const handleMouseMove = (e) => {
    if (!floatingImageRef.current) return;
    const { clientX, clientY } = e;
    
    // Smoothly follow cursor with offset inside section bounds
    gsap.to(floatingImageRef.current, {
      x: clientX - 160,
      y: clientY - 120,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen bg-[var(--surface-dark)] text-[var(--text-primary)] flex flex-col justify-center py-20 px-6 sm:px-12 md:px-20 overflow-hidden selection:bg-[var(--primary)] selection:text-[var(--text-light)]"
    >
      {/* Floating Hover Image Preview */}
      <div
        ref={floatingImageRef}
        className={`fixed top-0 left-0 w-64 h-48 sm:w-80 sm:h-56 rounded-xl overflow-hidden pointer-events-none z-30 shadow-2xl transition-opacity duration-300 ${
          hoveredIndex !== null ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {projectsData.map((item, index) => (
          <img
            key={index}
            src={item.image}
            alt={item.title}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              hoveredIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-8xl mx-auto flex flex-col border-t border-[var(--neutral-800)] relative z-20">
        {projectsData.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;

          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`expertise-row group relative w-full flex justify-between items-center py-10 sm:py-14 px-4 sm:px-8 border-b border-[var(--neutral-800)] cursor-pointer transition-all duration-500 ease-out ${
                isHovered ? 'bg-[var(--primary)] text-[var(--text-light)] scale-[1.01]' : 'bg-transparent'
              } ${isAnyHovered && !isHovered ? 'opacity-40 blur-[0.5px]' : 'opacity-100'}`}
            >
              {/* Project / Expertise Title */}
              <h2
                className={`heading font-bold uppercase tracking-widest transition-all duration-500 ${
                  isHovered ? 'text-3xl sm:text-5xl md:text-6xl pl-4' : 'text-xl sm:text-3xl md:text-4xl text-[var(--text-light)]'
                }`}
              >
                {item.title}
              </h2>

              {/* Stats or Counter */}
              <span
                className={`heading font-bold tracking-widest transition-all duration-500 ${
                  isHovered ? 'text-xl sm:text-3xl pr-4 text-[var(--text-light)]' : 'text-sm sm:text-base text-[var(--neutral-500)]'
                }`}
              >
                {item.stats}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ExpertiseSection;