import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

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

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial load zoom-out effect
    tl.fromTo(
      bgRef.current,
      { scale: 1.2 },
      { scale: 1, duration: 2, ease: 'power2.out' }
    )
      .fromTo(
        '.hero-elem',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 },
        '-=1.5'
      );

    // Parallax ScrollTrigger: Exploits the 1965px image height
    gsap.to(bgRef.current, {
      yPercent: 20, // Scrolls through the extra height cleanly
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to(contentRef.current, {
      yPercent: -35,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '80% top',
        scrub: true,
      },
    });
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[var(--neutral-900)]"
    >
      {/* 
        Z-0: Direct <img> Tag for Full Width & Height
        w-full + h-[130%] + -top-[15%] ensures the tall 1965px image covers 100% of the screen width 
        while leaving extra vertical room at the top and bottom for the GSAP parallax scroll.
      */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <img
          ref={bgRef}
          src="/Hero.webp"
          alt="Luxury Architecture"
          /* Use 'object-fill' instead of 'object-cover' ONLY if you want to force-stretch the image without preserving aspect ratio */
          className="absolute -top-[15%] left-0 w-full h-[130%] object-cover object-center select-none pointer-events-none"
        />
      </div>

      {/* Z-10: Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10" />

      {/* Z-20: Hero Content */}
      <div ref={contentRef} className="z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        <h1 className="hero-elem heading text-7xl sm:text-9xl md:text-[12rem] lg:text-[16rem] xl:text-[20rem] font-extrabold tracking-wider text-[var(--text-light)] leading-none select-none drop-shadow-2xl">
          Zentro
        </h1>

        <p className="hero-elem paragraph mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl font-light text-[var(--neutral-200)] max-w-2xl tracking-wide leading-relaxed">
          Architectural masterpieces crafted for modern living. Explore our exclusive portfolio of bespoke luxury residences.
        </p>

        <div className="hero-elem mt-10 sm:mt-12">
          <button className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[var(--secondary)] hover:bg-[var(--secondary)] text-[var(--text-light)] hover:text-[var(--neutral-900)] font-medium tracking-widest uppercase text-xs sm:text-sm border border-[var(--secondary)]/40 backdrop-blur-md transition-all duration-500 ease-out overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(200,169,106,0.4)] cursor-pointer">
            <span className="paragraph relative z-10 font-semibold transition-transform duration-500 group-hover:-translate-y-0.5">
              Explore Properties
            </span>
            <svg 
              className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;