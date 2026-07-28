import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const ArchitecturalStatement = () => {
  const sectionRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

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

  // 2. GSAP Masked Bottom-Up Reveal Animation with Letter Spitting
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'bottom bottom',
        toggleActions: 'play none none reverse',
      },
      defaults: { ease: 'power4.out' },
    });

    tl.fromTo(
      '.reveal-heading',
      { yPercent: 115, skewY: 3 },
      { yPercent: 0, skewY: 0, duration: 1.4, stagger: 0.18 }
    )
      .fromTo(
        '.reveal-subtext',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, stagger: 0.15 },
        '-=0.8'
      );
  }, { scope: sectionRef });

  // 3. Helper to split text into individual spans for microinteractions
  const renderSplitText = (text, className) => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        className={`inline-block transition-transform duration-300 ease-out hover:-translate-y-3 hover:text-[var(--secondary)] cursor-pointer ${className}`}
        style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
      >
        {char}
      </span>
    ));
  };

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col justify-between px-6 sm:px-12 md:px-20 py-10 selection:bg-[var(--primary)] selection:text-[var(--text-light)]"
    >
      {/* Center Statement with Overflow Masking */}
      <div className="my-auto py-16 w-full flex flex-col items-center justify-center text-center">
        {/* Line 1 Wrapper */}
        <div className="overflow-hidden py-1 -my-1">
          <h2 
            ref={line1Ref}
            className="reveal-heading heading text-6xl sm:text-8xl md:text-[8rem] lg:text-[10rem] xl:text-[11.5rem] font-normal tracking-tight leading-[0.95] select-none text-[var(--text-primary)]"
          >
            {renderSplitText("Systematic", "hover:scale-[1.02]")}
          </h2>
        </div>

        {/* Line 2 Wrapper */}
        <div className="overflow-hidden py-1 -my-1">
          <h2 
            ref={line2Ref}
            className="reveal-heading heading text-6xl sm:text-8xl md:text-[8rem] lg:text-[10rem] xl:text-[11.5rem] font-normal tracking-tight leading-[0.95] select-none text-[var(--primary)]"
          >
            {renderSplitText("Clarity & Creativity", "hover:scale-[1.02]")}
          </h2>
        </div>
      </div>

      {/* Bottom Two-Column Architectural Details */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 text-xs sm:text-sm paragraph text-[var(--neutral-500)] leading-relaxed pb-6">
        <div className="overflow-hidden">
          <p className="reveal-subtext hover:text-[var(--text-primary)] transition-colors duration-300">
            Sustainability strategy, material efficiency, passive systems, energy modeling, lifecycle analysis
          </p>
        </div>
        <div className="overflow-hidden">
          <p className="reveal-subtext hover:text-[var(--text-primary)] transition-colors duration-300">
            Concept, facade and planning solutions, sketch project, working documentation, visualizations
          </p>
        </div>
      </div>
    </section>
  );
};

export default ArchitecturalStatement;