"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { services, projects, testimonials } from "@/lib/data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
          <motion.span
            {...fadeUp(0)}
            className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full mb-6"
          >
            Web Development Consultancy
          </motion.span>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight"
          >
            We Build{" "}
            <span className="gradient-text">Modern Websites</span>
            <br />for Your Business
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            HL Codeworks crafts high-performance, visually stunning web experiences that help your business stand out and grow online.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="gradient-btn text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-purple-500/30 flex items-center justify-center gap-2 text-base"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
            <Link
              href="/portfolio"
              className="border border-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300 text-base"
            >
              View Our Work
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {[["10+", "Projects Done"], ["2", "Expert Founders"], ["100%", "Client Satisfaction"]].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{num}</div>
                <div className="text-gray-500 text-xs sm:text-sm mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section-padding max-w-7xl mx-auto">
        <SectionHeading
          tag="What We Do"
          title="Our"
          highlight="Services"
          subtitle="From business websites to full e-commerce platforms — we've got you covered."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glass p-6 hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-white text-lg mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/services" className="gradient-btn text-white font-semibold px-7 py-3 rounded-full inline-flex items-center gap-2">
            See All Services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ── */}
      <section className="section-padding bg-brand-card/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Our Work"
            title="Featured"
            highlight="Projects"
            subtitle="Real projects built with modern technologies and a focus on performance."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-glass overflow-hidden hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${p.color}`} />
                <div className="p-6">
                  <div className="text-3xl mb-3">{p.emoji}</div>
                  <h3 className="font-bold text-white text-xl">{p.title}</h3>
                  <p className="text-blue-400 text-sm mb-3">{p.subtitle}</p>
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-md">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/portfolio" className="gradient-btn text-white font-semibold px-7 py-3 rounded-full inline-flex items-center gap-2">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-padding max-w-7xl mx-auto">
        <SectionHeading
          tag="Testimonials"
          title="What Clients"
          highlight="Say"
          subtitle="Don't just take our word for it — hear from the people we've worked with."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glass p-6"
            >
              <div className="flex gap-1 mb-4">
                {Array(5).fill(0).map((_, j) => (
                  <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-btn flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="section-padding">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto card-glass p-10 sm:p-14 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 -z-10" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Build Something <span className="gradient-text">Amazing?</span>
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Let&apos;s turn your idea into a stunning, high-performance website. Get in touch today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="gradient-btn text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-purple-500/30 inline-flex items-center justify-center gap-2">
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link href="/services" className="border border-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300">
              Explore Services
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
