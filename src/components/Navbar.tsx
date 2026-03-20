"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0b]/75 backdrop-blur-2xl border-b border-[#1e1e22]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-[#0ea5e9] rounded-lg flex items-center justify-center shadow-[0_0_12px_rgba(14,165,233,0.4)] group-hover:shadow-[0_0_20px_rgba(14,165,233,0.6)] transition-shadow duration-300">
              <span className="font-heading font-bold text-sm text-[#0a0a0b] leading-none">
                SK
              </span>
            </div>
            <span className="font-heading font-semibold text-[#f8f8f8] hidden sm:block tracking-tight">
              Sakti<span className="text-[#0ea5e9]">.</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="relative px-4 py-2 font-body text-sm text-[#8b8b9a] hover:text-[#f8f8f8] transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-1.5 left-4 right-4 h-px bg-[#0ea5e9] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="ml-4 px-4 py-2 bg-[#0ea5e9] text-[#0a0a0b] font-body font-semibold text-sm rounded-lg hover:bg-[#0284c7] transition-colors duration-200 hover:shadow-[0_0_16px_rgba(14,165,233,0.3)]"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 rounded-lg hover:bg-[#1e1e22] transition-colors duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`w-5 mx-2 h-[1.5px] bg-[#f8f8f8] rounded-full transition-all duration-300 origin-center ${
                mobileOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
            <span
              className={`w-5 mx-2 h-[1.5px] bg-[#f8f8f8] rounded-full transition-all duration-200 ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`w-5 mx-2 h-[1.5px] bg-[#f8f8f8] rounded-full transition-all duration-300 origin-center ${
                mobileOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#111113]/95 backdrop-blur-2xl border-b border-[#1e1e22] px-6 py-4 flex flex-col gap-1 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left py-3 font-body text-[#8b8b9a] hover:text-[#f8f8f8] transition-colors border-b border-[#1e1e22] last:border-0"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="mt-2 py-3 bg-[#0ea5e9] text-[#0a0a0b] font-semibold font-body rounded-lg text-sm"
            >
              Hire Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
