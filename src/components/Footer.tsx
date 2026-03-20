"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#111115]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Left — branding */}
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-[#22c55e] rounded flex items-center justify-center">
              <span className="font-heading font-bold text-[10px] text-[#0a0a0b] leading-none">
                SK
              </span>
            </div>
            <span className="font-body text-sm text-[#4a4a5a]">
              Sakti Kusuma Aji
            </span>
          </div>

          {/* Center — copyright */}
          <p className="font-mono text-[11px] text-[#2d2d38] order-last sm:order-none">
            © {new Date().getFullYear()} — Built with Next.js & Framer Motion
          </p>

          {/* Right — availability */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="font-mono text-[11px] text-[#22c55e]/70">
              Open for work
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
