"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-16">
      {/* Subtle radial glow behind hero */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-[#0ea5e9] opacity-[0.035] blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto text-center relative"
      >
        {/* Available badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0ea5e9]/8 border border-[#0ea5e9]/20 backdrop-blur-sm">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-3 h-3 rounded-full bg-[#0ea5e9] opacity-40 animate-ping" />
              <span className="relative w-2 h-2 rounded-full bg-[#0ea5e9]" />
            </div>
            <span className="font-mono text-xs text-[#0ea5e9] font-medium tracking-widest uppercase">
              Available for Projects
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div variants={item} className="mb-5">
          <h1 className="font-heading font-extrabold leading-[0.92] tracking-tight">
            <span className="block text-[clamp(3.5rem,10vw,6.5rem)] text-[#f0f0f0]">
              Sakti
            </span>
            <span className="block text-[clamp(3.5rem,10vw,6.5rem)] text-gradient-green">
              Kusuma Aji
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="font-heading text-lg md:text-xl text-[#8b8b9a] mb-2 tracking-wide"
        >
          Full-Stack Developer &amp; SaaS Architect
        </motion.p>

        {/* Description */}
        <motion.p
          variants={item}
          className="font-body text-sm md:text-[15px] text-[#6a6a7a] mb-4 max-w-2xl mx-auto leading-relaxed"
        >
          I build production-grade web applications and SaaS platforms. From healthcare management systems to e-commerce dashboards — architected, developed, and deployed.
        </motion.p>

        <motion.p
          variants={item}
          className="font-mono text-xs text-[#4a4a5a] mb-10 tracking-widest"
        >
          Solo, Jawa Tengah, Indonesia
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollTo("#contact")}
            className="group flex items-center gap-2 px-6 py-3.5 bg-[#0ea5e9] text-[#0a0a0b] font-body font-semibold text-sm rounded-xl hover:bg-[#0284c7] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_20px_rgba(14,165,233,0.25)] hover:shadow-[0_0_32px_rgba(14,165,233,0.45)]"
          >
            Start a Project
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">
              →
            </span>
          </button>
          <button
            onClick={() => scrollTo("#projects")}
            className="flex items-center gap-2 px-6 py-3.5 bg-transparent border border-[#1e1e22] text-[#f8f8f8] font-body font-semibold text-sm rounded-xl hover:border-[#0ea5e9]/30 hover:bg-[#0ea5e9]/5 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            View Work
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={item}
          className="mt-20 flex justify-center"
        >
          <button
            onClick={() => scrollTo("#about")}
            className="flex flex-col items-center gap-2 text-[#4a4a5a] hover:text-[#0ea5e9]/60 transition-colors duration-300 group"
            aria-label="Scroll to about"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-[1.5px] h-8 bg-gradient-to-b from-[#0ea5e9]/40 to-transparent rounded-full"
            />
          </button>
        </motion.div>
      </motion.div>

      {/* Decorative corner text */}
      <div className="absolute bottom-8 left-8 hidden lg:block">
        <p className="font-mono text-[10px] text-[#2a2a35] tracking-widest rotate-0">
          PORTFOLIO — 2026
        </p>
      </div>
    </section>
  );
}
