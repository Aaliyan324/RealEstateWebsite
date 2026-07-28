import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const contentRef = useRef(null);

  // GSAP ScrollTrigger Entrance Animation for Footer
  useGSAP(() => {
    gsap.fromTo(
      contentRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: footerRef });

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#F8F9FA] text-[#111111] py-24 px-6 sm:px-12 md:px-20 border-t border-black/5 overflow-hidden selection:bg-[#111111] selection:text-[#F8F9FA]"
    >
      <div ref={contentRef} className="w-full max-w-7xl mx-auto flex flex-col justify-between gap-20">
        
        {/* Top Header / Branding Statement */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-black/10 pb-16">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#737373]">
              Est. Architecture & Design
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight uppercase">
              Zentro<span className="text-[var(--primary)]">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base font-light text-[#555555] leading-relaxed">
            Shaping timeless spatial narratives through meticulous architectural rigor, sustainable frameworks, and high-end aesthetic execution.
          </p>
        </div>

        {/* Middle Navigation & Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-12 md:gap-16">
          
          {/* Column 1: Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li><a href="#services" className="hover:text-[var(--primary)] transition-colors duration-300">Services</a></li>
              <li><a href="#expertise" className="hover:text-[var(--primary)] transition-colors duration-300">Expertise</a></li>
              <li><a href="#testimonials" className="hover:text-[var(--primary)] transition-colors duration-300">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-[var(--primary)] transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Column 2: Socials */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
              Connect
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)] transition-colors duration-300">Instagram</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)] transition-colors duration-300">LinkedIn</a></li>
              <li><a href="https://behance.net" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)] transition-colors duration-300">Behance</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)] transition-colors duration-300">Twitter</a></li>
            </ul>
          </div>

          {/* Column 3: Studio Location */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
              Studio
            </h4>
            <p className="text-sm font-normal text-[#555555] leading-relaxed">
              Level 4, 88 Creative Boulevard<br />
              San Francisco, CA 94107
            </p>
          </div>

          {/* Column 4: Direct Inquiry */}
          <div className="flex flex-col gap-4 col-span-2 sm:col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
              Inquiries
            </h4>
            <a href="mailto:studio@zentro.com" className="text-sm font-semibold underline underline-offset-4 hover:text-[var(--primary)] transition-colors duration-300">
              studio@zentro.com
            </a>
          </div>

        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center border-t border-black/10 pt-8 gap-4 text-xs font-medium text-[#737373]">
          <p>© {new Date().getFullYear()} Zentro Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-[#111111] transition-colors duration-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#111111] transition-colors duration-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;