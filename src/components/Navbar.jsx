import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const headerRef = useRef(null);
  const sidebarRef = useRef(null);
  const overlayRef = useRef(null);
  const menuItemsRef = useRef([]);
  const tlRef = useRef(null);
  const lastScrollY = useRef(0);

  const addToRefs = (el) => {
    if (el && !menuItemsRef.current.includes(el)) {
      menuItemsRef.current.push(el);
    }
  };

  // 1. Hide/Show Navbar on Scroll Up/Down
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (isOpen) return; // Don't hide navbar if sidebar menu is open

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling Down -> Hide Navbar
        gsap.to(headerRef.current, {
          yPercent: -100,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        // Scrolling Up -> Show Navbar
        gsap.to(headerRef.current, {
          yPercent: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  // 2. Sidebar GSAP Timeline Setup
  useEffect(() => {
    gsap.set(sidebarRef.current, { x: '100%' });
    gsap.set(overlayRef.current, { autoAlpha: 0, pointerEvents: 'none' });

    const tl = gsap.timeline({ paused: true });

    tl.to(sidebarRef.current, {
      x: '0%',
      duration: 0.6,
      ease: 'power4.inOut',
    })
    .to(overlayRef.current, {
      autoAlpha: 1,
      duration: 0.4,
      ease: 'power2.out',
    }, 0)
    .fromTo(
      menuItemsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      },
      '-=0.3'
    );

    tlRef.current = tl;
  }, []);

  // 3. Handle Sidebar Toggle Trigger
  useEffect(() => {
    if (!tlRef.current) return;

    if (isOpen) {
      gsap.set(overlayRef.current, { pointerEvents: 'auto' });
      tlRef.current.play();
    } else {
      tlRef.current.reverse().then(() => {
        gsap.set(overlayRef.current, { pointerEvents: 'none' });
      });
    }
  }, [isOpen]);

  return (
    <>
      {/* Sticky Top Header with Scroll Hide/Show Animation */}
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full px-6 sm:px-12 md:px-20 py-6 flex justify-between items-center bg-transparent z-50 pointer-events-none transition-transform duration-300"
      >
        {/* Brand Logo */}
        <a href="#" className="pointer-events-auto heading text-xl sm:text-2xl font-bold tracking-widest uppercase text-[var(--text-light)]">
          Zentro<span className="text-[var(--primary)]">.</span>
        </a>

        {/* Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto flex items-center gap-3 px-4 py-2 border border-[var(--neutral-800)] rounded-full bg-[var(--surface-dark)]/90 backdrop-blur-md text-[var(--text-light)] hover:border-[var(--primary)] hover:bg-[var(--primary)] transition-all duration-300 cursor-pointer shadow-lg"
          aria-label="Open Menu"
        >
          <span className="text-xs font-semibold tracking-widest uppercase">MENU</span>
          <div className="w-8 h-8 flex flex-col justify-center items-center gap-1.5 border border-[var(--neutral-800)] rounded-full p-1 bg-[var(--neutral-900)]">
            <span className="w-4 h-[2px] bg-[var(--text-light)] block"></span>
            <span className="w-4 h-[2px] bg-[var(--text-light)] block"></span>
          </div>
        </button>
      </header>

      {/* Overlay Backdrop */}
      <div
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
      ></div>

      {/* Sidebar Menu */}
      <aside
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-[var(--surface-dark)] text-[var(--text-primary)] z-50 shadow-2xl flex flex-col justify-between p-10 overflow-y-auto border-l border-[var(--neutral-800)]"
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold tracking-widest text-[var(--neutral-500)] uppercase">
            Navigation
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 rounded-full border border-[var(--neutral-800)] bg-[var(--neutral-900)] flex items-center justify-center text-[var(--text-light)] hover:border-[var(--primary)] hover:bg-[var(--primary)] transition-colors duration-300 cursor-pointer"
            aria-label="Close Menu"
          >
            ✕
          </button>
        </div>

        {/* Sidebar Navigation Links */}
        <ul className="flex flex-col gap-6 my-auto py-10">
          {['SERVICES', 'EXPERTISE', 'TESTIMONIALS', 'CONTACT'].map((item, index) => (
            <li key={index} className="overflow-hidden">
              <a
                href={`#${item.toLowerCase()}`}
                ref={addToRefs}
                onClick={() => setIsOpen(false)}
                className="heading text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-light)] hover:text-[var(--primary)] transition-colors inline-block uppercase"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Sidebar Footer */}
        <div
          ref={addToRefs}
          className="border-t border-[var(--neutral-800)] pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs font-medium text-[var(--neutral-500)]"
        >
          <p>© {new Date().getFullYear()} Zentro Studio.</p>
          <div className="flex gap-4">
            <a href="#instagram" className="hover:text-[var(--primary)] transition-colors">Instagram</a>
            <a href="#twitter" className="hover:text-[var(--primary)] transition-colors">Twitter</a>
            <a href="#linkedin" className="hover:text-[var(--primary)] transition-colors">LinkedIn</a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;