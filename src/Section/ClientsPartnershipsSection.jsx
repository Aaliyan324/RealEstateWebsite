import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const partnersData = [
  {
    type: 'logo',
    content: (
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-[#111] to-[#333] rounded-2xl flex items-center justify-center shadow-xl shadow-black/10 group-hover:scale-105 transition-transform duration-500">
          <svg className="w-8 h-8 text-[var(--primary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#737373]">Solaris Tech</span>
      </div>
    ),
  },
  {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    alt: 'Modern Staircase Architecture',
    tag: 'Architecture',
  },
  {
    type: 'text',
    name: 'NORTHLINE DEVELOPMENTS',
    category: 'Real Estate Partner',
  },
  {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    alt: 'Minimalist Living Room Interior',
    tag: 'Interior Design',
  },
  {
    type: 'text',
    name: 'ALDER & STONE PROPERTIES',
    category: 'Strategic Partner',
  },
  {
    type: 'logo',
    content: (
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-[#111] to-[#333] rounded-2xl flex items-center justify-center shadow-xl shadow-black/10 group-hover:scale-105 transition-transform duration-500">
          <span className="text-white font-bold tracking-tighter text-2xl">R</span>
        </div>
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#737373]">Rhythm Studio</span>
      </div>
    ),
  },
];

const ClientsPartnershipsSection = () => {
  const sectionRef = useRef(null);

  // GSAP ScrollTrigger Entrance Animations
  useGSAP(() => {
    gsap.fromTo(
      '.client-header-elem',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.fromTo(
      '.grid-item-card',
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.partners-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#F4F4F6] text-[#111111] py-32 px-6 sm:px-12 md:px-20 overflow-hidden flex flex-col justify-between selection:bg-[#111111] selection:text-[#F4F4F6]"
    >
      {/* Top Header Information */}
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center gap-8 mb-20">
        <div className="client-header-elem inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#E5E5EA] border border-black/5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#555]">
          <span>Trusted</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"></span>
          <span>Clients & Partnerships</span>
        </div>

        <h2 className="client-header-elem max-w-3xl text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.15]">
          Collaborating with homeowners, developers, and residential partners on architecture and interior projects.
        </h2>
      </div>

      {/* Grid Layout matching the reference layout with aesthetic styling */}
      <div className="partners-grid w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {partnersData.map((item, index) => (
          <div
            key={index}
            className="grid-item-card group relative w-full h-[360px] sm:h-[420px] bg-[#EAEAEF] rounded-3xl overflow-hidden border border-black/5 flex items-center justify-center p-8 transition-all duration-700 hover:shadow-2xl hover:shadow-black/5 hover:-translate-y-1"
          >
            {item.type === 'logo' && (
              <div className="relative z-10 flex flex-col items-center justify-center transition-transform duration-700 group-hover:scale-105">
                {item.content}
              </div>
            )}

            {item.type === 'image' && (
              <>
                <img
                  src={item.url}
                  alt={item.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-[0.95]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                <span className="absolute bottom-6 left-6 z-10 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-semibold tracking-widest text-white uppercase border border-white/20">
                  {item.tag}
                </span>
              </>
            )}

            {item.type === 'text' && (
              <div className="relative z-10 flex flex-col items-center text-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#737373] group-hover:text-[var(--primary)] transition-colors duration-300">
                  {item.category}
                </span>
                <h3 className="text-base sm:text-lg font-semibold tracking-[0.2em] text-[#111] uppercase max-w-xs">
                  {item.name}
                </h3>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientsPartnershipsSection;