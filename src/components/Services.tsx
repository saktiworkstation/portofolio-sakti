"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    title: "Website & Web App",
    description:
      "Clean, fast, and scalable websites and web applications. From landing pages to full-featured dashboards — built with Next.js and modern tooling.",
    features: [
      "Responsive & mobile-first",
      "SEO optimized",
      "Performance-first architecture",
      "CMS & API integration",
    ],
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "SaaS Development",
    description:
      "End-to-end SaaS product development. From architecture to deployment — auth, billing, dashboards, and everything your product needs to scale.",
    features: [
      "Auth & user management",
      "Subscription & billing",
      "API development",
      "Cloud deployment",
    ],
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Full-Stack Solutions",
    description:
      "Complete full-stack development from front to back. APIs, databases, complex integrations, and business logic. If it runs on the web, I can build it.",
    features: [
      "REST & GraphQL APIs",
      "Database design",
      "Third-party integrations",
      "Technical consulting",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-6">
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
            03 / Services
          </span>
          <div className="h-px w-12 bg-gradient-to-r from-[#22c55e]/50 to-transparent" />
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#f8f8f8] mb-3">
              What I do
            </h2>
            <p className="font-body text-[#6a6a7a] text-sm max-w-md">
              Focused, quality-driven development for startups and growing
              businesses that want to ship with confidence.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group p-7 bg-[#0f0f11] border border-[#1a1a1f] rounded-2xl hover:border-[#22c55e]/20 hover:bg-[#111113] transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-10 h-10 bg-[#22c55e]/8 border border-[#22c55e]/15 rounded-xl flex items-center justify-center text-[#22c55e] mb-6 group-hover:bg-[#22c55e]/15 group-hover:border-[#22c55e]/30 transition-all duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-heading font-semibold text-[#e0e0e8] text-lg mb-3 group-hover:text-[#f8f8f8] transition-colors duration-200">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-body text-[#5a5a6a] text-sm leading-relaxed mb-6 group-hover:text-[#7a7a8a] transition-colors duration-200">
                {service.description}
              </p>

              {/* Features list */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-[#22c55e] flex-shrink-0" />
                    <span className="font-mono text-[11px] text-[#4a4a5a] group-hover:text-[#5a5a6a] transition-colors duration-200">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
