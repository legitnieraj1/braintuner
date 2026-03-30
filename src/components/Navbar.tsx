"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "#process", label: "Process" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    handler(); // Init
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  if (pathname === '/book-now') {
    return null;
  }

  return (
    <>
      <header className={`fixed top-0 w-full z-50 flex justify-center pt-4 px-4 md:pt-6 md:px-6 pointer-events-none animate-fade-in transition-all duration-500`}>
        
        {/* The Floating Pill */}
        <div
          className={`pointer-events-auto relative flex items-center justify-between rounded-full border border-gray-200/50 backdrop-blur-xl transition-all duration-500 ease-in-out ${
            scrolled || mobileOpen
              ? "w-[95%] md:w-[85%] max-w-5xl bg-white/95 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.1)] h-[60px] px-5 md:px-8"
              : "w-[100%] md:w-[90%] max-w-6xl bg-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-[74px] md:h-[86px] px-6 md:px-10"
          }`}
        >
          
          {/* Logo */}
          <a href="#" onClick={() => setMobileOpen(false)} className="h-full flex items-center hover:opacity-80 transition-opacity shrink-0 py-2.5 z-10">
            <img 
              src="/logo.png" 
              alt="Brain Tuner by Roots" 
              className={`origin-left object-contain transition-all duration-500 ${
                scrolled || mobileOpen ? "h-full scale-[1.3] md:scale-[1.4]" : "h-full scale-[1.4] md:scale-[1.6]"
              }`}
            />
          </a>

          {/* Desktop Links - Centered */}
          <nav className="hidden md:flex gap-10 items-center absolute left-1/2 -translate-x-1/2 z-0">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[#1A1A1A] font-semibold hover:text-[#8BBB48] transition-colors relative group py-1 ${
                  scrolled ? "text-sm" : "text-[15px]"
                }`}
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-[#8BBB48] rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center shrink-0 z-10">
            <a
              href="/book-now"
              className={`bg-[#8BBB48] text-white font-bold rounded-full hover:bg-[#7aa63c] shadow-md shadow-[#8BBB48]/30 hover:shadow-xl hover:shadow-[#8BBB48]/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center ${
                scrolled ? "px-6 py-2.5 text-sm" : "px-8 py-3.5 text-[15px]"
              }`}
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-12 h-12 flex flex-col justify-center items-end pr-2 gap-[5px] rounded-full hover:bg-black/5 transition-colors shrink-0 z-50 pointer-events-auto"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[2.5px] bg-[#1A1A1A] rounded-full transition-all duration-400 ease-in-out ${
                mobileOpen ? "w-6 rotate-[45deg] translate-y-[7.5px] bg-[#8BBB48]" : "w-6"
              }`}
            />
            <span
              className={`block h-[2.5px] bg-[#1A1A1A] rounded-full transition-all duration-400 ease-in-out ${
                mobileOpen ? "w-6 opacity-0 translate-x-4" : "w-5"
              }`}
            />
            <span
              className={`block h-[2.5px] bg-[#1A1A1A] rounded-full transition-all duration-400 ease-in-out ${
                mobileOpen ? "w-6 -rotate-[45deg] -translate-y-[7.5px] bg-[#8BBB48]" : "w-4"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-gradient-to-b from-white/95 to-[#F5F7FA]/95 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col pt-32 px-8 overflow-y-auto ${
          mobileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-[10vh] pointer-events-none"
        }`}
      >
        <nav className="flex-1 flex flex-col justify-center items-center gap-12 text-center pb-20">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="group text-[#1A1A1A] font-medium text-3xl active:scale-95 hover:text-[#35618E] transition-all relative"
            >
              <div 
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: mobileOpen ? `${index * 70 + 100}ms` : '0ms' }}
              >
                {link.label}
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-1 bg-[#8BBB48] rounded-full transition-all duration-300 group-hover:w-1/2 group-active:w-2/3" />
            </a>
          ))}
        </nav>

        {/* Mobile CTA Bottom Fixed Section */}
        <div 
          className={`mt-auto pb-12 w-full transition-all duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="w-full h-px bg-gray-200/50 mb-8" />
          <a
            href="/book-now"
            onClick={() => setMobileOpen(false)}
            className="w-full block text-center bg-[#8BBB48] text-white px-8 py-[18px] rounded-full font-bold text-xl tracking-wide shadow-[0_15px_35px_-10px_rgba(139,187,72,0.5)] active:scale-95 active:shadow-[0_10px_40px_rgba(139,187,72,0.8)] active:bg-[#7aa63c] transition-all"
          >
            Book Consultation
          </a>
        </div>
      </div>
    </>
  );
}
