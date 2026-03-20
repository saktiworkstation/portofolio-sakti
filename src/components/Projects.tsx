"use client";

import { motion } from "framer-motion";

interface Project {
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  tech: string[];
  highlight: string;
  year: string;
}

const PROJECTS: Project[] = [
  {
    tag: "SaaS Platform",
    tagColor: "#0ea5e9",
    title: "Ganesha Fitness",
    description:
      "AI-powered gym management SaaS dengan QR-based exercise library, member tracking, dan intelligent workout recommendations. Dibangun untuk scale dari hari pertama.",
    tech: ["Next.js", "Flask", "PostgreSQL", "AI/ML", "Vercel"],
    highlight: "Production SaaS — Live & serving real users",
    year: "2024",
  },
  {
    tag: "Client Website",
    tagColor: "#f472b6",
    title: "adyra.my.id",
    description:
      "Professional portfolio & brand hub untuk beauty content creator untuk brand partnerships dan kolaborasi kreatif. Desain dioptimalkan untuk konversi dan personal branding.",
    tech: ["Next.js", "Tailwind CSS", "Responsive Design"],
    highlight: "Client project — Delivered & deployed",
    year: "2024",
  },
  {
    tag: "Game Project",
    tagColor: "#a78bfa",
    title: "Reaping Misery",
    description:
      "Story-driven RPG game dengan custom narrative systems dan atmospheric horror design rooted in Indonesian folklore. Sistem narasi yang dibangun dari nol menggunakan GDScript.",
    tech: ["Godot 4", "GDScript", "Game Design", "Narrative Systems"],
    highlight: "Indie game — Design to deployment",
    year: "2024",
  },
];

export default function Projects() {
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

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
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
            {PROJECTS.length} projects
          </motion.p>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#1a1a1f] bg-[#0f0f11] hover:bg-[#111113] transition-colors duration-300"
            >
              {/* Left accent line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{
                  background: `linear-gradient(to bottom, transparent, ${project.tagColor}, transparent)`,
                }}
              />

              {/* Subtle hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background: `radial-gradient(circle at 0% 50%, ${project.tagColor}08 0%, transparent 50%)`,
                }}
              />

              <div className="relative p-7 md:p-9">
                {/* Top row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    {/* Tag pill */}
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
                  {/* Arrow icon */}
                  <motion.span
                    className="text-[#3a3a48] group-hover:text-[#8b8b9a] transition-colors duration-200 text-lg hidden sm:block"
                    whileHover={{ rotate: 45 }}
                    transition={{ duration: 0.2 }}
                  >
                    ↗
                  </motion.span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl md:text-2xl text-[#e8e8ec] mb-3 group-hover:text-[#f8f8f8] transition-colors duration-200">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="font-body text-[#6a6a7a] text-sm leading-relaxed mb-7 max-w-2xl group-hover:text-[#8b8b9a] transition-colors duration-200">
                  {project.description}
                </p>

                {/* Bottom row */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 bg-[#0a0a0b] border border-[#1a1a1f] text-[#4a4a5a] rounded-lg group-hover:border-[#252530] group-hover:text-[#6a6a7a] transition-all duration-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Highlight */}
                  <div className="flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: project.tagColor }}
                    />
                    <span className="font-mono text-[11px] text-[#4a4a5a]">
                      {project.highlight}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
