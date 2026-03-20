"use client";

import { motion } from "framer-motion";

const CONTACTS = [
  {
    type: "Email",
    value: "saktikusumaaji@gmail.com",
    href: "mailto:saktikusumaaji@gmail.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: "Drop me a message",
  },
  {
    type: "GitHub",
    value: "github.com/saktikusumaaji",
    href: "https://github.com/saktikusumaaji",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    label: "See my work & code",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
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
            04 / Contact
          </span>
          <div className="h-px w-12 bg-gradient-to-r from-[#0ea5e9]/50 to-transparent" />
        </motion.div>

        {/* Heading block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-[#f8f8f8] leading-tight mb-4">
            Let&apos;s work{" "}
            <span className="text-gradient-green">together.</span>
          </h2>
          <p className="font-body text-[#6a6a7a] text-base max-w-lg leading-relaxed">
            Have a project in mind? I&apos;m currently available for freelance
            work. Let&apos;s discuss what we can build together.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl">
          {CONTACTS.map((contact, i) => (
            <motion.a
              key={contact.type}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={
                contact.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group flex-1 flex items-center gap-4 p-5 bg-[#0f0f11] border border-[#1a1a1f] rounded-2xl hover:border-[#0ea5e9]/30 hover:bg-[#111113] transition-all duration-300"
            >
              <div className="w-11 h-11 bg-[#0ea5e9]/8 border border-[#0ea5e9]/15 rounded-xl flex items-center justify-center text-[#0ea5e9] group-hover:bg-[#0ea5e9]/15 group-hover:border-[#0ea5e9]/35 transition-all duration-300 flex-shrink-0">
                {contact.icon}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#3a3a48] tracking-widest uppercase mb-1">
                  {contact.type}
                </p>
                <p className="font-body text-sm text-[#c0c0c8] group-hover:text-[#0ea5e9] transition-colors duration-200 truncate">
                  {contact.value}
                </p>
                <p className="font-mono text-[10px] text-[#3a3a48] mt-0.5">
                  {contact.label}
                </p>
              </div>
              <span className="ml-auto text-[#2a2a35] group-hover:text-[#0ea5e9]/50 transition-colors duration-200 flex-shrink-0">
                ↗
              </span>
            </motion.a>
          ))}
        </div>

        {/* Availability note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex items-center gap-2.5"
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute w-3 h-3 rounded-full bg-[#0ea5e9] opacity-30 animate-ping" />
            <span className="relative w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
          </div>
          <p className="font-mono text-xs text-[#4a4a5a]">
            Typically respond within 24 hours
          </p>
        </motion.div>
      </div>
    </section>
  );
}
