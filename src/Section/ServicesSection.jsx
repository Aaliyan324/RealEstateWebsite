import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);
  const titleRef = useRef(null);
  const serviceLabelsRef = useRef(null);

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

  // 2. GSAP Scroll-Driven Shrinking Image & Label Reveal Animation
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1,
      },
      defaults: { ease: 'power2.inOut' },
    });

    tl.to(imageContainerRef.current, {
      width: '65vw',
      height: '65vh',
      borderRadius: '1.5rem',
    })
    .to(
      titleRef.current,
      {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
      },
      0
    )
    .to(
      serviceLabelsRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
      },
      '-=0.4'
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[var(--surface-dark)] text-[var(--text-primary)] flex items-center justify-center overflow-hidden selection:bg-[var(--primary)] selection:text-[var(--text-light)]"
    >
      {/* Shrinking Image Container */}
      <div
        ref={imageContainerRef}
        className="absolute w-full h-full overflow-hidden shadow-2xl z-10 bg-[var(--neutral-800)] flex items-center justify-center"
      >
        <img
          src="Service.avif"
          alt="Architecture Services"
          className="w-full h-full object-cover object-center filter brightness-90"
        />
        <div className="absolute inset-0 bg-black/30" />

        {/* Central Initial Text */}
        <div ref={titleRef} className="absolute z-20 text-center select-none">
          <h2 className="heading text-5xl sm:text-7xl md:text-9xl font-bold tracking-widest text-[var(--text-light)] uppercase">
            Services
          </h2>
        </div>
      </div>

      {/* Surrounding Bold Labels Overlapping the Shrunken Picture Edges */}
      <div
        ref={serviceLabelsRef}
        className="absolute inset-0 z-20 opacity-0 scale-95 pointer-events-none flex flex-col justify-between items-center py-6 sm:py-10 px-4 sm:px-8"
      >
        {/* Top Label (Overlapping Image Top Edge) */}
        <div className="text-center translate-y-12 sm:translate-y-16">
          <span className="heading text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight uppercase text-[var(--text-light)] drop-shadow-md bg-[var(--primary)] px-2.5">
            Architecture
          </span>
        </div>

        {/* Middle Row (Left & Right Labels Overlapping Image Sides) */}
        <div className="w-full flex justify-between items-center px-2 sm:px-10">
          <span className="heading text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight uppercase text-[var(--text-light)] -translate-x-4 sm:-translate-x-8 drop-shadow-md">
            Interior
          </span>
          <span className="heading text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight uppercase text-[var(--text-light)] translate-x-4 sm:translate-x-8 drop-shadow-md">
            Solutions
          </span>
        </div>

        {/* Bottom Label (Overlapping Image Bottom Edge) */}
        <div className="text-center -translate-y-12 sm:-translate-y-16">
          <span className="heading text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight uppercase text-[var(--secondary)] drop-shadow-md bg-[var(--text-light)] px-2.5">
            Design
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;