"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface Project {
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  tech: string[];
  highlight: string;
  year: string;
  link: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    tag: "Healthcare SaaS Platform",
    tagColor: "#0d9488",
    title: "MedFlow",
    description:
      "Production-grade healthcare management platform untuk klinik di Indonesia. Multi-role system (6 role), rekam medis elektronik format SOAP, appointment scheduling, resep & farmasi, billing & invoice, analytics dashboard real-time, audit logging, command palette, PWA-ready, dan i18n (ID/EN).",
    tech: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui", "Zustand", "React Query", "Recharts"],
    highlight: "Enterprise SaaS — Production-grade platform",
    year: "2025",
    link: "https://med-flow-nine.vercel.app/",
    featured: true,
  },
  {
    tag: "AI-Powered SaaS",
    tagColor: "#22c55e",
    title: "Ganesha Fitness",
    description:
      "AI-powered gym management SaaS dengan QR-based exercise library, member tracking, dan intelligent workout recommendations. Built untuk gym owners yang ingin modernisasi operasional.",
    tech: ["Next.js", "Flask", "PostgreSQL", "AI/ML", "Vercel"],
    highlight: "Production SaaS — Live & serving real users",
    year: "2024",
    link: "https://ganeshafitness.id",
  },
  {
    tag: "Hotel Management",
    tagColor: "#6366f1",
    title: "Hotel PMS Dashboard",
    description:
      "Dashboard Property Management System untuk kebutuhan internal hotel. Fitur: room management, reservasi, check-in/check-out, billing, dan laporan operasional real-time untuk staff hotel.",
    tech: ["Next.js", "React", "Tailwind CSS", "Recharts", "shadcn/ui"],
    highlight: "Internal Tool — Hotel operations",
    year: "2025",
    link: "https://dashboard-hotel-pms.vercel.app/",
  },
  {
    tag: "E-commerce Catalog",
    tagColor: "#92400e",
    title: "Amora House",
    description:
      "Katalog online kerajinan kulit premium. Showcase produk tas, dompet, dan aksesori kulit handmade dengan tampilan elegan, detail produk lengkap, dan pengalaman belanja yang memikat.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    highlight: "Client project — Live catalog",
    year: "2025",
    link: "https://amora-house.vercel.app/",
  },
  {
    tag: "Productivity Web App",
    tagColor: "#3b82f6",
    title: "Daily Hustle & Daily Glow",
    description:
      "Personalized productivity tracker dengan Supabase backend. Fitur: daily/weekly checklist, income tracker, journal dengan mood tracking, milestone system, dan streak counter. Dua versi dengan tema berbeda.",
    tech: ["Next.js 14", "Supabase", "Tailwind CSS", "Recharts", "Framer Motion"],
    highlight: "Full-stack App — Real-time database",
    year: "2025",
    link: "https://sakti-task.vercel.app/",
  },
  {
    tag: "Analytics Dashboard",
    tagColor: "#3b82f6",
    title: "Toko ai Dashboard",
    description:
      "E-commerce analytics dashboard dengan KPI metrics, revenue charts, order management table, sales category breakdown, dan top product rankings. Sidebar navigation dengan responsive design.",
    tech: ["Next.js", "React", "Tailwind CSS", "Recharts", "shadcn/ui"],
    highlight: "Dashboard — Data visualization",
    year: "2025",
    link: "https://toko-ai-gamma.vercel.app/",
  },
  {
    tag: "E-commerce Showcase",
    tagColor: "#a0522d",
    title: "Tenun Nusa",
    description:
      "Premium e-commerce product showcase untuk brand fashion tenun Indonesia. Product grid dengan filtering, brand story, testimoni, newsletter, dan shopping cart UI.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    highlight: "E-commerce — Premium UI design",
    year: "2025",
    link: "https://tenun-nusa.vercel.app/",
  },
  {
    tag: "Landing Page",
    tagColor: "#d4a574",
    title: "Kopi Senja",
    description:
      "Atmospheric landing page untuk specialty coffee shop dengan dark moody theme, parallax effects, menu showcase, dan location info.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    highlight: "Landing Page — Atmospheric design",
    year: "2025",
    link: "https://kopi-senja-silk.vercel.app/",
  },
  {
    tag: "Company Profile",
    tagColor: "#f97316",
    title: "Nusantara Kreatif",
    description:
      "Professional company profile untuk creative agency dengan light theme, service cards, portfolio gallery, testimoni, dan contact form.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    highlight: "Company Profile — Clean & modern",
    year: "2025",
    link: "https://nusantara-kreatif.vercel.app/",
  },
  {
    tag: "Creator Portfolio",
    tagColor: "#f472b6",
    title: "Portofolio Beauty Influencer",
    description:
      "Portfolio website profesional untuk beauty content creator, didesain untuk brand partnership dan showcase konten.",
    tech: ["Next.js", "Tailwind CSS", "Responsive Design"],
    highlight: "Client project — Delivered & deployed",
    year: "2024",
    link: "https://adyra.my.id",
  },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollRef = useRef(0);
  const touchStartY = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Layout math
  // Desktop: center card fully visible + ~155px peek top & bottom (3 visible)
  // Mobile:  center card near top + ~90px peek bottom only (2 visible)
  const CARD_H = isMobile ? 240 : 280;
  const GAP = isMobile ? 16 : 20;
  const STEP = CARD_H + GAP;
  const CONTAINER_H = isMobile ? 370 : 640;
  // Desktop CENTER_TOP=180 → offset±1 peek = 640-(180+300)=160px > mask(5%)=32px ✓
  // Mobile  CENTER_TOP=16  → offset+1 peek = 370-(16+256)=98px  > mask(10%)=37px ✓
  const CENTER_TOP = isMobile ? 16 : (CONTAINER_H - CARD_H) / 2;
  const MASK = isMobile
    ? "linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)"
    : "linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)";

  const navigate = useCallback((dir: 1 | -1) => {
    setActiveIndex((prev) => {
      const next = prev + dir;
      return next >= 0 && next < PROJECTS.length ? next : prev;
    });
  }, []);

  // Non-passive wheel listener to prevent page scroll
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastScrollRef.current < 550) return;
      lastScrollRef.current = now;
      setActiveIndex((prev) => {
        const next = prev + (e.deltaY > 0 ? 1 : -1);
        return next >= 0 && next < PROJECTS.length ? next : prev;
      });
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="font-mono text-xs text-[#0ea5e9] tracking-[0.2em] uppercase">
            02 / Projects
          </span>
          <div className="h-px w-12 bg-gradient-to-r from-[#0ea5e9]/50 to-transparent" />
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-bold text-3xl md:text-4xl text-[#f8f8f8]"
          >
            Selected Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-mono text-xs text-[#3a3a48] tracking-widest"
          >
            {PROJECTS.length} projects — scroll to explore
          </motion.p>
        </div>

        <div className="flex gap-4 items-start">
          {/* Carousel */}
          <div
            ref={containerRef}
            className="relative flex-1 overflow-hidden select-none"
            style={{
              height: CONTAINER_H,
              maskImage: MASK,
              WebkitMaskImage: MASK,
              transition: "height 0.3s ease",
            }}
            onTouchStart={(e) => {
              touchStartY.current = e.touches[0].clientY;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartY.current - e.changedTouches[0].clientY;
              if (Math.abs(diff) > 40) navigate(diff > 0 ? 1 : -1);
            }}
          >
            {PROJECTS.map((project, i) => {
              const offset = i - activeIndex;
              const isCenter = offset === 0;
              const isNear = Math.abs(offset) === 1;

              return (
                <motion.article
                  key={project.title}
                  animate={{
                    y: offset * STEP,
                    scale: isCenter ? 1 : 0.93,
                    opacity: isCenter ? 1 : isNear ? 0.32 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: "absolute",
                    top: CENTER_TOP,
                    left: 0,
                    right: 0,
                    height: CARD_H,
                    zIndex: isCenter ? 10 : 5,
                    pointerEvents: isCenter ? "auto" : "none",
                    transition: "top 0.3s ease, height 0.3s ease",
                  }}
                  className={`overflow-hidden rounded-2xl border bg-[#0f0f11] ${
                    project.featured
                      ? "border-[#0d9488]/30 ring-1 ring-[#0d9488]/10"
                      : "border-[#1a1a1f]"
                  } ${isCenter ? "hover:bg-[#111113] transition-colors duration-300" : ""}`}
                >
                  {/* Left accent line */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-opacity duration-300 ${
                      project.featured
                        ? "opacity-100"
                        : isCenter
                        ? "opacity-0 group-hover:opacity-100"
                        : "opacity-0"
                    }`}
                    style={{
                      background: `linear-gradient(to bottom, transparent, ${project.tagColor}, transparent)`,
                    }}
                  />

                  {/* Subtle glow when active */}
                  {isCenter && (
                    <div
                      className="absolute inset-0 opacity-100 pointer-events-none rounded-2xl"
                      style={{
                        background: `radial-gradient(circle at 0% 50%, ${project.tagColor}06 0%, transparent 50%)`,
                      }}
                    />
                  )}

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block p-4 md:p-6 h-full"
                  >
                    {/* Top row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 flex-wrap">
                        {project.featured && (
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-md font-semibold tracking-wider uppercase bg-[#0d9488]/15 text-[#0d9488] border border-[#0d9488]/30">
                            ★ Featured
                          </span>
                        )}
                        <span
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md font-medium tracking-wide"
                          style={{
                            color: project.tagColor,
                            backgroundColor: `${project.tagColor}12`,
                            border: `1px solid ${project.tagColor}28`,
                          }}
                        >
                          {project.tag}
                        </span>
                        <span className="font-mono text-[11px] text-[#3a3a48]">
                          {project.year}
                        </span>
                      </div>
                      <motion.span
                        className="text-[#3a3a48] hover:text-[#8b8b9a] transition-colors duration-200 text-lg hidden sm:block"
                        whileHover={{ rotate: 45 }}
                        transition={{ duration: 0.2 }}
                      >
                        ↗
                      </motion.span>
                    </div>

                    {/* Title */}
                    <h3
                      className={`font-heading font-bold text-[#e8e8ec] hover:text-[#f8f8f8] transition-colors duration-200 mb-2.5 ${
                        project.featured
                          ? "text-2xl md:text-3xl"
                          : "text-xl md:text-2xl"
                      }`}
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="font-body text-[#6a6a7a] text-sm leading-relaxed mb-3 md:mb-5 max-w-2xl line-clamp-2 md:line-clamp-3">
                      {project.description}
                    </p>

                    {/* Bottom row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[11px] px-2.5 py-1 bg-[#0a0a0b] border border-[#1a1a1f] text-[#4a4a5a] rounded-lg"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className="font-mono text-[11px] px-2.5 py-1 bg-[#0a0a0b] border border-[#1a1a1f] text-[#3a3a48] rounded-lg">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: project.tagColor }}
                        />
                        <span className="font-mono text-[11px] text-[#4a4a5a]">
                          {project.highlight}
                        </span>
                      </div>
                    </div>
                  </a>
                </motion.article>
              );
            })}
          </div>

          {/* Side navigation */}
          <div className="flex flex-col items-center gap-3 flex-shrink-0 w-12">
            {/* Up arrow */}
            <button
              onClick={() => navigate(-1)}
              disabled={activeIndex === 0}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#0f0f11] border border-[#1e1e22] text-[#6a6a7a] hover:text-[#0ea5e9] hover:border-[#0ea5e9]/40 hover:bg-[#111116] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200"
              aria-label="Previous project"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>

            {/* Dots track */}
            <div className="flex flex-col items-center gap-[6px] py-1">
              {PROJECTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Project ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-[6px] h-7 bg-[#0ea5e9] shadow-[0_0_8px_rgba(14,165,233,0.5)]"
                      : "w-[6px] h-[6px] bg-[#252530] hover:bg-[#3a3a4a]"
                  }`}
                />
              ))}
            </div>

            {/* Down arrow */}
            <button
              onClick={() => navigate(1)}
              disabled={activeIndex === PROJECTS.length - 1}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#0f0f11] border border-[#1e1e22] text-[#6a6a7a] hover:text-[#0ea5e9] hover:border-[#0ea5e9]/40 hover:bg-[#111116] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200"
              aria-label="Next project"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Project counter */}
        <div className="flex items-center justify-center mt-6 gap-2">
          <span className="font-mono text-xs text-[#2a2a35]">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <div className="h-px w-24 bg-[#1a1a1f]">
            <div
              className="h-full bg-[#0ea5e9]/50 transition-all duration-500"
              style={{ width: `${((activeIndex + 1) / PROJECTS.length) * 100}%` }}
            />
          </div>
          <span className="font-mono text-xs text-[#2a2a35]">
            {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
