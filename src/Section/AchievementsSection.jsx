import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const achievementsData = [
  { value: "96%", label: "Satisfaction" },
  { value: "48+", label: "Awards" },
  { value: "2012", label: "Since" },
  { value: "180+", label: "Projects" },
  { value: "12", label: "Countries" },
];

const projectImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600573472589-003525b2f729?q=80&w=600&auto=format&fit=crop",
];

// Duplicate array once for a seamless infinite loop
const duplicatedImages = [...projectImages, ...projectImages];

const AchievementsSection = () => {
  const sectionRef = useRef(null);
  const imageStripRef = useRef(null);
  const loopTweenRef = useRef(null);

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

  // 2. GSAP Animations
  useGSAP(() => {
    // A. Seamless Infinite Horizontal Loop
    loopTweenRef.current = gsap.to(imageStripRef.current, {
      xPercent: -50,
      ease: 'none',
      duration: 25,
      repeat: -1,
    });

    // B. Image Cards Staggered Fade-in
    gsap.fromTo(
      '.img-card',
      { scale: 0.85, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // C. Masked Bottom-Up Reveal Animation (Matching Statement Style)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.achievements-list',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      defaults: { ease: 'power4.out' },
    });

    tl.fromTo(
      '.row-divider',
      { scaleX: 0 },
      { scaleX: 1, duration: 1.4, stagger: 0.1, transformOrigin: 'left center' }
    )
      .fromTo(
        '.reveal-stat',
        { yPercent: 115, skewY: 3 },
        { yPercent: 0, skewY: 0, duration: 1.4, stagger: 0.08 },
        '-=1.0'
      )
      .fromTo(
        '.stat-bar',
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.8, stagger: 0.08, transformOrigin: 'top center' },
        '-=1.0'
      );
  }, { scope: sectionRef });

  // Optional: Pause carousel on hover
  const handleMouseEnter = () => {
    gsap.to(loopTweenRef.current, { timeScale: 0, duration: 0.5, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    gsap.to(loopTweenRef.current, { timeScale: 1, duration: 0.5, ease: 'power2.inOut' });
  };

  // 3. Helper to split text into individual spans for micro-interactions
  const renderSplitText = (text, className = "") => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        className={`inline-block transition-transform duration-300 ease-out hover:-translate-y-2 hover:text-[var(--secondary)] cursor-pointer ${className}`}
        style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
      >
        {char}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      className="border-t-2 border-[var(--border)] relative w-full min-h-screen bg-[var(--background)] text-[var(--text-primary)] py-20 px-6 sm:px-12 md:px-20 overflow-hidden flex items-center justify-center selection:bg-[var(--primary)] selection:text-[var(--text-light)]"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* LEFT COLUMN: Badge, Background Typography & Infinite Carousel (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between relative min-h-[400px] lg:min-h-[500px]">
          
          {/* Top Badge Button */}
          <div className="self-start z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/40 backdrop-blur-md text-[10px] sm:text-xs font-semibold tracking-widest uppercase paragraph text-[var(--neutral-700)] shadow-sm hover:border-[var(--secondary)] transition-colors duration-300 cursor-pointer">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
              Achievements
            </span>
          </div>

          {/* Faint Background Architectural Typography */}
          <div className="absolute inset-0 flex items-center justify-start pointer-events-none select-none overflow-hidden z-0 opacity-10">
            <span className="heading text-[5rem] sm:text-[8rem] md:text-[11rem] font-bold tracking-tighter text-[var(--neutral-600)] whitespace-nowrap -translate-x-12">
              ARCHITECTURE DESIGN STUDIO
            </span>
          </div>

          {/* Infinite Scrolling Carousel Strip */}
          <div 
            className="w-full overflow-hidden py-8 z-10 mt-auto"
            style={{
              maskImage: 'linear-gradient(to right, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, black 85%, transparent 100%)'
            }}
          >
            <div
              ref={imageStripRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="flex items-center gap-4 sm:gap-6 w-max cursor-pointer"
            >
              {duplicatedImages.map((src, index) => (
                <div
                  key={index}
                  className="img-card group relative w-36 sm:w-48 md:w-56 h-48 sm:h-64 md:h-72 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-[var(--border)] bg-[var(--neutral-300)] shrink-0 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl hover:border-[var(--secondary)]"
                >
                  <img
                    src={src}
                    alt={`Architectural interior ${index + 1}`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-[var(--text-light)] text-xs paragraph font-medium tracking-wider uppercase">
                      Project 0{(index % projectImages.length) + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Vertical Metrics & Achievements List (5 Cols) */}
        <div className="achievements-list lg:col-span-5 flex flex-col justify-center w-full z-10">
          {achievementsData.map((item, index) => (
            <div key={index} className="group relative w-full flex flex-col">
              
              {/* Top Horizontal Dividing Line */}
              <div className="row-divider w-full h-[1px] bg-[var(--border)] group-hover:bg-[var(--primary)] transition-colors duration-300" />

              {/* Stat Row */}
              <div className="py-6 sm:py-8 flex items-center gap-6 sm:gap-8 px-2 transition-transform duration-300 ease-out group-hover:translate-x-2">
                
                {/* Number/Metric Wrapper with Masked Overflow */}
                <div className="overflow-hidden py-1 -my-1 min-w-[120px] sm:min-w-[150px]">
                  <h3 className="reveal-stat heading text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors duration-300 select-none">
                    {renderSplitText(item.value)}
                  </h3>
                </div>

                {/* Vertical Accent Bar */}
                <span className="stat-bar text-xl sm:text-2xl font-light text-[var(--neutral-400)] group-hover:text-[var(--secondary)] transition-colors duration-300 select-none">
                  |
                </span>

                {/* Label Wrapper with Masked Overflow */}
                <div className="overflow-hidden py-1 -my-1">
                  <p className="reveal-stat paragraph text-2xl sm:text-3xl md:text-4xl font-extralight tracking-wide text-[var(--neutral-500)] group-hover:text-[var(--text-primary)] transition-colors duration-300 select-none">
                    {renderSplitText(item.label)}
                  </p>
                </div>
              </div>

              {/* Add bottom divider only to the very last row */}
              {index === achievementsData.length - 1 && (
                <div className="row-divider w-full h-[1px] bg-[var(--border)] group-hover:bg-[var(--primary)] transition-colors duration-300" />
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AchievementsSection;