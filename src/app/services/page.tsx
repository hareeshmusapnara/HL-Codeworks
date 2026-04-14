"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/data";

const process = [
  { step: "01", title: "Discovery", desc: "We learn about your business, goals, and target audience." },
  { step: "02", title: "Design", desc: "We create wireframes and a visual design tailored to your brand." },
  { step: "03", title: "Development", desc: "We build your site with clean, performant, and scalable code." },
  { step: "04", title: "Launch", desc: "We deploy, test, and hand over your fully functional website." },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="section-padding text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-4"
          >
            What We Offer
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-white mb-5"
          >
            Services Built for{" "}
            <span className="gradient-text">Your Growth</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            We offer end-to-end web development services — from design to deployment — tailored to your business needs and budget.
          </motion.p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-padding max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glass p-8 hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-5xl mb-5">{s.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{s.description}</p>
              <ul className="space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle size={15} className="text-blue-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-brand-card/40">
        <div className="max-w-5xl mx-auto">
          <SectionHeading tag="How We Work" title="Our" highlight="Process" subtitle="A simple, transparent workflow from idea to launch." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-glass p-6 text-center relative"
              >
                <div className="text-4xl font-extrabold gradient-text mb-3">{p.step}</div>
                <h4 className="font-bold text-white text-lg mb-2">{p.title}</h4>
                <p className="text-gray-400 text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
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
            Not sure which service you need?
          </h2>
          <p className="text-gray-400 mb-7">
            Let&apos;s have a free 30-minute consultation and figure out the best solution for your business.
          </p>
          <Link href="/contact" className="gradient-btn text-white font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2 shadow-xl shadow-purple-500/30">
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
