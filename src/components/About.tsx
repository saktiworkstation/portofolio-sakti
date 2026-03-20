"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: "3+", label: "Years Building" },
  { value: "10+", label: "Projects Delivered" },
  { value: "SaaS", label: "In Production" },
  { value: "Full", label: "Stack Coverage" },
];

const TECH_STACK = [
  "Next.js",
  "React",
  "Node.js",
  "Python",
  "Flask",
  "PostgreSQL",
  "Tailwind CSS",
  "Vercel",
  "Git",
  "Godot",
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  };
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="font-mono text-xs text-[#22c55e] tracking-[0.2em] uppercase">
            01 / About
          </span>
          <div className="h-px w-12 bg-gradient-to-r from-[#22c55e]/50 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 xl:gap-24">
          {/* Left — text */}
          <div>
            <motion.h2 {...fadeUp(0.05)} className="font-heading font-bold text-3xl md:text-4xl text-[#f8f8f8] leading-tight mb-7">
              Building the web,{" "}
              <span className="text-gradient-green">one layer at a time.</span>
            </motion.h2>

            <motion.div {...fadeUp(0.1)} className="space-y-4 font-body text-[#8b8b9a] leading-relaxed text-[15px]">
              <p>
                I&apos;m a full-stack developer and project manager focused on building
                high-quality web apps and SaaS products. I combine clean code
                with thoughtful UX to deliver solutions that actually work in
                production — not just on localhost.
              </p>
              <p>
                Currently pursuing S1 Informatika at{" "}
                <span className="text-[#d0d0d8]">
                  Universitas Amikom Yogyakarta
                </span>
                , while actively taking on freelance projects and building my
                own SaaS products. I believe in shipping fast, iterating, and
                learning in public.
              </p>
              <p>
                From designing database schemas to building pixel-perfect UIs,
                I&apos;m comfortable across the full stack — and I prefer working on
                projects that have real impact.
              </p>
            </motion.div>
          </div>

          {/* Right — stats grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.15 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 bg-[#111113] border border-[#1e1e22] rounded-2xl hover:border-[#22c55e]/25 transition-all duration-300 group"
                >
                  <div className="font-heading font-bold text-3xl text-[#22c55e] mb-1.5 group-hover:text-[#4ade80] transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[11px] text-[#4a4a5a] tracking-widest uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 pt-10 border-t border-[#1a1a1f]"
        >
          <p className="font-mono text-[11px] text-[#3a3a48] tracking-[0.25em] uppercase mb-5">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.35 + i * 0.04 }}
                className="font-mono text-xs px-3 py-1.5 bg-[#111113] border border-[#1e1e22] text-[#6a6a7a] rounded-lg hover:border-[#22c55e]/30 hover:text-[#22c55e] hover:bg-[#22c55e]/5 transition-all duration-200 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
