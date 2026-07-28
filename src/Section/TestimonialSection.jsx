import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const testimonialsData = [
  {
    quote: "Their systematic approach to architectural clarity completely redefined our commercial space. An absolute masterclass in spatial design.",
    author: "Elena Rostova",
    title: "Managing Director, Vostok Holdings",
  },
  {
    quote: "The seamless integration of sustainable materials and striking aesthetics exceeded every metric we set for our flagship project.",
    author: "Marcus Vance",
    title: "Principal Architect, Vance & Associates",
  },
  {
    quote: "From initial conceptual visualization to final working documentation, the level of precision and creative rigor was peerless.",
    author: "Sophie Laurent",
    title: "Creative Director, Atelier Nord",
  },
];

const TestimonialSection = () => {
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  // 2. GSAP Entrance Animations
  useGSAP(() => {
    gsap.fromTo(
      '.testimonial-content',
      { yPercent: 40, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: sectionRef });

  // 3. Handle Slide Switch Animation
  const handleNext = () => {
    gsap.to('.slide-anim', {
      y: -20,
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
        gsap.fromTo(
          '.slide-anim',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
        );
      },
    });
  };

  const handlePrev = () => {
    gsap.to('.slide-anim', {
      y: 20,
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
        gsap.fromTo(
          '.slide-anim',
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
        );
      },
    });
  };

  const current = testimonialsData[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[var(--surface-dark)] text-[var(--text-primary)] flex flex-col justify-between py-24 px-6 sm:px-12 md:px-20 overflow-hidden selection:bg-[var(--primary)] selection:text-[var(--text-light)]"
    >
      {/* Top Header Row with Minimalist SVG Accent */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center border-b border-[var(--neutral-800)] pb-8">
        <div className="flex items-center gap-3">
          {/* Minimalist SVG Icon */}
          <svg
            className="w-6 h-6 text-[var(--primary)] animate-pulse"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="heading text-xs sm:text-sm font-bold tracking-widest uppercase text-[var(--neutral-400)]">
            Client Perspectives
          </span>
        </div>
        <span className="heading text-xs sm:text-sm font-bold tracking-widest text-[var(--neutral-500)]">
          0{currentIndex + 1} / 0{testimonialsData.length}
        </span>
      </div>

      {/* Main Testimonial Statement Centerpiece */}
      <div className="testimonial-content w-full max-w-5xl mx-auto my-auto py-12 flex flex-col items-start">
        <div className="slide-anim flex flex-col gap-8">
          {/* Quote SVG Quotation Mark */}
          <svg
            className="w-12 h-12 text-[var(--primary)] opacity-90"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.998v10h-9.998z" />
          </svg>

          {/* Quote Text */}
          <h2 className="heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.2] text-[var(--text-light)]">
            "{current.quote}"
          </h2>

          {/* Author Details */}
          <div className="flex flex-col gap-1 pt-4">
            <h4 className="paragraph text-lg sm:text-xl font-bold text-[var(--primary)]">
              {current.author}
            </h4>
            <p className="paragraph text-sm font-medium text-[var(--neutral-400)] tracking-wide">
              {current.title}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Controls */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center border-t border-[var(--neutral-800)] pt-8">
        <div className="flex gap-2">
          {testimonialsData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (idx !== currentIndex) {
                  setCurrentIndex(idx);
                }
              }}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                idx === currentIndex ? 'w-10 bg-[var(--primary)]' : 'w-3 bg-[var(--neutral-800)] hover:bg-[var(--neutral-600)]'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow Navigation Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-[var(--neutral-800)] bg-[var(--neutral-900)] flex items-center justify-center text-[var(--text-light)] hover:border-[var(--primary)] hover:bg-[var(--primary)] transition-all duration-300"
            aria-label="Previous Testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-[var(--neutral-800)] bg-[var(--neutral-900)] flex items-center justify-center text-[var(--text-light)] hover:border-[var(--primary)] hover:bg-[var(--primary)] transition-all duration-300"
            aria-label="Next Testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;