"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { projects } from "@/lib/data";

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="section-padding text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-4"
          >
            Our Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-white mb-5"
          >
            Projects We&apos;re{" "}
            <span className="gradient-text">Proud Of</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            A selection of real-world projects built with modern technologies, clean code, and a focus on user experience.
          </motion.p>
        </div>
      </section>

      {/* Projects */}
      <section className="section-padding max-w-6xl mx-auto space-y-10">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="card-glass overflow-hidden hover:border-blue-500/30 transition-all duration-300"
          >
            {/* Top gradient bar */}
            <div className={`h-1.5 bg-gradient-to-r ${p.color}`} />

            <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
              {/* Left: Info */}
              <div className="md:col-span-3">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-3xl shadow-lg`}>
                    {p.emoji}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{p.title}</h2>
                    <p className="text-blue-400 text-sm">{p.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs bg-white/10 text-gray-300 border border-white/10 px-3 py-1.5 rounded-full font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Features */}
              <div className="md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Key Features</p>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle size={16} className="text-blue-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section className="section-padding max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-glass p-10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 -z-10" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Want a project like these?
          </h2>
          <p className="text-gray-400 mb-7">
            Let&apos;s build something great together. Reach out and tell us about your idea.
          </p>
          <Link href="/contact" className="gradient-btn text-white font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2 shadow-xl shadow-purple-500/30">
            Start a Project <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
